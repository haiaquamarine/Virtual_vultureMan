const {run,origin,ready}=require('../../apps/suite/tools/browser.cjs');
const assert=require('node:assert/strict');
const fs=require('node:fs');
run(async b=>{
  const p=await b.newPage({viewport:{width:960,height:660}});
  const errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  p.setDefaultTimeout(90000);
  const url=origin+'/cinematic/';
  async function load(mode){
    const start=Date.now();
    await p.goto(url+'?attempt='+start+'#'+mode);
    const f=await ready(p,mode);
    console.log(mode,'load',Date.now()-start,await p.textContent('#warning'));
    return f;
  }
  if(process.argv[3]==='perf'){
    console.log('Chromium',b.version());
    await load('explore');
    const f=await load('explore');
    const gpu=await f.evaluate(()=>{
      const {renderer,camera}=cinematic.rig;
      const gl=renderer.getContext(),ext=gl.getExtension('WEBGL_debug_renderer_info');
      renderer.setAnimationLoop(null);
      renderer.setSize(384,256,false);camera.aspect=1.5;camera.updateProjectionMatrix();
      return gl.getParameter(ext.UNMASKED_RENDERER_WEBGL);
    });
    console.log(gpu);
    for(const test of ['base','0','1','2','3','shadow','mist','reflection','focus','glow']){
      const result=await f.evaluate(test=>{
        const form=parent.document.querySelector('#finish form');
        form.reset();
        const level=/^[0-3]$/.test(test)?test:'2';
        form.elements.level.value=level;
        if(test==='base')form.elements.finish.value='base';
        for(const name of ['mist','reflection','shadow','glow','focus'])form.elements[name].checked=name===test;
        const {renderer,scene,camera}=cinematic.rig;
        const gl=renderer.getContext(),buf=new Uint8Array(4);
        const frames=[];
        cinematic.refresh();
        for(let i=0;i<13;i++){
          const t=performance.now();
          renderer.info.autoReset=false;renderer.info.reset();
          renderer.render(scene,camera);
          gl.readPixels(1,1,1,1,gl.RGBA,gl.UNSIGNED_BYTE,buf);
          if(i)frames.push(performance.now()-t);
        }
        frames.sort((a,b)=>a-b);
        const {render,memory}=renderer.info;
        return {p50:+((frames[5]+frames[6])/2).toFixed(2),p95:+frames[11].toFixed(2),
          fps:+(12000/frames.reduce((a,b)=>a+b)).toFixed(2),calls:render.calls,tri:render.triangles,...memory};
      },test);
      console.log(test,JSON.stringify(result));
      assert.equal(await p.textContent('#warning'),'');
    }
    return;
  }
  await p.route('**/cinematic/asset.json',r=>r.fulfill({status:404,body:'missing'}));
  let f=await load('explore');
  assert.ok(await p.textContent('#warning'));
  await f.waitForSelector('#stage canvas');
  await p.unroute('**/cinematic/asset.json');
  f=await load('explore');
  await p.click('#appearance');await p.selectOption('#finish [name=finish]','base');
  await p.selectOption('#finish [name=finish]','paint');await p.keyboard.press('Escape');
  assert.equal(await p.textContent('#warning'),'');
  const hit=await f.evaluate(()=>{
    const {rig,rows,hit}=cinematic;
    const v=new rig.T.Vector3(),r=rows.find(r=>r.key.endsWith('/scan'));
    v.setFromMatrixPosition(r.local).applyMatrix4(r.owner.matrixWorld).project(rig.camera);
    return hit(v)?.id;
  });
  assert.equal(hit,'head.tilt.l2');
  console.log('asset fallback, II → III, head picking OK');
  await f.evaluate(()=>cinematic.rig.renderer.forceContextLoss());
  await p.waitForSelector('#retry');
  await p.click('#retry');
  await ready(p,'explore');
  console.log('context recovery OK');
  await p.click('[data-mode=simulate]');f=await ready(p,'simulate');
  await f.click('#openJournal');await f.click('#demo');
  await f.waitForFunction(()=>window.flightSample?.tick>10);
  for(const view of ['orbit','chase','cinematic','cockpit']){
    await f.selectOption('#view',view);
    await f.waitForFunction(v=>document.querySelector('#stage').dataset.view===v,view);
    await f.evaluate(()=>cinematic.refresh());
    assert.equal(await p.textContent('#warning'),'');
  }
  await f.evaluate(()=>cinematic.ui.clock.setPaused(true));
  for(const hud of [true,false]){
    await f.evaluate(on=>{
      const form=parent.document.querySelector('#finish form');
      form.elements.hud.checked=on;
      form.elements.scene.value='night';
      cinematic.refresh();
    },hud);
    assert.equal(await f.isVisible('.hud'),hud);
    if(process.argv[3])await f.locator('#stage').screenshot({path:process.argv[3]+'/c5-pilot-'+hud+'.jpg',quality:86});
  }
  assert.deepEqual(errors,[]);
  console.log('4 cameras, demo, cockpit HUD on/off OK');
}).catch(e=>{console.error(e);process.exitCode=1;});
