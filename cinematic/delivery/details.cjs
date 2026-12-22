const {run,origin}=require('../../apps/suite/tools/browser.cjs');
const fs=require('node:fs'),path=require('node:path');
const out=process.argv[3];
if(!out)throw Error('Pass a new directory');
fs.mkdirSync(out);
run(async browser=>{
  const p=await browser.newPage();
  await p.goto(origin+'/cinematic/delivery/stage.html');
  await p.evaluate(async()=>{window.app=await (await import('./studio.mjs')).studio();});
  for(const [name,pose,eye,look,fov] of [
    ['sensor','spread',[1.1,7.57,3.83],[0,7.08,.46],34],
    ['access','boarding',[2.99,2.65,10.96],[.14,2.14,2.24],37],
    ['ankle','spread',[-.085,.53,-.69],[.519,.355,-.05],34],
    ['plan','spread',[0,22.8,-.52],[0,6.4,-.64],38]
  ]){
    const jpeg=await p.evaluate(({name,pose,eye,look,fov})=>{
      const {rig,display,result,env,night,beams,size,options}=app;
      rig.bake(pose);
      env(false,0);night.visible=false;
      beams.visible=name!=='plan';
      options.scene=beams.visible?'hangar':'studio';
      options.person=name==='access';
      options.level='3';
      options.focus=name==='sensor'||name==='ankle';
      size(1280,540,fov);
      rig.camera.position.fromArray(eye);
      rig.orbit.target.fromArray(look);
      rig.camera.lookAt(rig.orbit.target);
      rig.camera.updateMatrixWorld();
      display.refresh();
      return result();
    },{name,pose,eye,look,fov});
    fs.writeFileSync(path.join(out,name+'.jpg'),Buffer.from(jpeg,'base64'),{flag:'wx'});
    console.log(name);
  }
  await p.close();
}).catch(e=>{console.error(e);process.exitCode=1;});
