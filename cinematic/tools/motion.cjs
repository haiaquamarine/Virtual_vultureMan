// Paired low-resolution inspection samples. No realtime capture or production export.
const {run,origin,ready}=require('../../apps/suite/tools/browser.cjs');
const {spawnSync}=require('node:child_process');
const assert=require('node:assert/strict'),fs=require('node:fs');
const out=process.argv[3];
if(!out)throw Error('Pass a new output directory');
fs.mkdirSync(out);
run(async b=>{
  for(const mode of ['design','simulate']){
    const p=await b.newPage({viewport:{width:1120,height:720}});
    const errors=[];
    p.on('pageerror',e=>errors.push(e.message));
    await p.goto(origin+'/cinematic/#'+mode);
    const f=await ready(p,mode);
    const frames=await f.evaluate(async mode=>{
      const {ui,rig,refresh}=cinematic,{renderer,camera,orbit}=rig,flight=mode==='simulate';
      const form=parent.document.querySelector('#finish form');
      const out=document.createElement('canvas');
      const ctx=out.getContext('2d');
      out.width=640;out.height=236;
      const frames=[];
      const {demoReplay}=await import(new URL('../apps/flight/src/replay.mjs',location.href).href);
      const replay=demoReplay();
      if(flight){
        ui.stop();
        ui.clock.play(JSON.stringify(replay));
        ui.clock.setSuspended(false);
        ui.clock.setPaused(false);
        document.getElementById('view').value='chase';
        ui.view.select('chase');
      }else{
        ui.view.mark();
        orbit.target.set(0,3.7,0);
        camera.position.set(7,5,13.3);
        camera.lookAt(orbit.target);
      }
      renderer.setPixelRatio(1);renderer.setSize(320,216,false);
      camera.aspect=320/216;camera.updateProjectionMatrix();
      form.elements.level.value='1';
      const ticks=[0,24,48,72,120,240,360,480,600,720,840,960,1080,1200,1368,1400,1440,1500,replay.ticks];
      let tick=0;
      for(let i=0;i<(flight?ticks.length:25);i++){
        let label;
        if(flight){
          for(;tick<=ticks[i];tick++)ui.clock.advance(tick*1000/60);
          const sample=ui.clock.sample(tick*1000/60);
          window.flightSample=sample;
          ui.view.render(sample);
          label='tick '+sample.tick+'  |  '+sample.mode;
        }else{
          const up=i>12;
          ui.model.frame({},up?'boarding':'ground',up?'ground':'boarding',(up?i-12:i)/12,new Set(),false);
          label=(i*.125).toFixed(3)+' s';
        }
        const before=flight?JSON.stringify(ui.clock.state):null;
        ctx.fillStyle='#10202b';ctx.fillRect(0,0,640,236);
        for(const [k,value] of ['base','paint'].entries()){
          form.elements.finish.value=value;
          refresh();
          ctx.drawImage(renderer.domElement,320*k,0);
          ctx.fillStyle='#f4d698';ctx.font='12px monospace';
          ctx.fillText((k?'Mk.III   ':'Mk.II    ')+label,320*k+10,231);
        }
        if(flight&&JSON.stringify(ui.clock.state)!==before)throw Error('Render advanced the clock');
        frames.push(out.toDataURL('image/jpeg',.88).split(',')[1]);
      }
      if(flight&&(ui.clock.state.gate!==5||!ui.clock.ended))throw Error('Incomplete gates');
      return frames;
    },mode);
    assert.deepEqual(errors,[]);
    assert.equal(await p.textContent('#warning'),'');
    const job=spawnSync('ffmpeg',['-loglevel','error','-framerate','4','-f','image2pipe','-vcodec','mjpeg',
      '-i','-','-loop','0','-c:v','libwebp_anim','-quality','67',out+'/'+mode+'.webp'],
      {input:Buffer.concat(frames.map(s=>Buffer.from(s,'base64')))});
    assert.equal(job.status,0,job.stderr?.toString());
    console.log(mode,frames.length);
    await p.close();
  }
}).catch(e=>{console.error(e);process.exitCode=1;});
