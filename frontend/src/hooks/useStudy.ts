import { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import api, { dataService } from '../services/api';
import { Examination } from '../types';
export const errorText = (e: any) => typeof e.response?.data?.detail === 'string' ? e.response.data.detail : e.message || 'Request failed';
const busyStates = ['QUEUED', 'PROCESSING', 'UPLOADED'];
export function useStudy(kind: Examination['kind'], initialId?: string) {
  const [params, setParams] = useSearchParams();
  const id = initialId || params.get('studyId');
  const [study, setStudy] = useState<Examination | null>(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const controller = useRef<AbortController | null>(null);
  useEffect(() => {
    let active = true;
    setStudy(null); setError('');
    if (!id) return;
    setLoading(true);
    const poll = async () => {
      try {
        const next = await dataService.getExamination(id);
        if (!active) return;
        if (next.kind !== kind) throw new Error('This study belongs to a different imaging module');
        setStudy(next); setLoading(false);
        window.dispatchEvent(new CustomEvent('medai-study', { detail: next }));

      } catch (e) { if (active) { setError(errorText(e)); setLoading(false); } }
    };
    poll();
    return () => { active = false; };
  }, [id, kind]);
  useEffect(() => () => { controller.current?.abort(); window.dispatchEvent(new CustomEvent('medai-study', { detail: null })); }, []);
  async function upload(files: File[], patientId: number, synthetic: boolean) {
    setError(''); setUploading(true); setProgress(0);
    const abort = new AbortController(); controller.current = abort;
    try {
      const form = new FormData();
      form.append('patient_id', String(patientId)); form.append('kind', kind);
      form.append('options', JSON.stringify({ run_model: true, synthetic_test: synthetic }));
      files.forEach(f => form.append('files', f, f.name));
      const response = await api.post('/examinations', form, { signal: abort.signal,
        onUploadProgress: e => setProgress(Math.round(100 * e.loaded / (e.total || e.loaded))) });
      setParams({ studyId: response.data.id });
    } catch (e: any) { if (e.code !== 'ERR_CANCELED') setError(errorText(e)); }
    finally { setUploading(false); controller.current = null; }
  }
  async function cancel() {
    controller.current?.abort();
    if (study && [...busyStates, 'AWAITING_SELECTION'].includes(study.status)) {
      try { await api.post(`/examinations/${study.id}/cancel`); setStudy({ ...study, status: 'CANCELLED', stage: 'Cancelled' }); }
      catch (e) { setError(errorText(e)); }
    }
  }
  async function run(options: any) {
    if (!study) return;
    setError('');
    try {
      await api.post(`/examinations/${study.id}/run`, options);
      // Trigger a fresh polling lifecycle without losing the selected study URL.
      const next = await dataService.getExamination(study.id); setStudy(next);
      setParams({ studyId: study.id, run: String(Date.now()) });
    } catch (e) { setError(errorText(e)); }
  }
  // Poll after a reconstruction request while the study id stays unchanged.
  useEffect(() => {
    if (!study || !busyStates.includes(study.status)) return;
    let active = true;
    const timer = setTimeout(async () => {
      try { const s = await dataService.getExamination(study.id); if (active) setStudy(s); }
      catch (e) { if (active) setError(errorText(e)); }
    }, 900);
    return () => { active = false; clearTimeout(timer); };
  }, [study]);
  function reset() { setParams({}); setStudy(null); setError(''); window.dispatchEvent(new CustomEvent('medai-study', { detail: null })); }
  return { study, error, setError, loading, uploading, progress, upload, cancel, run, reset, busy: !!study && busyStates.includes(study.status) };
}
