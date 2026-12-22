// Optional linear-space lens pass. UI, measurements and cross sections bypass it.
export function lens(T,own){
  const target=own(new T.WebGLRenderTarget(1,1,{type:T.HalfFloatType,depthTexture:new T.DepthTexture(1,1)}));
  const scene=new T.Scene(),camera=new T.OrthographicCamera(-1,1,1,-1,0,1);
  const uniforms={source:{value:target.texture},depth:{value:target.depthTexture},
    pixel:{value:new T.Vector2()},range:{value:new T.Vector3()},flags:{value:new T.Vector2()}};
  const material=own(new T.ShaderMaterial({uniforms,depthTest:false,depthWrite:false,
    vertexShader:'varying vec2 v; void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',
    fragmentShader:`
      uniform sampler2D source,depth;
      uniform vec2 pixel,flags;
      uniform vec3 range;
      varying vec2 v;
      void main(){
        float z=texture2D(depth,v).x;
        float dist=range.x*range.y/(range.y-z*(range.y-range.x));
        float blur=flags.x*smoothstep(0.16,0.72,(dist-range.z)/max(range.z,0.01));
        vec3 col=texture2D(source,v).rgb,soft=vec3(0.),glow=vec3(0.);
        for(int i=0;i<16;i++){
          float a=float(i)*2.4;
          vec2 delta=pixel*vec2(cos(a),sin(a))*sqrt(float(i)+1.);
          if(blur>0.) soft+=texture2D(source,v+delta*blur).rgb;
          if(flags.y>.5) glow+=max(vec3(0.),texture2D(source,v+delta*2.3).rgb-vec3(1.05));
        }
        gl_FragColor=vec4(mix(col,soft/16.,blur)+glow*.052,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}));
  scene.add(new T.Mesh(own(new T.PlaneGeometry(2,2)),material));
  return (renderer,draw,s,c,o,distance)=>{
    const {width,height}=renderer.domElement;
    target.setSize(width,height);
    uniforms.pixel.value.set(1/width,1/height);
    uniforms.range.value.set(c.near,c.far,distance);
    uniforms.flags.value.set(+o.focus,+o.glow);
    const before=renderer.getRenderTarget();
    try{renderer.setRenderTarget(target);draw(s,c);}
    finally{renderer.setRenderTarget(before);}
    draw(scene,camera);
  };
}
