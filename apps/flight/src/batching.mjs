// Merge only rigid, opaque siblings on the same joint. Keep all actuators,
// transparent materials, articulated links and effect nodes independent.
export function batchStatic({T,body},dynamic) {
  const groups=new Map();
  body.traverseVisible(node=>{
    if (!node.isMesh || node.children.length || dynamic.has(node) || node.userData.plume ||
        node.material.transparent || Array.isArray(node.material) ||
        Object.keys(node.geometry.attributes).sort().join()!=='normal,position,uv' ||
        node.matrix.determinant()<=0) return;
    const key=node.parent.id+':'+node.material.id;
    if (!groups.has(key)) groups.set(key,[]);
    groups.get(key).push(node);
  });
  let saved=0;
  for (const nodes of groups.values()) {
    if (nodes.length<2) continue;
    const pos=[],norm=[],uv=[],index=[];
    for (const node of nodes) {
      const geo=node.geometry.clone().applyMatrix4(node.matrix);
      const offset=pos.length/3;
      for(const [attr,out] of [['position',pos],['normal',norm],['uv',uv]]) {
        for(const n of geo.attributes[attr].array) out.push(n);
      }
      const count=geo.index?.count??geo.attributes.position.count;
      for(let i=0;i<count;i++) index.push(offset+(geo.index?geo.index.getX(i):i));
      node.visible=false;
    }
    const geo=new T.BufferGeometry();
    geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));
    geo.setAttribute('normal',new T.Float32BufferAttribute(norm,3));
    geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
    geo.setIndex(index);
    const batch=new T.Mesh(geo,nodes[0].material);
    nodes[0].parent.add(batch);
    saved+=nodes.length-1;
  }
  return saved;
}
