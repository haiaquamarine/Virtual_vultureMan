import test from 'node:test';
import assert from 'node:assert/strict';
import { loadRig,three as T } from '../tools/rig-fixture.mjs';
import { createRigAdapter } from '../src/rig-adapter.mjs';
import { createAnimation } from '../src/animation.mjs';
import { createCameras,views } from '../src/cameras.mjs';
import { orientation,initialState,step } from '../src/flight-state.mjs';

function setup() {
  const rig=loadRig(),adapter=createRigAdapter(rig);
  let solves=0;
  const bake=rig.bake;
  rig.bake=name=>{solves++;bake(name);};
  const animation=createAnimation(rig,adapter);
  return {rig,root:adapter.worldRoot,animation,solves:()=>solves};
}

test('automatic poses match cached endpoints, effects freeze and reset without rebaking',()=>{
  const {rig,root,animation,solves}=setup();
  const reference=loadRig(),manual=createRigAdapter(reference);
  for (const [name,h,sweep] of [['ground',0,0],['vtol',5,0],['cruise',7,1],['ground',0,0]]) {
    manual.setPose(name);
    const sample={position:[3,h,2],orientation:orientation(.7),sweep,time:2};
    animation.update(sample);
    assert.deepEqual(root.position.toArray(),sample.position);
    assert.ok(rig.flames.length>0);
    assert.ok(rig.flames.every(f=>f.visible===(h>0)));
    const sizes=rig.flames.map(f=>f.scale.toArray());
    animation.update(sample);
    assert.deepEqual(rig.flames.map(f=>f.scale.toArray()),sizes);
    animation.update({...sample,time:2.1});
    if (h) assert.notDeepEqual(rig.flames.map(f=>f.scale.toArray()),sizes);
    rig.moving.forEach((joint,i)=>{
      const other=reference.moving[i];
      assert.ok(joint.position.distanceTo(other.position)<1e-8,joint.name);
      assert.ok(Math.abs(joint.quaternion.dot(other.quaternion))>1-1e-9,joint.name);
    });
  }
  assert.equal(solves(),3);
});

test('actual visible geometry stays above the floor during unfolding, pitch and descent',()=>{
  const {rig,animation,root}=setup();
  const bounds=new T.Box3();
  for (let i=0;i<=80;i++) {
    const height=(i<=40?i:80-i)/10;
    const sample={position:[8,height,-3],orientation:orientation(i*.05),sweep:i<=40?1:0,time:i/60};
    animation.update(sample);
    assert.deepEqual(root.position.toArray(),sample.position);
    rig.body.traverseVisible(node=>{
      if (!node.isMesh) return;
      const min=bounds.setFromObject(node,true).min.y;
      assert.ok(min>=-1e-6, node.name+' at height '+height+' min '+min);
    });
  }
});

test('a full flight keeps joints continuous and never changes the world transform twice',()=>{
  const {rig,animation,root}=setup();
  let state=initialState();
  animation.update(state);
  const last=rig.moving.map(n=>n.quaternion.clone());
  for(let i=0;i<440;i++) {
    const cmd=i<80?[0,1,0]:i<190?[0,0,1,.4]:i===190?[0,0,0,0,1]:[0,0,0];
    state=step(state,cmd);
    animation.update(state);
    assert.deepEqual(root.position.toArray(),state.position);
    assert.ok(rig.body.getWorldPosition(new T.Vector3()).distanceTo(root.position)<1e-8);
    rig.moving.forEach((joint,k)=>{
      assert.ok(joint.quaternion.angleTo(last[k])<.3,joint.name+' tick '+i);
      last[k].copy(joint.quaternion);
    });
  }
  assert.equal(state.mode,'ground');
  assert.ok(rig.flames.every(e=>!e.visible));
});

test('all cameras keep the same simulation and root, cockpit follows the chest',()=>{
  const {rig,animation,root}=setup();
  const cameras=createCameras(rig,root);
  assert.throws(()=>cameras.select('unknown'));
  for (const h of [0,1,5]) {
    const sample={position:[5,h,2],orientation:orientation(1.1),sweep:1,time:1};
    animation.update(sample);
    const before=JSON.stringify(sample);
    const world=root.matrixWorld.clone();
    for (const name of [...views,'orbit']) {
      cameras.select(name);
      cameras.update();
      assert.ok(rig.camera.position.y>0);
      assert.ok(rig.camera.projectionMatrix.elements.every(Number.isFinite));
      assert.ok(rig.camera.position.toArray().every(Number.isFinite));
      assert.equal(root.visible,name!=='cockpit');
      assert.equal(rig.orbit.enabled,name==='orbit');
      assert.deepEqual(root.matrixWorld,world);
      assert.equal(JSON.stringify(sample),before);
      if (name==='cockpit') {
        const eye=rig.waist.localToWorld(new T.Vector3(0,2.07,.12));
        assert.ok(rig.camera.position.distanceTo(eye)<1e-8);
      }
    }
  }
});

test('batching keeps visible triangle counts and bounds across dynamic poses',async()=>{
  const {batchStatic}=await import('../src/batching.mjs');
  const a=setup(),b=setup();
  const saved=batchStatic(b.rig,b.animation.dynamic);
  assert.ok(saved>0);
  function inspect(body) {
    let triangles=0,meshes=0;
    const bounds=new T.Box3();
    body.traverseVisible(n=>{
      if (!n.isMesh) return;
      meshes++;
      triangles+=(n.geometry.index?.count??n.geometry.attributes.position.count)/3;
      bounds.union(new T.Box3().setFromObject(n,true));
    });
    return {triangles,meshes,bounds};
  }
  for (const [y,sweep] of [[0,0],[.9,0],[6,0],[6,.55],[6,1]]) {
    const sample={position:[-3,y,5],sweep,time:3,orientation:orientation(.4)};
    a.animation.update(sample);
    b.animation.update(sample);
    const before=inspect(a.rig.body),after=inspect(b.rig.body);
    assert.equal(before.meshes-after.meshes,saved);
    assert.equal(before.triangles,after.triangles);
    for(const key of ['min','max']) assert.ok(before.bounds[key].distanceTo(after.bounds[key])<1e-5);
  }
});
