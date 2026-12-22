import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {loadBaseline} from '../../mechanical/tools/baseline.mjs';
import {hatch,targets,serialize} from '../../mechanical/src/parameters.mjs';
import {project} from '../../mechanical/src/report.mjs';
import {createRigAdapter} from '../../explorer/src/rig-adapter.mjs';
import {demoReplay} from '../../flight/src/replay.mjs';
import {createAnimation} from '../../flight/src/animation.mjs';
import {registry,decorate,catalog} from '../../../shared/parts.mjs';
import {compile,once} from '../../../shared/rig.mjs';
import {empty,readFile,pinFlight,validate,maxSize} from '../../../shared/workspace.mjs';
import {flightSession} from '../../../shared/session.mjs';
import {pins,apps,verify,transform} from '../src/ports.mjs';

const read=path=>readFileSync(new URL('../../../'+path,import.meta.url),'utf8');
const baseline=loadBaseline();
const parts=registry(baseline),ids=catalog(parts.pairs);
const config={[hatch]:{width:1.2,color:'#209fa1',pivotY:.02,angle:.1,offsetZ:.02}};
const json=JSON.stringify;

test('I1: verify I0 markup and all adapted entry points, reject drift',async()=>{
  for(const [mode,name] of Object.entries(apps)) {
    const files={};
    for(const [path,digest] of Object.entries(pins[name])) {
      const raw=read('apps/'+name+'/'+path);
      files[path]=await verify(raw,digest);
      await assert.rejects(verify(raw+' ',digest));
    }
    const source=transform(mode,files);
    assert.match(source,/export function mount\(port\)/);
    assert.doesNotMatch(source,/start\(\).catch|openViewer\(\).then/);
  }
  assert.throws(()=>once('aaa','a','b'));
  assert.throws(()=>once('a','b','c'));
});

test('I2: release held input, keep a live clock, discard wall time and freeze a preview',()=>{
  const f=flightSession(),c=f.clock;
  let held=true;
  const port={clear(){held=false;},read(){return [0,+held,0,0,0];}};
  f.connect(port);held=true;c.advance(0);c.advance(80);
  const live=c.state;
  assert.ok(live.position[1]>0);
  f.disconnect(port);assert.equal(held,false);
  c.advance(6000);f.connect(port);c.advance(7000);
  assert.equal(c.state,live);assert.ok(c.paused);
  c.setPaused(false);c.advance(7100);assert.equal(c.state,live);
  c.play(json(demoReplay()));c.advance(0);c.advance(60);
  const preview=c.state;
  f.disconnect(port);f.connect(port);c.advance(20000);
  assert.equal(c.state,preview);c.exit();assert.equal(c.state,live);
});

test('I3: pin normalized viewer bytes for both isolated builders',async()=>{
  const raw=read(baseline.source.path);
  for(const mode of ['explore','simulate']) {
    const src=await compile(raw,mode);
    assert.equal(await compile(raw.replaceAll('\n','\r\n'),mode),src);
    await assert.rejects(compile(raw+' ',mode));
  }
});

test('I3: complete two-way ownership for every original pose and a second rig',()=>{
  assert.equal(parts.count,882);assert.equal(ids.owner.size,451);assert.equal(ids.children.size,251);
  assert.equal([...ids.children.values()].filter(rows=>rows.length>1).length,107);
  assert.equal(Object.keys(targets).length,7);
  assert.equal(Object.keys(baseline.poses).length,8);
  const rig=loadBaseline();
  for(const pose of Object.keys(rig.poses)) {
    rig.bake(pose);
    const index=registry(rig);
    assert.deepEqual(index.pairs,parts.pairs);
    assert.equal(index.count,882);
    for(const [id,meshes] of index.groups)
      for(const mesh of meshes) assert.equal(index.byMesh.get(mesh),id);
  }
  rig.layerMeshes[2].push(rig.layerMeshes[2][0]);
  assert.throws(()=>registry(rig));
});

test('I4: direct mesh, parent ambiguity, read-only and missing IDs',()=>{
  const parent='body.waist.l2',roof=parent+'.cabin-roof';
  assert.deepEqual(ids.options(parent,roof),[roof]);
  assert.equal(ids.options(parent).length,6);
  assert.equal(ids.options(parent).filter(id=>Object.hasOwn(targets,id)).length,2);
  assert.throws(()=>ids.options(parent,hatch));
  assert.throws(()=>ids.options('missing'));
  const readOnly=ids.options('cockpit.hatch.l2').find(id=>id!==hatch);
  assert.throws(()=>serialize({[readOnly]:{width:1.1}}));
});

