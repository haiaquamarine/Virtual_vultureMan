import { measure } from './inspection.mjs';
import { kept } from './section.mjs';
import { isVisible } from './selection.mjs';

export function dimensions({min,max}) {
  return max.map((value,i)=>value-min[i]);
}

// Store surface anchors in mesh space so the two endpoints follow the rig.
export function createMeasurement({T,scene,body,camera}) {
  const points=[];
  const cyan=0x4dd0e1;
  const style={color:cyan,toneMapped:false,depthTest:false,depthWrite:false,transparent:true};
  const line=new T.Line(new T.BufferGeometry().setFromPoints([new T.Vector3(),new T.Vector3()]),
    new T.LineBasicMaterial(style));
  line.renderOrder=10;line.frustumCulled=false;
  const sphere=new T.SphereGeometry(1,16,12);
  const markers=[cyan,0xffffff].map(color=>{
    const m=new T.Mesh(sphere,new T.MeshBasicMaterial({...style,color}));
    m.renderOrder=11;
    return m;
  });
  scene.add(line,...markers);
  function clear() {
    points.length=0;
    line.visible=false;
    for (const m of markers) m.visible=false;
  }
  function add(hit) {
    if (points.length===2) clear();
    points.push({mesh:hit.object,id:hit.id,local:hit.object.worldToLocal(hit.point.clone())});
  }
  function update(plane) {
    if (!points.length) return null;
    const coords=[];
    for (const [i,p] of points.entries()) {
      const world=p.mesh.localToWorld(p.local.clone());
      if (!isVisible(p.mesh,body) || !kept(plane,world)) {
        clear();
        return null;
      }
      const marker=markers[i];
      marker.visible=true;
      marker.position.copy(world);
      marker.scale.setScalar(camera.position.distanceTo(world)*.006);
      line.geometry.attributes.position.setXYZ(i,world.x,world.y,world.z);
      coords.push(world.toArray());
    }
    line.geometry.attributes.position.needsUpdate=true;
    line.visible=points.length===2;
    return {coords,ids:points.map(p=>p.id),result:line.visible ? measure(...coords) : null};
  }
  clear();
  return {clear,add,update,get count(){return points.length;}};
}
