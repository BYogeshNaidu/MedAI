import test from 'node:test';
import assert from 'node:assert/strict';
import { axes, planes, planePosition, cursorAt, maskReviewCursor, sliceUrl } from '../src/modules/mri/geometry.ts';

test('all three planes map a shared voxel cursor to matching image pixels', () => {
  const shape=[64,80,96], cursor=[9,20,35];
  for(const plane of planes) {
    const p=planePosition(plane,cursor,shape);
    assert.deepEqual(cursorAt(plane,p.x,p.y,cursor,shape),cursor);
    assert.equal(p.index,cursor[axes[plane][2]]);
    assert.equal(p.count,shape[axes[plane][2]]);
  }
});
test('axial click changes X/Y, preserving the shared Z coordinate', () => {
  assert.deepEqual(cursorAt('axial',.25,.25,[10,10,17],[100,80,40]),[25,60,17]);
});
test('coronal click changes X/Z, preserving Y', () => {
  assert.deepEqual(cursorAt('coronal',.5,.5,[10,15,5],[100,80,40]),[50,15,20]);
});
test('sagittal clicks clamp to valid volume boundaries', () => {
  assert.deepEqual(cursorAt('sagittal',-1,2,[10,15,5],[100,80,40]),[10,0,0]);
  assert.deepEqual(cursorAt('sagittal',1,0,[10,15,5],[100,80,40]),[10,79,39]);
});
test('slice URLs encode actual sequence, cursor and display controls', () => {
  const url=new URL(sliceUrl('study','t1ce','axial',17,'overlay',.7,1.2,.4),'http://localhost');
  assert.equal(url.searchParams.get('index'),'17');
  assert.equal(url.searchParams.get('modality'),'t1ce');
  assert.equal(url.searchParams.get('overlay'),'true');
  assert.equal(url.searchParams.get('mode'),'mri');
  assert.equal(url.searchParams.get('window'),'1.2');
});

test('MRI mask review positions the cursor in RAS and opens a marked axial slice', () => {
  const affine = [[2,0,0,-10], [0,2,0,-10], [0,0,2,-10]];
  assert.deepEqual(maskReviewCursor([16,20,24], affine, [0,6,10], [7,11,99]), [5,8,11]);
  assert.deepEqual(maskReviewCursor([16,20,24], undefined, null, []), [8,10,12]);
});
