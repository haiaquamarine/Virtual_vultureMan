import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {loadBaseline,three as T,sha256} from '../tools/baseline.mjs';
import {markdown} from '../tools/inventory.mjs';
import {inspectRig} from '../src/rig-adapter.mjs';
import {semanticId} from '../src/ids.mjs';
import {validateInventory} from '../src/schema.mjs';
import {identity,multiply,toLocal,xyz,radians} from '../src/transforms.mjs';

const rig=loadBaseline();
const report=inspectRig(rig);
const data=report.inventory;
const nodes=[...data.joints,...data.frames];
const byId=new Map(nodes.map(n=>[n.id,n]));
function near(actual,expected,tolerance=1e-9) {
  assert.equal(actual.length,expected.length);
  actual.forEach((v,i)=>assert.ok(Math.abs(v-expected[i])<tolerance,v+' vs '+expected[i]));
}

test('the reviewed viewer and inventory report agree with the committed snapshot',()=>{
  assert.equal(sha256,'4ee3e97e854eefbc8de4aa4104afbe208894b7319338a1deda33bdb0b803ac59');
  assert.equal(data.source.sha256,sha256);
  const doc=readFileSync(new URL('../../../docs/M1_INVENTORY.md',import.meta.url),'utf8');
  assert.equal(markdown(report),doc.replaceAll('\r\n','\n'));
  assert.ok(validateInventory(JSON.parse(JSON.stringify(data))));
  assert.deepEqual(inspectRig(loadBaseline()),report);
});

test('all layers reconcile, counting effects and unattached spares separately',()=>{
  assert.equal(data.joints.length,100);
  assert.equal(data.frames.length,6);
  assert.equal(data.parts.length,451);
  assert.deepEqual(report.layerCounts.map(l=>l.geometry),[150,175,541,16]);
  for(const l of report.layerCounts) assert.equal(l.registered,l.geometry+l.effects+l.spares);
  assert.equal(report.layerCounts[2].effects,82);
  assert.equal(report.layerCounts[2].spares,10);
  assert.equal(data.parts.flatMap(p=>p.meshes).length,882);
  assert.ok(data.parts.every(p=>p.editableProps.length===0));
  assert.equal(data.constraints.length,0);
  assert.equal(data.joints.flatMap(j=>j.visualLimits).length,125);
});

test('IDs encode side, fractional station, support basis and part role',()=>{
  assert.equal(semanticId('WingJet-1_9.2'),'wing.left.jet.s9p2');
  assert.equal(semanticId('WingJet1_9.8'),'wing.right.jet.s9p8');
  assert.equal(semanticId('TailFeather0'),'tail.center.feather.r0');
  assert.equal(byId.get('arm.right.forearm').parentId,'arm.right.axis-seat');
  assert.equal(byId.get('arm.right.axis-seat').parentId,'arm.right.elbow');
  assert.ok(data.parts.some(p=>p.id==='leg.left.foot.l2.foot-sole'));
  assert.throws(()=>semanticId('UnknownJoint'),/Unmapped/);
});

test('world and local matrices round-trip through actual rotated forearm frames',()=>{
  for (const node of nodes) {
    const parent=byId.get(node.parentId)?.worldRest??identity;
    near(toLocal(parent,node.worldRest),node.restTransform);
    const threeWorld=new T.Matrix4().fromArray(parent).multiply(new T.Matrix4().fromArray(node.restTransform));
    near(node.worldRest,threeWorld.toArray());
  }
  const basis=byId.get('arm.left.axis-seat').worldRest;
  assert.notEqual(basis[5],1);
  const offset=new T.Matrix4().makeTranslation(1.2,-.6,2.3).toArray();
  near(toLocal(basis,multiply(basis,offset)),offset);
  near(xyz(byId.get('arm.left.forearm-basis').worldRest),[-1.464,4.85,.2]);
});

test('declared anchors remain separate from actual assembly offsets',()=>{
  const head=byId.get('head.tilt');
  near(head.anchor,[0,7.45,.22]);
  near(xyz(head.worldRest),[0,7.553,.22]);
  near(xyz(byId.get('leg.left.ankle').worldRest),[-.572,.55,0]);
  assert.equal(nodes.filter(n=>xyz(n.worldRest).some((v,i)=>Math.abs(v-n.anchor[i])>1e-9)).length,23);
});

test('dials are in radians, with mirrored ranges and trim semantics preserved',()=>{
  assert.equal(radians(180),Math.PI);
  assert.throws(()=>radians(Infinity));
  near(byId.get('wing.left.tip').visualLimits[0].range,[-radians(75),radians(35)]);
  near(byId.get('wing.right.tip').visualLimits[0].range,[-radians(35),radians(75)]);
  assert.equal(byId.get('wing.left.jet.s9p2').visualLimits[0].kind,'trim');
  near(byId.get('cockpit.hatch').visualLimits[0].range,[radians(-68),0]);
});

