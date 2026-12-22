import test from 'node:test';
import assert from 'node:assert/strict';
import {loadBaseline} from '../tools/baseline.mjs';
import {bindRig} from '../src/rig-adapter.mjs';
import {hatch,targets,serialize,parseConfig,snapshot,diff} from '../src/parameters.mjs';
import {createHistory} from '../src/history.mjs';
import {createModel} from '../src/model.mjs';

const rig=loadBaseline();
const {inventory,groups}=bindRig(rig);
const left='leg.left.foot.l2.foot-shell',right='leg.right.foot.l2.foot-shell';
const changes={[hatch]:{width:1.1,offsetZ:-.1,angle:.3,pivotY:.06,color:'#ff0077'},[left]:{width:.8}};

test('snapshots are sparse, immutable and diff against either baseline or applied state',()=>{
  const row={width:1,angle:.1,color:'#FF00AA'};
  const value=snapshot({[hatch]:row,[left]:{offsetZ:0}});
  row.angle=0;
  assert.deepEqual(value,{[hatch]:{angle:.1,color:'#ff00aa'}});
  assert.throws(()=>{value[hatch].angle=0;},TypeError);
  assert.throws(()=>{delete value[hatch];},TypeError);
  assert.deepEqual(diff(value,{[hatch]:{color:'#ff00aa'}}),
    [{id:hatch,key:'angle',before:.1,after:0}]);
  assert.deepEqual(diff({},snapshot()),[]);
});

test('invalid preview is atomic, cancellation and reset preserve undo/redo history',()=>{
  const h=createHistory();
  h.change(changes);
  assert.deepEqual(h.current,{});
  assert.throws(()=>h.undo());
  for(const row of [{angle:NaN},{pivotY:Infinity},{offsetZ:'0.1'},{color:'#fff'},
    {parentId:hatch},{width:1.21},{angle:-.301},{pivotY:-.061},{offsetZ:.101}]) {
    assert.throws(()=>h.change({[left]:{width:.9},[hatch]:row}));
    assert.deepEqual(h.draft,changes);
  }
  h.cancel();
  assert.equal(h.dirty,false);
  assert.equal(h.canUndo,false);
  h.change(changes);
  h.apply();
  h.reset();
  assert.deepEqual(h.draft,{});
  h.undo();
  assert.deepEqual(h.current,changes);
  h.redo();
  assert.deepEqual(h.current,{});
  h.undo();
  h.change({[left]:{width:.9}});
  h.apply();
  assert.equal(h.canRedo,false);
  h.undo();
  assert.deepEqual(h.current,changes);
});

test('v2 round trip rejects unknown props, ids, topology, units, versions and mismatched viewer',()=>{
  const raw=serialize(changes),config=JSON.parse(raw);
  assert.equal(serialize(parseConfig(raw,inventory)),raw);
  for(const patch of [{designVersion:3},{units:{...config.units,angle:'deg'}},{baselineSha256:'x'},
    {changes:[]},{changes:null},{joints:[]},{changes:{unknown:{}}},{changes:{[left]:{angle:0}}},
    {changes:{[hatch]:{parentId:hatch}}},{changes:{[left]:{color:'blue'}}}])
    assert.throws(()=>parseConfig(JSON.stringify({...config,...patch}),inventory));
  for(const bad of ['','{','null',raw.replace(hatch,'__proto__'),'Ồ'.repeat(400000)])
    assert.throws(()=>parseConfig(bad,inventory));
});

test('M1 migrates only the original inventory to default parameters',()=>{
  assert.deepEqual(parseConfig(JSON.stringify(inventory),inventory),{});
  const altered=structuredClone(inventory);
  altered.parts[0].meshes[0].vertices++;
  assert.throws(()=>parseConfig(JSON.stringify(altered),inventory));
  const node=altered.joints[0];
  node.parentId=node.id;
  assert.throws(()=>parseConfig(JSON.stringify(altered),inventory),/Cycle/);
  node.parentId='unknown';
  assert.throws(()=>parseConfig(JSON.stringify(altered),inventory),/Missing parent/);
});

test('edits use owned resources and local deltas, reset restores all world matrices',()=>{
  const model=createModel(rig);
  const matrices=()=>Array.from(model.ids.keys(),m=>m.matrixWorld.toArray());
  const before=matrices(),released=[];
  const mesh=id=>model.parts.get(id)[0];
  for(const id of Object.keys(targets)) for(const key of ['geometry','material']) {
    assert.notEqual(mesh(id)[key],groups.get(id)[0][key]);
    mesh(id)[key].addEventListener('dispose',()=>released.push(id));
  }
  const ref=groups.get(hatch)[0],color=ref.material.color.getHexString();
  const other=mesh(right).matrixWorld.clone(),hinge=mesh(hatch).parent;
  const angle=hinge.rotation.x,y=hinge.position.y;
  model.update(changes,'spread');
  assert.equal(mesh(hatch).scale.x,ref.scale.x*1.1);
  assert.equal(mesh(hatch).position.z,ref.position.z-.1);
  assert.equal(hinge.position.y,y+.06);
  assert.ok(Math.abs(hinge.rotation.x-angle-.3)<1e-12);
  assert.equal(mesh(hatch).material.color.getHexString(),'ff0077');
  assert.equal(ref.material.color.getHexString(),color);
  assert.deepEqual(mesh(right).matrixWorld,other);
  const after=matrices();
  assert.notDeepEqual(after,before);
  model.update(changes,'spread');
  assert.throws(()=>model.update({[left]:{width:2}},'boarding'));
  assert.deepEqual(matrices(),after);
  model.update({},'spread');
  assert.deepEqual(matrices(),before);
  assert.equal(mesh(hatch).material.color.getHexString(),color);
  model.dispose();
  assert.equal(released.length,14);
});
