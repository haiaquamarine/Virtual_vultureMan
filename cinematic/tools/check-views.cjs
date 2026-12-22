// Inspection frames only. Refuse to overwrite the C0 plates.
const {run,ready,origin}=require('../../apps/suite/tools/browser.cjs');
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const out=process.argv[3];
if(!out)throw Error('Pass a fresh output directory');
fs.mkdirSync(out);
run(async b=>{
  const p=await b.newPage({viewport:{width:1440,height:900}});
  const errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  p.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,500));});
  await p.goto(origin+'/cinematic/#explore');
  const f=await ready(p,'explore');
  await f.evaluate(()=>cinematic.ui.choose(null));
  async function shot(name,view,options={},custom){
    if(process.env.PICK&&!new RegExp(process.env.PICK).test(name))return;
    const raw=await f.evaluate(async({view,options,custom})=>{
      const {rig,refresh}=cinematic,{camera,orbit,renderer}=rig;
      Object.assign(parent.document.querySelector('#finish form').elements.level,{value:'2'});
      const form=parent.document.querySelector('#finish form');
      form.reset();
      for(const [key,value] of Object.entries({level:'2',...options})){
        const el=form.elements[key];
        if(el.type==='checkbox')el.checked=value;else el.value=value;
      }
      renderer.setPixelRatio(1);renderer.setSize(1136,832,false);
      camera.aspect=1136/832;camera.updateProjectionMatrix();
      document.querySelector('#view').value=view;
      rig.frame();
      if(custom){
        const [id,point,delta]=custom;
        const mesh=cinematic.rows.find(r=>r.key.includes(id)).owner;
        mesh.localToWorld(orbit.target.fromArray(point));
        camera.position.fromArray(delta).add(orbit.target);camera.lookAt(orbit.target);
      }
      refresh();
      return renderer.domElement.toDataURL('image/jpeg',.88).split(',')[1];
    },{view,options,custom});
    assert.equal(await p.textContent('#warning'),'');
    assert.deepEqual(errors,[]);
    fs.writeFileSync(path.join(out,name+'.jpg'),Buffer.from(raw,'base64'));
    console.log(name);
  }
  const pose=async name=>{
    await f.evaluate(name=>cinematic.rig.lessonPose(name),name);
    await f.waitForFunction(()=>!cinematic.rig.moving);
  };
  await pose('spread');
  const head=['/mask',[0,-.46,.18],[.87,.41,2.74]];
  await shot('c2-clay','front',{finish:'clay'});
  await shot('c2-ink','front',{finish:'ink'});
  await shot('c2-head','front',{finish:'clay'},head);
  await shot('c6-studio','front',{},head);
  await shot('c6-night','front',{scene:'night'},head);
  for(const key of ['mist','reflection','shadow','focus','glow']){
    await shot('c7-'+key,'front',{mist:false,reflection:false,[key]:true},head);
  }
  await shot('c7-off','front',{mist:false,reflection:false},head);
  await shot('c6-clean','front',{wear:false},head);
  await shot('c7-lens','front',{focus:true,glow:true,shadow:true},head);
  for(const view of ['top','rear','wingRoot','wingElbow','wingTip','tail'])await shot('c3-'+view,view);
  await shot('c3-under','front',{},['wing.right.inner.l2.dorsal-plate/socket',[1.4,0,-.32],[.3,-4,1.8]]);
  for(const side of ['left','right'])for(const finish of ['base','paint']){
    const d=side==='left'?1:-1;
    await shot('c4-'+side+'-'+finish,'ankle',{finish},['leg.'+side+'.ankle.l1.unnamed-cylinder-geometry/web',
      [d*.085,-.21,-.024],[d*.495,.13,-.554]]);
  }
  for(const level of ['0','1','2','3'])await shot('c9-lod'+level,'front',{level});
  await pose('ground');
  await shot('c2-side','side',{finish:'clay'});
  await shot('c5-closed','cockpit');
  await pose('boarding');
  await shot('c5-entry','front',{person:true});
  await shot('c5-platform','front',{person:true,platform:true});
  await shot('c5-seat','cockpit');
  await shot('c2-kneel','front',{finish:'clay'});
  const lock=['/lock1',[.40,-.44,-.15],[.10,-.06,.44]];
  await shot('c6-lock','cockpit',{},lock);
  await shot('c6-lock-clean','cockpit',{wear:false},lock);
  await shot('c5-stairs','side',{},['cockpit.steps.l2.boarding-tread/step1',[0,-5,1],[4.1,1.2,3.5]]);
  await shot('c7-hangar','front',{scene:'hangar',person:true,shadow:true});
  await pose('vtol');
  await shot('c7-alpine','front',{scene:'alpine'});
  await shot('c7-night','front',{scene:'night'});
  await p.close();
}).catch(e=>{console.error(e);process.exitCode=1;});
