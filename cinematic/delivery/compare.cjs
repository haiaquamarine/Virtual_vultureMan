// Same preset, layers, lighting, lens and resolution as the locked C0 plates.
const {run,origin}=require('../../apps/suite/tools/browser.cjs');
const fs=require('node:fs'),path=require('node:path');
const out=process.argv[3];
if(!out)throw Error('Pass a new directory');
fs.mkdirSync(out);
run(async browser=>{
  const {loadBaseline}=await import('../../apps/mechanical/tools/baseline.mjs');
  const page=await browser.newPage({viewport:{width:1440,height:900},deviceScaleFactor:1});
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.goto(origin+'/cinematic/delivery/stage.html');
  await page.evaluate(async()=>{
    const app=window.pass=await (await import('./studio.mjs')).studio();
    app.env(false,0);
    app.beams.visible=app.night.visible=false;
    const {scene}=app.rig;
    const floorMaterial=app.rig.floor.material;
    const original={background:scene.background,fog:scene.fog,environmentIntensity:scene.environmentIntensity};
    const lights=scene.children.filter(o=>o.isLight||o.type==='GridHelper').map(o=>[o,o.visible]);
    const initial=new Set(scene.children);
    Object.assign(app.options,{scene:'studio',glow:false,focus:false,shadow:false,level:'3'});
    // Freeze the original room, contact patches and directional lights during this pass.
    scene.onBeforeRender=()=>{
      Object.assign(scene,original);
      app.rig.floor.material=floorMaterial;
      for(const [o,visible] of lights)o.visible=visible;
      for(const [o,visible] of app.patches)o.visible=visible;
      for(const child of scene.children)if(!initial.has(child))
        child.traverse(o=>{if(o.isLight)o.visible=false;});
    };
  });
  for(const name of ['spread-front','spread-top','spread-ankle','spread-wingRoot','boarding-cockpit','cruise-front']){
    const [pose,view]=name.split('-');
    const base=loadBaseline();
    base.bake(pose);
    const camera=base.cameraFor(view,1136/832);
    const data=await page.evaluate(({pose,eye,rotation,fov})=>{
      const {rig,size,display,result}=pass;
      rig.bake(pose);
      size(1136,832,fov,200);
      rig.camera.position.fromArray(eye);
      rig.camera.quaternion.fromArray(rotation);
      rig.camera.updateMatrixWorld();
      pass.patches=rig.scene.children.filter(o=>o.isMesh&&o.geometry.type==='PlaneGeometry')
        .map(o=>[o,o.visible]);
      display.refresh();
      return result();
    },{pose,eye:camera.position.toArray(),rotation:camera.quaternion.toArray(),fov:camera.fov});
    if(errors.length)throw Error(errors.join('\n'));
    fs.writeFileSync(path.join(out,name+'.jpg'),Buffer.from(data,'base64'),{flag:'wx'});
    console.log(name);
  }
  await page.close();
}).catch(e=>{console.error(e);process.exitCode=1;});
