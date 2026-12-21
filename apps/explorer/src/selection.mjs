import { createRigAdapter } from './rig-adapter.mjs';
import { kept } from './section.mjs';

export function isVisible(mesh,root) {
  if (mesh.userData.plume || !mesh.material.visible || mesh.material.opacity<=0) return false;
  let attached=false;
  for (let o=mesh;o;o=o.parent) {
    if (!o.visible) return false;
    if (o===root) attached=true;
  }
  return attached;
}

export function pick(rig,adapter,ndc,plane) {
  const {body,camera,T}=rig;
  body.updateWorldMatrix(true,true);
  camera.updateWorldMatrix(true,false);
  const ray=new T.Raycaster();
  ray.setFromCamera(ndc,camera);
  for (const hit of ray.intersectObject(body,true)) {
    const id=adapter.getPartId(hit.object);
    if (id && isVisible(hit.object,body) && kept(plane,hit.point)) {
      const depth=-hit.point.clone().applyMatrix4(camera.matrixWorldInverse).z;
      if (depth>=camera.near && depth<=camera.far) return {...hit,id};
    }
  }
  return null;
}

// A separate scene group follows the selected meshes, outside the rig.
// Reuse geometry only. Never tint a shared material or clone the rig itself.
export function createSelection(rig) {
  const {T,body,scene,layerMeshes,visible,alpha,applyLayer}=rig;
  let adapter=createRigAdapter(body);
  let selected=null, isolated=null;
  const hidden=new Set();
  const accent=new T.MeshBasicMaterial({color:0xffae42,transparent:true,opacity:.62,
    polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-1,
    side:T.DoubleSide,depthWrite:false,toneMapped:false});
  accent.forceSinglePass=true;
  // Pool grows only to the largest selected group. The rig owns all geometry.
  const pool=[];
  const highlight=new T.Group();
  scene.add(highlight);
  const originals=new Map();
  function sync() {
    for (const [overlay,mesh] of originals) {
      overlay.visible=isVisible(mesh,body);
      mesh.updateWorldMatrix(true,false);
      overlay.matrix.copy(mesh.matrixWorld);
      overlay.matrixWorldNeedsUpdate=true;
    }
  }
  function refresh() {
    layerMeshes.forEach((meshes,i)=>{
      applyLayer(i);
      for (const mesh of meshes) {
        const id=adapter.getPartId(mesh);
        if (hidden.has(id) || (isolated && id!==isolated)) mesh.visible=false;
      }
    });
    sync();
  }
  function select(id) {
    const meshes=id ? adapter.getMeshes(id) : [];
    selected=id;
    pool.push(...highlight.children);
    highlight.clear();
    originals.clear();
    for (const mesh of meshes) {
      const overlay=pool.pop()??new T.Mesh(mesh.geometry,accent);
      overlay.geometry=mesh.geometry;
      overlay.matrixAutoUpdate=false;
      overlay.renderOrder=3;
      originals.set(overlay,mesh);
      highlight.add(overlay);
    }
    if (isolated && id!==isolated) { isolated=null;refresh(); }
    else sync();
  }
  function setLayerVisibility(i,on,opacity=alpha[i]) {
    visible[i]=on;
    alpha[i]=opacity;
    refresh();
  }
  function showAll() { isolated=null;hidden.clear();refresh(); }
  function reset() {
    visible.fill(true);alpha.fill(1);
    showAll();select(null);
  }
  function isolate() {
    if (!selected) return;
    if (isolated) isolated=null;
    else {
      isolated=selected;
      hidden.delete(selected);
      const i=Number(adapter.getMeshes(selected)[0].userData.layer[1]);
      visible[i]=true;
      if (!alpha[i]) alpha[i]=1;
    }
    refresh();
  }
  function toggleHidden() {
    if (!selected) return;
    isolated=null;
    if (hidden.has(selected)) hidden.delete(selected);
    else hidden.add(selected);
    refresh();
  }
  function reindex() {
    adapter=createRigAdapter(body);
    const ids=new Set(adapter.listParts().map(p=>p.id));
    for (const id of hidden) if (!ids.has(id)) hidden.delete(id);
    if (!ids.has(isolated)) isolated=null;
    select(ids.has(selected) ? selected : null);
    refresh();
  }
  return {select,refresh,sync,reset,isolate,toggleHidden,showAll,setLayerVisibility,reindex,accent,
    get adapter(){return adapter;},get selected(){return selected;},get isolated(){return isolated;},
    isHidden:id=>hidden.has(id),get hiddenIds(){return [...hidden];}};
}

export function focusPart(rig,bounds) {
  const {T,orbit,camera}=rig;
  rig.manualCamera();
  const box=new T.Box3(new T.Vector3(...bounds.min),new T.Vector3(...bounds.max));
  const center=box.getCenter(new T.Vector3());
  const radius=box.getSize(new T.Vector3()).length()/2;
  const halfFov=T.MathUtils.degToRad(camera.fov)/2;
  const limit=Math.min(halfFov,Math.atan(Math.tan(halfFov)*camera.aspect));
  const distance=Math.max(orbit.minDistance,radius*1.16/Math.sin(limit));
  orbit.maxDistance=Math.max(orbit.maxDistance,distance);
  const damping=orbit.enableDamping;
  orbit.enableDamping=false;orbit.update();
  const offset=camera.position.clone().sub(orbit.target).setLength(distance);
  orbit.target.copy(center);camera.position.copy(center).add(offset);
  orbit.update();orbit.enableDamping=damping;
}

// Ignore pans, drags and multi-touch gestures, including the last finger up.
export function bindTap(canvas,handler) {
  const active=new Set();
  let start=null;
  canvas.addEventListener('pointerdown',e=>{
    active.add(e.pointerId);
    start=active.size===1 && e.button===0 ? [e.clientX,e.clientY] : null;
  });
  const moved=e=>start && Math.hypot(e.clientX-start[0],e.clientY-start[1])>5;
  canvas.addEventListener('pointermove',e=>{if (moved(e)) start=null;});
  canvas.addEventListener('pointercancel',e=>{active.delete(e.pointerId);start=null;});
  canvas.addEventListener('pointerup',e=>{
    if (!active.delete(e.pointerId) || !start || moved(e)) return;
    start=null;
    const r=canvas.getBoundingClientRect();
    handler({x:2*(e.clientX-r.left)/r.width-1,y:1-2*(e.clientY-r.top)/r.height});
  });
}
