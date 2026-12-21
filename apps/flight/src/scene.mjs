import { batchStatic } from './batching.mjs';
import { createLandscape } from './landscape.mjs';
import { createCameras } from './cameras.mjs';
import { createAnimation } from './animation.mjs';
import { createRigAdapter } from './rig-adapter.mjs';

export function createScene(rig,stage) {
  const {T,scene,renderer,camera,orbit,grid,floor,shadow}=rig;
  const adapter=createRigAdapter(rig);
  const root=adapter.worldRoot;
  const animation=createAnimation(rig,adapter);
  batchStatic(rig,animation.dynamic);
  const cameras=createCameras(rig,root);
  const landscape=createLandscape(rig);
  // Draw both grid axes on the floor itself. Thin 3D line segments vanish at
  // grazing angles in the forward views, especially on small displays.
  grid.visible=false;
  floor.scale.set(8,8,1);
  floor.material=new T.ShaderMaterial({
    uniforms:{sky:{value:scene.background},density:{value:.016}},
    vertexShader:`
      varying vec3 world;
      void main() {
        vec4 point=modelMatrix*vec4(position,1.0);
        world=point.xyz;
        gl_Position=projectionMatrix*viewMatrix*point;
      }`,
    fragmentShader:`
      varying vec3 world;
      uniform vec3 sky;
      uniform float density;
      float lineAt(vec2 cell) {
        vec2 width=max(fwidth(cell),vec2(.0001));
        vec2 dist=abs(fract(cell+.5)-.5)/width;
        vec2 lines=(1.0-smoothstep(vec2(.0),vec2(1.3),dist))*
                   (1.0-smoothstep(vec2(.23),vec2(.55),width));
        return max(lines.x,lines.y);
      }
      void main() {
        float d=length(world-cameraPosition)*density;
        float major=lineAt(world.xz*.1);
        float minor=lineAt(world.xz);
        vec3 base=vec3(.022,.052,.069);
        vec3 ink=vec3(.075,.24,.254);
        vec3 color=base+ink*(.23*minor+.67*major);
        gl_FragColor=vec4(mix(sky,color,exp(-d*d)),1.0);
        #include <colorspace_fragment>
      }`
  });
  let dirty=true;
  scene.background.set(0x497480);
  scene.fog.color.copy(scene.background);
  scene.fog.density=.013;
  scene.environmentIntensity=.85;
  camera.far=1600;
  // A fixed origin reference makes displacement visible when the camera follows.
  const marks=new T.Group();
  const paint=new T.MeshBasicMaterial({color:0x6bd8d1,transparent:true,opacity:.55,depthWrite:false});
  for (const radius of [3.3,3.55]) {
    const ring=new T.Mesh(new T.RingGeometry(radius,radius+.035,96),paint);
    ring.rotation.x=-Math.PI/2;
    marks.add(ring);
  }
  const ticks=[];
  for (let i=0;i<48;i++) {
    const a=2*Math.PI*i/48;
    for (const r of [3.59,i%6===0?4:3.73]) ticks.push(Math.sin(a)*r,0,Math.cos(a)*r);
  }
  const lines=new T.BufferGeometry();
  lines.setAttribute('position',new T.Float32BufferAttribute(ticks,3));
  marks.add(new T.LineSegments(lines,new T.LineBasicMaterial({color:0x77cfc7})));
  scene.add(marks);
  let previous=null;
  function select(name) {
    cameras.select(name);
    dirty=true;
  }
  function resize() {
    const w=stage.clientWidth,h=stage.clientHeight;
    if (!w||!h) return;
    // Bound fill cost on high-DPI screens, without changing the CSS aspect.
    renderer.setPixelRatio(Math.min(window.devicePixelRatio,1.5,Math.sqrt(580000/(w*h))));
    renderer.setSize(w,h,false);
    camera.aspect=w/h;
    select(cameras.mode);
  }
  function reset() {
    previous=null;
    root.position.set(0,0,0);
    root.quaternion.identity();
    select('orbit');
  }
  orbit.addEventListener('change',()=>{dirty=true;});
  resize();
  new ResizeObserver(resize).observe(stage);
  function render(sample) {
    const [x,y,z]=sample.position;
    const changed=!previous || sample.gate!==previous.gate || (cameras.mode==='cinematic' && sample.time!==previous.time) || previous.yaw!==sample.yaw ||
      sample.position.some((v,i)=>v!==previous.position[i]) ||
      (y>0 && sample.time!==previous.time);
    if (changed) {
      animation.update(sample);
      previous=sample;
      floor.position.set(x,-.014,z);
      shadow.position.set(x,-.003,z);
      shadow.material.opacity=.5/(1+y);
      floor.material.uniforms.density.value=scene.fog.density=.58/Math.max(36,y+15,14/camera.aspect);
    }
    cameras.update(sample.time);
    if (dirty || changed) landscape(sample,cameras.mode);
    if (dirty || changed) renderer.render(scene,camera);
    dirty=false;
  }
  return {render,select,reset};
}
