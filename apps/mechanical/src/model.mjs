import {bindRig} from './rig-adapter.mjs';
import {snapshot,poses,hatch,targets} from './parameters.mjs';

// Solver and editable scene have separate object trees. Only seven editable
// shells own cloned resources. Other geometry and materials remain read-only.
export function createModel(rig) {
  const {groups,inventory,objects}=bindRig(rig);
  const root=rig.body.clone(true);
  const copies=new Map(),ids=new Map(),parts=new Map(),colors=new Map(),owned=[];
  function pair(a,b) {
    copies.set(a,b);
    a.children.forEach((child,i)=>pair(child,b.children[i]));
  }
  pair(rig.body,root);
  for (const [id,meshes] of groups) {
    const list=meshes.map(m=>copies.get(m));
    for (const mesh of list) ids.set(mesh,id);
    parts.set(id,list);
  }
  for (const id of Object.keys(targets)) {
    const list=parts.get(id);
    if (list?.length!==1) throw Error('Không nhận diện được chi tiết '+id);
    const mesh=list[0];
    mesh.geometry=mesh.geometry.clone();
    mesh.material=mesh.material.clone();
    owned.push(mesh.geometry,mesh.material);
    colors.set(id,'#'+mesh.material.color.getHexString());
  }
  const hinge=copies.get(objects.get('cockpit.hatch'));
  let pose=null;
  function update(changes,name,hidden=new Set()) {
    const values=snapshot(changes);
    if (!Object.hasOwn(poses,name)) throw Error('Tư thế không hợp lệ.');
    if (pose!==name) {
      // Resolve the preset on the reference rig before applying any local edits.
      rig.bake(name);
      pose=name;
    }
    apply(values,hidden);
  }

  // Free seeks restart the transition. Only a forward scan can continue
  // a previously initialized transition before its endpoint.
  function frame(changes,from,to,fraction,hidden=new Set(),resume=false) {
    const values=snapshot(changes);
    if (!Object.hasOwn(poses,from)||!Object.hasOwn(poses,to)||from===to||
        !Number.isFinite(fraction)||fraction<0||fraction>1) throw Error('Mẫu chuyển động không hợp lệ.');
    pose=null;
    const seconds=rig.sample(from,to,fraction,resume);
    apply(values,hidden);
    return seconds;
  }
  function apply(values,hidden) {
    for (const [source,copy] of copies) {
      copy.position.copy(source.position);
      copy.quaternion.copy(source.quaternion);
      copy.scale.copy(source.scale);
      if (source.isMesh) copy.visible=!source.userData.plume&&!hidden.has(source.userData.layer);
    }
    for(const id of colors.keys()) {
      const mesh=parts.get(id)[0],change=values[id];
      mesh.scale.x*=change?.width??1;
      mesh.position.z+=change?.offsetZ??0;
      mesh.material.color.copy(groups.get(id)[0].material.color);
      if (change?.color) mesh.material.color.set(change.color);
    }
    hinge.position.y+=values[hatch]?.pivotY??0;
    if (values[hatch]?.angle) hinge.rotation.x+=values[hatch].angle;
    root.updateMatrixWorld(true);
  }
  function dispose() {
    root.removeFromParent();
    for(const resource of owned) resource.dispose();
  }
  update({},'spread');
  return {T:rig.T,frame,root,parts,colors,inventory,ids,update,dispose,get pose(){return pose;}};
}
