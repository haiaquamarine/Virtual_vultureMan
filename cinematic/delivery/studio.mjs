import {loadViewer} from '../../apps/mechanical/src/viewer.mjs';
import {registry} from '../../shared/parts.mjs';
import {connect} from '../src/display.mjs';
import {valley,hangar,apron} from './scenery.mjs';
import {shot,width,height} from './timeline.mjs';

export async function studio(){
  const rig=await loadViewer(document.querySelector('main'));
  const {T,camera,renderer,scene,body,orbit}=rig;
  const parts=registry(rig);
  const asset=await (await fetch('../asset.json')).json();
  rig.floor=scene.children.find(o=>o.geometry?.parameters?.width===160);
  if(!rig.floor)throw Error('Missing floor');
  const env=valley(T,scene),beams=hangar(T,scene),night=apron(T,scene);
  const options={finish:'paint',level:'2',scene:'hangar',wear:true,shadow:true,reflection:true,
    mist:true,glow:true,focus:false,person:false,motion:true,still:false,platform:false,hud:false};
  let fault='';
  const display=connect('simulate',rig,parts,{},asset,{options:()=>options,status:msg=>{fault=msg;}});
  if(!display||fault)throw Error(fault);
  renderer.setPixelRatio(1);
  function size(w,h,fov,far=500){
    if(renderer.domElement.width!==w||renderer.domElement.height!==h)renderer.setSize(w,h,false);
    camera.aspect=w/h;
    camera.fov=fov;
    camera.far=far;
    camera.updateProjectionMatrix();
  }
  function result(){
    if(fault)throw Error(fault);
    if(renderer.getContext().isContextLost())throw Error('WebGL context lost');
    return renderer.domElement.toDataURL('image/jpeg',.966).split(',')[1];
  }
  function film(frame,scale=1){
    const s=shot(frame),air=s.scene==='alpine',inside=s.scene==='hangar';
    rig.sample(s.from,s.to,s.fraction,false);
    if(air){
      const bank=Math.sin(Math.PI*(s.t-18)/7)*.18*Math.cos((s.t-18)*.95);
      body.rotateOnWorldAxis(new T.Vector3(0,0,1),bank);
    }
    body.updateMatrixWorld(true);
    beams.visible=inside;night.visible=s.scene==='night';
    env(air,s.t);
    rig.floor.visible=!air;
    options.scene=air?'studio':s.scene;
    options.person=inside&&['scale','door'].includes(s.id);
    options.focus=s.id==='bearing'||s.id==='door';
    options.shadow=!air;
    window.flightSample=inside?null:{time:s.t,position:[0,Math.max(0,body.position.y),0],sweep:air?1:0};
    size(width*scale,height*scale,s.lens);
    camera.position.fromArray(s.eye);
    orbit.target.fromArray(s.look);
    camera.lookAt(orbit.target);
    camera.updateMatrixWorld();
    renderer.toneMappingExposure=air?.94:inside?.82:1.17;
    display.refresh();
    return result();
  }
  return {film,rig,options,display,size,result,beams,env,night};
}
