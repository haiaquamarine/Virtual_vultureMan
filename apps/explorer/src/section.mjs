// Three.js clips negative signed distances. Keep the same half-space for picking.
export function sectionPlane(T,axis,offset,reverse=false) {
  if (!['X','Y','Z'].includes(axis) || !Number.isFinite(offset)) throw RangeError('Invalid section');
  const normal = new T.Vector3();
  normal[axis.toLowerCase()] = reverse ? 1 : -1;
  return new T.Plane(normal,reverse ? -offset : offset);
}

export const kept = (plane,point) => !plane || plane.distanceToPoint(point) >= -1e-7;

export function createSection(rig,accent) {
  const {T,renderer,layerMeshes}=rig;
  const materials=new Set([accent,...layerMeshes.flat().map(m=>m.material)]);
  const original=new Map([...materials].map(m=>[m,[m.clippingPlanes,m.clipShadows]]));
  const initial=renderer.localClippingEnabled;
  let plane=null;
  function set(axis,offset,reverse) {
    const next=axis ? sectionPlane(T,axis,offset,reverse) : null;
    if (next && plane) {
      plane.copy(next);
      return;
    }
    if (!next && !plane) return;
    plane=next;
    renderer.localClippingEnabled=Boolean(plane)||initial;
    for (const [mat,[planes,shadows]] of original) {
      mat.clippingPlanes=plane ? [plane] : planes;
      mat.clipShadows=plane ? true : shadows;
      mat.needsUpdate=true;
    }
  }
  return {set,get plane(){return plane;}};
}

// Geometry extents change as wings fold and flight poses move along Z.
export function axisRange(T,body,axis) {
  body.updateWorldMatrix(true,true);
  const bounds=new T.Box3(), box=new T.Box3();
  body.traverse(m=>{
    if (!m.isMesh || m.userData.plume) return;
    if (!m.geometry.boundingBox) m.geometry.computeBoundingBox();
    bounds.union(box.copy(m.geometry.boundingBox).applyMatrix4(m.matrixWorld));
  });
  const key=axis.toLowerCase();
  return [Math.floor(bounds.min[key]*100)/100,Math.ceil(bounds.max[key]*100)/100];
}
