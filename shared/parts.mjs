import {bindRig} from '../apps/mechanical/src/rig-adapter.mjs';
import {createRigAdapter} from '../apps/explorer/src/rig-adapter.mjs';
import {snapshot,targets,hatch} from '../apps/mechanical/src/parameters.mjs';

// Only primitive keys cross a frame boundary. Never derive a part from a UUID.
export function registry(rig) {
  const {groups,objects}=bindRig(rig);
  const explorer=createRigAdapter(rig.body);
  const byMesh=new WeakMap(),pairs=[],parents=new Set();
  let count=0;
  for(const [id,meshes] of groups) {
    const owner=explorer.getPartId(meshes[0]);
    for(const mesh of meshes) {
      if(!owner||byMesh.has(mesh)||explorer.getPartId(mesh)!==owner)
        throw Error('Ánh xạ không nhất quán tại '+id);
      byMesh.set(mesh,id);
      count++;
    }
    parents.add(owner);
    pairs.push([id,owner]);
  }
  if(count!==882||pairs.length!==451||parents.size!==251||
     explorer.listParts().length!==parents.size||
     Object.keys(targets).some(id=>groups.get(id)?.length!==1))
    throw Error('Danh mục khác E1/M1. Hãy kiểm tra cây gốc.');
  return {groups,objects,byMesh,pairs,count};
}

export function catalog(pairs) {
  const owner=new Map(pairs),children=new Map();
  for(const [id,parent] of pairs) {
    if(!children.has(parent)) children.set(parent,[]);
    children.get(parent).push(id);
  }
  function options(parent,hit) {
    if(!children.has(parent)) throw Error('Hãy chọn một bộ phận có trong danh mục gốc.');
    if(hit && owner.get(hit)!==parent) throw Error('Chi tiết đã đổi. Hãy chọn lại.');
    return hit?[hit]:children.get(parent).slice();
  }
  return {owner,children,options};
}

// Use a fresh render rig once, before selection overlays or static batching.
// The hatch dial is applied after each pose solve, never accumulated.
export function decorate(rig,parts,changes) {
  const values=snapshot(changes);
  for(const [id,row] of Object.entries(values)) {
    const [mesh]=parts.groups.get(id);
    mesh.scale.x*=row.width??1;
    mesh.position.z+=row.offsetZ??0;
    if(row.color) {
      mesh.material=mesh.material.clone();
      mesh.material.color.set(row.color);
      rig.mats?.[2].set('suite-'+id,mesh.material);
    }
  }
  const hinge=parts.objects.get('cockpit.hatch');
  hinge.position.y+=values[hatch]?.pivotY??0;
  const angle=values[hatch]?.angle??0;
  if(angle&&!rig.movingNodes) {
    hinge.rotation.x+=angle;
    if(rig.bake) {
      const bake=rig.bake;
      rig.bake=name=>{bake(name);hinge.rotation.x+=angle;};
    }
  }
  rig.body.updateMatrixWorld(true);
}
