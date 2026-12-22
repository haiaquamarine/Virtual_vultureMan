import {turn} from './kit.mjs';

export const rigs={
  studio:[0x253746,0xffe6c9,2.2,0x92dcff,1.9,.52,.008],
  hangar:[0x243644,0xffdbad,2.45,0x68ceff,2.4,.46,.019],
  alpine:[0x9fc3d6,0xffedce,2.65,0xc4e7ff,1.36,.68,.006],
  night:[0x071326,0x89c7ff,1.24,0xff994d,2.32,.36,.012]
};
export function stage(T,own,mats){
  const root=new T.Group(),worlds={},lit=new T.Group();
  const key=new T.DirectionalLight(),rim=new T.DirectionalLight(),sky=new T.HemisphereLight(0xd9ecff,0x404960,.84);
  const flare=new T.PointLight(0x60daff,0,11);
  key.position.set(6,11,5);rim.position.set(-6,5,-7);
  lit.add(key,rim,key.target,rim.target,sky,flare);
  root.add(lit);
  Object.assign(key.shadow.camera,{left:-13,right:13,top:13,bottom:-13,near:.2,far:43});
  key.shadow.camera.updateProjectionMatrix();
  key.shadow.mapSize.set(1024,1024);
  key.shadow.normalBias=.017;
  key.shadow.bias=-.00035;
  own(key.shadow);
  const box=own(new T.BoxGeometry()),head=own(new T.SphereGeometry(.5,12,8)),
    ridge=own(new T.ConeGeometry(.5,1,7));
  function create(name){
    const group=new T.Group(),sets=new Map();
    root.add(group);
    function add(mat,x,y,z,w,h,d,angle=0,g=box){
      const k=mat+g.type;
      if(!sets.has(k))sets.set(k,{mat,g,items:[]});
      const m=new T.Matrix4().makeRotationZ(angle).scale(new T.Vector3(w,h,d)).setPosition(x,y,z);
      sets.get(k).items.push(m);
    }
    if(name==='person'){
      add('stripe',0,1.13,0,.414,.604,.264);
      add('rubber',0,1.48,0,.16,.174,.17);
      add('ivory',0,1.62,0,.223,.26,.236,0,head);
      add('glass',0,1.63,.099,.176,.088,.068);
      for(const s of [-1,1]){
        add('core',s*.115,.46,0,.166,.852,.19,-s*.04);
        add('rubber',s*.131,.061,.05,.183,.122,.31);
        add('slate',s*.263,1.097,0,.114,.593,.146,s*.114);
        add('rubber',s*.29,.76,0,.11,.154,.141);
      }
    }
    if(name==='hangar'){
      for(const s of [-1,1]){
        add('slate',s*16,6,-1,.3,12,34);
        add('cast',s*13.83,6,-18,4.51,12,.49);
        add('core',s*11.48,5,-17.67,.31,10,.48);
        add('cyan',s*11.27,5,-17.41,.067,9.7,.087);
        add('stripe',s*5,.001,0,.076,.009,32);
        for(let j=-3;j<=3;j++){
          const z=j*5;
          add('core',s*15,6,z,.68,12,.71);
          add('cast',s*13.4,10.35,z,.41,4.87,.42,s*.785);
          add('ivory',s*14.55,5,z,.1,6,.24);
          add('cyan',s*14.45,6,z,.08,3,.12);
          add('cast',s*7.5,11.71,z,15,.38,.39);
          add('ivory',s*6,11.41,z,6,.092,.33);
        }
      }
      add('slate',0,11,-18,24,2,.49);
      add('core',0,12,-1,32,.23,36);
      add('cast',0,4.92,-33,51,10,.2);
      for(let i=-5;i<=5;i++)add('ivory',i*2,4.98,-32.8,1.85,9,.04);
    }
    if(name==='alpine'){
      for(let i=0;i<42;i++){
        const a=i*2.4,r=115+(i%7)*19,x=Math.sin(a)*r,z=Math.cos(a)*r,h=23+Math.sin(17*i)*17+i%5*6;
        add(i%2?'slate':'cast',x,0,z,101,2*h,95,0,ridge);
        add('ivory',x,h*.858,z,29.6,h*.296,27.7,0,ridge);
      }
    }
    if(name==='night'){
      add('carbon',0,-.005,0,27,.015,900);
      for(let j=-44;j<=44;j++){
        add('ivory',0,.007,j*10,.15,.006,4.8);
        for(const s of [-1,1]){
          add(j%7?'cyan':'ember',s*12,.105,j*10,.23,.21,.24);
          add('stripe',s*11.35,.009,j*10,.104,.01,9.96);
        }
      }
    }
    for(const {mat,g,items} of sets.values()){
      const mesh=own(new T.InstancedMesh(g,mats[mat],items.length));
      items.forEach((m,i)=>mesh.setMatrixAt(i,m));
      mesh.receiveShadow=true;
      group.add(mesh);
    }
    return worlds[name]=group;
  }
  const dust=own(new T.InstancedMesh(head,own(new T.MeshBasicMaterial({color:0xe1c398,
    transparent:true,opacity:.17,depthWrite:false})),48));
  dust.frustumCulled=false;
  root.add(dust);
  function update(o,sample,accessPoint,level){
    const name=o.scene==='auto'?(sample?'alpine':'studio'):o.scene;
    const [bg,a,b,c,d,reflection,mist]=rigs[name];
    const [x,y,z]=sample?.position??[0,0,0];
    const ink=o.finish==='ink';
    for(const g of Object.values(worlds))g.visible=false;
    if(!ink&&name!=='studio'){
      const env=worlds[name]??create(name);
      env.visible=true;
      if(name==='alpine')env.position.set(x,0,z);
    }
    if(o.person&&!ink&&!sample){
      const person=worlds.person??create('person');
      person.visible=true;
      person.position.set(1.65,0,accessPoint?accessPoint.z+1.23:1.4);
    }
    lit.position.set(x,y,z);
    key.color.set(a);key.intensity=b;rim.color.set(c);rim.intensity=d;
    key.castShadow=o.shadow&&level>0&&!ink;
    const active=sample&&o.motion&&!o.still&&y>.01;
    flare.intensity=active?Math.min(7,y*5)*(1+.08*Math.sin(sample.time*9)):0;
    flare.position.set(0,4,-1.8);
    dust.visible=!!active&&y<4;
    if(dust.visible){
      dust.material.opacity=.25*Math.min(1,y*2)*(1-y/4);
      const m=new T.Matrix4();
      for(let i=0;i<dust.count;i++){
        const t=(sample.time*.65+i*.617)%1,r=1.6+t*4;
        dust.setMatrixAt(i,m.makeScale(.19+t,.12+t*.26,.21+t).setPosition(
          x+r*Math.sin(i*23),.11+.38*Math.sin(t*Math.PI),z+r*Math.cos(i*23)));
      }
      dust.instanceMatrix.needsUpdate=true;
    }
    const color=new T.Color(ink?0xf3f6f7:bg);
    return {background:color,environmentIntensity:o.reflection?reflection:0,
      fog:o.mist&&!ink?new T.FogExp2(color,mist):null};
  }
  return {root,update};
}
