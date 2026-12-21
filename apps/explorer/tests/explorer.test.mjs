import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { three as T, loadBaseline } from '../tools/baseline.mjs';
import { viewerModule, source } from '../src/viewer.mjs';
import { createSelection, pick, focusPart, bindTap } from '../src/selection.mjs';
import { createSection, sectionPlane, kept, axisRange } from '../src/section.mjs';
import { createMeasurement, dimensions } from '../src/measurement.mjs';
import { filterParts } from '../src/inspection.mjs';

function boxes() {
  const scene=new T.Scene(),body=new T.Group(),head=new T.Group();
  body.name='BodyPivot';head.name='HeadTilt';
  scene.add(body);body.add(head);
  const camera=new T.PerspectiveCamera(50,1,.01,100);
  camera.position.z=8;
  const material=new T.MeshBasicMaterial();
  const mesh=(parent,z,plume=false)=>{
    const m=new T.Mesh(new T.BoxGeometry(3,4,1),material);
    m.position.z=z;m.userData={layer:'L2',plume};parent.add(m);
    return m;
  };
  const front=mesh(head,1),rear=mesh(body,-2),effect=mesh(body,3,true);
  mesh(scene,5);
  const rig={T,scene,body,camera,renderer:{localClippingEnabled:false},
    layerMeshes:[[],[],[front,rear,effect],[]],alpha:[1,1,1,1],visible:[true,true,true,true],
    applyLayer(i){for (const m of rig.layerMeshes[i]) m.visible=rig.visible[i] && rig.alpha[i]>0;}};
  const sel=createSelection(rig);
  return {front,rear,head,sel,rig,ray:plane=>pick(rig,sel.adapter,{x:0,y:0},plane)};
}

test('only the pinned viewer is compiled, including after a CRLF checkout',async()=>{
  const html=readFileSync(new URL('../../../'+source,import.meta.url),'utf8').replaceAll('\r\n','\n');
  await assert.rejects(viewerModule(html+' '),/Viewer/);
  const code=await viewerModule(html.replaceAll('\n','\r\n'));
  const bridge=await import('data:text/javascript;base64,'+Buffer.from(code).toString('base64'));
  assert.equal(typeof bridge.mount,'function');
});

test('ray skips scene helpers, plumes, hidden ancestors, transparent and clipped meshes',()=>{
  const {ray,front,rear,head,sel,rig}=boxes();
  assert.equal(ray().id,'head.tilt.l2');
  head.visible=false;
  assert.equal(ray().object,rear);
  head.visible=true;
  front.position.x=5; // pick must refresh the matrix before intersecting
  assert.equal(ray().object,rear);
  front.position.x=0;
  assert.equal(ray(sectionPlane(T,'Z',0)).object,rear);
  assert.equal(ray(sectionPlane(T,'Z',0,true)).object,front);
  rig.camera.near=8;
  assert.equal(ray().object,rear);
  sel.setLayerVisibility(2,true,0);
  assert.equal(ray(),null);
  sel.setLayerVisibility(2,false,1);
  assert.equal(ray(),null);
});

test('both half-spaces include the plane, across XYZ, and clear restores material state',()=>{
  const {sel,rig,front}=boxes();
  const cut=createSection(rig,sel.accent);
  for (const axis of 'XYZ') for (const reverse of [false,true]) {
    cut.set(axis,-.5,reverse);
    for (const d of [-1,0,1]) {
      const point=new T.Vector3();
      point[axis.toLowerCase()]=-.5+d;
      assert.equal(kept(cut.plane,point),reverse?d>=0:d<=0);
    }
    assert.ok(rig.renderer.localClippingEnabled);
    assert.equal(front.material.clippingPlanes[0],cut.plane);
    assert.equal(sel.accent.clippingPlanes[0],cut.plane);
  }
  cut.set(null);
  assert.equal(front.material.clippingPlanes,null);
  assert.equal(sel.accent.clippingPlanes,null);
  assert.equal(rig.renderer.localClippingEnabled,false);
  assert.throws(()=>sectionPlane(T,'Q',0));
  assert.throws(()=>sectionPlane(T,'X',Infinity));
  assert.deepEqual(axisRange(T,rig.body,'Z'),[-2.5,1.5]);
});

test('surface anchors give a 5 m diagonal, follow motion and clear when hidden or cut',()=>{
  const {rig,front,rear}=boxes();
  const ruler=createMeasurement(rig);
  const add=(object,x,y,z)=>ruler.add({object,id:object.parent.name,point:new T.Vector3(x,y,z)});
  add(front,-1.5,-2,1.5);
  assert.equal(ruler.update().result,null);
  add(front,1.5,2,1.5);
  assert.deepEqual(ruler.update().result,{unit:'m',delta:[3,4,0],distance:5});
  add(rear,0,0,-1.5);
  assert.equal(ruler.count,1);
  add(front,0,0,1.5);
  assert.equal(ruler.update().result.distance,3);
  front.position.z+=2;
  assert.equal(ruler.update().result.distance,5);
  assert.equal(ruler.update(sectionPlane(T,'Z',0)),null);
  assert.equal(ruler.count,0);
  add(front,0,0,3.5);front.visible=false;
  assert.equal(ruler.update(),null);
  assert.equal(ruler.count,0);
});

