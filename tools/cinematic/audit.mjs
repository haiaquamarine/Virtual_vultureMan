// Read-only C0 measurements. Reuse the pinned M1 fixture and its world-space math.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {loadBaseline} from '../../apps/mechanical/tools/baseline.mjs';
import {bindRig} from '../../apps/mechanical/src/rig-adapter.mjs';
import {targets} from '../../apps/mechanical/src/parameters.mjs';
import {worldBox} from '../../apps/mechanical/src/clearance.mjs';
import {surfaceDistance} from '../../apps/mechanical/src/surface.mjs';
import {registry} from '../../shared/parts.mjs';

function round(n) {
  assert(Number.isFinite(n));
  return Number(n.toFixed(6)) || 0;
}
const axes = [0,1,2];
const triangles = m => (m.geometry.index?.count ?? m.geometry.attributes.position.count) / 3;
const sum = values => values.reduce((a,b) => a+b,0);

function totals(rows, key) {
  const result = {};
  for (const row of rows) {
    const entry = result[key(row)] ??= {meshes:0, triangles:0};
    entry.meshes++;
    entry.triangles += triangles(row.mesh);
  }
  return result;
}

function envelope(rows) {
  assert(rows.length);
  const min = axes.map(i => Math.min(...rows.map(r => r.box.min[i])));
  const max = axes.map(i => Math.max(...rows.map(r => r.box.max[i])));
  const size = axes.map(i => round(max[i]-min[i]));
  return {min:min.map(round), max:max.map(round), size};
}

// Identify the pin on the ankle side of the slide by owner and shape, not child number.
// Compare against the rigid ankle/foot assembly, excluding the sliding rod itself.
function pinCheck(T, rows, side) {
  const ankle = 'leg.' + side + '.ankle.';
  const foot = 'leg.' + side + '.foot.';
  const pins = rows.filter(({id,mesh}) => id.startsWith(ankle+'l1.') &&
    mesh.geometry.parameters?.radiusTop === .049);
  assert.equal(pins.length,1);
  const [pin] = pins;
  const shaft = rows.filter(r => r.id === 'leg.' + side + '.knee.l1.ankle-shaft');
  assert.equal(shaft.length,1);
  const distance = other => surfaceDistance(T,[pin.mesh],[other.mesh]);
  const frame = rows.filter(r => r !== pin && (r.id.startsWith(ankle) || r.id.startsWith(foot)));
  const nearest = frame.map(r => ({id:r.id,gap:round(distance(r))})).sort((a,b) => a.gap-b.gap)[0];
  return {pin:pin.id, shaftGap:round(distance(shaft[0])), nearest};
}

export function audit() {
  const rig = loadBaseline();
  const {groups,inventory,layerCounts} = bindRig(rig);
  const {pairs} = registry(rig);
  const meshes = [...groups].flatMap(([id,group]) => group.map(mesh => ({id,mesh})));
  const poses = {};
  for (const pose of Object.keys(rig.poses)) {
    // Each preset starts from a fresh viewer to avoid cumulative flight translation.
    const sample = loadBaseline();
    const parts = bindRig(sample).groups;
    sample.bake(pose);
    const rows = [...parts].flatMap(([id,ms]) => ms.map(mesh => ({id,mesh,box:worldBox(mesh)})));
    const full = envelope(rows);
    const wingFrame = rows.filter(r => r.id.startsWith('wing.') && r.mesh.userData.layer === 'L0');
    const rightmost = rows.find(r => round(r.box.max[0]) === full.max[0]);
    const spars = wingFrame.filter(r => r.mesh.name === 'WingBox');
    assert.equal(spars.length,6);
    const entry = poses[pose] = {
      full, wingBoxSpan:envelope(spars).size[0],
      wingFrameSpan:envelope(wingFrame).size[0], rightmost:rightmost.id
    };
    if (['spread','ground','boarding'].includes(pose)) {
      entry.anklePins = ['left','right'].map(side => pinCheck(sample.T,rows,side));
    }
    if (pose === 'boarding') {
      const bands = name => rows.filter(r => r.mesh.name === name)
        .map(r => [round(r.box.min[1]),round(r.box.max[1])]).sort((a,b) => a[0]-b[0]);
      entry.stepY = bands('BoardingTread');
      entry.sillY = bands('DoorSill');
      entry.kneeY = bands('KneePad');
    }
  }
  return {
    source:rig.source, units:'m', axes:['+X right','+Y up','+Z forward'],
    totals:{
      joints:inventory.joints.length, auxiliaryFrames:inventory.frames.length,
      explorerGroups:new Set(pairs.map(([,parent]) => parent)).size, studioGroups:groups.size,
      structuralMeshes:meshes.length, triangles:sum(meshes.map(r => triangles(r.mesh))),
      materialInstances:new Set(meshes.map(r => r.mesh.material)).size,
      effects:sum(layerCounts.map(l => l.effects)), detached:sum(layerCounts.map(l => l.spares))
    },
    editableIds:Object.keys(targets).sort(),
    byLayer:totals(meshes,r => r.mesh.userData.layer),
    byGeometry:totals(meshes,r => r.mesh.geometry.type),
    byOwner:totals(meshes,r => r.id.split('.')[0]),
    poses
  };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const data = audit();
  if (process.argv[2] === '--check') {
    const file = new URL('../../docs/cinematic/baseline.json',import.meta.url);
    assert.deepEqual(data,JSON.parse(readFileSync(file,'utf8')));
    console.log('C0: inventory, eight envelopes, step heights and ankle pins match.');
  } else {
    console.log(JSON.stringify(data,null,2));
  }
}
