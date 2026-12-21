import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { three as T, loadBaseline } from '../tools/baseline.mjs';
import { createRigAdapter } from '../src/rig-adapter.mjs';
import { inventory, nodeTable } from '../tools/inventory.mjs';
import { validateCatalog } from '../src/inspection.mjs';

test('pinned spread snapshot covers each attached non-effect mesh exactly once',()=>{
  const rig=loadBaseline();
  const adapter=createRigAdapter(rig.body);
  const report=inventory(rig,adapter);
  const {audit,parts,nodes}=report;
  assert.equal(report.schemaVersion,1);
  assert.equal(report.pose,'spread');
  assert.equal(audit.moving,100);
  assert.equal(nodes.length,102);
  assert.deepEqual(audit.transformOnly,['wing.left.shoulder','wing.right.shoulder']);
  assert.equal(new Set(nodes.map(n=>n.id)).size,nodes.length);
  assert.equal(audit.registered,974);
  assert.equal(audit.detached,10);
  assert.equal(audit.unregistered,0);
  assert.equal(audit.total,964);
  assert.equal(audit.effects,82);
  assert.equal(audit.mapped,882);
  assert.equal(audit.mappedParts,251);
  assert.equal(audit.unmappedParts,0);
  assert.deepEqual(audit.unmapped,[]);
  assert.deepEqual(audit.unknownNodes,[]);
  assert.ok(validateCatalog(parts));
  assert.deepEqual(audit.layers.map(l=>[l.parts,l.meshes]),[[87,150],[63,175],[99,541],[2,16]]);
  assert.equal(nodeTable(report),readFileSync(new URL('../../../docs/E1_NODES.csv',import.meta.url),'utf8').replaceAll('\r\n','\n'));
  const meshes=new Set();
  for (const part of parts) {
    const members=adapter.getMeshes(part.id);
    assert.equal(part.meshCount,members.length);
    for (const mesh of members) {
      assert.ok(!meshes.has(mesh));
      meshes.add(mesh);
      assert.equal(adapter.getPartId(mesh),part.id);
      assert.equal(mesh.userData.layer,part.layer);
      assert.ok(!mesh.userData.plume);
    }
  }
  rig.body.traverse(mesh=>{
    if (mesh.isMesh) assert.equal(meshes.has(mesh),!mesh.userData.plume);
  });
  for (const {spare} of rig.pods) spare.traverse(obj=>assert.equal(adapter.getPartId(obj),null));
});

test('names survive fresh UUIDs, reordered siblings, fractional stations and anonymous pivots',()=>{
  const rig=loadBaseline();
  const first=createRigAdapter(rig.body);
  const other=loadBaseline();
  other.body.traverse(node=>node.children.reverse());
  const second=createRigAdapter(other.body);
  assert.notEqual(rig.body.uuid,other.body.uuid);
  assert.deepEqual(second.listParts(),first.listParts());
  assert.deepEqual(second.listNodes(),first.listNodes());
  assert.equal(first.getMeshes('wing.left.jet.s9p2.l2').length,6);
  assert.equal(first.getMeshes('wing.right.jet.s9p8.l0').length,1);
  assert.equal(first.getMeshes('arm.left.forearm.l2')[0].name,'ForearmArmor');
  const nodes=first.listNodes();
  assert.equal(nodes.filter(n=>n.name.startsWith('WingJet')).length,32);
  assert.equal(nodes.filter(n=>n.name.startsWith('WingCovert')).length,24);
  assert.equal(nodes.filter(n=>n.name.startsWith('TailFeather')).length,9);
  assert.deepEqual(nodes.find(n=>n.name==='HeadTilt').world,[0,7.553,.22]);
  assert.deepEqual(nodes.find(n=>n.name==='TailRoot').anchor,[0,4.22,-.62]);
});

test('fresh bounds include parent transforms and ignore display visibility',()=>{
  const root=new T.Group();
  root.name='BodyPivot';root.userData.anchor=[0,0,0];root.position.set(1,2,3);
  const box=new T.Mesh(new T.BoxGeometry(2,4,6));
  box.userData.layer='L0';box.position.set(1,0,0);root.add(box);
  const a=createRigAdapter(root);
  assert.deepEqual(a.getWorldBounds('body.root.l0'),{min:[1,0,0],max:[3,4,6],unit:'m'});
  root.visible=false;root.scale.set(2,1,1);root.position.x=3;box.visible=false;
  assert.deepEqual(a.getWorldBounds('body.root.l0'),{min:[3,0,0],max:[7,4,6],unit:'m'});
  a.getMeshes('body.root.l0').pop();
  assert.equal(a.getMeshes('body.root.l0').length,1);
  assert.throws(()=>a.getMeshes('unknown'),RangeError);
  box.position.x=NaN;
  assert.throws(()=>a.getWorldBounds('body.root.l0'),/XYZ/);
});

