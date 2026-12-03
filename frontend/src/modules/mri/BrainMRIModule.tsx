import React, { useEffect, useState } from 'react';
import { ArrowLeft, Brain, Check, Layers, Loader2, Plus, RotateCcw, Crosshair, SlidersHorizontal, ChevronRight, FileCheck, Info } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useStudy } from '../../hooks/useStudy';
import { UploadPanel } from '../../components/workstation/UploadPanel';
import { Disclaimer, ResultsPanel } from '../../components/workstation/ResultsPanel';
import { SliceView } from './SliceView';
import { VolumeViewer } from './VolumeViewer';
import { Cursor, planes, axes, maskReviewCursor, sliceUrl } from './geometry';

const sequenceNotes: Record<string, string> = {
  t1: 'T1 shows brain anatomy before contrast.',
  t1ce: 'T1ce highlights tissue that takes up contrast.',
  t2: 'T2 makes fluid and water-rich tissue stand out.',
  flair: 'FLAIR dims normal fluid so changes in nearby brain tissue stand out.',
};

const maskLabels = [
  { color: '#f45566', name: 'Red · Non-enhancing core', description: 'Area the model labeled as core without contrast enhancement.' },
  { color: '#38c890', name: 'Green · Edema', description: 'Area the model labeled as swelling-related signal.' },
  { color: '#ffca4c', name: 'Yellow · Enhancing tumor', description: 'Area the model labeled as enhancing tissue.' },
];

