import React, { useEffect, useRef, useState } from 'react';
import { Upload, FolderOpen, FileUp, X, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { dataService } from '../../services/api';
import { Patient } from '../../types';
import { errorText } from '../../hooks/useStudy';

type Props = { mri?: boolean; uploading: boolean; progress: number; onUpload: (files: File[], patient: number, synthetic: boolean) => void; onCancel: () => void };
export function UploadPanel({ mri, uploading, progress, onUpload, onCancel }: Props) {
  const [files, setFiles] = useState<File[]>([]), [patients, setPatients] = useState<Patient[]>([]);
  const [patient, setPatient] = useState(''), [error, setError] = useState(''), [drag, setDrag] = useState(false), [synthetic, setSynthetic] = useState(false);
  const fileInput = useRef<HTMLInputElement>(null), folderInput = useRef<HTMLInputElement>(null);
  useEffect(() => { dataService.getPatients().then(setPatients).catch(e => setError(errorText(e))); }, []);
  const select = (list: File[]) => {
    setError('');
    if (!mri && list.length !== 1) return setError('Select exactly one X-ray image.');
    if (list.length > 1000 || list.reduce((n, f) => n + f.size, 0) > 500 * 1024 ** 2) return setError('Upload one study at a time: maximum 500 MB and 1,000 direct files (or a ZIP).');
    const valid = mri ? /\.(dcm|dicom|zip|nii|nii\.gz)$/i : /\.(png|jpe?g|dcm|dicom)$/i;
    if (list.some(f => !valid.test(f.name) && !(mri && !f.name.includes('.')))) return setError('Unsupported files. Choose only the formats listed below.');
    setFiles(list);
  };
  async function drop(e: React.DragEvent) {
    e.preventDefault(); setDrag(false);
    if (uploading) return;
    const items = Array.from(e.dataTransfer.items);
    const read = async (entry: any): Promise<File[]> => {
      if (entry.isFile) return [await new Promise<File>((resolve, reject) => entry.file(resolve, reject))];
      const reader = entry.createReader(); let all: File[] = [];
      while (true) {
        const entries = await new Promise<any[]>((resolve, reject) => reader.readEntries(resolve, reject));
        if (!entries.length) break;
        for (const child of entries) { all.push(...await read(child)); if (all.length > 1000) throw new Error('Too many files in folder'); }
      }
      return all;
    };
    try {
      const entries = items.map(i => (i as any).webkitGetAsEntry?.()).filter(Boolean);
      select(entries.length ? (await Promise.all(entries.map(read))).flat() : Array.from(e.dataTransfer.files));
    } catch (e) { setError(errorText(e)); }
  }
  return <section className="panel upload-panel">
    <div className="panel-title"><Upload size={16} /><h2>{mri ? 'Import MRI study' : 'Upload radiograph'}</h2><span className="muted ml-auto">Local processing</span></div>
    <div className="panel-body">
      <div className="upload-fields"><label>Patient record<select aria-label="Patient record" value={patient} onChange={e => setPatient(e.target.value)} disabled={uploading}><option value="">Select a patient</option>{patients.map(p => <option key={p.id} value={p.id}>{p.patient_id} · {p.name}</option>)}</select></label><Link to="/patients" className="text-link">Manage patients →</Link></div>
      <div className={`dropzone ${drag ? 'dragging' : ''}`} onDragOver={e => { e.preventDefault(); setDrag(true); }} onDragLeave={() => setDrag(false)} onDrop={drop}>
        <div className="upload-icon"><Upload size={28} strokeWidth={1.4} /></div>
        <h3>{mri ? 'Drop MRI folder or ZIP here' : 'Drop one X-ray image here'}</h3>
        <p>{mri ? 'Import a complete slice series or a 3D NIfTI volume.' : 'The source image is retained for inspection and reporting.'}</p>
        <div className="button-row"><button className="btn primary" disabled={uploading} onClick={() => fileInput.current?.click()}><FileUp size={15} />{mri ? 'Browse MRI series' : 'Browse X-ray image'}</button>{mri && <button className="btn" disabled={uploading} onClick={() => folderInput.current?.click()}><FolderOpen size={15} />Browse folder</button>}</div>
        <small>{mri ? 'DICOM · NIfTI (.nii / .nii.gz) · ZIP' : 'PNG · JPEG · Single-frame DICOM'} · Up to 500 MB</small>
        <input ref={fileInput} aria-label={mri ? 'MRI files' : 'X-ray file'} type="file" accept={mri ? '.dcm,.dicom,.nii,.gz,.zip' : '.png,.jpg,.jpeg,.dcm,.dicom'} multiple={mri} hidden onChange={e => { select(Array.from(e.target.files || [])); e.target.value = ''; }} />
        {mri && <input ref={folderInput} aria-label="MRI folder" type="file" multiple hidden {...({ webkitdirectory: '', directory: '' } as any)} onChange={e => { select(Array.from(e.target.files || [])); e.target.value = ''; }} />}
      </div>
      {files.length > 0 && <div className="file-summary"><FileUp size={18} /><div><strong>{files.length === 1 ? files[0].name : `${files.length} files selected`}</strong><small>{(files.reduce((n, f) => n + f.size, 0) / 1024 ** 2).toFixed(1)} MB · {mri ? 'Geometry will be validated before reconstruction' : 'Ready for image validation'}</small></div><button className="icon-btn ml-auto" title="Clear selected files" disabled={uploading} onClick={() => setFiles([])}><X size={16} /></button></div>}
      <label className="check-row"><input type="checkbox" checked={synthetic} onChange={e => setSynthetic(e.target.checked)} />This is research/test input (exclude from clinical-study counts)</label>
      {error && <div className="error-box" role="alert">{error}</div>}
      {uploading ? <div className="upload-progress"><div className="between"><span>{progress < 100 ? `Uploading ${progress}%` : 'Upload received · creating study'}</span><button className="text-link" onClick={onCancel}>Cancel upload</button></div><progress value={progress} max="100" /></div> : <div className="between upload-bottom"><span className="muted"><ShieldCheck size={14} />{mri ? 'No inference runs during series review' : 'AI runs only with a verified model'}</span><button className="btn primary" disabled={!files.length || !patient} onClick={() => onUpload(files, Number(patient), synthetic)}>{mri ? 'Upload & validate series' : 'Upload & analyze'}</button></div>}
    </div>
  </section>;
}
