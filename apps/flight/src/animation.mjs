// Cache local transforms once. Neither the viewer's clock nor its floor solver
// participates in flight. All intermediate poses are pure functions of a sample.
const smooth=x=>{
  const u=Math.max(0,Math.min(1,x));
  return u*u*(3-2*u);
};

export function createAnimation(rig,adapter) {
  const {body,flames,contacts}=rig;
  const nodes=[];
  body.traverse(node=>nodes.push(node));
  function capture(pose) {
    adapter.setPose(pose);
    return nodes.map(n=>({
      position:n.position.clone(),rotation:n.quaternion.clone(),scale:n.scale.clone()
    }));
  }
  const cruise=capture('cruise'),hover=capture('vtol'),ground=capture('ground');
  const joints=[];
  for (const [i,node] of nodes.entries()) {
    const a=ground[i],b=hover[i],c=cruise[i];
    const different=t=>!a.position.equals(t.position) || !a.rotation.equals(t.rotation) ||
      !a.scale.equals(t.scale);
    if (different(b)||different(c)) joints.push({node,a,b,c});
  }
  const patches=contacts.map(mesh=>({mesh,offset:mesh.position.clone(),opacity:mesh.material.opacity}));
  for (const emitter of flames) {
    for (const sheet of emitter.children) sheet.visible=true;
  }
  let lastLift=-1,lastSweep=-1;
  function update(sample) {
    const height=sample.position[1];
    // Unfold before pitching forward. Retraction follows height even during a
    // fast descent or a go-around, without ever shifting the world origin.
    const lift=smooth(height/1.6);
    const sweep=smooth(Math.min(sample.sweep,(height-1.6)/2.4));
    if (lift!==lastLift || sweep!==lastSweep) {
      for (const {node,a,b,c} of joints) {
        node.position.lerpVectors(a.position,b.position,lift).lerp(c.position,sweep);
        node.quaternion.slerpQuaternions(a.rotation,b.rotation,lift).slerp(c.rotation,sweep);
        node.scale.lerpVectors(a.scale,b.scale,lift).lerp(c.scale,sweep);
      }
      rig.updateLinks();
      lastLift=lift;
      lastSweep=sweep;
    }
    const power=smooth(height/.9)*(.54+.46*sweep);
    flames.forEach((emitter,i)=>{
      emitter.visible=power>0;
      const width=Math.sqrt(power);
      emitter.scale.set(width,width,power*(1+.065*Math.sin(sample.time*9+i*1.73)));
    });
    adapter.apply(sample);
    for (const {mesh,offset,opacity} of patches) {
      mesh.visible=height<.3 && opacity>0;
      mesh.material.opacity=opacity*(1-smooth(height/.3));
      mesh.position.copy(offset).applyQuaternion(adapter.worldRoot.quaternion);
      mesh.position.x+=sample.position[0];
      mesh.position.z+=sample.position[2];
    }
  }
  return {update,dynamic:new Set(joints.map(j=>j.node))};
}
