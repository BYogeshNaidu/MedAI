import React, { useState } from 'react';
import { axes, Cursor, cursorAt, Plane, planePosition } from './geometry';
type Props = { plane: Plane; shape: number[]; spacing: number[]; cursor: Cursor; setCursor: (c: Cursor) => void; url: string; crosshair: boolean };
export function SliceView({ plane, shape, spacing, cursor, setCursor, url, crosshair }: Props) {
  const [failed, setFailed] = useState(false), [u, v, a] = axes[plane];
  const point = planePosition(plane, cursor, shape);
  const aspect = shape[u]*spacing[u]/(shape[v]*spacing[v]);
  const labels = plane === 'axial' ? ['A', 'P', 'L', 'R'] : plane === 'coronal' ? ['S', 'I', 'L', 'R'] : ['S', 'I', 'P', 'A'];
  const move = (e: React.PointerEvent<HTMLDivElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    setCursor(cursorAt(plane, (e.clientX-box.left)/box.width, (e.clientY-box.top)/box.height, cursor, shape));
  };
  return <section className={`slice-view ${plane}`} aria-label={`${plane} viewer`}>
    <div className="slice-heading"><strong>{plane}</strong><span>RAS</span></div>
    <div className="slice-stage" onWheel={e => { const next = [...cursor] as Cursor; next[a] = Math.min(shape[a]-1, Math.max(0, cursor[a] + Math.sign(e.deltaY))); setCursor(next); }}>
      <div className="slice-image" style={{ aspectRatio: aspect, width: `min(100%, ${236*aspect}px)`, maxHeight: '236px' }} onPointerDown={e => { e.currentTarget.setPointerCapture(e.pointerId); move(e); }} onPointerMove={e => { if (e.buttons === 1) move(e); }}>
        <img src={url} alt={`${plane} MRI slice ${point.index+1}`} draggable={false} onLoad={() => setFailed(false)} onError={() => setFailed(true)} />
        {crosshair && <div className="crosshairs"><i className="cross-v" style={{ left: `${point.x*100}%` }} /><i className="cross-h" style={{ top: `${point.y*100}%` }} /></div>}
      </div>
      {failed && <div className="slice-error">Slice unavailable</div>}
      <span className="orient top">{labels[0]}</span><span className="orient bottom">{labels[1]}</span><span className="orient left">{labels[2]}</span><span className="orient right">{labels[3]}</span>
    </div>
    <div className="slice-controls"><div className="between"><span>Slice <b data-testid={`${plane}-position`}>{point.index+1}</b> / {point.count}</span><span className="muted">{spacing[a].toFixed(2)} / step</span></div><input aria-label={`${plane} slice`} type="range" min="0" max={point.count-1} value={point.index} onChange={e => { const next = [...cursor] as Cursor; next[a] = Number(e.target.value); setCursor(next); }} /></div>
  </section>;
}
