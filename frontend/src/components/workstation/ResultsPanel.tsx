import React, { useState } from 'react';
import { Brain, FileDown, CheckCircle2, Cpu, Info } from 'lucide-react';
import { Examination } from '../../types';
import { dataService } from '../../services/api';
import { errorText } from '../../hooks/useStudy';
export function Disclaimer() { return <div className="disclaimer"><Info size={14} /><span>AI-generated analysis is intended for educational and research purposes and should not be used as a substitute for evaluation by a qualified healthcare professional.</span></div>; }
export function ReportButton({ study }: { study: Examination }) {
  const [busy, setBusy] = useState(false), [error, setError] = useState(''), [report, setReport] = useState('');
  async function create() { setBusy(true); setError(''); try { const r = await dataService.createReport(study.id); setReport(r.id); } catch (e) { setError(errorText(e)); } finally { setBusy(false); } }
  return <div className="report-action"><button className="btn primary wide" disabled={busy || !['COMPLETED', 'FAILED'].includes(study.status) || study.options.demo_mode || study.options.legacy_import} onClick={create}><FileDown size={16} />{busy ? 'Generating report…' : 'Generate PDF report'}</button>{report && <div className="button-row"><a className="btn wide" href={`/api/reports/${report}/preview`} target="_blank" rel="noreferrer">Open report</a><a className="text-link" href={`/api/reports/${report}/pdf?download=true`}>Download</a></div>}{error && <p className="error-box">{error}</p>}</div>;
}
export function ResultsPanel({ study }: { study: Examination }) {
  const r = study.result, isMRI = study.kind === 'mri', done = !!r?.inference_executed;
  const modelStatus = r?.model?.status || 'NOT_RUN';
  return <aside className="result-column">
    <section className="panel"><div className="panel-title"><Cpu size={16} /><h2>Analysis & results</h2></div><div className="panel-body">
      {isMRI && <div className="status-line"><span>3D reconstruction</span><span className="badge success">AVAILABLE</span></div>}
      <div className={`model-state ${done ? 'ready' : ''}`}>{done ? <CheckCircle2 size={18} /> : <Cpu size={18} />}<div><strong>{done ? 'AI ANALYSIS COMPLETED' : modelStatus === 'INPUT_REQUIRED' ? 'ADDITIONAL INPUTS REQUIRED' : modelStatus === 'ERROR' ? 'MODEL ERROR' : modelStatus === 'NOT_RUN' ? 'AI NOT RUN' : 'MODEL UNAVAILABLE'}</strong><small>{isMRI ? 'Optional tumor segmentation' : 'Assistive image analysis'}</small></div></div>
      <dl className="metadata"><dt>Model</dt><dd>{r?.model?.name || 'Not configured'}</dd><dt>Version</dt><dd>{r?.model?.version || 'Not available'}</dd><dt>Input type</dt><dd>{isMRI ? 'T1 / T1ce / T2 / FLAIR volumes' : study.kind === 'fracture' ? 'Pediatric wrist radiograph' : 'Single chest radiograph'}</dd><dt>Processing time</dt><dd>{study.processing_seconds != null ? `${study.processing_seconds}s` : '—'}</dd><dt>Status</dt><dd>{modelStatus.replace(/_/g, ' ')}</dd></dl>
      {!done && <p className="muted model-reason">{r?.model_error || 'No verified inference output is available for this study.'}</p>}
      {isMRI && <div className="modality-chips">{['t1', 't1ce', 't2', 'flair'].map(m => <span key={m} className={r?.metadata_json?.modalities?.[m] ? 'present' : ''}>{r?.metadata_json?.modalities?.[m] ? '✓' : '−'} {m.toUpperCase()}</span>)}</div>}
    </div></section>
    <section className="panel"><div className="panel-title"><h2>{study.kind === 'chest_xray' ? 'Pathology scores' : 'Findings & measurements'}</h2></div><div className="panel-body">
      {done ? <><div className="prediction-list">{r!.predictions.length ? r!.predictions.map((p, i) => <div className="prediction" key={i}><span>{p.label || p.region}</span><strong>{typeof p.score === 'number' ? `${(p.score * 100).toFixed(1)}%` : typeof p.confidence === 'number' ? `${(p.confidence * 100).toFixed(1)}%` : p.volume_cm3 != null ? `${p.volume_cm3} cm³` : 'Model output'}</strong></div>) : <p className="muted">No regions above the configured threshold. This does not exclude disease.</p>}</div><dl className="metadata">{Object.entries(r!.measurements).filter(([k]) => !k.includes('voxel_count')).map(([k, v]) => <React.Fragment key={k}><dt>{k.replace(/_/g, ' ')}</dt><dd>{Array.isArray(v) ? v.join(' × ') : String(v)}</dd></React.Fragment>)}</dl></> : <div className="empty-result"><Brain size={24} /><h3>No AI findings available</h3><p>{isMRI ? 'A compatible model and its required input sequences are needed for mask overlays and measured tumor volumes.' : 'Predictions, localization and measurements appear only after verified model inference.'}</p></div>}
    </div></section>
    <section className="panel"><div className="panel-title"><Info size={16} /><h2>Conclusion</h2></div><div className="panel-body"><p className="conclusion">{r?.metadata_json?.conclusion || 'No completed analysis is available.'}</p>{!!r?.warnings?.length && <details className="limitations"><summary>Limitations & processing notes ({r.warnings.length})</summary>{r.warnings.map((w, i) => <p key={i}>{w}</p>)}</details>}<Disclaimer /><ReportButton study={study} /></div></section>
  </aside>;
}