test('world AABB reads the complete rotated part in metres',()=>{
  const {head,sel}=boxes();
  const bounds=()=>sel.adapter.getWorldBounds('head.tilt.l2');
  assert.equal(bounds().unit,'m');
  assert.deepEqual(dimensions(bounds()),[3,4,1]);
  head.rotation.z=Math.PI/2;
  dimensions(bounds()).forEach((value,i)=>assert.ok(Math.abs(value-[4,3,1][i])<1e-10));
});

test('real rig search, highlight isolation, focus, visibility and layer reset',()=>{
  const rig={...loadBaseline(),T,manualCamera(){this.manual=true;}};
  const sel=createSelection(rig),id='wing.right.outer.l2';
  const results=filterParts(sel.adapter.listParts(),{query:'canh phai ngoai vo'});
  assert.ok(results.some(p=>p.id===id));
  const original=sel.adapter.getMeshes(id)[0];
  const material=original.material,color=material.color.clone();
  sel.select(id);
  const highlight=rig.scene.children.at(-1);
  assert.equal(highlight.children.length,sel.adapter.getMeshes(id).length);
  assert.equal(highlight.children[0].geometry,original.geometry);
  assert.notEqual(highlight.children[0].material,material);
  assert.equal(original.material,material);
  assert.deepEqual(material.color,color);
  rig.camera.aspect=.65;rig.camera.updateProjectionMatrix();
  const bounds=sel.adapter.getWorldBounds(id);
  focusPart(rig,bounds);
  assert.ok(rig.manual);
  rig.camera.updateMatrixWorld(true);
  for (const x of [bounds.min[0],bounds.max[0]]) for (const y of [bounds.min[1],bounds.max[1]]) {
    for (const z of [bounds.min[2],bounds.max[2]]) {
      const p=new T.Vector3(x,y,z).project(rig.camera);
      assert.ok(p.toArray().every(v=>Math.abs(v)<1));
    }
  }
  sel.isolate();
  for (const m of rig.layerMeshes.flat()) assert.equal(m.visible,sel.adapter.getPartId(m)===id);
  sel.toggleHidden();
  assert.ok(!original.visible && !highlight.children[0].visible);
  sel.showAll();
  assert.ok(original.visible && highlight.children[0].visible);
  for (let i=0;i<4;i++) sel.setLayerVisibility(i,false,.2);
  sel.reset();
  assert.equal(highlight.children.length,0);
  assert.equal(sel.selected,null);
  assert.deepEqual(rig.visible,[true,true,true,true]);
  assert.deepEqual(rig.alpha,[1,1,1,1]);
  assert.ok(rig.layerMeshes.flat().every(m=>m.userData.plume || m.visible));
});

test('replacing a live assembly drops detached selection, overlay and measurement',()=>{
  const rig={...loadBaseline(),T};
  const sel=createSelection(rig),ruler=createMeasurement(rig);
  const id='arm.right.pod-a.l2';
  sel.select(id);
  const object=sel.adapter.getMeshes(id)[0];
  ruler.add({object,id,point:object.getWorldPosition(new T.Vector3())});
  rig.get('replace').onclick();rig.tick();
  sel.reindex();
  assert.equal(sel.selected,null);
  assert.equal(sel.adapter.getPartId(object),null);
  assert.equal(ruler.update(),null);
  assert.equal(sel.adapter.getMeshes('arm.right.pod-b.l2').length,5);
});

test('orbit drag, cancelled gesture and pinch do not pick on release',()=>{
  const handlers={},taps=[];
  bindTap({addEventListener:(key,fn)=>handlers[key]=fn,
    getBoundingClientRect:()=>({left:10,top:15,width:100,height:80})},p=>taps.push(p));
  const send=(event,pointerId=1,clientX=60)=>handlers['pointer'+event]({pointerId,clientX,clientY:55,button:0});
  send('down');send('move',1,85);send('up');
  send('down');send('cancel');send('up');
  send('down');send('down',2);send('up',2);send('up');
  assert.equal(taps.length,0);
  send('down');send('up');
  assert.deepEqual(taps,[{x:0,y:0}]);
});

test('inspection preserves floor contact, boarding hatch and tracked measurements across poses',()=>{
  const rig={...loadBaseline(),T},sel=createSelection(rig),ruler=createMeasurement(rig);
  const ids=['wing.right.outer.l2','wing.left.outer.l2'];
  sel.select(ids[0]);
  const points=ids.map(id=>{
    const object=sel.adapter.getMeshes(id)[0];
    const vertex=new T.Vector3().fromBufferAttribute(object.geometry.attributes.position,0);
    ruler.add({id,object,point:object.localToWorld(vertex.clone())});
    return {object,vertex};
  });
  for (const pose of ['spread','ground','boarding']) {
    rig.selectPose(pose);rig.tick();sel.sync();
    for (const side of ['left','right']) {
      const legs=sel.adapter.listParts().filter(p=>p.group==='leg' && p.side===side);
      const y=Math.min(...legs.map(p=>sel.adapter.getWorldBounds(p.id).min[1]));
      assert.ok(Math.abs(y)<1e-8);
    }
    const angle=rig.body.getObjectByName('CanopyHatch').rotation.x;
    assert.equal(Math.abs(angle)>1,pose==='boarding');
    const [a,b]=points.map(p=>p.vertex.clone().applyMatrix4(p.object.matrixWorld));
    assert.ok(Math.abs(ruler.update().result.distance-a.distanceTo(b))<1e-8);
  }
});
