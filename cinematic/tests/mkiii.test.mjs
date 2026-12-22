import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {loadBaseline} from '../../apps/mechanical/tools/baseline.mjs';
import {createModel} from '../../apps/mechanical/src/model.mjs';
import {hatch,serialize,targets} from '../../apps/mechanical/src/parameters.mjs';
import {project} from '../../apps/mechanical/src/report.mjs';
import {glb} from '../../apps/mechanical/src/glb.mjs';
import {registry,catalog as oldCatalog} from '../../shared/parts.mjs';
import {readFile,empty} from '../../shared/workspace.mjs';
import {flightSession} from '../../shared/session.mjs';
import {demoReplay} from '../../apps/flight/src/replay.mjs';
import {catalog,validate,lod} from '../src/asset.mjs';
import {surfaces} from '../src/surfaces.mjs';
import {access} from '../src/cabin.mjs';
import {assemble} from '../src/display.mjs';

const file=path=>JSON.parse(readFileSync(new URL(path,import.meta.url)));
const data=file('../../docs/mkiii/measures.json');
const rig=loadBaseline(),parts=registry(rig),{T}=rig;
const manifest=file('../asset.json');
const owns=new Set(),keep=x=>{owns.add(x);return x;};
const rows=assemble(T,parts.groups,keep);