test('fail on duplicate pivots and report unmapped meshes instead of masking them',()=>{
  const root=new T.Group();root.name='BodyPivot';
  const unknown=new T.Group();unknown.name='NewFamily';root.add(unknown);
  const mesh=new T.Mesh();mesh.userData.layer='L1';unknown.add(mesh);
  root.add(new T.Mesh());
  const a=createRigAdapter(root);
  assert.deepEqual(a.audit().unknownNodes,['NewFamily']);
  assert.deepEqual(a.audit().unmapped.map(m=>m.reason),['unknown-node','invalid-layer']);
  assert.equal(a.audit().unmappedParts,2);
  assert.equal(a.getPartId(mesh),null);
  const duplicate=new T.Group();duplicate.name='BodyPivot';root.add(duplicate);
  assert.throws(()=>createRigAdapter(root),/Duplicate node id/);
  assert.throws(()=>createRigAdapter(new T.Scene()),/BodyPivot/);
});

test('reindexing after a topology change excludes the detached variant',()=>{
  const rig=loadBaseline();
  const initial=createRigAdapter(rig.body);
  const old=initial.getMeshes('arm.right.pod-a.l2')[0];
  rig.get('replace').onclick();rig.tick();
  const updated=createRigAdapter(rig.body);
  assert.equal(updated.getPartId(old),null);
  assert.equal(updated.getMeshes('arm.right.pod-b.l2').length,5);
  assert.equal(updated.audit().mapped,882);
});

function state(rig) {
  const rows=[];
  rig.body.traverse(obj=>rows.push([obj.name,obj.visible,...obj.position.toArray(),
    ...obj.quaternion.toArray(),...obj.scale.toArray(),obj.material?.opacity]));
  return {rows,pose:rig.capture(),camera:rig.camera.position.toArray(),
    target:rig.orbit.target.toArray(),mode:rig.get('view').value,
    visible:[...rig.visible],alpha:[...rig.alpha]};
}

test('read-only inventory across 8 poses, 11 camera presets, 4 layers and keyframes',()=>{
  const rig=loadBaseline(),adapter=createRigAdapter(rig.body);
  const poses=rig.get('pose').options.map(o=>o.value);
  const views=rig.get('view').options.map(o=>o.value);
  assert.equal(poses.length,8);
  assert.equal(views.length,11);
  assert.equal([...rig.jointGroups.values()].reduce((s,p)=>s+p.entries.length,0),70);
  const keys=[];
  const original=adapter.listParts();
  for (const pose of poses) {
    rig.selectPose(pose);rig.tick();
    assert.equal(rig.capture().pose,pose);
    keys.push(rig.capture());
    const saved=state(rig);
    const report=inventory(rig,adapter);
    assert.deepEqual(state(rig),saved);
    assert.deepEqual(createRigAdapter(rig.body).listParts(),original);
    assert.equal(report.parts.length,251);
    for (const view of views) {
      rig.get('view').value=view;rig.frame();
      const before=state(rig);
      assert.ok([...before.camera,...before.target].every(Number.isFinite));
      adapter.listNodes();adapter.getWorldBounds('wing.left.tip.l2');
      assert.deepEqual(state(rig),before);
    }
  }
  assert.deepEqual(rig.restore(JSON.stringify({version:1,keys})),JSON.parse(JSON.stringify(keys)));
  for (let i=0;i<4;i++) {
    rig.visible[i]=false;rig.alpha[i]=.35;rig.applyLayer(i);
    const before=state(rig);
    assert.ok(rig.layerMeshes[i].every(mesh=>!mesh.visible));
    assert.equal(inventory(rig,adapter).audit.mapped,882);
    assert.deepEqual(state(rig),before);
    rig.visible[i]=true;rig.alpha[i]=1;rig.applyLayer(i);
  }
});

test('world bounds match independent Three.js Box3 over every spread part',()=>{
  const rig=loadBaseline();
  const adapter=createRigAdapter(rig.body);
  const point=new T.Vector3();
  for (const {id} of adapter.listParts()) {
    const expected=new T.Box3();
    for (const mesh of adapter.getMeshes(id)) {
      // Convert the buffer to a local vector and use Three's localToWorld path.
      const positions=mesh.geometry.getAttribute('position');
      for (let i=0;i<positions.count;i++) {
        expected.expandByPoint(mesh.localToWorld(point.fromBufferAttribute(positions,i)));
      }
    }
    const bounds=adapter.getWorldBounds(id);
    assert.deepEqual(bounds.min,expected.min.toArray());
    assert.deepEqual(bounds.max,expected.max.toArray());
  }
});
