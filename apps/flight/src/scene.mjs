import { createRigAdapter } from './rig-adapter.mjs';

export function createScene(rig,stage) {
  const {T,scene,renderer,camera,orbit,grid,floor,shadow,contacts}=rig;
  const adapter=createRigAdapter(rig);
  const root=adapter.worldRoot;
  const center=new T.Vector3(),size=new T.Vector3(),delta=new T.Vector3();
  const previous=new T.Vector3();
  const bounds=new T.Box3(),box=new T.Box3();
  let dirty=true;
  scene.background.set(0x203744);
  scene.fog.color.copy(scene.background);
  scene.fog.density=.013;
  scene.environmentIntensity=.85;
  grid.material.opacity=.7;
  floor.material.color.set(0x162931);
  orbit.enablePan=false;
  orbit.maxPolarAngle=Math.PI/2-.015;
  orbit.maxDistance=65;

  // A fixed origin reference makes displacement visible when the camera follows.
  const marks=new T.Group();
  const paint=new T.MeshBasicMaterial({color:0x6bd8d1,transparent:true,opacity:.55,depthWrite:false});
  for (const radius of [3.3,3.55]) {
    const ring=new T.Mesh(new T.RingGeometry(radius,radius+.035,96),paint);
    ring.rotation.x=-Math.PI/2;
    marks.add(ring);
  }
  const ticks=[];
  for (let i=0;i<48;i++) {
    const a=2*Math.PI*i/48;
    for (const r of [3.59,i%6===0?4:3.73]) ticks.push(Math.sin(a)*r,0,Math.cos(a)*r);
  }
  const lines=new T.BufferGeometry();
  lines.setAttribute('position',new T.Float32BufferAttribute(ticks,3));
  marks.add(new T.LineSegments(lines,new T.LineBasicMaterial({color:0x77cfc7})));
  scene.add(marks);
  const contactBase=contacts.map(mesh=>mesh.position.clone());

  function measurePose() {
    root.updateMatrixWorld(true);
    bounds.makeEmpty();
    rig.body.traverseVisible(m=>{
      if (!m.isMesh || m.userData.plume) return;
      if (!m.geometry.boundingBox) m.geometry.computeBoundingBox();
      bounds.union(box.copy(m.geometry.boundingBox).applyMatrix4(m.matrixWorld));
    });
    bounds.getCenter(center).sub(root.position);
    bounds.getSize(size);
    contacts.forEach((m,i)=>contactBase[i].copy(m.position));
  }
  function fit() {
    // Fit the entire local box in the default oblique view, even in portrait.
    const offset=new T.Vector3(.32,.33,1).normalize();
    const rotation=new T.Matrix4().lookAt(offset,new T.Vector3(),camera.up).transpose();
    const p=new T.Vector3(),slope=Math.tan(T.MathUtils.degToRad(camera.fov/2));
    let distance=0;
    for (const x of [-.5,.5]) for (const y of [-.5,.5]) for (const z of [-.5,.5]) {
      p.set(x,y,z).multiply(size).applyMatrix4(rotation);
      distance=Math.max(distance,p.z+Math.abs(p.x)/(slope*camera.aspect*.89),p.z+Math.abs(p.y)/(slope*.75));
    }
    orbit.enableDamping=false;orbit.update();
    orbit.maxDistance=Math.max(distance*1.2,65);
    orbit.target.copy(root.position).add(center);
    camera.position.copy(orbit.target).addScaledVector(offset,distance);
    orbit.update();orbit.enableDamping=true;
    previous.copy(root.position);
    dirty=true;
  }
  function resize() {
    const w=stage.clientWidth,h=stage.clientHeight;
    if (!w||!h) return;
    renderer.setSize(w,h,false);
    camera.aspect=w/h;
    camera.updateProjectionMatrix();
    fit();
  }
  function setPose(name) {
    if (adapter.pose===name) return;
    adapter.setPose(name);
    measurePose();
    fit();
  }
  function reset() {
    const changed=adapter.pose!=='spread';
    adapter.reset();
    // The existing contacts already include the last rendered XZ offset.
    if (changed) measurePose();
    fit();
  }
  orbit.addEventListener('change',()=>{dirty=true;});
  measurePose();
  resize();
  new ResizeObserver(resize).observe(stage);
  const newQuaternion=new T.Quaternion();
  function render(sample) {
    const [x,y,z]=sample.position;
    const moved=!root.position.equals(delta.fromArray(sample.position)) ||
      !root.quaternion.equals(newQuaternion.fromArray(sample.orientation));
    if (moved || dirty) {
      adapter.apply(sample);
      delta.subVectors(root.position,previous);
      orbit.target.add(delta);
      camera.position.add(delta);
      previous.copy(root.position);
      grid.position.set(Math.round(x),-.01,Math.round(z));
      floor.position.set(x,-.014,z);
      shadow.position.set(x,-.003,z);
      shadow.material.opacity=.5/(1+y);
      contacts.forEach((m,i)=>{
        m.position.copy(contactBase[i]);m.position.x+=x;m.position.z+=z;
        m.visible=y<.001;
      });
    }
    orbit.update();
    if (dirty || moved) renderer.render(scene,camera);
    dirty=false;
  }
  return {render,setPose,reset,fit,adapter};
}