test('C1 · bijection, original IDs, strict version, duplicates and read-only parts',()=>{
  assert.deepEqual(validate(manifest,parts),catalog(parts));
  assert.equal(manifest.parts.length,451);
  assert.equal(new Set(parts.pairs.map(([,parent])=>parent)).size,251);
  assert.deepEqual(manifest.parts.filter(r=>r.edit.length).map(r=>r.id),Object.keys(targets).sort());
  for(const bad of [null,{...manifest,version:2},{...manifest,units:'cm'},
    {...manifest,parts:manifest.parts.slice(1)},{...manifest,parts:[...manifest.parts,manifest.parts[0]]},
    {...manifest,parts:manifest.parts.map(r=>({...r,edit:['width']}))}])
    assert.throws(()=>validate(bad,parts));
  const old=empty(),ids=oldCatalog(parts.pairs);
  assert.deepEqual(readFile(JSON.stringify(old),ids),old);
  assert.equal(readFile(serialize({[hatch]:{width:1.2}}),ids).studio.design.changes[hatch].width,1.2);
  assert.throws(()=>serialize({[manifest.parts[0].id]:{width:1.1}}));
});
test('C2–C3 · stable fragments, complete feather stations and hinges on both sides',()=>{
  assert.equal(new Set(rows.map(r=>r.key)).size,rows.length);
  assert.equal(registry(rig).count,882);
  for(const row of rows){
    assert.ok(parts.groups.get(row.id).includes(row.link));
    assert.ok(row.local.determinant()>0);
  }
  for(const side of ['left','right']){
    const wing=rows.filter(r=>r.id.startsWith('wing.'+side+'.'));
    assert.equal(wing.filter(r=>r.key.endsWith('/port')).length,16);
    assert.equal(wing.filter(r=>r.id.endsWith('.covert')&&r.key.endsWith('/spine')).length,12);
    assert.equal(wing.filter(r=>r.key.endsWith('/socket')).length,3);
  }
  assert.equal(rows.filter(r=>r.id.startsWith('tail.')&&r.key.endsWith('/port')).length,9);
  assert.equal(Object.keys(data.poses).length,8);
  for(const {before,after} of Object.values(data.poses))before.forEach((v,i)=>assert.ok(after[i]>=v-.000002));
});
test('C4 · 17/33 samples, including both directions and zero distances',()=>{
  assert.equal(data.runs.length,12);
  for(const {samples,n} of data.runs){
    assert.equal(samples.length,n*2+1);
    samples.forEach((r,i)=>{
      if(i)assert.ok(r[0]>samples[i-1][0]);
      assert.deepEqual(r.slice(1,5),[0,0,0,0]);
      assert.ok(r[10]>.1&&r[11]>.1);
    });
  }
});
test('C5 · extension tracks the moving lip and clears on closing',()=>{
  const m=rows.find(r=>r.space==='access').owner,matrix=new T.Matrix4();
  for(const pose of ['ground','boarding','ground']){
    rig.bake(pose);rig.body.updateMatrixWorld(true);
    assert.equal(access(T,m,matrix),pose==='boarding');
  }
  const edges=data.poses.boarding.leadingEdgesYZ;
  assert.equal(edges.length,10);
  for(const [i,[y,z]] of edges.entries())if(i)assert.ok(y>edges[i-1][0]&&z<edges[i-1][1]);
  assert.equal(data.edits.length,6);
  for(const run of data.edits)assert.equal(run.samples.length,33);
});
test('C6 · two colours, reset and reload, glTF project stays on Mk.II',()=>{
  const model=createModel(rig),L='leg.left.knee.l2.shin-armor',R=L.replace('left','right');
  const changes={[L]:{color:'#cc3344'},[R]:{color:'#2987ed'}};
  const get=id=>model.parts.get(id)[0].material.color.getHexString();
  const original=get(L);
  model.update({[L]:changes[L]},'spread');
  assert.equal(get(R),original);
  model.update({},'spread');
  assert.equal(get(L),original);
  const w=readFile(serialize(changes),oldCatalog(parts.pairs));
  model.update(w.studio.design.changes,'spread');
  assert.deepEqual([get(L),get(R)],['cc3344','2987ed']);
  assemble(T,model.parts,keep);
  const bytes=glb(model,project(changes,{},'spread',[],null),()=>new Uint8Array([0]));
  const doc=JSON.parse(new TextDecoder().decode(bytes.slice(20,20+new DataView(bytes.buffer).getUint32(12,true))));
  assert.equal(doc.meshes.length,882);
  assert.deepEqual(doc.asset.extras.project.design.changes,changes);
  model.dispose();
});
test('C6–C7 · UV, linear data maps and disposable resources',()=>{
  const {mats}=surfaces(T,keep);
  for(const g of new Set(rows.map(r=>r.geometry))){
    const {uv,position}=g.attributes;
    assert.equal(uv.count,position.count);
    assert.ok(uv.array.every(Number.isFinite));
  }
  for(const texture of [mats.nickel.normalMap,mats.nickel.roughnessMap]){
    assert.equal(texture.colorSpace,T.NoColorSpace);
    assert.equal(texture.image.data.length,65536);
  }
  let released=0;
  for(const r of owns){r.addEventListener('dispose',()=>released++);r.dispose();}
  assert.equal(released,owns.size);
});
test('C8 · render sampling never changes the demo or its four gates',()=>{
  const a=flightSession().clock,b=flightSession().clock,record=demoReplay();
  for(const c of [a,b])c.play(JSON.stringify(record));
  for(let i=0;i<=record.ticks;i++){
    const t=i*1000/60;
    a.advance(t);b.advance(t);
    const sample=b.sample(t);
    b.sample(t+11);
    assert.deepEqual(a.state,b.state);
    assert.equal(sample.tick,a.state.tick);
  }
  assert.equal(b.state.gate,5);
  assert.equal(b.state.mode,'ground');
  b.reset();assert.equal(b.state.tick,0);
  b.exit();assert.equal(b.preview,false);
});
test('C9 · hardware-independent defaults, monotonic detail, fixed source inventory',()=>{
  assert.deepEqual(['explore','design','simulate'].map(m=>lod('auto',m,800)),[2,2,1]);
  assert.equal(lod('auto','design',360),0);
  for(const {triangles:t} of Object.values(data.poses)){
    assert.ok(t[0]<100000&&t.every((n,i)=>!i||n>t[i-1]));
  }
  assert.equal(registry(rig).count,882);
});
