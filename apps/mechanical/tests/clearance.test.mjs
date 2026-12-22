import test from 'node:test';
import assert from 'node:assert/strict';
import {loadBaseline,three as T} from '../tools/baseline.mjs';
import {worldBox,collectBoxes,broadPhase,inspect,tolerance} from '../src/clearance.mjs';
import {bindRig} from '../src/rig-adapter.mjs';
import {createModel} from '../src/model.mjs';
import {hatch} from '../src/parameters.mjs';
import {validateBox} from '../src/geometry.mjs';

const cube=(x=0)=>{
  const m=new T.Mesh(new T.BoxGeometry(1,1,1),new T.MeshBasicMaterial());
  m.position.x=x;
  return m;
};
const scan=(rows,pose='spread')=>broadPhase(collectBoxes(new Map(rows)),pose);

test('separation, touch, tolerance and candidate priority for grouped meshes',()=>{
  assert.throws(()=>validateBox({min:new Array(3),max:[1,1,1]}));
  const a=cube(),b=cube(1+2*tolerance);
  const pairs=()=>scan([['a',[a]],['b',[b]]]);
  assert.deepEqual(pairs(),[]);
  b.position.x=1+tolerance/2;
  assert.equal(pairs()[0].status,'touch');
  b.position.x=1;
  assert.deepEqual(pairs()[0].overlap,[0,1,1]);
  const hits=scan([['a',[a]],['b',[b,cube(.5)]]]);
  assert.equal(hits.length,1);
  assert.equal(hits[0].status,'candidate');
  assert.equal(hits[0].count,2);
  assert.deepEqual(hits[0].overlap,[.5,1,1]);
});

test('vertex bounds include all parent transforms, ignore cached local bounds and refresh on edits',()=>{
  const group=new T.Group(),m=new T.Mesh(new T.CylinderGeometry(.3,.5,2,7));
  group.add(m);
  group.scale.set(3,.8,2);
  group.position.set(7,13,4);
  group.rotation.y=.6;
  m.rotation.z=.7;
  m.position.set(-2,.5,1);
  m.geometry.computeBoundingBox();
  for(const x of [7,-20]) {
    group.position.x=x;
    const box=worldBox(m);
    const exact=new T.Box3().setFromObject(m,true);
    assert.deepEqual(box,{min:exact.min.toArray(),max:exact.max.toArray()});
  }
});

test('parallel rods with disjoint cross sections still produce only a candidate',()=>{
  const a=new T.Mesh(new T.BoxGeometry(4,.2,.2)),b=a.clone();
  a.rotation.z=b.rotation.z=Math.PI/4;
  b.position.set(-.35,.35,0);
  // Distance along their shared normal exceeds the sum of the two half widths.
  assert.ok(b.position.dot(new T.Vector3(-1,1,0).normalize())>.2);
  const [hit]=scan([['rod-a',[a]],['rod-b',[b]]]);
  assert.equal(hit.status,'candidate');
  assert.equal(hit.reason,null);
});

test('default includes hidden layers, parents and transparent materials',()=>{
  const a=cube(),b=cube(),c=cube(),group=new T.Group();
  group.add(a);
  group.visible=false;
  b.material.opacity=0;
  c.visible=false;
  const parts=new Map([['a',[a,b,c,cube()]]]);
  assert.equal(collectBoxes(parts).length,4);
  assert.equal(collectBoxes(parts,true).length,1);
});

test('ignored pairs are symmetric, explained and scoped to side, component and pose',()=>{
  const a='leg.left.knee.l1.ankle-shaft',b='leg.left.knee.l1.ankle-sleeve';
  const hit=(id,pose)=>scan([[id,[cube()]],[a,[cube(.2)]]],pose)[0];
  for (const name of ['spread','ground','boarding']) {
    assert.equal(hit(b,name).status,'ignored');
    assert.match(hit(b,name).reason,/ankleLinks/);
  }
  assert.equal(hit(b,'cruise').status,'candidate');
  assert.equal(hit(b.replace('left','right')).status,'candidate');
  assert.equal(hit(b+'-other').status,'candidate');
});

// Independent all-pairs reference for the X sweep. Compare actual group keys.
function reference(boxes) {
  const keys=new Set();
  for(let i=0;i<boxes.length;i++) for(let j=i+1;j<boxes.length;j++) {
    const a=boxes[i],b=boxes[j];
    if (a.id===b.id) continue;
    if ([0,1,2].every(k=>a.box.min[k]<=b.box.max[k]+tolerance && b.box.min[k]<=a.box.max[k]+tolerance))
      keys.add([a.id,b.id].sort().join('|'));
  }
  return [...keys].sort();
}

test('static rig, layer filter, preview and rollback match actual world bounds',()=>{
  const rig=loadBaseline();
  const model=createModel(rig);
  const {groups}=bindRig(rig);
  for (const [pose,counts] of [['spread',[5944,3,2]],['ground',[7544,1,2]],['boarding',[7546,0,2]]]) {
    model.update({},pose);
    const boxes=collectBoxes(model.parts);
    assert.equal(boxes.length,882);
    for (const [id,meshes] of groups) meshes.forEach((m,i)=>{
      assert.deepEqual(model.parts.get(id)[i].matrixWorld.elements,m.matrixWorld.elements,id);
    });
    const results=broadPhase(boxes,pose);
    assert.deepEqual(results.map(r=>r.key),reference(boxes));
    assert.deepEqual(['candidate','touch','ignored'].map(s=>results.filter(r=>r.status===s).length),counts);
  }
  const hidden=new Set(['L2']);
  model.update({[hatch]:{width:1.2,offsetZ:.1,pivotY:.06,angle:.3}},'spread',hidden);
  assert.equal(inspect(model).issues.length,5951);
  assert.equal(inspect(model,true).meshCount,341);
  model.update({},'spread',hidden);
  assert.equal(inspect(model).issues.length,5949);
  model.dispose();
});
