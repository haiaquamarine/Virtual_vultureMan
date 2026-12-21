import { gates,LIMIT,RADIUS,SEED } from './course.mjs';

export function createLandscape({T,scene,camera}) {
  let seed=SEED;
  const random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
  // Three irregular ridgelines, outside both the flight box and chase camera.
  const count=112,vertices=[],colors=[];
  const point=(angle,r,y)=>[Math.cos(angle)*r,y,Math.sin(angle)*r];
  const triangle=(a,b,c,tint)=>{
    vertices.push(...a,...b,...c);
    for (let i=0;i<3;i++) colors.push(tint.r,tint.g,tint.b);
  };
  for (let layer=0;layer<3;layer++) {
    const edge=[],ridge=[],tint=new T.Color([0x285763,0x477582,0x73939c][layer]);
    for(let i=0;i<count;i++) {
      const a=i*2*Math.PI/count;
      edge.push(point(a,127+layer*50,-1));
      const height=8+layer*13+random()*14+7*Math.sin(7*a+layer);
      ridge.push(point(a,158+layer*50+random()*18,height));
    }
    for(let i=0;i<count;i++) {
      const j=(i+1)%count;
      triangle(edge[i],ridge[i],edge[j],tint.clone().multiplyScalar(.67+random()*.5));
      triangle(edge[j],ridge[i],ridge[j],tint.clone().multiplyScalar(.88+random()*.6));
    }
  }
  const mesh=new T.BufferGeometry();
  mesh.setAttribute('position',new T.Float32BufferAttribute(vertices,3));
  mesh.setAttribute('color',new T.Float32BufferAttribute(colors,3));
  scene.add(new T.Mesh(mesh,new T.MeshBasicMaterial({side:T.DoubleSide,vertexColors:true,fog:false})));
  const sky=new T.Mesh(new T.SphereGeometry(900,32,24),new T.ShaderMaterial({
    side:T.BackSide,depthWrite:false,
    vertexShader:`
      varying vec3 ray;
      void main(){
        ray=position;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
    fragmentShader:`
      varying vec3 ray;
      void main(){
        vec3 dir=normalize(ray);
        float level=smoothstep(.0,.65,dir.y);
        vec3 color=mix(vec3(.51,.75,.80),vec3(.026,.116,.224),level);
        float light=max(0.,dot(dir,normalize(vec3(.4,.32,1.))));
        color+=vec3(1.,.76,.41)*(.28*pow(light,15.)+smoothstep(.9988,.999,light));
        gl_FragColor=vec4(color,1.);
        #include <colorspace_fragment>
      }`
  }));
  sky.renderOrder=-1;
  scene.add(sky);
  const outline=new T.BufferGeometry().setFromPoints([[-1,-1],[-1,1],[1,1],[1,-1]]
    .map(([x,z])=>new T.Vector3(x*LIMIT,.025,z*LIMIT)));
  scene.add(new T.LineLoop(outline,new T.LineBasicMaterial({color:0xffbd65})));
  const geometry=new T.TorusGeometry(RADIUS,.13,6,64);
  const rings=gates.map(([x,y,z],i)=>{
    const ring=new T.Mesh(geometry,new T.MeshBasicMaterial({transparent:true,depthWrite:false}));
    ring.position.set(x,y,z);
    if (i%2) ring.rotation.y=Math.PI/2;
    scene.add(ring);
    return ring;
  });
  const direction=new T.Vector3(),offset=new T.Vector3();
  return (sample,mode)=>{
    sky.position.copy(camera.position);
    camera.getWorldDirection(direction);
    rings.forEach((ring,i)=>{
      const active=i===sample.gate;
      // Fade hoops that would cover the model as the camera passes through.
      const depth=offset.subVectors(ring.position,camera.position).dot(direction);
      ring.visible=(active || (i===sample.gate+1 && i!==3)) && depth>1;
      ring.material.opacity=(active?1:.19)*T.MathUtils.smoothstep(depth,1,mode==='cockpit'?4:10);
      ring.material.color.set(active?0xffc262:0x8af5ec);
    });
  };
}
