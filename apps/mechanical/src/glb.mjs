// Static glTF 2.0 for the pinned rig. Local TRS preserves its hierarchy.
// Hidden layers stay in the asset. Visibility and clipping are Studio metadata.
function png(texture) {
  const {image}=texture;
  const canvas=document.createElement('canvas');
  canvas.width=image.width;
  canvas.height=image.height;
  const ctx=canvas.getContext('2d');
  if(texture.isDataTexture) {
    const pixels=ctx.createImageData(image.width,image.height);
    pixels.data.set(image.data);
    // glTF samples roughness in G and metallic in B. Only G varies here.
    for(let i=2;i<pixels.data.length;i+=4) pixels.data[i]=255;
    ctx.putImageData(pixels,0,0);
  } else {
    if(texture.flipY) {ctx.translate(0,image.height);ctx.scale(1,-1);}
    ctx.drawImage(image,0,0);
  }
  return Uint8Array.from(atob(canvas.toDataURL('image/png').split(',')[1]),c=>c.charCodeAt(0));
}

const aligned=n=>Math.ceil(n/4)*4;
export function glb(model,project,encodeImage=png) {
  if (model.pose!==project.pose) throw Error('Tư thế xuất không khớp dự án.');
  const doc={asset:{version:'2.0',generator:'Mechanical Design Studio',extras:{project}},
    scene:0,scenes:[{name:project.pose,nodes:[0]}],nodes:[],meshes:[],materials:[],
    accessors:[],bufferViews:[],images:[],textures:[],samplers:[{wrapS:10497,wrapT:10497},{wrapS:33071,wrapT:33071}]};
  const blocks=[],geometries=new Map(),materials=new Map(),textures=new Map();
  let length=0;
  function bufferView(data,target) {
    blocks.push(new Uint8Array(data.buffer,data.byteOffset,data.byteLength));
    const id=doc.bufferViews.push({buffer:0,byteOffset:length,byteLength:data.byteLength,target})-1;
    length+=aligned(data.byteLength);
    return id;
  }
  function texture(map) {
    if(!textures.has(map)) {
      const source=doc.images.push({bufferView:bufferView(encodeImage(map)),mimeType:'image/png'})-1;
      textures.set(map,doc.textures.push({source,sampler:map.isDataTexture?0:1})-1);
    }
    return {index:textures.get(map)};
  }
  function material(m) {
    if(materials.has(m)) return materials.get(m);
    const pbr={baseColorFactor:[...m.color.toArray(),m.opacity],metallicFactor:m.metalness,roughnessFactor:m.roughness};
    if(m.map) pbr.baseColorTexture=texture(m.map);
    if(m.roughnessMap) pbr.metallicRoughnessTexture=texture(m.roughnessMap);
    const result={pbrMetallicRoughness:pbr,doubleSided:m.side===2,alphaMode:m.transparent?'BLEND':'OPAQUE',
      emissiveFactor:m.emissive.toArray().map(c=>c*Math.min(1,m.emissiveIntensity))};
    if(m.emissiveMap) result.emissiveTexture=texture(m.emissiveMap);
    if(m.emissiveIntensity>1) {
      doc.extensionsUsed=['KHR_materials_emissive_strength'];
      result.extensions={KHR_materials_emissive_strength:{emissiveStrength:m.emissiveIntensity}};
    }
    const index=doc.materials.push(result)-1;
    materials.set(m,index);
    return index;
  }
  function attribute(attr,type,unit=false) {
    const data=new Float32Array(attr.array);
    if(unit) for(let i=0;i<data.length;i+=3) {
      const norm=Math.hypot(data[i],data[i+1],data[i+2]);
      if(norm) for(let j=0;j<3;j++) data[i+j]/=norm;
      else data[i+1]=1;
    }
    const acc={bufferView:bufferView(data,34962),componentType:5126,count:attr.count,type};
    if(!unit&&type==='VEC3') {
      const b=new model.T.Box3().setFromBufferAttribute(attr);
      acc.min=b.min.toArray();
      acc.max=b.max.toArray();
    }
    return doc.accessors.push(acc)-1;
  }
  function primitive({geometry:g,material:m}) {
    if(!geometries.has(g)) {
      const {position,normal,uv}=g.attributes;
      const attributes={POSITION:attribute(position,'VEC3'),NORMAL:attribute(normal,'VEC3',true)};
      const result={attributes,uv};
      if(g.index) result.indices=doc.accessors.push({bufferView:bufferView(g.index.array,34963),
        componentType:g.index.array instanceof Uint32Array?5125:5123,count:g.index.count,type:'SCALAR'})-1;
      geometries.set(g,result);
    }
    const data=geometries.get(g),attributes={...data.attributes};
    if(m.map||m.roughnessMap) attributes.TEXCOORD_0=data.texcoord??=attribute(data.uv,'VEC2');
    return {attributes,indices:data.indices,material:material(m)};
  }
  function visit(object) {
    const id=model.ids.get(object);
    const node={name:id||object.name||'Frame',translation:object.position.toArray(),
      rotation:object.quaternion.clone().normalize().toArray(),scale:object.scale.toArray()};
    const index=doc.nodes.push(node)-1;
    if (id) {
      node.extras={id,layer:object.userData.layer,visible:object.visible};
      node.mesh=doc.meshes.push({name:id,primitives:[primitive(object)]})-1;
    } else {
      const children=object.children.filter(o=>o.isMesh?model.ids.has(o):!o.userData.bank);
      if (children.length) node.children=children.map(visit);
    }
    return index;
  }
  visit(model.root);
  if(doc.meshes.length!==model.ids.size) throw Error('Thiếu mesh khi xuất GLB.');
  doc.buffers=[{byteLength:length}];
  const json=new TextEncoder().encode(JSON.stringify(doc)),n=aligned(json.length);
  const bytes=new Uint8Array(28+n+length),view=new DataView(bytes.buffer);
  const word=(i,x)=>view.setUint32(i,x,true);
  word(0,0x46546c67);
  word(4,2);
  word(8,bytes.length);
  word(12,n);
  word(16,0x4e4f534a);
  bytes.fill(32,20,20+n);
  bytes.set(json,20);
  word(20+n,length);
  word(24+n,0x004e4942);
  blocks.forEach((block,i)=>bytes.set(block,28+n+doc.bufferViews[i].byteOffset));
  return bytes;
}
