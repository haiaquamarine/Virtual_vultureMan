import test from 'node:test';
import assert from 'node:assert/strict';
import { loadBaseline, three as T } from '../tools/baseline.mjs';
import { createRigAdapter } from '../src/rig-adapter.mjs';
import { assemblyAt, createExplode } from '../src/explode.mjs';

test('assembly follows spec 6.2 in both directions, with a final hold',()=>{
  for (const [t,scope,amount,view,layers] of [
    [0,'L0',0,'front',['L0']],[.22,'L1',.8,'rear',['L0','L1']],
    [.48,'L3',.8,'cockpit',['L0','L1','L3']],[.72,'L2',.9,'front',['L0','L1','L3','L2']]
  ].reverse()) {
    const sample=assemblyAt(t);
    assert.deepEqual([sample.layer,sample.amount,sample.view,sample.layers],[scope,amount,view,layers]);
  }
  assert.equal(assemblyAt(.94).amount,0);
  assert.equal(assemblyAt(1).amount,0);
  assert.throws(()=>assemblyAt(-1));
  assert.throws(()=>assemblyAt(NaN));
});

test('100 cycles restore all local and world transforms exactly and leave keyframes clean',()=>{
  const rig=loadBaseline(),adapter=createRigAdapter(rig.body),ex=createExplode(T);
  function snapshot() {
    rig.body.updateMatrixWorld(true);
    return rig.layerMeshes.flat().map(m=>[...m.position.toArray(),...m.matrixWorld.elements]);
  }
  const original=snapshot(),key=rig.capture();
  const wing=adapter.getMeshes('wing.right.outer.l2')[0];
  const base=wing.position.clone();
  for (let i=0;i<100;i++) {
    ex.apply(adapter,1);
    assert.deepEqual(wing.position,base.clone().add(new T.Vector3(1,1,0)));
    ex.apply(adapter,.8,'L3');
    assert.deepEqual(wing.position,base);
    ex.apply(adapter,1,'wing');
    assert.deepEqual(rig.capture(),key);
    ex.apply(adapter,0);
  }
  assert.deepEqual(snapshot(),original);
});

test('a moving rig and a replacement pod acquire fresh bases, without displacing L0',()=>{
  const rig=loadBaseline(),ex=createExplode(T);
  let adapter=createRigAdapter(rig.body);
  for (const pose of Object.keys(rig.poses)) {
    ex.restore();
    rig.selectPose(pose);rig.tick();
    const bases=rig.layerMeshes.flat().map(m=>m.position.clone());
    ex.apply(adapter,.65);
    for(const [i,m] of rig.layerMeshes[0].entries()) assert.deepEqual(m.position,bases[i]);
    ex.restore();
    assert.deepEqual(rig.layerMeshes.flat().map(m=>m.position),bases);
  }
  rig.get('replace').onclick();rig.tick();
  adapter=createRigAdapter(rig.body);
  const pod=adapter.getMeshes('arm.right.pod-b.l2')[0],original=pod.position.clone();
  ex.apply(adapter,1,'arm');
  assert.ok(pod.position.distanceTo(original)>1);
  ex.restore();
  assert.deepEqual(pod.position,original);
});