test('I4: measure spread hatch before, after and after reverting, no shared material edits',()=>{
  for(const [changes,width] of [[{},1.2],[config,1.44],[{},1.2]]) {
    const rig=loadBaseline(),parts=registry(rig);
    const [shell]=parts.groups.get(hatch),color=shell.material.color.getHexString(),mat=shell.material;
    decorate(rig,parts,changes);
    const bounds=createRigAdapter(rig.body).getWorldBounds('cockpit.hatch.l2');
    assert.ok(Math.abs(bounds.max[0]-bounds.min[0]-width)<1e-6);
    assert.equal(mat.color.getHexString(),color);
    if(changes[hatch]) assert.equal(shell.material.color.getHexString(),'209fa1');
  }
});

test('I5: edits before pose capture, effects on geometry only through takeoff, cruise, landing',()=>{
  function run(changes) {
    const rig=loadBaseline(),map=registry(rig),f=flightSession();
    const {clock}=f;
    decorate(rig,map,changes);
    const hinge=map.objects.get('cockpit.hatch'),samples=[];
    const animation=createAnimation({...rig,contacts:[],flames:[],updateLinks(){}},
      {setPose:rig.bake,apply(){}});
    clock.play(json(demoReplay()));
    for(let n=0;n<=demoReplay().ticks;n++) {
      clock.advance(n*1000/60);
      if(n%60===0||clock.ended) {
        animation.update(clock.sample(n*1000/60));
        samples.push({state:clock.state,angle:hinge.rotation.x});
      }
    }
    assert.ok(clock.ended);
    return samples;
  }
  const plain=run({}),edited=run(config);
  assert.deepEqual(plain.map(row=>row.state),edited.map(row=>row.state));
  assert.equal(plain.at(-1).state.gate,5);
  assert.equal(plain.at(-1).state.mode,'ground');
  edited.forEach(({angle},i)=>assert.ok(Math.abs(angle-plain[i].angle-.1)<1e-6));
});

function fixture() {
  const w=empty();
  w.revision=1;
  w.studio=project(config,{[hatch]:{width:1.1}},'boarding',['L0'],{axis:'y',offset:3.4});
  w.flight=pinFlight(w,false);
  w.flight.replay=demoReplay();
  w.explorer={selection:'cockpit.hatch.l2',notes:{'cockpit.hatch.l2':'Kiểm tra bản lề'},
    sections:[{axis:'X',offset:1,reverse:true}]};
  return w;
}
test('I5/I6: preserve pinned revision through changes and round-trip Unicode, A/B, pose and replay',()=>{
  const w=fixture();
  assert.deepEqual(readFile(json(w),ids),w);
  w.revision++;
  w.studio.design=JSON.parse(serialize({}));
  assert.deepEqual(readFile(json(w),ids).flight.design.changes,config);
  assert.deepEqual(pinFlight(w,true).design.changes,{});
});
test('I6: recognize standalone JSON, retain original replay schema',()=>{
  const w=fixture();
  assert.deepEqual(readFile(serialize(config),ids).studio.design,w.studio.design);
  assert.deepEqual(readFile(json(w.studio),ids).studio,w.studio);
  assert.deepEqual(readFile(json(w.flight.replay),ids).flight.replay,w.flight.replay);
  const report={schema:'vulture.explorer/1',source:{sha256:w.baselineSha256},
    ...w.explorer,selection:{id:w.explorer.selection}};
  assert.deepEqual(readFile(json(report),ids).explorer,w.explorer);
});
test('I6: malformed, oversized or mismatched input fails before replacement',()=>{
  for(const mutate of [
    w=>w.workspaceVersion=2,w=>w.baselineSha256='wrong',w=>w.studio.pose='vtol',
    w=>w.studio.design.changes[hatch].width=1.3,w=>w.explorer.notes.bad='x',
    w=>w.explorer.sections[0].offset=null,w=>w.flight.revision=3,
    w=>w.flight.design.changes={},w=>w.flight.replay.events[0][1]=5,w=>w.part='x',
    w=>w.flight.replay.design={},w=>w.activeMode='flight',w=>w.extra=true
  ]) {
    const broken=structuredClone(fixture());mutate(broken);
    assert.throws(()=>validate(broken,ids));
  }
  for(const raw of ['{','null','{}',' '.repeat(maxSize+1)]) assert.throws(()=>readFile(raw,ids));
});
