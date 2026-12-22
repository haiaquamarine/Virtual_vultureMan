import test from 'node:test';
import assert from 'node:assert/strict';
import {loadBaseline,three as T} from '../tools/baseline.mjs';
import {createModel} from '../src/model.mjs';
import {project,parseProject,assembly,crossings} from '../src/report.mjs';
import {hatch} from '../src/parameters.mjs';
import {glb} from '../src/glb.mjs';

const model=createModel(loadBaseline());
const hidden=new Set(['L1','L0']);
const values={[hatch]:{color:'#f00123',angle:.15,width:1.13}};
const p=project(values,{[hatch]:{width:.9}},'boarding',hidden,{axis:'y',offset:2.25});
model.update(values,p.pose,hidden);

test('project retains reference, design, units, hidden layers, pose and section',()=>{
  const parse=obj=>parseProject(JSON.stringify(obj),model.inventory);
  assert.deepEqual(parse(p),p);
  assert.deepEqual(p.hidden,['L0','L1']);
  for(const patch of [{extra:1},{projectVersion:2},{pose:'other'},{hidden:['L1','L1']},
    {hidden:['L4']},{design:{...p.design,baselineSha256:'wrong'}},
    {reference:{...p.reference,units:{length:'cm'}}},{section:{axis:'z',offset:3}},
    {section:{axis:'x',offset:null}},{section:{axis:'xyz',offset:0}}])
    assert.throws(()=>parse({...p,...patch}));
});

test('section counts world triangle crossings, excluding tangencies and coplanar faces',()=>{
  const mesh=new T.Mesh(new T.BoxGeometry(2,2,2));
  mesh.position.z=5;
  for(const [offset,count] of [[0,0],[4,0],[5,8],[6,0]])
    assert.equal(crossings(T,mesh,{axis:'z',offset}),count);
  const report=assembly(model,p);
  assert.equal(report.comparison.length,3);
  assert.equal(report.parts.length,451);
  assert.equal(report.counts.reduce((sum,c)=>sum+c.meshes,0),882);
  assert.equal(report.counts[0].visible,0);
  assert.ok(report.counts.some(c=>c.crossingMeshes>0));
  assert.equal(report.source.sha256,p.design.baselineSha256);
  assert.throws(()=>assembly(model,{...p,pose:'ground'}));
});

test('GLB decodes to equivalent local hierarchy, 882 world transforms and PBR materials',()=>{
  // Browser smoke tests exercise the real Canvas and DataTexture image encoders.
  const pixel=Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVQIW2P4//8/AwAI/AL+KDvBcAAAAABJRU5ErkJggg==','base64');
  const bytes=Buffer.from(glb(model,p,()=>pixel));
  assert.equal(bytes.toString('ascii',0,4),'glTF');
  assert.equal(bytes.readUInt32LE(4),2);
  assert.equal(bytes.readUInt32LE(8),bytes.length);
  const end=20+bytes.readUInt32LE(12);
  const doc=JSON.parse(bytes.subarray(20,end).toString());
  assert.equal(doc.buffers[0].byteLength,bytes.length-end-8);
  for(const buf of doc.bufferViews) {
    assert.equal(buf.byteOffset%4,0);
    assert.ok(buf.byteOffset+buf.byteLength<=doc.buffers[0].byteLength);
  }
  assert.deepEqual(doc.asset.extras.project,p);
  assert.equal(doc.images.length,2);
  const pending=new Set(model.ids.keys());
  function visit(index,parent) {
    const node=doc.nodes[index];
    const local=new T.Matrix4().compose(new T.Vector3(...node.translation),
      new T.Quaternion(...node.rotation),new T.Vector3(...node.scale));
    const world=parent.clone().multiply(local);
    if (node.mesh!==undefined) {
      const {id,visible,layer}=node.extras;
      const mesh=model.parts.get(id).find(m=>pending.has(m)&&
        m.matrixWorld.elements.every((v,k)=>Math.abs(v-world.elements[k])<1e-9));
      assert.ok(mesh,id);
      pending.delete(mesh);
      assert.equal(visible,mesh.visible);
      assert.equal(layer,mesh.userData.layer);
      const prim=doc.meshes[node.mesh].primitives[0];
      const pbr=doc.materials[prim.material].pbrMetallicRoughness;
      assert.equal(doc.accessors[prim.attributes.POSITION].count,mesh.geometry.attributes.position.count);
      assert.deepEqual(pbr.baseColorFactor,[...mesh.material.color.toArray(),mesh.material.opacity]);
      assert.equal(pbr.roughnessFactor,mesh.material.roughness);
      assert.equal(pbr.metallicFactor,mesh.material.metalness);
    }
    for(const child of node.children??[]) visit(child,world);
  }
  visit(doc.scenes[0].nodes[0],new T.Matrix4());
  assert.equal(pending.size,0);
});
