import { isVisible } from './selection.mjs';

// The cockpit texture updates every 150 ms. Redraw on input or motion immediately.
export function renderGate() {
  let dirty=true,last=-Infinity,previous=false;
  function invalidate() {dirty=true;}
  function draw(now,moving,display) {
    const needed=dirty||moving||previous||(display && now-last>=150);
    previous=moving;
    if (needed) {last=now;dirty=false;}
    return needed;
  }
  return {invalidate,draw};
}

export function setupPerformance(rig) {
  const button=document.getElementById('benchmark'),output=document.getElementById('stats');
  const {renderer,orbit}=rig,gate=renderGate();
  const canvas=renderer.domElement;
  for (const event of ['click','input','change','pointerup','visibilitychange']) {
    document.addEventListener(event,gate.invalidate,true);
  }
  orbit.addEventListener('change',gate.invalidate);
  new ResizeObserver(gate.invalidate).observe(canvas);
  canvas.addEventListener('webglcontextrestored',gate.invalidate);
  let start=null,frames=0,result=null,drawn=0,skipped=0;
  button.onclick=()=>{
    button.disabled=true;start=null;frames=0;
    output.textContent='Đang đo trong 5 giây…';
  };
  function update(now,active) {
    // renderer.info describes the prior completed frame, not the one about to draw.
    if (button.disabled) {
      if (start===null) start=now;
      else if (now-start>=5000) {
        const {render,memory}=renderer.info;
        result={fps:Number((1000*frames/(now-start)).toFixed(1)),frames,elapsedMs:Math.round(now-start),
          calls:render.calls,triangles:render.triangles,geometries:memory.geometries,textures:memory.textures,
          viewport:[canvas.width,canvas.height],pose:rig.pose,device:navigator.userAgent};
        output.textContent=`${result.fps} FPS · ${result.calls} lệnh vẽ · ${result.geometries} hình học · ${result.textures} texture · ${canvas.width} × ${canvas.height}`;
        button.disabled=false;
      }
      frames++;
    }
    const moving=active || rig.moving || button.disabled ||
      (document.getElementById('burn').checked && rig.visible[2] && rig.alpha[2]>0);
    const needed=gate.draw(now,moving,rig.visible[3] && rig.alpha[3]>0);
    if (needed) drawn++;
    else skipped++;
    return needed;
  }
  return {update,snapshot:()=>({lastBenchmark:result,drawn,skipped})};
}

// Batch only repeated opaque leaf meshes for the draw itself. Between draws the
// original scene remains authoritative for bounds, selection, clipping and export.
export function createBatches({T,scene,body,layerMeshes}) {
  const groups=new Map();
  for (const mesh of layerMeshes.flat()) {
    if (mesh.userData.plume || mesh.children.length || mesh.material.transparent) continue;
    const key=mesh.geometry.uuid+'/'+mesh.material.uuid;
    if (!groups.has(key)) groups.set(key,[]);
    groups.get(key).push(mesh);
  }
  const batches=[];
  for (const meshes of groups.values()) {
    if (meshes.length<3) continue;
    const {geometry,material}=meshes[0];
    const instances=new T.InstancedMesh(geometry,material,meshes.length);
    instances.frustumCulled=false;
    instances.visible=false;
    scene.add(instances);
    batches.push({meshes,instances});
  }
  const hidden=[];
  return function draw(render) {
    try {
      for (const {meshes,instances} of batches) {
        if (instances.material.transparent) continue;
        instances.count=0;
        for (const mesh of meshes) {
          if (!isVisible(mesh,body)) continue;
          mesh.updateWorldMatrix(true,false);
          if (mesh.matrixWorld.determinant()<=0) continue;
          instances.setMatrixAt(instances.count++,mesh.matrixWorld);
          hidden.push(mesh);
          mesh.visible=false;
        }
        instances.visible=instances.count>0;
        if (instances.visible) instances.instanceMatrix.needsUpdate=true;
      }
      render();
    } finally {
      for (const mesh of hidden) mesh.visible=true;
      hidden.length=0;
      for (const {instances} of batches) instances.visible=false;
    }
  };
}
