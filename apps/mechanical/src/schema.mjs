import {semanticId} from './ids.mjs';
import {identity,multiply} from './transforms.mjs';

export const designVersion=1;
export const units=Object.freeze({length:'m',angle:'rad',time:'s'});
export const coordinateSystem=Object.freeze({
  handedness:'right',right:'+X',up:'+Y',forward:'+Z',layout:'column-major',rest:'before-presets'
});
export const layers=Object.freeze(['L0','L1','L2','L3']);
const close=(a,b)=>Math.abs(a-b)<1e-9;
const positive=n=>Number.isSafeInteger(n)&&n>0;
const idPattern=/^[a-z][a-z0-9-]*(\.[a-z][a-z0-9-]*)+$/;
function check(test,message) {
  if (!test) throw TypeError(message);
}
function fields(obj,keys,where) {
  check(obj && typeof obj==='object' && !Array.isArray(obj) &&
    Object.keys(obj).length===keys.length && keys.every(k=>Object.hasOwn(obj,k)),where+': invalid fields');
}
function exact(actual,expected,key) {
  fields(actual,Object.keys(expected),key);
  for(const [k,v] of Object.entries(expected)) check(actual[k]===v,key+'.'+k);
}
function vector(v,n,key) {
  check(Array.isArray(v)&&v.length===n&&[...v].every(Number.isFinite),key+': invalid vector');
}
function transform(m,rigid,id) {
  vector(m,16,id);
  check(m[3]===0 && m[7]===0 && m[11]===0 && m[15]===1,id+': non-affine transform');
  const determinant=m[0]*(m[5]*m[10]-m[6]*m[9])-m[4]*(m[1]*m[10]-m[2]*m[9])+m[8]*(m[1]*m[6]-m[2]*m[5]);
  check(Number.isFinite(determinant) && determinant>0,id+': singular or reflected transform');
  if (!rigid) return;
  for (const i of [0,4,8]) for (const j of [0,4,8]) {
    const dot=m[i]*m[j]+m[i+1]*m[j+1]+m[i+2]*m[j+2];
    check(close(dot,i===j?1:0),id+': expected rigid transform');
  }
}

export function validateInventory(data) {
  fields(data,['designVersion','coordinateSystem','units','source','joints','frames','parts','constraints'],'inventory');
  check(data.designVersion===designVersion,'Unsupported designVersion');
  exact(data.units,units,'units');
  exact(data.coordinateSystem,coordinateSystem,'coordinateSystem');
  fields(data.source,['path','sha256'],'source');
  check(data.source.path==='Vulture_MkII_Jet_Variant/viewers/vulture_mkii.html' &&
    typeof data.source.sha256==='string' && /^[0-9a-f]{64}$/.test(data.source.sha256),'Invalid source');
  for (const key of ['joints','frames','parts','constraints']) check(Array.isArray(data[key]),key);
  check(data.joints.length && data.parts.length && !data.constraints.length,'Expected a read-only M1 inventory');
  const nodes=new Map(),ids=new Set();
  function unique(row) {
    check(typeof row.id==='string' && idPattern.test(row.id),'Invalid semantic ID');
    check(!ids.has(row.id),'Duplicate ID '+row.id);
    ids.add(row.id);
    check(row.source==='viewer','Invalid source for '+row.id);
  }
  const frameSet=new Set(data.frames);
  for (const node of [...data.joints,...data.frames]) {
    fields(node,['id','name','parentId','source','anchor','restTransform','worldRest','visualLimits'],'node');
    unique(node);
    check(frameSet.has(node)===/^arm\.(left|right)\.(axis-seat|forearm-basis|pod-a)$/.test(node.id),'Invalid node kind');
    nodes.set(node.id,node);
    check(typeof node.name==='string' && node.name.length>0,node.id+': missing name');
    check(semanticId(node.name)===node.id,'ID does not match name '+node.id);
    vector(node.anchor,3,node.id+'.anchor');
    transform(node.restTransform,true,node.id);
    transform(node.worldRest,true,node.id);
    check(Array.isArray(node.visualLimits),node.id+': visualLimits');
    const dials=new Set();
    for(const limit of node.visualLimits) {
      fields(limit,['id','axis','kind','range'],'dial');
      vector(limit.range,2,node.id+'.range');
      check(typeof limit.id==='string' && limit.id.length && !dials.has(limit.id) &&
        ['x','y','z'].includes(limit.axis) && ['angle','trim'].includes(limit.kind) &&
        limit.range[0]<limit.range[1] && limit.range.every(v=>Math.abs(v)<=Math.PI),
        node.id+': invalid dial or range');
      dials.add(limit.id);
    }
  }
  check(data.joints.some(n=>n.id==='body.root' && n.parentId===null),'Missing BodyPivot root');
  // Walk parent chains independently of array order. Detect disconnected cycles too.
  const resolved=new Set();
  for(const node of nodes.values()) {
    const chain=new Set();
    let next=node;
    while (!resolved.has(next.id)) {
      check(!chain.has(next.id),'Cycle at '+next.id);
      chain.add(next.id);
      if (next.parentId===null) {
        check(next.id==='body.root','Unexpected root '+next.id);
        break;
      }
      check(nodes.has(next.parentId),'Missing parent for '+next.id);
      next=nodes.get(next.parentId);
    }
    for(const id of chain) resolved.add(id);
  }
  for (const node of nodes.values()) {
    const parent=nodes.get(node.parentId)?.worldRest??identity;
    const world=multiply(parent,node.restTransform);
    check(world.every((v,i)=>close(v,node.worldRest[i])),node.id+': inconsistent worldRest');
  }
  for(const part of data.parts) {
    fields(part,['id','parentId','role','layer','source','editableProps','meshes'],'part');
    unique(part);
    check(nodes.has(part.parentId),'Missing parent for '+part.id);
    check(layers.includes(part.layer),part.id+': layer');
    check(typeof part.role==='string' && /^[a-z][a-z0-9-]*$/.test(part.role) &&
      part.id===[part.parentId,part.layer.toLowerCase(),part.role].join('.'),'Invalid part ID');
    check(Array.isArray(part.editableProps) && !part.editableProps.length,'M1 is read-only');
    check(Array.isArray(part.meshes) && part.meshes.length,'Missing geometry');
    for (const mesh of part.meshes) {
      fields(mesh,['geometry','vertices','triangles','restTransform'],'mesh');
      check(['BoxGeometry','SphereGeometry','CylinderGeometry','BufferGeometry'].includes(mesh.geometry)
        && positive(mesh.vertices) && positive(mesh.triangles),part.id+': invalid geometry');
      transform(mesh.restTransform,false,part.id);
    }
  }
  return true;
}