test('inventory is invariant to all eight poses, layer visibility, child order and runtime IDs',()=>{
  const r=loadBaseline();
  assert.equal(Object.keys(r.poses).length,8);
  for(const name of Object.keys(r.poses)) {
    r.selectPose(name);
    r.tick();
    const before=r.moving.map(n=>n.matrixWorld.toArray());
    assert.deepEqual(inspectRig(r),report);
    assert.deepEqual(r.moving.map(n=>n.matrixWorld.toArray()),before);
    if(name==='boarding') {
      near(['CanopyHatch','Hip1','Knee1','Ankle1'].map(k=>r.body.getObjectByName(k).rotation.x),
        [-2.16,-.82,2.2845578721064643,-1.464557872106464]);
      near(r.body.position.toArray(),[0,-3.298917763609097,.5821546911618722]);
    }
  }
  for(const obj of r.rest.keys()) {
    obj.children.reverse();
    if (obj.isMesh) obj.visible=false;
  }
  r.moving.reverse();
  assert.deepEqual(inspectRig(r),report);
});

test('registry drift and unmapped nodes stop extraction instead of silently dropping geometry',()=>{
  const r=loadBaseline();
  const mesh=r.layerMeshes[0].pop();
  assert.throws(()=>inspectRig(r),/Unexpected mesh/);
  r.layerMeshes[0].push(mesh);
  r.moving[1].name='NewJoint';
  assert.throws(()=>inspectRig(r),/Unmapped/);
});

function reject(mutate,pattern) {
  const copy=structuredClone(data);
  mutate(copy);
  assert.throws(()=>validateInventory(copy),pattern);
}
test('reject unknown versions, malformed schema, source, units and editing fields',()=>{
  reject(c=>c.designVersion++,/designVersion/);
  reject(c=>delete c.frames,/fields/);
  reject(c=>c.units.length='mm',/units/);
  reject(c=>c.coordinateSystem.up='+Z',/coordinateSystem/);
  reject(c=>c.source.sha256='missing',/source/);
  reject(c=>c.parts[0].source='blueprint',/source/);
  reject(c=>c.parts[0].editableProps.push('x'),/read-only/);
  reject(c=>c.constraints.push({}),/read-only/);
});

test('reject missing parents, extra roots, disconnected cycles and ID collisions',()=>{
  reject(c=>c.joints[0].parentId='unknown.id',/Missing parent/);
  reject(c=>c.parts[0].parentId='unknown.id',/Missing parent/);
  reject(c=>c.frames[0].parentId=null,/Unexpected root/);
  reject(c=>c.joints[0].parentId=c.joints[0].id,/Cycle/);
  reject(c=>c.joints.find(n=>n.id==='arm.left.elbow').parentId='arm.left.forearm',/Cycle/);
  reject(c=>c.joints.push(c.joints[0]),/Duplicate/);
  reject(c=>c.parts.push(c.parts[0]),/Duplicate/);
  reject(c=>c.parts[0].id='random.id',/part ID/);
});

test('reject invalid geometry, transforms, sparse coordinates and dial ranges',()=>{
  reject(c=>c.joints[0].anchor=Array(3),/vector/);
  reject(c=>c.joints[0].worldRest[12]+=1,/worldRest/);
  reject(c=>c.joints[0].restTransform[0]=2,/rigid/);
  reject(c=>c.frames[0].restTransform[15]=0,/affine/);
  reject(c=>c.parts[0].layer='L4',/layer/);
  reject(c=>c.parts[0].meshes[0].triangles=1.5,/geometry/);
  reject(c=>c.parts[0].meshes[0].restTransform[5]=NaN,/vector/);
  for (const range of [[0,-1],[0,NaN],[0,180]]) {
    reject(c=>c.joints[0].visualLimits[0].range=range,/range/);
  }
});

test('boarding regression uses actual support vertices after the viewer floor correction',()=>{
  const r=loadBaseline();
  r.selectPose('boarding');
  r.tick();
  const lowest=name=>{
    const result=[];
    r.body.traverse(n=>{
      if(n.name!==name) return;
      const vertices=n.geometry.getAttribute('position');
      const p=new T.Vector3();
      let y=Infinity;
      for(let i=0;i<vertices.count;i++)
        y=Math.min(y,p.fromBufferAttribute(vertices,i).applyMatrix4(n.matrixWorld).y);
      result.push(y);
    });
    return result;
  };
  near(lowest('KneePad'),[0,0]);
  near(lowest('ToeWedge'),[0,0]);
  near(lowest('DoorSill'),[2.101807069322807]);
});
