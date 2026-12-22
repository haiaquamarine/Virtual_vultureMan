import {semanticId} from './ids.mjs';
import {designVersion,units,coordinateSystem,layers,validateInventory} from './schema.mjs';
import {identity,multiply} from './transforms.mjs';

// The two unnamed basis groups on each forearm are real transform parents.
function frameName(node) {
  if (node.name) return node.name;
  const match=/^(ArmElbow|ForearmRoll)(-?1)$/.exec(node.parent?.name);
  if (!match) throw Error('Unknown basis under '+node.parent?.name);
  return (match[1]==='ArmElbow'?'AxisSeat':'ForearmBasis')+match[2];
}
const compare=(a,b)=>a<b?-1:a>b?1:0;
const byId=(a,b)=>compare(a.id,b.id);
const slug=name=>name.replace(/([a-z])([A-Z])/g,'$1-$2').toLowerCase();

export function inspectRig(rig) {
  const {inventory,layerCounts}=bindRig(rig);
  return {inventory,layerCounts};
}

// Object references stay outside the serializable M1 inventory.
export function bindRig(rig) {
  const groups=new Map(),objects=new Map();
  const joints=[],frames=[],parts=new Map();
  const registered=new Set(),seen=new Set(),spares=new Set(),effects=new Set();
  const moving=new Set(rig.moving);
  for (const [i,list] of rig.layerMeshes.entries()) for (const mesh of list) {
    if (!mesh.isMesh || mesh.userData.layer!==layers[i] || registered.has(mesh))
      throw Error('Inconsistent layer registry');
    registered.add(mesh);
  }
  for (const {spare} of rig.pods) spare.traverse(n=>{if(n.isMesh) spares.add(n);});
  const links=new Map();
  for (const {sleeve,shaft} of rig.ankleLinks) {
    links.set(sleeve,'ankle-sleeve');
    links.set(shaft,'ankle-shaft');
  }
  function readMesh(mesh,parent) {
    if (!registered.has(mesh)||seen.has(mesh)||mesh.children.length) throw Error('Unexpected mesh');
    seen.add(mesh);
    if (mesh.userData.plume) {effects.add(mesh);return;}
    const layer=mesh.userData.layer,geo=mesh.geometry;
    // Repeated or anonymous shapes form one semantic part per owner/layer/role.
    const role=links.get(mesh)??(mesh.name?slug(mesh.name):'unnamed-'+slug(geo.type));
    const id=[parent.id,layer.toLowerCase(),role].join('.');
    if (!parts.has(id)) parts.set(id,{id,parentId:parent.id,role,layer,source:'viewer',editableProps:[],meshes:[]});
    if (!groups.has(id)) groups.set(id,[]);
    groups.get(id).push(mesh);
    const vertices=geo.getAttribute('position').count;
    parts.get(id).meshes.push({
      geometry:geo.type,vertices,triangles:(geo.index?.count??vertices)/3,
      restTransform:[...rig.rest.get(mesh)]
    });
  }
  function visit(node,parent) {
    if (!node.isGroup) throw Error('Unexpected rig object');
    if (node.userData.bank) {
      if (!node.children.length || node.children.some(n=>!n.isMesh || !n.userData.plume))
        throw Error('Unexpected emitter geometry');
      for (const n of node.children) readMesh(n,parent);
      return;
    }
    const name=frameName(node),id=semanticId(name);
    objects.set(id,node);
    const restTransform=[...rig.rest.get(node)];
    const row={id,name,parentId:parent?.id??null,source:'viewer',
      anchor:[...node.userData.anchor],restTransform,
      worldRest:multiply(parent?.worldRest??identity,restTransform),
      visualLimits:structuredClone(rig.limits.get(node)??[])};
    (moving.has(node)?joints:frames).push(row);
    for(const child of node.children) {
      if (child.isMesh) readMesh(child,row);
      else visit(child,row);
    }
  }
  visit(rig.body,null);
  if (joints.length!==rig.moving.length || moving.size!==joints.length) throw Error('Unmapped joint');
  for (const mesh of registered) {
    if (seen.has(mesh)===spares.has(mesh)) throw Error('Unclassified or attached spare');
  }
  for (const mesh of spares) if (!registered.has(mesh)) throw Error('Unregistered spare');
  const inventory={designVersion,coordinateSystem,units,source:{...rig.source},
    joints:joints.sort(byId),frames:frames.sort(byId),parts:[...parts.values()].sort(byId),constraints:[]};
  for (const part of inventory.parts) part.meshes.sort((a,b)=>compare(JSON.stringify(a),JSON.stringify(b)));
  validateInventory(inventory);
  const layerCounts=layers.map((layer,i)=>{
    const list=rig.layerMeshes[i];
    const groups=inventory.parts.filter(p=>p.layer===layer);
    return {layer,registered:list.length,parts:groups.length,
      geometry:groups.reduce((sum,p)=>sum+p.meshes.length,0),
      effects:list.filter(n=>effects.has(n)).length,spares:list.filter(n=>spares.has(n)).length};
  });
  return {inventory,layerCounts,objects,groups};
}
