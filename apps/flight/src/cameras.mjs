export const views=['orbit','chase','cockpit','cinematic'];

export function createCameras(rig,root) {
  const {T,camera,orbit,waist}=rig;
  const previous=new T.Vector3(),delta=new T.Vector3(),target=new T.Vector3();
  let mode='orbit',distance=32;
  orbit.enablePan=false;
  orbit.maxPolarAngle=Math.PI/2-.02;
  function select(name) {
    if (!views.includes(name)) throw RangeError('Unknown view');
    mode=name;
    orbit.enabled=name==='orbit';
    root.visible=name!=='cockpit';
    camera.fov=name==='cockpit'?74:42;
    camera.updateProjectionMatrix();
    // In the two forward views the camera looks along +Z, so mirror the canvas
    // to keep the project's +X on screen right. Text overlays are separate.
    rig.renderer.domElement.style.transform=name==='cockpit'||name==='chase'?'scaleX(-1)':'';
    const slope=Math.tan(T.MathUtils.degToRad(camera.fov/2));
    distance=Math.max(21,14.7/(slope*camera.aspect));
    if (orbit.enabled) {
      orbit.maxDistance=Math.max(38,distance*1.15);
      orbit.enableDamping=false;
      orbit.update();
      previous.copy(root.position);
      orbit.target.copy(root.position).add(new T.Vector3(0,4,0));
      camera.position.set(-.78,.23,1).normalize().multiplyScalar(distance).add(orbit.target);
      orbit.update();
      orbit.enableDamping=true;
    }
    update();
  }
  function update(time=0) {
    if (mode==='orbit') {
      delta.subVectors(root.position,previous);
      orbit.target.add(delta);
      camera.position.add(delta);
      previous.copy(root.position);
      orbit.update();
      return;
    }
    if (mode==='cinematic') {
      const angle=time*.17+.9;
      camera.position.set(Math.sin(angle)*distance,6+distance*(.26+.1*Math.sin(angle)),Math.cos(angle)*distance).add(root.position);
      target.copy(root.position);
      target.y+=4;
    } else if (mode==='chase') {
      camera.position.set(0,4+distance*.27,-distance).applyQuaternion(root.quaternion).add(root.position);
      target.set(0,4,2).applyQuaternion(root.quaternion).add(root.position);
    } else {
      // Stabilized eye in the chest. Hide the opaque shell only in this view.
      waist.localToWorld(camera.position.set(0,2.07,.12));
      target.set(0,-.24,1).applyQuaternion(root.quaternion).add(camera.position);
    }
    camera.lookAt(target);
    camera.updateMatrixWorld();
  }
  return {select,update,get mode(){return mode;}};
}
