import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { loadBaseline,three as T } from '../tools/baseline.mjs';
import { buildOffline } from '../tools/build-offline.mjs';
import { createSelection } from '../src/selection.mjs';
import { readJournal,lessons,report } from '../src/explorer-state.mjs';
import { renderGate, createBatches } from '../src/performance.mjs';
import { source,sha256 } from '../src/viewer.mjs';

test('four guided stops target visible parts with valid cameras and stable bounds on replay',()=>{
  const rig={...loadBaseline(),T};
  const selection=createSelection(rig);
  function visit(step) {
    assert.ok(step.text && step.reference);
    assert.ok(rig.get('view').options.some(o=>o.value===step.view));
    rig.selectPose(step.pose);rig.tick();
    rig.visible.forEach((_,i)=>rig.visible[i]=step.layers.includes(i));
    selection.refresh();selection.select(step.id);
    assert.ok(selection.adapter.getMeshes(step.id).every(m=>m.visible));
    rig.get('view').value=step.view;rig.frame();
    return selection.adapter.getWorldBounds(step.id);
  }
  assert.equal(lessons.length,4);
  const initial=lessons.map(visit);
  assert.deepEqual(lessons.map(visit),initial);
});

test('journal filters malformed planes and IDs and preserves Vietnamese plain text',()=>{
  const note='Cổ chân · <i>ghi chú</i>';
  const section={axis:'Y',offset:3.125,reverse:true};
  const saved=JSON.stringify({notes:{'leg.right.ankle.l1':note,bad:'bad'},sections:[
    section,null,{...section,axis:'W'},{...section,offset:null},{...section,reverse:1}]});
  assert.deepEqual(readJournal(saved),{notes:{'leg.right.ankle.l1':note},sections:[section]});
  assert.deepEqual(readJournal(null),{notes:{},sections:[]});
  assert.throws(()=>readJournal('{'),SyntaxError);
});

test('report freezes source, coordinates, view state, offsets, notes and measurement context',()=>{
  const rig={...loadBaseline(),T,pose:'spread'};
  const selection=createSelection(rig),id='body.waist.l0';
  selection.select(id);selection.isolate();
  const journal=readJournal();journal.notes[id]='Khung';
  const sample={coords:[[0,0,0],[3,4,0]],ids:[id,id],result:{unit:'m',delta:[3,4,0],distance:5}};
  const data=report({rig,selection,frame:20,display:{amount:1,scope:'wing'},sample,journal,
    section:{axis:'Z',offset:1,reverse:false},lesson:null});
  selection.reset();delete journal.notes[id];
  assert.equal(data.source.sha256,sha256);
  assert.equal(data.coordinates.unit,'m');
  assert.equal(data.notes[id],'Khung');
  assert.equal(data.isolated,id);
  assert.equal(data.selection.size.length,3);
  assert.equal(data.layers.length,4);
  assert.equal(data.measurement.result.distance,5);
  assert.equal(data.display.scope,'wing');
  assert.equal(data.frame,20);
  assert.equal(data.pose,'spread');
  assert.equal(data.section.offset,1);
});

test('static frames skip redundant draws, input, animation and cockpit refresh remain visible',()=>{
  const gate=renderGate();
  assert.ok(gate.draw(0,false,false));
  assert.ok(!gate.draw(1000,false,false));
  gate.invalidate();
  assert.ok(gate.draw(1010,false,false));
  assert.ok(gate.draw(1020,true,false));
  assert.ok(gate.draw(1030,false,false));
  assert.ok(!gate.draw(1179,false,true));
  assert.ok(gate.draw(1180,false,true));
});

test('selection reuses overlay meshes while borrowing the correct geometry',()=>{
  const rig={...loadBaseline(),T},s=createSelection(rig);
  s.select('body.waist.l2');
  const group=rig.scene.children.at(-1),pool=new Set(group.children);
  for (const id of ['head.tilt.l2','leg.right.ankle.l1','body.waist.l2']) {
    s.select(id);
    const meshes=s.adapter.getMeshes(id);
    group.children.forEach((overlay,i)=>{
      assert.ok(pool.has(overlay));
      assert.equal(overlay.geometry,meshes[i].geometry);
    });
  }
});

test('standalone is reproducible, includes the pinned viewer and resolves all modules locally',async()=>{
  const html=await buildOffline();
  const saved=readFileSync(new URL('../vulture-explorer.html',import.meta.url),'utf8').replaceAll('\r\n','\n');
  assert.ok(saved===html,'Run node apps/explorer/tools/build-offline.mjs');
  const embedded=html.match(/id="offline-viewer">([^<]+)</)[1];
  assert.ok(Buffer.from(embedded,'base64').toString('utf8')===
    readFileSync(new URL('../../../'+source,import.meta.url),'utf8').replaceAll('\r\n','\n'));
  const {imports}=JSON.parse(html.match(/type="importmap">([^<]+)</)[1]);
  assert.ok(imports['explorer/app.mjs']);
  for (const url of Object.values(imports)) {
    assert.ok(url.startsWith('data:text/javascript;base64,'));
    const code=Buffer.from(url.split(',')[1],'base64').toString();
    for (const [,dep] of code.matchAll(/^import .* from ['"](.+)['"];/gm)) assert.ok(imports[dep],dep);
  }
});

test('instancing preserves world transforms and restores visibility even after render errors',()=>{
  const rig={...loadBaseline(),T};
  const selection=createSelection(rig);
  const draw=createBatches(rig);
  const batches=rig.scene.children.filter(m=>m.isInstancedMesh);
  assert.ok(batches.length>0);
  const sources=rig.layerMeshes.flat();
  const batch=batches.find(m=>sources.filter(o=>o.geometry===m.geometry&&o.material===m.material).length>20);
  const matching=sources.filter(o=>o.geometry===batch.geometry&&o.material===batch.material);
  const layer=Number(matching[0].userData.layer[1]);
  matching[0].visible=false;
  const enabled=sources.map(o=>o.visible);
  const expected=matching.filter(m=>m.visible && selection.adapter.getPartId(m));
  draw(()=>{
    assert.equal(batch.count,expected.length);
    assert.ok(batch.visible);
    for (const [i,m] of expected.entries()) {
      assert.ok(!m.visible);
      const matrix=new T.Matrix4();
      batch.getMatrixAt(i,matrix);
      assert.deepEqual(matrix.elements,m.matrixWorld.elements.map(Math.fround));
    }
    const saved=batches.reduce((sum,m)=>sum+Math.max(0,m.count-1),0);
    assert.ok(saved>=200);
  });
  assert.throws(()=>draw(()=>{throw Error('draw failed');}),/draw failed/);
  assert.deepEqual(sources.map(o=>o.visible),enabled);
  assert.ok(batches.every(m=>!m.visible));
  selection.setLayerVisibility(layer,true,.35);
  draw(()=>{
    assert.ok(!batch.visible);
    assert.ok(expected.every(m=>m.visible));
  });
});
