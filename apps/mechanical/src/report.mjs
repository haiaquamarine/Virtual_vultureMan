import {serialize,parseConfig,poses,maxBytes,diff} from './parameters.mjs';
import {layers,coordinateSystem} from './schema.mjs';
import {triangles} from './surface.mjs';

const config=changes=>JSON.parse(serialize(changes));
export const ranges=Object.freeze({x:[-8,8],y:[0,9],z:[-2.8,2.5]});

export function project(changes,reference,pose,hidden,section) {
  if (!Object.hasOwn(poses,pose)||![...hidden].every(layer=>layers.includes(layer)))
    throw Error('Tư thế hoặc lớp không hợp lệ.');
  if (section!==null) {
    const {axis,offset}=section;
    if (Object.keys(section).sort().join()!=='axis,offset'||!Object.hasOwn(ranges,axis)||
        !Number.isFinite(offset)||Math.abs(offset*100-Math.round(offset*100))>1e-9||
        offset<ranges[axis][0]||offset>ranges[axis][1])
      throw Error('Mặt cắt ngoài phạm vi.');
  }
  return {projectVersion:1,design:config(changes),reference:config(reference),
    pose,hidden:[...hidden].sort(),section:section&&{...section}};
}
export function parseProject(text,inventory) {
  if (typeof text!=='string'||new TextEncoder().encode(text).length>maxBytes) throw Error('Tệp vượt quá 1 MiB.');
  const p=JSON.parse(text);
  if (p?.projectVersion!==1||Object.keys(p).sort().join()!=='design,hidden,pose,projectVersion,reference,section'||
    !Array.isArray(p.hidden)||new Set(p.hidden).size!==p.hidden.length||
    p.design?.designVersion!==2||p.reference?.designVersion!==2) throw Error('Sai định dạng dự án.');
  const read=cfg=>parseConfig(JSON.stringify(cfg),inventory);
  return project(read(p.design),read(p.reference),p.pose,p.hidden,p.section);
}

// Count triangles that straddle the plane, excluding coplanar faces and
// tangencies. This is an assembly index, not a watertight contour or area.
export function crossings(T,mesh,{axis,offset}) {
  let count=0;
  for(const {a,b,c} of triangles(T,mesh)) {
    if (Math.min(a[axis],b[axis],c[axis])<offset && Math.max(a[axis],b[axis],c[axis])>offset) count++;
  }
  return count;
}
export function assembly(model,p,motion=null) {
  if (model.pose!==p.pose) throw Error('Cần trở về tư thế tĩnh trước khi xuất.');
  const parts=model.inventory.parts.map(({id,parentId,layer})=>{
    const meshes=model.parts.get(id).map(mesh=>{
      const mat=mesh.material;
      return {visible:mesh.visible,matrixWorld:mesh.matrixWorld.toArray(),
        color:'#'+mat.color.getHexString(),metalness:mat.metalness,roughness:mat.roughness,
        opacity:mat.opacity,crossings:p.section?crossings(model.T,mesh,p.section):null};
    });
    return {id,parentId,layer,meshes};
  });
  const counts=layers.map(layer=>{
    const rows=parts.filter(p=>p.layer===layer),meshes=rows.flatMap(p=>p.meshes);
    return {layer,groups:rows.length,meshes:meshes.length,visible:meshes.filter(m=>m.visible).length,
      crossingMeshes:p.section?meshes.filter(m=>m.crossings>0).length:null};
  });
  return {reportVersion:1,source:model.inventory.source,coordinateSystem,project:p,
    comparison:diff(p.reference.changes,p.design.changes),counts,parts,motion,
    limits:['Bao gồm lớp ẩn. Mặt cắt đếm tam giác nằm hai phía, không tính diện tích.',
      'Khoảng cách không dấu giữa bề mặt ở các mẫu rời rạc, không đo độ xuyên hay xác nhận an toàn.',
      'Dữ liệu từ viewer và tham số thử nghiệm. Sai khác M1 vẫn chờ duyệt.']};
}
