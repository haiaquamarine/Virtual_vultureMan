export const finishes={
  ivory:[0xd3d9d2,.34,.31], slate:[0x345160,.38,.53], core:[0x172830,.49,.47],
  nickel:[0xa2b2b7,.24,.86], cast:[0x566974,.54,.72], copper:[0xc48145,.31,.75],
  carbon:[0x172124,.42,.22], rubber:[0x10171b,.79,.02], seat:[0x7c4f38,.84,0],
  glass:[0x072331,.09,.45], stripe:[0xf7a941,.39,.26], edge:[0xc3bba1,.45,.73],
  cyan:[0x81f9fb,.18,.18,1.3], ember:[0xff6023,.24,.18,1.7]
};
const repaint={b4bfc0:'ivory',697477:'slate','333c41':'core','394345':'rubber',
  adb5b8:'nickel',a6845f:'copper','889a9f':'cast','43545a':'carbon',b5c4c6:'ivory',
  '45565e':'slate','56463b':'seat','22292b':'rubber','384b56':'slate'};
export function surfaces(T,own){
  // Periodic brushed detail. Linear data, green = roughness. No colour baking.
  function map(normal){
    const size=128,bytes=new Uint8Array(size*size*4);
    for(let i=0;i<size*size;i++){
      const x=2*Math.PI*(i%size)/size,y=2*Math.PI*Math.floor(i/size)/size;
      const grain=Math.sin(y*37+Math.sin(x*3))*.65+Math.sin(y*13+x*4)*.35;
      bytes.set(normal?[128+4*Math.sin(x*9),128+23*grain,254,255]:[255,225+28*grain,255,255],i*4);
    }
    const texture=own(new T.DataTexture(bytes,size,size));
    texture.wrapS=texture.wrapT=T.RepeatWrapping;
    texture.generateMipmaps=true;
    texture.minFilter=T.LinearMipmapLinearFilter;
    texture.magFilter=T.LinearFilter;
    texture.needsUpdate=true;
    return texture;
  }
  const normalMap=map(true),roughnessMap=map(false);
  const mats={ink:own(new T.MeshBasicMaterial({color:0x091019})),
    clay:own(new T.MeshStandardMaterial({color:0xb2b5b7,roughness:.7}))};
  for(const [name,[color,roughness,metalness,glow]] of Object.entries(finishes)){
    const detail=glow||name==='glass'?{}:{normalMap,roughnessMap,normalScale:new T.Vector2(.32,.32)};
    mats[name]=own(new T.MeshStandardMaterial({color,roughness,metalness,
      emissive:glow?color:0,emissiveIntensity:glow||0,...detail}));
  }
  const cache=new Map();
  function substitute(m,style,editable){
    if(style==='ink'||style==='clay') return mats[style];
    if(editable||!m.isMeshStandardMaterial||m.transparent||m.opacity!==1||m.emissive?.getHex())return m;
    const key=repaint[m.color.getHexString()];
    if(!key) return m;
    if(!cache.has(m)){
      const copy=own(m.clone()),p=mats[key];
      copy.color.copy(p.color);copy.metalness=p.metalness;copy.roughness=p.roughness;
      cache.set(m,copy);
    }
    return cache.get(m);
  }
  return {mats,substitute};
}