export const BrainMRIModule: React.FC<{ initialStudyId?: string; onBack?: () => void }> = ({ initialStudyId, onBack }) => {
  const state = useStudy('mri', initialStudyId), navigate = useNavigate(), { study } = state;
  const [selected, setSelected] = useState<string[]>([]), [mapping, setMapping] = useState<Record<string, string>>({}), [confirmed, setConfirmed] = useState(false);
  const [sequence, setSequence] = useState(''), [cursor, setCursor] = useState<Cursor>([0,0,0]);
  const [windowWidth, setWindow] = useState(1), [level, setLevel] = useState(.5), [opacity, setOpacity] = useState(.5), [mode, setMode] = useState('mri'), [crosshair, setCrosshair] = useState(true);
  const result = study?.result, meta = result?.metadata_json || {}, inventory = meta.series || [];
  const ready = study?.status === 'COMPLETED' && meta.reconstruction === 'READY';
  const volume = meta.modalities?.[sequence];
  const hasMask = !!result?.inference_executed && !!result?.assets?.segmentation_view;
  useEffect(() => {
    if (study?.status === 'AWAITING_SELECTION') {
      setSelected(inventory.filter((s: any) => s.valid).slice(0, 1).map((s: any) => s.id));
      setMapping(Object.fromEntries(inventory.map((s: any) => [s.id, s.sequence || ''])));
    }
    if (ready) { setSequence(meta.default_modality); setMode(hasMask ? 'overlay' : 'mri'); }
  }, [study?.id, study?.status]);
  const reference = meta.modalities?.[meta.default_modality];
  useEffect(() => {
    if (!ready || !reference) return;
    setCursor(maskReviewCursor(reference.shape, reference.affine, result?.measurements?.centroid_ras_mm,
      hasMask ? meta.affected_display_slices : []));
  }, [study?.id, ready, reference, hasMask, result, meta.affected_display_slices]);
  const markedSlices: number[] = hasMask && Array.isArray(meta.affected_display_slices) ? meta.affected_display_slices : [];
  const locateRegion = () => {
    setCursor(maskReviewCursor(volume.shape, volume.affine, result?.measurements?.centroid_ras_mm, markedSlices));
    setMode('overlay');
    setCrosshair(true);
    if (opacity < .25) setOpacity(.5);
  };
  const urls = volume ? planes.map(p => sliceUrl(study!.id, sequence, p, cursor[axes[p][2]], hasMask ? mode : 'mri', opacity, windowWidth, level)) : [];
  const resetViewer = () => { if (volume) setCursor(volume.shape.map((n: number) => Math.floor(n/2)) as Cursor); setWindow(1); setLevel(.5); setMode('mri'); };
  const stage = ready ? 3 : study?.status === 'AWAITING_SELECTION' ? 1 : state.busy ? 1 : 0;
  return <div className="workstation">
    <header className="module-header"><button className="icon-btn" aria-label="Back to dashboard" onClick={onBack || (() => navigate('/'))}><ArrowLeft size={19} /></button><div><div className="eyebrow">IMAGING WORKSPACE / MR</div><h1>Brain MRI analysis</h1><p>Full-series reconstruction & optional tumor segmentation</p></div><div className="module-actions">{ready && <span className="badge success"><Check size={13} />Reconstruction ready</span>}{study && !state.busy && <button className="btn" onClick={state.reset}><Plus size={15} />New study</button>}</div></header>
    <nav className="workflow" aria-label="MRI workflow">{['Upload series', 'Validate & select', 'Reconstruct volume', 'Review & report'].map((s, i) => <React.Fragment key={s}><div className={i === stage ? 'current' : i < stage ? 'complete' : ''}><span>{i < stage ? <Check size={14} /> : i+1}</span>{s}</div>{i<3 && <ChevronRight size={13} />}</React.Fragment>)}</nav>
    <div className="workspace-body">
      {state.error && <div className="error-box" role="alert">{state.error}</div>}
      {study?.options.synthetic_test && <div className="test-banner">RESEARCH / TEST STUDY · Verification input, not a clinical examination.</div>}
      {study && <div className="study-context"><strong>{study.patient_name}</strong><span>{study.patient_code}</span><span>Study {study.id.slice(0,8).toUpperCase()}</span><span>Uploaded {new Date(study.created_at).toLocaleString()}</span></div>}
      {!study && !state.loading && <div className="upload-layout"><UploadPanel mri uploading={state.uploading} progress={state.progress} onUpload={state.upload} onCancel={state.cancel} /><aside className="import-guide panel"><div className="panel-title"><FileCheck size={17} /><h2>Before you import</h2></div><div className="panel-body"><h3>One subject. Complete geometry.</h3><p>Choose a DICOM folder, an archive of one study, or up to four NIfTI sequences. A single MRI screenshot cannot reconstruct a 3D volume.</p><ol><li><b>Inspect the source</b><span>Read series, matrix, orientation and voxel spacing.</span></li><li><b>Validate & select</b><span>Review series metadata before loading pixels.</span></li><li><b>Reconstruct & navigate</b><span>Explore synchronized axial, coronal, sagittal and 3D views.</span></li><li><b>Review available analysis</b><span>AI segmentation requires compatible trained weights and all required inputs.</span></li></ol><div className="neutral-note"><Brain size={18} /><span>3D reconstruction works independently of an AI model.</span></div><Disclaimer /></div></aside></div>}
      {(state.busy || state.loading) && <section className="panel processing-panel" role="status"><Loader2 size={27} className="spin" /><h2>{state.loading && !study ? 'Opening study' : study?.stage}</h2><p>Processing on the local server. You can reopen this study from Studies.</p>{study && <button className="btn" onClick={state.cancel}>Cancel processing</button>}</section>}
      {study && ['FAILED','CANCELLED'].includes(study.status) && <section className="panel panel-body"><h2>{study.status === 'FAILED' ? 'MRI series validation / reconstruction failed' : 'Processing cancelled'}</h2><p className="error-box">{study.error || study.stage}</p><p className="muted">Recommended action: select a consistent MR series with valid spatial metadata, or a supported 3D NIfTI volume.</p><button className="btn primary" onClick={state.reset}>Choose another series</button></section>}
      {(study?.options.demo_mode || study?.options.legacy_import) && <div className="error-box">LEGACY DEMO — simulated results are disabled. Upload source images to create a real reconstruction.</div>}
      {study?.status === 'AWAITING_SELECTION' && <section className="panel series-review"><div className="panel-title"><Layers size={17} /><h2>Review detected MRI series</h2><span className="badge success ml-auto">Header inspection complete</span></div><div className="panel-body"><div className="metric-strip"><div><span>Files detected</span><strong>{meta.files_detected}</strong></div><div><span>Series detected</span><strong>{inventory.length}</strong></div><div><span>Valid series</span><strong>{inventory.filter((s: any) => s.valid).length}</strong></div><div><span>Selected</span><strong>{selected.length} / 4</strong></div></div><p className="muted">Select one series to view, or compatible sequences from the same study. Sequence names are suggestions from source metadata; verify assignments before inference.</p><div className="series-list">{inventory.map((s: any) => <div key={s.id} className={`series-card ${selected.includes(s.id) ? 'selected' : ''}`}><div className="between"><label className="check-row"><input type="checkbox" aria-label={`Select ${s.name}`} disabled={!s.valid || (!selected.includes(s.id) && selected.length >= 4)} checked={selected.includes(s.id)} onChange={e => setSelected(e.target.checked ? [...selected, s.id] : selected.filter(id => id !== s.id))} /><strong>{s.name}</strong></label><span className={`badge ${s.valid ? 'success' : 'danger'}`}>{s.valid ? 'VALID GEOMETRY' : 'INVALID SERIES'}</span></div><div className="series-details"><span>{s.format} · {s.modality || 'Unknown modality'}</span><span>{s.slices ?? '—'} slices</span><span>{s.shape?.join(' × ') || 'Matrix unavailable'}</span><span>{s.spacing?.map((v: number) => v.toFixed(3)).join(' × ')} {s.spatial_units}</span><span>{s.orientation || 'No orientation'}</span></div><div className="between"><span className="muted">{s.study_name || 'Study name not provided'}{s.study_date ? ` · ${s.study_date}` : ''}</span><label className="inline-field">Sequence<select aria-label={`Sequence for ${s.name}`} value={mapping[s.id] || ''} onChange={e => setMapping({ ...mapping, [s.id]: e.target.value })}><option value="">Unspecified</option>{['t1','t1ce','t2','flair'].map(m => <option key={m} value={m}>{m.toUpperCase()}</option>)}</select></label></div>{s.error && <p className="error-box">{s.error}</p>}{s.warnings?.map((w: string) => <p className="muted" key={w}>{w}</p>)}{s.acquisition && <details><summary>Acquisition information</summary><dl className="metadata">{Object.entries(s.acquisition).filter(([,v]) => v).map(([k,v]) => <React.Fragment key={k}><dt>{k}</dt><dd>{String(v)}</dd></React.Fragment>)}</dl></details>}</div>)}</div><label className="check-row"><input type="checkbox" checked={confirmed} onChange={e => setConfirmed(e.target.checked)} />For optional segmentation: inputs are skull-stripped, atlas-aligned and co-registered at 1 mm isotropic spacing as required by the installed BraTS model.</label><div className="between"><span className="muted">Original source geometry is retained. Viewer previews are optimized on the server.</span><button className="btn primary" disabled={!selected.length} onClick={() => state.run({ run_model: true, series_ids: selected, modality_map: mapping, preprocessed_confirmed: confirmed })}><Layers size={16} />Reconstruct selected volume</button></div></div></section>}
      {ready && volume && <div className="analysis-layout"><div className="imaging-column"><section className="panel"><div className="panel-title"><Layers size={16} /><h2>2D MRI views <span className="muted">/ synchronized</span></h2><select aria-label="Displayed MRI sequence" value={sequence} onChange={e => setSequence(e.target.value)} className="ml-auto">{Object.entries(meta.modalities).map(([id, m]: [string, any]) => <option key={id} value={id}>{['t1','t1ce','t2','flair'].includes(id) ? id.toUpperCase() : m.name}</option>)}</select></div>{sequenceNotes[sequence] && <p className="muted small px-4 pt-3">{sequenceNotes[sequence]}</p>}
        {hasMask && <section className="panel-body" aria-label="MRI model findings">
          <div className="between flex-wrap gap-2">
            <h3>Model-marked regions</h3>
            {markedSlices.length > 0 && <button className="btn primary" onClick={locateRegion}><Crosshair size={15} />Show marked region</button>}
          </div>
          {markedSlices.length > 0 ? <>
            <p className="muted small mt-2">{markedSlices.length} axial slices contain model markings.
              {' '}Current axial slice {cursor[2] + 1}{markedSlices.includes(cursor[2]) ? ' contains a marking.' : ' has no marking.'}</p>
            <dl className="grid gap-2 mt-2 sm:grid-cols-3">
              {maskLabels.map(label => <div key={label.name}>
                <dt className="small font-semibold" style={{ color: label.color }}>{label.name}</dt>
                <dd className="muted small">{label.description}</dd>
              </div>)}
            </dl>
            <p className="muted small mt-2">The model labels patterns across the four MRI sequences. The overlay shows where those patterns appear. Their cause requires clinical assessment.</p>
          </> : <p className="muted small">The model returned no regions visible in the viewer above its configured threshold.</p>}
        </section>}
        <div className="mpr-toolbar"><label className="range-label"><SlidersHorizontal size={14} />Window<input aria-label="MRI window" type="range" min="0.05" max="2" step=".05" value={windowWidth} onChange={e => setWindow(Number(e.target.value))} /></label><label className="range-label">Level<input aria-label="MRI level" type="range" min="0" max="1" step=".01" value={level} onChange={e => setLevel(Number(e.target.value))} /></label><button className={`icon-btn ${crosshair ? 'active' : ''}`} title="Toggle crosshair" onClick={() => setCrosshair(!crosshair)}><Crosshair size={15} /></button><button className="icon-btn" title="Reset MRI view" onClick={resetViewer}><RotateCcw size={15} /></button></div><div className="mpr-grid">{planes.map((p, i) => <SliceView key={p} plane={p} shape={volume.shape} spacing={volume.spacing} cursor={cursor} setCursor={setCursor} crosshair={crosshair} url={urls[i]} />)}</div><div className="viewer-footer"><span>Click or drag to position the shared cursor · scroll to step through slices</span><span className="mono">XYZ {cursor.map(n => n+1).join(' / ')}</span></div></section>
        <div className="reconstruction-row"><VolumeViewer studyId={study.id} sequence={sequence} meta={volume} cursor={cursor} urls={urls} crosshair={crosshair} hasMask={hasMask} /><section className="panel study-details"><div className="panel-title"><FileCheck size={16} /><h2>Study geometry</h2></div><div className="panel-body"><dl className="metadata"><dt>Series</dt><dd>{volume.name}</dd><dt>Source</dt><dd>{volume.format} · {volume.modality}</dd><dt>Source matrix</dt><dd>{volume.source_shape?.join(' × ')}</dd><dt>Source slices</dt><dd>{volume.source_slices}</dd><dt>Voxel spacing</dt><dd>{volume.source_spacing?.map((n: number) => n.toFixed(3)).join(' × ')} {volume.spatial_units}</dd><dt>Viewer matrix</dt><dd>{volume.shape.join(' × ')}</dd><dt>Viewer orientation</dt><dd>RAS / anatomical planes</dd><dt>Series detected</dt><dd>{meta.series_detected}</dd></dl><p className="muted small">{meta.display_note}</p><div className="segmentation-controls"><h3>Segmentation display</h3>{hasMask ? <><div className="button-row">{['mri','mask','overlay'].map(m => <button key={m} className={`btn ${mode === m ? 'active' : ''}`} onClick={() => setMode(m)}>{m.toUpperCase()}</button>)}</div><label className="range-label">Opacity<input aria-label="Mask opacity" type="range" min="0" max="1" step=".05" value={opacity} onChange={e => setOpacity(Number(e.target.value))} /></label></> : <p className="neutral-note">{result?.model?.status === 'INPUT_REQUIRED' ? 'ADDITIONAL INPUTS REQUIRED' : result?.model?.status === 'ERROR' ? 'MODEL ERROR' : 'NO SEGMENTATION OUTPUT'}<br />No mask or tumor surface exists for this study.</p>}</div></div></section></div>
        <section className="panel filmstrip-panel"><div className="panel-title"><h2>Axial filmstrip</h2><span className="muted ml-auto">Generated from uploaded volume</span></div><div className="filmstrip">{(meta.filmstrip || []).map((index: number) => <button key={index} aria-label={`Go to axial slice ${index+1}`} className={cursor[2] === index ? 'selected' : ''} onClick={() => setCursor([cursor[0],cursor[1],index])}><img src={sliceUrl(study.id, sequence, 'axial', index, 'mri', .5, 1, .5)} alt={`Axial thumbnail ${index+1}`} /><span>{index+1}</span></button>)}</div></section>
        <details className="panel explanation"><summary><Info size={15} />How the analysis works</summary><p>Files are validated and DICOM slices ordered by physical position. The server reconstructs a volume using actual pixels, orientation and spacing, then resamples viewing planes into RAS coordinates. Compatible AI models can segment correctly prepared sequences; masks and measurements come only from model outputs. All views share the same voxel cursor.</p></details>
      </div><ResultsPanel study={study} /></div>}
    </div>
  </div>;
};
