import test from 'node:test';
import assert from 'node:assert/strict';
import { loadBaseline,loadRig,three as T } from '../tools/rig-fixture.mjs';
import { createRigAdapter,POSES } from '../src/rig-adapter.mjs';
import { initialState,advance } from '../src/flight-state.mjs';
import { createClock } from '../src/clock.mjs';
import { viewerSource } from '../src/viewer.mjs';

function local(body) {
  const transforms=[];
  body.traverse(obj=>{
    obj.updateMatrix();
    transforms.push([obj.name,...obj.matrix.elements]);
  });
  return transforms;
}

test('pinned viewer rejects an unreviewed source before module execution',async()=>{
  await assert.rejects(viewerSource('function start(T) {}'),/Viewer/);
});

test('real rig matches all local transforms of the baseline in five poses',()=>{
  const original=loadBaseline(),rig=loadRig(),adapter=createRigAdapter(rig);
  assert.equal(rig.moving.length,100);
  for (const pose of POSES) {
    original.selectPose(pose);original.tick();
    adapter.setPose(pose);
    const expected=local(original.body),actual=local(rig.body);
    if (pose==='cruise'||pose==='vtol') {
      assert.deepEqual(original.body.position.toArray(),pose==='cruise'?[0,5,-4.5]:[0,2.5,0]);
      // 12..14 in Matrix4 after the leading name.
      expected[0].splice(13,3,0,0,0);
    }
    assert.equal(actual.length,expected.length);
    actual.forEach(([name,...nums],i)=>{
      assert.equal(name,expected[i][0]);
      assert.ok(nums.every((n,k)=>Math.abs(n-expected[i][k+1])<1e-9),pose+' '+name+' '+i);
    });
    assert.ok(rig.moving.every(node=>Math.abs(node.quaternion.length()-1)<1e-9));
  }
});

test('one metre per unit, world displacement applied exactly once, even when reposing',()=>{
  const rig=loadRig(),a=createRigAdapter(rig),home=initialState();
  const flight=advance(home,[1,1,-1],120);
  const delta=new T.Vector3().fromArray(flight.position);
  for (const pose of [...POSES,...POSES.slice().reverse()]) {
    const before=a.worldRoot.position.toArray();
    a.setPose(pose);
    assert.deepEqual(a.worldRoot.position.toArray(),before);
    a.apply(home);
    const base=rig.moving.map(node=>node.getWorldPosition(new T.Vector3()));
    const rest=local(rig.body);
    for (let i=0;i<50;i++) a.apply(flight);
    assert.deepEqual(a.worldRoot.scale.toArray(),[1,1,1]);
    assert.deepEqual(local(rig.body),rest);
    rig.moving.forEach((node,i)=>{
      const offset=node.getWorldPosition(new T.Vector3()).sub(base[i]);
      assert.ok(offset.distanceTo(delta)<1e-9);
    });
    if (pose==='vtol'||pose==='cruise') {
      assert.deepEqual(rig.body.getWorldPosition(new T.Vector3()).toArray(),flight.position);
    }
  }
  a.reset();a.reset();
  assert.equal(a.pose,'spread');
  assert.deepEqual(a.worldRoot.position.toArray(),home.position);
  assert.deepEqual(a.worldRoot.quaternion.toArray(),home.orientation);
});

test('reject bad transforms atomically and keep world orientation independent of joints',()=>{
  const rig=loadRig(),adapter=createRigAdapter(rig);
  const sample={position:[4,7,1],orientation:[0,Math.SQRT1_2,0,Math.SQRT1_2]};
  adapter.apply(sample);
  const rest=local(rig.body);
  const before=adapter.worldRoot.matrixWorld.clone();
  assert.throws(()=>adapter.setPose('invalid'));
  for (const orientation of [[0,0,0,0],[0,1,0,1],[NaN,0,0,1],[0,0,0,'1'],[,,,1],null]) {
    assert.throws(()=>adapter.apply({position:[0,0,0],orientation}));
  }
  assert.throws(()=>adapter.apply({...sample,position:[1,-1,2]}));
  assert.throws(()=>adapter.apply({...sample,position:[NaN,0,1]}));
  assert.deepEqual(adapter.worldRoot.matrixWorld,before);
  assert.deepEqual(local(rig.body),rest);
  adapter.setPose('boarding');
  assert.deepEqual(adapter.worldRoot.matrixWorld,before);
});

test('render cadence does not change the rig trajectory at common sample times',()=>{
  const adapter=createRigAdapter(loadRig());
  const traces=[];
  for (const hz of [30,60,120]) {
    const c=createClock(tick=>tick<30?[0,1,0]:[1,0,1]);
    adapter.reset();
    adapter.setPose('cruise');
    const trace=[];
    let pump=0;
    for (let i=0;i<=hz;i++) {
      const now=i*1000/hz;
      while (pump<=now) {c.advance(pump);pump+=10;}
      const before=c.state;
      adapter.apply(c.sample(now));
      assert.equal(c.state,before);
      if (i%(hz/30)===0) trace.push(adapter.worldRoot.position.toArray());
    }
    assert.equal(c.state.tick,60);
    assert.ok(trace.at(-1).every(n=>n>0));
    traces.push(trace);
  }
  assert.deepEqual(traces[0],traces[1]);
  assert.deepEqual(traces[0],traces[2]);
});
