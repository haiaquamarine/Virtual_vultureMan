import {compareBoxes,validateBox} from './geometry.mjs';

export const tolerance=1e-6; // Numerical grouping in metres only.
export const rules=Object.freeze(['left','right'].map(side=>{
  const knee='leg.'+side+'.knee.l1.';
  return Object.freeze({
    a:knee+'ankle-shaft',b:knee+'ankle-sleeve',
    poses:Object.freeze(['spread','ground','boarding']),
    reason:'Trục trượt trong ống bọc cùng bên theo ankleLinks của viewer. Chỉ bỏ qua cặp này.'
  });
}));

// Vertices are already expressed in the mesh frame. Transform each one exactly
// once. Never reuse a local geometry.boundingBox as a world box.
export function worldBox(mesh) {
  const points=mesh.geometry.getAttribute('position');
  const p=mesh.position.clone();
  const min=[Infinity,Infinity,Infinity],max=[-Infinity,-Infinity,-Infinity];
  mesh.updateWorldMatrix(true,false);
  for(let i=0;i<points.count;i++) {
    p.fromBufferAttribute(points,i).applyMatrix4(mesh.matrixWorld);
    for(let axis=0;axis<3;axis++) {
      const v=p.getComponent(axis);
      min[axis]=Math.min(min[axis],v);
      max[axis]=Math.max(max[axis],v);
    }
  }
  const box={min,max};
  validateBox(box);
  return box;
}
function visible(mesh) {
  for (let node=mesh;node;node=node.parent) if (!node.visible) return false;
  return mesh.material.visible && mesh.material.opacity>0;
}

export function collectBoxes(parts,visibleOnly=false) {
  const boxes=[];
  for (const [id,meshes] of parts) for (const mesh of meshes) {
    if (!visibleOnly || visible(mesh)) boxes.push({id,mesh,box:worldBox(mesh)});
  }
  return boxes;
}

// Sweep along X and compare Y/Z on surviving mesh pairs. A group pair appears
// once, with one example mesh pair. An overlap takes priority over a near touch.
export function broadPhase(boxes,pose) {
  const sorted=[...boxes].sort((a,b)=>a.box.min[0]-b.box.min[0]);
  const pairs=new Map();
  for(let i=0;i<sorted.length;i++) {
    const left=sorted[i];
    for(let j=i+1;j<sorted.length;j++) {
      const right=sorted[j];
      if (right.box.min[0]>left.box.max[0]+tolerance) break;
      if (right.id===left.id) continue;
      const [a,b]=left.id<right.id?[left,right]:[right,left];
      const result=compareBoxes(a.box,b.box,tolerance);
      if (result.relation==='separated') continue;
      const key=a.id+'|'+b.id;
      const prev=pairs.get(key);
      const count=(prev?.count??0)+1;
      if (prev && (prev.relation==='overlap-candidate'||result.relation===prev.relation)) {
        prev.count=count;
        continue;
      }
      const rule=rules.find(r=>r.poses.includes(pose) && r.a===a.id && r.b===b.id);
      pairs.set(key,{...result,key,a,b,count,pose,reason:rule?.reason??null,
        status:rule?'ignored':result.relation==='overlap-candidate'?'candidate':'touch'});
    }
  }
  return [...pairs.values()].sort((a,b)=>a.key<b.key?-1:a.key>b.key?1:0);
}

export function inspect(model,visibleOnly=false) {
  const boxes=collectBoxes(model.parts,visibleOnly);
  const issues=broadPhase(boxes,model.pose);
  return {issues,meshCount:boxes.length,visibleOnly,pose:model.pose};
}
