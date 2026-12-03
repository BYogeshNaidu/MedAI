import threading
import time
import logging
from pathlib import Path
from queue import Queue
from ..database import SessionLocal
from ..models import Examination, AnalysisResult, audit, now
from . import fracture, chest_xray, mri
from .files import owned_path

log = logging.getLogger(__name__)

class JobQueue:
    def __init__(self, settings, registry):
        self.settings, self.registry = settings, registry
        self.queue = Queue()
        self.lock = threading.RLock()
        self.pending, self.cancelled = set(), set()
        self.worker_thread = threading.Thread(target=self._worker, daemon=True)
        self.worker_thread.start()

    def submit(self, exam_id, user_id, run_model=True, target_class='', demo_mode=False):
        with self.lock:
            if exam_id in self.pending:
                raise ValueError('Study is already queued or processing')
            with SessionLocal() as db:
                exam = db.get(Examination, exam_id)
                if not exam:
                    raise ValueError('Study not found')
                exam.status, exam.stage, exam.error = 'QUEUED', 'Queued for processing', ''
                exam.completed_at = None
                db.commit()
            self.cancelled.discard(exam_id)
            self.pending.add(exam_id)
            self.queue.put((exam_id, user_id, run_model, target_class))

    def cancel(self, identifier):
        with self.lock:
            self.cancelled.add(identifier)
        with SessionLocal() as db:
            exam = db.get(Examination, identifier)
            if exam:
                exam.status, exam.stage = 'CANCELLED', 'Cancelled by user'
                db.commit()

    def _worker(self):
        while True:
            item = self.queue.get()
            if item is None:
                self.queue.task_done()
                break
            try:
                self._process(*item)
            except Exception:
                log.exception('Job worker recovered from a job failure')
            finally:
                with self.lock:
                    self.pending.discard(item[0])
                self.queue.task_done()

    def _process(self, exam_id, user_id, run_model, target_class):
        start = time.monotonic()
        def check():
            if exam_id in self.cancelled:
                raise InterruptedError('Cancelled by user')
        with SessionLocal() as db:
            exam = db.get(Examination, exam_id)
            if not exam:
                return
            try:
                check()
                exam.status, exam.stage = 'PROCESSING', 'Validating uploaded files'
                existing = db.get(AnalysisResult, exam_id)
                if existing:
                    db.delete(existing)
                db.commit()
                output = self.settings.storage_dir / 'processed' / exam_id
                output.mkdir(parents=True, exist_ok=True)
                inputs = [owned_path(self.settings.storage_dir, f['path']) for f in exam.files]
                inspection = exam.kind == 'mri' and not exam.options.get('series_ids')
                if inspection:
                    inventory = mri.inspect(inputs, output, self.settings)
                    check()
                    data = {'metadata_json': inventory, 'model': {'status': 'NOT_RUN'}}
                    valid = [s for s in inventory['series'] if s['valid']]
                    if not valid:
                        raise ValueError(inventory['series'][0].get('error', 'No valid MRI series'))
                else:
                    service = {'fracture': fracture, 'chest_xray': chest_xray, 'mri': mri}[exam.kind]
                    exam.stage = 'Reconstructing selected MRI geometry' if exam.kind == 'mri' else 'Validating and preprocessing radiograph'
                    db.commit()
                    data, context = service.prepare(inputs, output, exam.options, self.settings)
                    check()
                    if run_model:
                        exam.stage = 'Checking compatible model and running inference'
                        db.commit()
                        model, info = None, {}
                        try:
                            model, info = self.registry.get(exam.kind)
                        except Exception:
                            pass
                        exam.stage = 'Running MRI segmentation on CPU; this can take several minutes' if exam.kind == 'mri' and model is not None else 'Running image model inference'
                        db.commit()
                        # Model failure must never discard a valid reconstructed volume/image.
                        try:
                            if exam.kind == 'chest_xray':
                                service.infer(context, data, model, info, output, target_class, self.settings)
                            else:
                                service.infer(context, data, model, info, output, self.settings)
                        except Exception as exc:
                            log.exception('Inference failed; retaining reconstructed images')
                            data.update(inference_executed=False, predictions=[], measurements={},
                                        model={'name': info.get('name', exam.kind), 'version': info.get('version'), 'status': 'ERROR'},
                                        model_error=str(exc) if isinstance(exc, ValueError) else 'Model execution failed; check the local server log')
                            data['assets'] = {k: v for k, v in data['assets'].items() if k not in {'segmentation', 'segmentation_view', 'meshes', 'heatmap', 'overlay', 'crop'}}
                            data['warnings'].append('AI inference failed. Uploaded image/volume remains available.')
                    else:
                        data.update(model={'status': 'NOT_RUN'}, model_error='AI inference was not requested')
                check()
                if not inspection:
                    data.setdefault('metadata_json', {})['conclusion'] = conclusion(exam.kind, data)
                db.add(AnalysisResult(examination_id=exam_id, **{k: data[k] for k in
                    ['inference_executed', 'model', 'predictions', 'measurements', 'metadata_json', 'assets', 'warnings', 'model_error'] if k in data}))
                exam.status = 'AWAITING_SELECTION' if inspection else 'COMPLETED'
                exam.stage = 'Review validated series and reconstruct' if inspection else 'Reconstruction ready' if exam.kind == 'mri' else 'Image processing complete'
                exam.completed_at = now()
                exam.processing_seconds = round(time.monotonic()-start, 2)
                audit(db, user_id, 'study_validated' if inspection else 'analysis_completed', exam_id, exam.stage)
                db.commit()
            except Exception as exc:
                db.rollback()
                exam = db.get(Examination, exam_id)
                if exam:
                    cancelled = isinstance(exc, InterruptedError) or exam_id in self.cancelled
                    exam.status = 'CANCELLED' if cancelled else 'FAILED'
                    exam.stage = 'Cancelled' if cancelled else 'Validation or reconstruction failed'
                    exam.error = str(exc) if isinstance(exc, (ValueError, InterruptedError)) else 'Processing failed. Check file integrity and server logs.'
                    exam.completed_at = now()
                    exam.processing_seconds = round(time.monotonic()-start, 2)
                    audit(db, user_id, 'analysis_failed', exam_id, exam.error)
                    db.commit()
                if not isinstance(exc, (ValueError, InterruptedError)):
                    log.exception('Study processing failed')


def conclusion(kind, result):
    if not result.get('inference_executed'):
        lead = 'The MRI volume was reconstructed from the selected uploaded series.' if kind == 'mri' else 'The uploaded radiograph was validated and prepared for viewing.'
        return lead + ' AI analysis was not performed. ' + result.get('model_error', 'AI model unavailable.') + ' This system does not provide a clinical diagnosis.'
    if kind == 'mri':
        volume = result.get('measurements', {}).get('whole_tumour_volume_cm3')
        return f'The model segmented {volume} cm3 of labeled tissue on the inference grid. Model labels require expert review and do not establish a clinical diagnosis.'
    if kind == 'chest_xray':
        return 'The classifier produced pathology activation scores from the uploaded image. Any Grad-CAM image represents model attention, not lesion segmentation. Scores are not a clinical diagnosis.'
    return f'The detector returned {len(result.get("predictions", []))} region(s) above its configured threshold. Localization boxes are not lesion measurements or a clinical diagnosis.'
