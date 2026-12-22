// New geometry for the film only. No imported HDRI, meshes or bitmap backplates.
export function valley(T,scene){
  const root=new T.Group();
  scene.add(root);
  const geo=new T.PlaneGeometry(460,590,210,248);
  geo.rotateX(-Math.PI/2);
  const {position:p}=geo.attributes;
  const colors=[],color=new T.Color();
  for(let i=0;i<p.count;i++){
    const x=p.getX(i),z=p.getZ(i);
    const bend=5*Math.sin(z*.057);
    const slope=Math.max(0,Math.abs(x-bend)-7);
    const ridge=1-Math.abs(Math.sin(x*.083+z*.043+Math.cos(z*.083))*.73+Math.cos(z*.113+x*.08)*.26);
    const grit=Math.sin(1.17*x+z)*Math.sin(z*.73)+.6*Math.cos(x*.64+z*.31);
    const elevation=Math.min(1,slope*.018)*(13+ridge*42+6*Math.cos(z*.081)+grit*2);
    p.setY(i,elevation-13);
    color.set(elevation>36+grit*2?0xd4e3df:elevation>21?0x587281:elevation>5?0x355764:0x213f48);
    color.multiplyScalar(1+grit*.105);
    colors.push(...color.toArray());
  }
  geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));
  geo.computeVertexNormals();
  root.add(new T.Mesh(geo,new T.MeshStandardMaterial({vertexColors:true,roughness:.89,flatShading:true})));
  const water=new T.Mesh(new T.PlaneGeometry(480,600),new T.MeshStandardMaterial({
    color:0x225467,roughness:.54,metalness:.24}));
  water.rotation.x=-Math.PI/2;
  water.position.y=-9.4;
  root.add(water);
  const horizon=new T.Mesh(new T.SphereGeometry(405,48,32),new T.ShaderMaterial({
    side:T.BackSide,depthWrite:false,vertexShader:`varying vec3 v;
    void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`varying vec3 v;void main(){
      vec3 d=normalize(v);
      vec3 c=mix(vec3(.81,.8,.68),vec3(.085,.29,.51),smoothstep(-.04,.53,d.y));
      float sun=max(0.,dot(d,normalize(vec3(-.52,.28,-1.))));
      gl_FragColor=vec4(c+vec3(1.,.74,.51)*(pow(sun,17.)*.38+pow(sun,1800.)*3.),1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`}));
  horizon.renderOrder=-3;
  scene.add(horizon);
  return (on,t)=>{
    root.visible=horizon.visible=on;
    root.position.z=-(t-21.5)*29;
  };
}

export function hangar(T,scene){
  const group=new T.Group();
  scene.add(group);
  const box=new T.BoxGeometry();
  const materials=[0x1d303e,0x6b8287,0xfbb450,0xc9f6ff].map((color,i)=>
    new T.MeshStandardMaterial({color,roughness:.45,metalness:.55,emissive:i===3?color:0,emissiveIntensity:1.26}));
  const batches=materials.map(()=>[]);
  const beam=(k,x,y,z,w,h,d,rot=0)=>batches[k].push(new T.Matrix4().makeRotationZ(rot)
    .scale(new T.Vector3(w,h,d)).setPosition(x,y,z));
  for(const s of [-1,1]){
    for(let i=0;i<10;i++){
      const z=-16+i*3.4;
      beam(0,13.76*s,5.4,z,.432,10.8,.46);
      beam(1,13.76*s,5.4,z+.23,.55,10.8,.033);
      beam(0,s*11,10.15,z,5.8,.23,.33);
      beam(3,s*10.8,10,z,4.9,.07,.18);
      beam(1,s*12.48,8.94,z,.19,3.46,.2,s*.76);
      beam(2,s*13.74,1.37,z+.26,.57,.3,.03);
      for(let j=0;j<3;j++)beam(1,s*13.37,3.6+j*.216,z,.13,.11,3.4);
    }
    for(let j=0;j<16;j++){
      beam(0,s*(.43+j*.688),5,-17.22,.653,10,.19);
      beam(1,s*(.43+j*.688),4.98,-17.08,.045,10,.073);
      beam(3,s*(.42+j*.688),7.98,-17.08,.55,.79,.09);
      beam(2,s*(.42+j*.688),.91,-17.08,.55,.11,.09);
    }
    for(let j=0;j<19;j++){
      const z=-13+j*1.48;
      beam(1,s*6.68,.001,z,.77,.006,.033);
      beam(2,s*6.34,.002,z,.061,.006,.72);
    }
    beam(3,s*.071,4.99,-17.01,.066,9.96,.11);
    beam(1,s*7,3.23,-16.92,13.77,.12,.14);
  }
  for(const [i,items] of batches.entries()){
    const mesh=new T.InstancedMesh(box,materials[i],items.length);
    items.forEach((m,n)=>mesh.setMatrixAt(n,m));
    group.add(mesh);
  }
  return group;
}

export function apron(T,scene){
  const group=new T.Group(),tower=new T.BoxGeometry(),m=new T.Matrix4();
  scene.add(group);
  const walls=[],windows=[],red=[];
  for(let i=0;i<64;i++){
    const x=(i-32)*3.4,z=-53+9*Math.cos(i*5);
    const h=1.3+3.3*Math.sin(i*3.4)**2+1.5*Math.cos(i*1.8)**2;
    walls.push([x,h/2,z,3.35,h,4.2]);
    for(let j=0;j<5;j++)if((i*j)%7<4)windows.push([x+j*.53-1.2,h-.5,z+2.11,.32,.114,.02]);
    if(i%5===0)red.push([x,h+.16,z,.14,.19,.14]);
  }
  for(const s of [-1,1])for(let i=0;i<7;i++){
    const z=-31+6.5*i;
    walls.push([s*16,3.6,z,.13,7.2,.13]);
    windows.push([s*16,7.2,z,1,.24,.54]);
    red.push([s*16,7.57,z,.08,.13,.08]);
  }
  for(const [items,color] of [[walls,0x0c192a],[windows,0xffd3a6],[red,0xff4528]]){
    const g=new T.InstancedMesh(tower,new T.MeshBasicMaterial({color,fog:false}),items.length);
    items.forEach(([x,y,z,a,b,c],i)=>g.setMatrixAt(i,m.makeScale(a,b,c).setPosition(x,y,z)));
    group.add(g);
  }
  const sky=new T.Mesh(new T.SphereGeometry(410,36,20),new T.ShaderMaterial({
    side:T.BackSide,depthWrite:false,
    vertexShader:'varying vec3 v; void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:`varying vec3 v;void main(){
      vec3 d=normalize(v);
      vec3 c=mix(vec3(.125,.225,.345),vec3(.001,.009,.033),smoothstep(-.04,.37,d.y));
      gl_FragColor=vec4(c,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`}));
  sky.renderOrder=-2;
  group.add(sky);
  return group;
}
