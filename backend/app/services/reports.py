from datetime import datetime, timezone
from pathlib import Path
from html import escape
from reportlab.lib.pagesizes import A4
from reportlab.lib import colors
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, Image as RLImage, KeepTogether
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from PIL import Image
from .files import owned_path


def build_report(target_path: Path, patient, exam, result, storage_dir: Path, settings: dict):
    target_path.parent.mkdir(parents=True, exist_ok=True)
    doc = SimpleDocTemplate(str(target_path), pagesize=A4, rightMargin=42, leftMargin=42, topMargin=40, bottomMargin=42, title='MedAI Imaging Research Report', author='MedAI Workstation')
    styles = getSampleStyleSheet()
    body = ParagraphStyle('MedBody', parent=styles['BodyText'], fontName='Helvetica', fontSize=9, leading=13, textColor=colors.HexColor('#253b4d'))
    title = ParagraphStyle('MedTitle', parent=body, fontName='Helvetica-Bold', fontSize=23, leading=28, textColor=colors.HexColor('#102d42'))
    section = ParagraphStyle('MedSection', parent=body, fontName='Helvetica-Bold', fontSize=11, leading=15, spaceBefore=15, spaceAfter=8, keepWithNext=True, textColor=colors.HexColor('#117999'))
    subtle = ParagraphStyle('MedSubtle', parent=body, fontSize=8, leading=11, textColor=colors.HexColor('#607b8b'))
    def p(value, style=body):
        return Paragraph(escape(str(value)).replace('\n', '<br/>'), style)
    def heading(text):
        story.append(p(text, section))
    def table(rows, widths=None):
        t = Table([[p(c) for c in row] for row in rows], colWidths=widths or [145, doc.width-145], hAlign='LEFT')
        t.setStyle(TableStyle([('BACKGROUND',(0,0),(-1,-1),colors.HexColor('#f3f7f9')),('LINEBELOW',(0,0),(-1,-1),.4,colors.HexColor('#d6e2e8')),('VALIGN',(0,0),(-1,-1),'TOP'),('TOPPADDING',(0,0),(-1,-1),7),('BOTTOMPADDING',(0,0),(-1,-1),7),('LEFTPADDING',(0,0),(-1,-1),9)]))
        story.append(t)
    generated = datetime.now(timezone.utc).strftime('%Y-%m-%d %H:%M UTC')
    story = [p('MedAI / Imaging research report', title), Spacer(1,6), p(settings.get('institution_name', 'MedAI Research Workstation'), subtle), p('Generated '+generated+' | Study '+exam.id, subtle)]
    if exam.options.get('synthetic_test'):
        story.extend([Spacer(1,10), p('RESEARCH / TEST STUDY - verification input; not a clinical examination.', section)])
    heading('Patient & study')
    meta = result.metadata_json if result else {}
    modalities = meta.get('modalities', {})
    first = next(iter(modalities.values()), {})
    age = 'Not provided' if exam.options.get('synthetic_test') and patient.age == 0 else str(patient.age)
    table([['Patient', patient.name], ['Patient ID', patient.patient_id], ['Age / sex', f'{age} / {patient.sex}'],
           ['Study modality', {'mri': 'Brain MRI', 'chest_xray': 'Chest radiograph', 'fracture': 'Extremity radiograph'}[exam.kind]],
           ['Source study date', first.get('study_date') or 'Not provided'], ['Upload time', exam.created_at.strftime('%Y-%m-%d %H:%M UTC')],
           ['Processing status', exam.status + ' / ' + exam.stage], ['Processing time', f'{exam.processing_seconds}s' if exam.processing_seconds is not None else 'Not available']])
    heading('Input summary & reconstruction')
    story.append(p(f'{len(exam.files)} uploaded file(s). '+ ('Volume reconstructed from source spatial geometry.' if meta.get('reconstruction') == 'READY' else '')))
    if modalities:
        rows = [['Series', 'Source matrix / spacing', 'Viewer orientation']]
        for channel, m in modalities.items():
            spacing = ' x '.join(f'{v:.3f}' for v in m['source_spacing'])
            rows.append([m['name'] + ' / ' + channel, ' x '.join(map(str,m['source_shape'])) + '\n' + spacing + ' ' + m['spatial_units'], m['orientation']])
        table(rows, [155, doc.width-240, 85])
        story.append(p(meta.get('display_note',''), subtle))
    elif result:
        story.append(p(f"Image: {meta.get('width', 'unknown')} x {meta.get('height', 'unknown')} pixels; format {meta.get('format', 'unknown')}"))
    heading('Model information')
    model = result.model if result else {}
    executed = bool(result and result.inference_executed)
    status = 'COMPLETED' if executed else 'ADDITIONAL INPUTS REQUIRED' if model.get('status') == 'INPUT_REQUIRED' else 'MODEL ERROR' if model.get('status') == 'ERROR' else 'AI NOT RUN' if model.get('status') == 'NOT_RUN' else 'AI MODEL UNAVAILABLE'
    table([['Status', status], ['Model', model.get('name', 'Not configured')], ['Version', model.get('version') or 'Not available'],
           ['Input type', '3D MRI sequences' if exam.kind == 'mri' else 'Single radiograph'], ['Checkpoint SHA-256', model.get('sha256', 'Not available')]])
    if result and result.model_error:
        story.append(p(result.model_error, subtle))
    heading('Findings & measurements')
    if executed:
        rows = [['Model output', 'Value']]
        for prediction in result.predictions:
            value = (f"{prediction['score']*100:.2f}% activation" if 'score' in prediction else
                     f"{prediction['confidence']*100:.2f}% detector score" if 'confidence' in prediction else
                     f"{prediction['volume_cm3']} cm3" if 'volume_cm3' in prediction else 'Model output')
            rows.append([prediction.get('label','Model region'),value])
        if len(rows) > 1:
            table(rows)
        else:
            story.append(p('No regions exceeded the configured model threshold. This does not exclude disease.'))
        if result.measurements:
            table([[k.replace('_',' '), ' x '.join(map(str,v)) if isinstance(v,list) else str(v)] for k,v in result.measurements.items()])
    else:
        story.append(p('No AI predictions, segmentation masks or lesion measurements were generated.'))
    source_heading = p('Source visualizations', section)
    cells = []
    if result:
        keys = [('original', 'Axial reconstruction'), ('coronal','Coronal reconstruction'), ('sagittal','Sagittal reconstruction')] if exam.kind == 'mri' else [('original','Original radiograph'),('overlay','Model output overlay')]
        for key, label in keys:
            if key not in result.assets:
                continue
            image_path = owned_path(storage_dir, result.assets[key])
            if not image_path.is_file():
                continue
            with Image.open(image_path) as img:
                w,h = img.size
            max_w = 155 if exam.kind == 'mri' else 235
            scale = min(max_w/w, 175/h)
            # MRI PNGs encode voxel indices; retain physical aspect in the report.
            if exam.kind == 'mri' and first:
                axis_pairs = {'original': (0,1), 'coronal':(0,2), 'sagittal':(1,2)}
                a,b = axis_pairs[key]
                physical_w, physical_h = w*first['spacing'][a], h*first['spacing'][b]
                physical_scale = min(max_w/physical_w, 175/physical_h)
                size = (physical_w*physical_scale, physical_h*physical_scale)
            else:
                size = (w*scale,h*scale)
            cells.append([RLImage(str(image_path), width=size[0], height=size[1]),p(label,subtle)])
    if cells:
        t = Table([[c[0] for c in cells],[c[1] for c in cells]], colWidths=[doc.width/len(cells)]*len(cells))
        t.setStyle(TableStyle([('ALIGN',(0,0),(-1,-1),'CENTER'),('VALIGN',(0,0),(-1,-1),'MIDDLE'),('TOPPADDING',(0,1),(-1,1),7)]))
        story.append(KeepTogether([source_heading, t]))
    else:
        story.extend([source_heading, p('No source visualization available.')])
    if result and exam.kind == 'mri' and 'segmentation_view' in result.assets:
        import io
        import numpy as np
        from .mri import slice_png
        mask = np.load(owned_path(storage_dir, result.assets['segmentation_view']), mmap_mode='r', allow_pickle=False)
        counts = np.count_nonzero(mask, axis=(0, 1))
        index = int(np.argmax(counts)) if counts.any() else mask.shape[2] // 2
        sequence = meta['default_modality']
        display = modalities[sequence]
        physical_w = display['shape'][0] * display['spacing'][0]
        physical_h = display['shape'][1] * display['spacing'][1]
        scale = min(230/physical_w, 210/physical_h)
        heading('Model segmentation visualizations')
        previews = []
        for mode in ['overlay', 'mask']:
            pixels = slice_png(storage_dir, result.assets, sequence, 'axial', index, overlay=mode == 'overlay', mode=mode)
            previews.append(RLImage(io.BytesIO(pixels), width=physical_w*scale, height=physical_h*scale))
        story.append(Table([previews], colWidths=[doc.width/2]*2))
        story.append(p(f'Actual model overlay / label mask. {sequence.upper()}, viewer axial slice {index+1}; selected by largest mask area. Red: non-enhancing core; green: edema; yellow: enhancing tumor.', subtle))
    heading('Conclusion')
    story.append(p(meta.get('conclusion') or ('Processing failed: '+exam.error if exam.error else 'No completed analysis is available. This report does not provide a clinical diagnosis.')))
    heading('Limitations')
    for warning in (result.warnings if result else []):
        story.append(p('- '+warning))
    story.append(Spacer(1,10))
    story.append(p('AI-generated analysis is intended for educational and research purposes and should not be used as a substitute for evaluation by a qualified healthcare professional.', subtle))
    def footer(canvas, document):
        canvas.setStrokeColor(colors.HexColor('#ccdde6')); canvas.line(42,32,A4[0]-42,32)
        canvas.setFont('Helvetica',7); canvas.setFillColor(colors.HexColor('#708999'))
        canvas.drawString(42,21,'MedAI | Research use | '+generated)
        canvas.drawRightString(A4[0]-42,21,'Page '+str(document.page))
    doc.build(story, onFirstPage=footer, onLaterPages=footer)
