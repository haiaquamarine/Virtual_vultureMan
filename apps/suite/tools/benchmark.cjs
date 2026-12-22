// Diagnostic only. No probes installed in production. Use one browser and one
// active tab. Compare after GC at matching points of each three-mode cycle.
const {run,origin,ready}=require('./browser.cjs');
const assert=require('node:assert/strict');
const modes=['explore','design','simulate'];
const paths=['explorer','mechanical','flight'];
const gates=['main:not([hidden])','#pose:enabled','#controls:enabled'];
const viewport={width:1024,height:768};
run(async browser=>{
  const p=await browser.newPage({viewport});
  const errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  await p.addInitScript(()=>{
    const intervals=new Set(),raf=new Set(),draws=new Set();
    const start=window.setInterval,stop=window.clearInterval,request=window.requestAnimationFrame,cancel=window.cancelAnimationFrame;
    window.setInterval=(...args)=>{const id=start(...args);intervals.add(id);return id;};
    window.clearInterval=id=>{intervals.delete(id);stop(id);};
    window.requestAnimationFrame=fn=>{
      const id=request(now=>{raf.delete(id);fn(now);});
      raf.add(id);return id;
    };
    window.cancelAnimationFrame=id=>{raf.delete(id);cancel(id);};
    const proto=WebGL2RenderingContext.prototype;
    let previous=-1,frames=0,calls=0,gpu='';
    for(const method of ['drawArrays','drawElements','drawArraysInstanced','drawElementsInstanced']) {
      const native=proto[method];
      proto[method]=function(...args) {
        if(this.canvas.isConnected) {
          if(!gpu) {
            const ext=this.getExtension('WEBGL_debug_renderer_info');
            gpu=this.getParameter(ext?ext.UNMASKED_RENDERER_WEBGL:this.RENDERER);
          }
          draws.add(this.canvas);
          const stamp=document.timeline.currentTime;
          if(stamp!==previous){frames++;previous=stamp;}
          calls++;
        }
        return native.apply(this,args);
      };
    }
    window.probe=()=>({timers:intervals.size,raf:raf.size,canvases:draws.size,frames,calls,gpu});
  });
  const client=await p.context().newCDPSession(p);
  async function stats(f) {
    await client.send('HeapProfiler.collectGarbage');
    const {jsEventListeners,documents,nodes}=await client.send('Memory.getDOMCounters');
    const {usedSize}=await client.send('Runtime.getHeapUsage');
    const {timers,raf,canvases}=await f.evaluate(()=>window.probe());
    return {listeners:jsEventListeners,documents,nodes,heapMB:+(usedSize/1048576).toFixed(2),timers,raf,canvases};
  }
  async function sample(f,i) {
    const c=f.locator('canvas').first();
    await c.waitFor();
    if(i===2) {
      await f.locator('#view').selectOption('chase');
      await f.locator('canvas').first().focus();
      await p.keyboard.down('ArrowUp');
      await f.waitForFunction(()=>Number(document.getElementById('y').textContent)>0);
    } else {
      const rect=await c.boundingBox();
      await p.mouse.move(rect.x+rect.width*.45,rect.y+rect.height*.5);
      await p.mouse.down();
    }
    await p.waitForTimeout(1000);
    const a=await f.evaluate(()=>window.probe());
    const start=Date.now();
    while(Date.now()-start<3000) {
      if(i===2) await p.waitForTimeout(100);
      else await p.mouse.move(470+Math.cos(Date.now()/350)*90,340);
    }
    const b=await f.evaluate(()=>window.probe());
    const ms=Date.now()-start;
    if(i===2) await p.keyboard.up('ArrowUp');else await p.mouse.up();
    assert.ok(b.frames>a.frames,'No WebGL frames during motion');
    return {fps:+((b.frames-a.frames)*1000/ms).toFixed(2),callsPerFrame:Math.round((b.calls-a.calls)/Math.max(1,b.frames-a.frames))};
  }
  console.log(browser.version(),viewport);
  if(!process.env.CYCLES_ONLY) for(const suite of [false,true]) for(const [i,mode] of modes.entries()) {
    for(let attempt=1;attempt<=3;attempt++) {
      const t=Date.now();
      await p.goto(origin+'/apps/'+(suite?'suite/?run='+attempt+'#'+mode:paths[i]+'/?run='+attempt));
      const f=suite?await ready(p,mode):p.mainFrame();
      await f.waitForSelector(gates[i]);
      await f.waitForFunction(()=>window.probe().frames>0);
      if(!suite&&i===0&&attempt===1) console.log('GPU',await f.evaluate(()=>window.probe().gpu));
      console.log(JSON.stringify({suite,mode,attempt,load:Date.now()-t,...await sample(f,i),...await stats(f)}));
    }
  }
  assert.deepEqual(errors,[]);
  if(process.env.SAMPLES_ONLY) return;
  await p.goto(origin+'/apps/suite/#explore');
  const times=[];
  for(let n=0;n<=30;n++) {
    const mode=modes[n%3],t=Date.now();
    if(n) await p.click('[data-mode='+mode+']');
    const f=await ready(p,mode);
    await f.waitForFunction(()=>window.probe().frames>0);
    if(n) times.push(Date.now()-t);
    assert.equal(p.frames().length,2);
    const sample=await stats(f);
    assert.equal(sample.canvases,1);
    assert.equal(sample.timers,mode==='simulate'?1:0);
    console.log(n,mode,JSON.stringify(sample));
  }
  times.sort((a,b)=>a-b);
  console.log('30 changes, ms',times[0],times[14],times[28],times[29]);
  assert.deepEqual(errors,[]);
}).catch(e=>{console.error(e);process.exitCode=1;});
