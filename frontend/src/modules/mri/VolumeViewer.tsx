import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RotateCcw, ZoomIn, ZoomOut, Maximize2, Move, RotateCw, Box } from 'lucide-react';
import { axes, Cursor, planes } from './geometry';

type Props = { studyId: string; sequence: string; meta: any; cursor: Cursor; urls: string[]; crosshair: boolean; hasMask: boolean };
export function VolumeViewer({ studyId, sequence, meta, cursor, urls, crosshair, hasMask }: Props) {
  const mount = useRef<HTMLDivElement>(null), panel = useRef<HTMLElement>(null), scene = useRef<any>(null);
  const [error, setError] = useState(''), [opacity, setOpacity] = useState(100), [pan, setPan] = useState(false), [showMRI, setShowMRI] = useState(true), [showMask, setShowMask] = useState(true);
  useEffect(() => {
    if (!mount.current) return;
    setError('');
    const host = mount.current, world = new THREE.Scene(); world.background = new THREE.Color('#020911');
    let renderer: THREE.WebGLRenderer;
    try { renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true }); }
    catch { setError('WebGL is unavailable in this browser. The three-plane viewer remains available.'); return; }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2)); host.appendChild(renderer.domElement);
    renderer.domElement.setAttribute('aria-label', 'Interactive 3D MRI volume'); renderer.domElement.tabIndex = 0;
    const shape = meta.shape as number[], spacing = meta.spacing as number[], affine = meta.affine as number[][];
    const origin = new THREE.Vector3(affine[0][3], affine[1][3], affine[2][3]);
    const dims = new THREE.Vector3(...shape.map((n, i) => n*spacing[i]) as [number, number, number]);
    const center = new THREE.Vector3(...shape.map((n, i) => (n-1)*spacing[i]/2) as [number, number, number]).add(origin);
    const distance = dims.length()*1.3;
    const camera = new THREE.PerspectiveCamera(42, 1, .01, distance*20); camera.up.set(0, 0, 1); camera.position.set(distance*.8, -distance, distance*.7);
    const controls = new OrbitControls(camera, renderer.domElement); controls.enableDamping = true; controls.minDistance = distance*.1; controls.maxDistance = distance*5; controls.saveState();
    const wire = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(dims.x, dims.y, dims.z)), new THREE.LineBasicMaterial({ color: '#23445d', transparent: true, opacity: .6 })); world.add(wire);
    const slices = planes.map(() => { const m = new THREE.Mesh(new THREE.BufferGeometry(), new THREE.MeshBasicMaterial({ side: THREE.DoubleSide, transparent: true })); world.add(m); return m; });
    const lines = [0, 1, 2].map(i => { const line = new THREE.Line(new THREE.BufferGeometry(), new THREE.LineBasicMaterial({ color: ['#2ed5cc', '#5da9ff', '#c9a5ff'][i], depthTest: false, transparent: true, opacity: .65 })); line.renderOrder = 3; world.add(line); return line; });
    const maskGroup = new THREE.Group(); world.add(maskGroup);
    world.add(new THREE.AmbientLight('#ffffff', 1.7)); const light = new THREE.DirectionalLight('#ffffff', 2); light.position.set(1, 1, 2); world.add(light);
    const state = { world, renderer, camera, controls, slices, lines, center, origin, shape, spacing, distance, maskGroup, alive: true }; scene.current = state;
    const resize = () => { if (!host.clientWidth || !host.clientHeight) return; camera.aspect = host.clientWidth/host.clientHeight; camera.updateProjectionMatrix(); renderer.setSize(host.clientWidth, host.clientHeight); };
    const observer = new ResizeObserver(resize); observer.observe(host); resize();
    let frame = 0;
    const draw = () => { frame = requestAnimationFrame(draw); controls.update(); renderer.render(world, camera); };
    draw();
    if (hasMask) fetch(`/api/examinations/${studyId}/assets/meshes`).then(r => { if (!r.ok) throw new Error('Mask surface unavailable'); return r.json(); }).then(data => {
      if (!state.alive) return;
      for (const entry of data.meshes) {
        const geometry = new THREE.BufferGeometry();
        geometry.setAttribute('position', new THREE.Float32BufferAttribute(entry.vertices.flat(), 3));
        geometry.setIndex(entry.faces.flat()); geometry.translate(-center.x, -center.y, -center.z); geometry.computeVertexNormals();
        maskGroup.add(new THREE.Mesh(geometry, new THREE.MeshStandardMaterial({ color: entry.color, roughness: .75, side: THREE.DoubleSide })));
      }
    }).catch(e => { if (state.alive) setError(e.message); });
    return () => { state.alive = false; cancelAnimationFrame(frame); observer.disconnect(); controls.dispose(); world.traverse((obj: any) => { obj.geometry?.dispose(); if (obj.material) { obj.material.map?.dispose(); obj.material.dispose(); } }); renderer.dispose(); host.removeChild(renderer.domElement); scene.current = null; };
  }, [studyId, sequence, hasMask]);
  useEffect(() => {
    const s = scene.current; if (!s) return;
    const position = cursor.map((v, i) => v*s.spacing[i] + s.origin.getComponent(i) - s.center.getComponent(i));
    planes.forEach((plane, i) => {
      const [u, v, a] = axes[plane], low = s.shape.map((n: number, k: number) => -n*s.spacing[k]/2), high = low.map((n: number) => -n);
      const corners = [[low[u], low[v]], [high[u], low[v]], [high[u], high[v]], [low[u], high[v]]].flatMap(([x, y]) => { const xyz = [...position]; xyz[u] = x; xyz[v] = y; xyz[a] = position[a]; return xyz; });
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(corners, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute([0,0,1,0,1,1,0,1], 2)); g.setIndex([0,1,2,0,2,3]);
      s.slices[i].geometry.dispose(); s.slices[i].geometry = g;
    });
    s.lines.forEach((line: THREE.Line, i: number) => { const a = [...position], b = [...position]; a[i] = -s.shape[i]*s.spacing[i]/2; b[i] = -a[i]; const geometry = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(...a as [number,number,number]), new THREE.Vector3(...b as [number,number,number])]); line.geometry.dispose(); line.geometry = geometry; line.visible = crosshair; });
  }, [cursor, meta, sequence, crosshair]);
  useEffect(() => {
    const s = scene.current; if (!s) return;
    let cancelled = false;
    const timer = setTimeout(() => urls.forEach((url, i) => new THREE.TextureLoader().load(url, texture => {
      if (cancelled || !s.alive) { texture.dispose(); return; }
      texture.colorSpace = THREE.SRGBColorSpace; s.slices[i].material.map?.dispose(); s.slices[i].material.map = texture; s.slices[i].material.needsUpdate = true;
    }, undefined, () => { if (!cancelled) setError('A 3D slice texture could not be loaded'); })), 60);
    return () => { cancelled = true; clearTimeout(timer); };
  }, [urls.join('|'), sequence]);
  useEffect(() => { const s = scene.current; if (!s) return; s.slices.forEach((m: THREE.Mesh) => { m.visible = showMRI; (m.material as THREE.MeshBasicMaterial).opacity = opacity/100; }); s.maskGroup.visible = showMask; s.controls.mouseButtons.LEFT = pan ? THREE.MOUSE.PAN : THREE.MOUSE.ROTATE; }, [opacity, pan, showMRI, showMask, sequence]);
  const zoom = (factor: number) => { const s = scene.current; if (s) { s.camera.position.sub(s.controls.target).multiplyScalar(factor).add(s.controls.target); s.controls.update(); } };
  const rotate = () => { const s = scene.current; if (s) { s.camera.position.sub(s.controls.target).applyAxisAngle(new THREE.Vector3(0,0,1), Math.PI/8).add(s.controls.target); s.controls.update(); } };
  return <section className="panel volume-panel" ref={panel}><div className="panel-title"><Box size={16} /><h2>Interactive 3D reconstruction</h2><span className="muted ml-auto">Orthogonal volume slices</span></div><div className="volume-stage" ref={mount}>{error && <p className="viewer-error">{error}</p>}<span className="volume-caption">{meta.spatial_units === 'mm' ? 'Patient space · mm' : 'Spatial unit unspecified'}<br />R → right · A → anterior · S → superior</span></div><div className="volume-toolbar"><div className="button-row"><button className={`icon-btn ${pan ? 'active' : ''}`} title="Toggle pan mode" onClick={() => setPan(!pan)}><Move size={16} /></button><button className="icon-btn" title="Rotate 3D view" onClick={rotate}><RotateCw size={16} /></button><button className="icon-btn" title="Zoom in 3D" onClick={() => zoom(.8)}><ZoomIn size={16} /></button><button className="icon-btn" title="Zoom out 3D" onClick={() => zoom(1.25)}><ZoomOut size={16} /></button><button className="icon-btn" title="Reset 3D camera" onClick={() => scene.current?.controls.reset()}><RotateCcw size={16} /></button><button className="icon-btn" title="Fullscreen 3D" onClick={() => { if (document.fullscreenElement) document.exitFullscreen(); else panel.current?.requestFullscreen().catch(() => setError('Fullscreen is unavailable')); }}><Maximize2 size={16} /></button></div><span className="muted">Drag to {pan ? 'pan' : 'rotate'} · scroll to zoom · right-drag to pan</span></div><div className="volume-controls"><label className="check-row"><input type="checkbox" checked={showMRI} onChange={e => setShowMRI(e.target.checked)} />MRI planes</label>{hasMask && <label className="check-row"><input type="checkbox" checked={showMask} onChange={e => setShowMask(e.target.checked)} />3D mask</label>}<label className="range-label">Opacity<input type="range" aria-label="3D opacity" min="10" max="100" value={opacity} onChange={e => setOpacity(Number(e.target.value))} /><span>{opacity}%</span></label></div></section>;
}
