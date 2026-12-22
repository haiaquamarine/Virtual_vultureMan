export function viewport(rig,model,host,onPick) {
  const {T,scene,camera,orbit,renderer}=rig;
  const canvas=renderer.domElement;
  // The solver's own body is retained privately, never edited or rendered.
  rig.body.parent.visible=false;
  scene.add(model.root);
  scene.background.set(0x203844);
  scene.fog.color.copy(scene.background);
  scene.fog.density=.009;
  orbit.maxDistance=125;
  orbit.minDistance=.18;
  camera.near=.015;
  camera.far=300;
  let dirty=true,focus=[],down=null;
  const backdrop=scene.children.filter(o=>o.isMesh||o.isGridHelper).map(o=>[o,o.visible]);
  const slots=[0x5bf4cb,0xffaa54].map(color=>{
    const box=new T.Box3Helper(new T.Box3(),color);
    const tint=new T.MeshBasicMaterial({color,transparent:true,opacity:.3,depthTest:false,depthWrite:false,side:T.DoubleSide});
    box.material.depthTest=false;
    box.material.transparent=true;
    box.renderOrder=10;
    scene.add(box);
    return {box,tint,overlays:[]};
  });
  function bounds(meshes) {
    const box=new T.Box3();
    for (const mesh of meshes) box.expandByObject(mesh,true);
    return box;
  }
  function mark(a=[],b=[],framing=[...a,...b]) {
    focus=framing;
    for(const [i,meshes] of [a,b].entries()) {
      const {box,tint,overlays}=slots[i];
      for (const m of overlays) m.removeFromParent();
      overlays.length=0;
      box.visible=meshes.length>0;
      if (!box.visible) continue;
      box.box.copy(bounds(meshes));
      for (const mesh of meshes) {
        if (!mesh.visible) continue;
        const overlay=new T.Mesh(mesh.geometry,tint);
        overlay.matrixAutoUpdate=false;
        overlay.matrix.copy(mesh.matrixWorld);
        overlay.renderOrder=8+i;
        scene.add(overlay);
        overlays.push(overlay);
      }
    }
    dirty=true;
  }
  function fit(close=false) {
    const meshes=close && focus.length?focus:[...model.ids.keys()];
    const area=bounds(meshes),size=area.getSize(new T.Vector3());
    const direction=new T.Vector3(close ? .28 : .39,close ? .25 : .40,1).normalize();
    const slope=Math.tan(T.MathUtils.degToRad(camera.fov/2));
    const distance=Math.max(size.x/camera.aspect,size.y/.72,size.z*.65)/(1.65*slope)+size.z*.6;
    orbit.enableDamping=false;
    orbit.update();
    area.getCenter(orbit.target);
    camera.position.copy(orbit.target).addScaledVector(direction,Math.max(.4,distance));
    orbit.update();
    orbit.enableDamping=true;
    dirty=true;
  }
  function resize() {
    const w=host.clientWidth,h=host.clientHeight;
    if (!w||!h) return;
    renderer.setSize(w,h,false);
    camera.aspect=w/h;
    camera.updateProjectionMatrix();
    fit();
  }
  const observer=new ResizeObserver(resize);
  observer.observe(host);
  resize();
  const ray=new T.Raycaster();
  canvas.addEventListener('pointerdown',event=>{
    down=event.isPrimary && event.button===0?event:null;
  });
  canvas.addEventListener('pointerup',event=>{
    if (!down||down.pointerId!==event.pointerId||Math.hypot(event.clientX-down.clientX,event.clientY-down.clientY)>5) return;
    const rect=canvas.getBoundingClientRect();
    const x=(event.clientX-rect.left)/rect.width,y=(event.clientY-rect.top)/rect.height;
    ray.setFromCamera({x:2*x-1,y:1-2*y},camera);
    const hit=ray.intersectObjects([...model.ids.keys()].filter(m=>m.visible),false)
      .find(h=>renderer.clippingPlanes.every(plane=>plane.distanceToPoint(h.point)>=0));
    if (hit) onPick(model.ids.get(hit.object));
  });
  orbit.addEventListener('change',()=>{dirty=true;});
  let frame;
  function draw() {
    orbit.update();
    if (dirty) {renderer.render(scene,camera);dirty=false;}
    frame=requestAnimationFrame(draw);
  }
  draw();
  function dispose() {
    cancelAnimationFrame(frame);
    observer.disconnect();
    orbit.dispose();
    for (const {box,tint} of slots) {box.geometry.dispose();box.material.dispose();tint.dispose();}
    model.dispose();
    renderer.dispose();
  }
  function clip(section) {
    for(const [object,visible] of backdrop) object.visible=!section&&visible;
    renderer.clippingPlanes=[];
    if(section) {
      const normal=new T.Vector3();
      normal[section.axis]=-1;
      renderer.clippingPlanes=[new T.Plane(normal,section.offset)];
    }
    dirty=true;
  }
  return {fit,mark,dispose,clip};
}
