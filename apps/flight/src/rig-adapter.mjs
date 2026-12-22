export const POSES=Object.freeze(['spread','ground','vtol','cruise','boarding']);

function unit(q) {
  if (!Array.isArray(q) || q.length!==4 || ![0,1,2,3].every(i=>Number.isFinite(q[i])) ||
      Math.abs(Math.hypot(...q)-1)>1e-6)
    throw TypeError('Expected a unit quaternion [x,y,z,w]');
}

export function createRigAdapter(rig) {
  const {T,scene,body,origin,moving}=rig;
  const worldRoot=new T.Group();
  worldRoot.name='FlightWorldRoot';
  scene.add(worldRoot);
  let pose=null;
  function setPose(name) {
    if (!POSES.includes(name)) throw RangeError('Unknown F1 pose');
    if (pose===name) return;
    // Solve once under the viewer's identity parent. Never solve ground contact
    // in world space or feed the solver the simulator's altitude.
    origin.add(body);
    origin.updateWorldMatrix(true,false);
    try {
      rig.bake(name);
      for (const joint of moving) unit(joint.quaternion.toArray());
      // Preserve static stance calibration (notably the folded legs in boarding).
      // Air poses carry an illustrative lift/travel which must be removed entirely.
      if (name==='vtol' || name==='cruise') body.position.set(0,0,0);
      pose=name;
    } finally {
      worldRoot.add(body);
      worldRoot.updateMatrixWorld(true);
    }
  }
  function apply({position,orientation}) {
    if (!Array.isArray(position) || position.length!==3 || ![0,1,2].every(i=>Number.isFinite(position[i])) || position[1]<0)
      throw TypeError('Invalid world position');
    unit(orientation);
    worldRoot.position.fromArray(position);
    worldRoot.quaternion.fromArray(orientation).normalize();
    worldRoot.updateMatrixWorld(true);
  }
  function reset() {
    worldRoot.position.set(0,0,0);
    worldRoot.quaternion.identity();
    setPose('spread');
    worldRoot.updateMatrixWorld(true);
  }
  reset();
  return {worldRoot,setPose,apply,reset,get pose(){return pose;}};
}
