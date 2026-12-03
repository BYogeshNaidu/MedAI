export type Plane = 'axial' | 'coronal' | 'sagittal';
export type Cursor = [number, number, number];
export const planes: Plane[] = ['axial', 'coronal', 'sagittal'];
export const axes: Record<Plane, [number, number, number]> = { axial: [0, 1, 2], coronal: [0, 2, 1], sagittal: [1, 2, 0] };
export function planePosition(plane: Plane, cursor: Cursor, shape: number[]) {
  const [u, v, a] = axes[plane];
  return { x: (cursor[u] + .5) / shape[u], y: 1 - (cursor[v] + .5) / shape[v], index: cursor[a], count: shape[a] };
}
export function cursorAt(plane: Plane, x: number, y: number, cursor: Cursor, shape: number[]): Cursor {
  const next = [...cursor] as Cursor, [u, v] = axes[plane];
  next[u] = Math.max(0, Math.min(shape[u]-1, Math.floor(x * shape[u])));
  next[v] = Math.max(0, Math.min(shape[v]-1, Math.floor((1-y) * shape[v])));
  return next;
}
export function sliceUrl(id: string, sequence: string, plane: Plane, index: number, mode: string, opacity: number, window: number, level: number) {
  return `/api/examinations/${id}/mri/slice?` + new URLSearchParams({ modality: sequence, plane, index: String(index), overlay: String(mode === 'overlay'), mode: mode === 'mask' ? 'mask' : 'mri', opacity: String(opacity), window: String(window), level: String(level) });
}

// The reconstructed viewer uses an axis-aligned RAS grid shared by all sequences.
export function maskReviewCursor(shape: number[], affine: number[][] | undefined, centroid: unknown, markedSlices: number[] = []): Cursor {
  const cursor = shape.map(size => Math.floor(size / 2)) as Cursor;
  if (Array.isArray(centroid) && centroid.length === 3 && centroid.every(Number.isFinite)) {
    for (const axis of [0, 1, 2] as const) {
      const scale = affine?.[axis]?.[axis];
      const offset = affine?.[axis]?.[3];
      if (typeof scale === 'number' && Number.isFinite(scale) && scale > 0 &&
          typeof offset === 'number' && Number.isFinite(offset)) {
        cursor[axis] = Math.max(0, Math.min(shape[axis] - 1, Math.round((centroid[axis] - offset) / scale)));
      }
    }
  }
  const axial = cursor[2];
  cursor[2] = markedSlices.reduce((nearest, slice) => {
    if (!Number.isInteger(slice) || slice < 0 || slice >= shape[2]) return nearest;
    return nearest === undefined || Math.abs(slice - axial) < Math.abs(nearest - axial) ? slice : nearest;
  }, undefined as number | undefined) ?? axial;
  return cursor;
}
