import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync, readdirSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {audit} from './audit.mjs';

const read = name => readFileSync(new URL(name,import.meta.url),'utf8');
const dir = new URL('../../docs/cinematic/reference/',import.meta.url);
const views = JSON.parse(read('views.json'));
const measured = audit();

test('C0: reproduce the snapshot from the pinned Mk.II viewer', () => {
  assert.deepEqual(measured, JSON.parse(read('../../docs/cinematic/baseline.json')));
});

test('C0: layer, owner and geometry partitions conserve structural totals', () => {
  for (const table of [measured.byLayer,measured.byOwner,measured.byGeometry]) {
    const total = k => Object.values(table).reduce((sum,row) => sum + row[k],0);
    assert.equal(total('meshes'),882);
    assert.equal(total('triangles'),44858);
  }
  assert.equal(measured.totals.studioGroups,451);
  assert.equal(measured.totals.explorerGroups,251);
  assert.equal(new Set(measured.editableIds).size,7);
});

test('C0: distinguish main wing boxes, frame and complete envelope', () => {
  assert.equal(Object.keys(measured.poses).length,8);
  for (const pose of Object.values(measured.poses)) {
    assert(pose.wingBoxSpan > 0 && pose.wingBoxSpan <= pose.wingFrameSpan);
    assert(pose.wingFrameSpan <= pose.full.size[0]);
    for (const [i,size] of pose.full.size.entries()) {
      assert(size > 0);
      assert(Math.abs(size - (pose.full.max[i] - pose.full.min[i])) < 0.000002);
    }
  }
  assert.equal(measured.poses.spread.full.size[0],19.842833);
  assert.equal(measured.poses.ground.full.size[0],8.275373);
});

test('C0: pin-to-rod contact and the observed gap are separate measurements', () => {
  for (const pose of ['spread','ground','boarding']) {
    const pins = measured.poses[pose].anklePins;
    assert.equal(pins.length,2);
    for (const [i,side] of ['left','right'].entries()) {
      assert.equal(pins[i].shaftGap,0);
      assert.equal(pins[i].nearest.id,'leg.' + side + '.ankle.l0.unnamed-buffer-geometry');
      assert.equal(pins[i].nearest.gap,0.038012);
    }
  }
});

test('C0: boarding knee contacts and two separate tread height intervals', () => {
  const {stepY,sillY,kneeY} = measured.poses.boarding;
  assert.deepEqual(kneeY.map(y => y[0]),[0,0]);
  assert.equal(stepY.length,2);
  assert.equal(stepY[0][0],1.624538);
  assert(stepY[0][1] < stepY[1][0] && stepY[1][1] < sillY[0][0]);
});

test('C0: references cover every preset and are linked and unaltered', () => {
  const names = Object.entries(views).flatMap(([pose,list]) =>
    list.map(view => pose + '-' + view + '.jpg')).sort();
  assert.deepEqual(Object.keys(views).sort(),Object.keys(measured.poses).sort());
  assert.equal(new Set(Object.values(views).flat()).size,11);
  assert.equal(new Set(names).size,20);
  assert.deepEqual(readdirSync(dir).filter(f => f.endsWith('.jpg')).sort(),names);
  const gallery = readFileSync(new URL('README.md',dir),'utf8');
  const manifest = readFileSync(new URL('SHA256SUMS',dir),'utf8').replaceAll('\r\n','\n');
  const lines = names.map(name => {
    assert(gallery.includes('(' + name + ')'),name);
    const image = readFileSync(new URL(name,dir));
    assert.equal(image.readUInt16BE(0),0xffd8);
    assert.equal(image.readUInt16BE(image.length-2),0xffd9);
    return createHash('sha256').update(image).digest('hex') + '  ' + name;
  });
  assert.equal(manifest,lines.join('\n') + '\n');
});
