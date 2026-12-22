// Run on the extracted localhost bundle, offline except for loopback.
const {run,origin,ready}=require('./browser.cjs');

const assert=require('node:assert/strict');
run(async browser=>{
  const p=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
  const errors=[],external=[];
  p.on('pageerror',e=>errors.push(e.message));
  await p.route(/^https?:/,r=>{
    if(new URL(r.request().url()).origin===origin) return r.continue();
    external.push(r.request().url());return r.abort();
  });
  await p.goto(origin+'/apps/suite/#simulate');
  let f=await ready(p,'simulate');
  await f.tap('#touch');
  await f.locator('#sticks').scrollIntoViewIfNeeded();
  const client=await p.context().newCDPSession(p);
  const [left,right]=await Promise.all((await f.locator('.stick').all()).map(el=>el.boundingBox()));
  const point=(box,id)=>({x:box.x+box.width/2,y:box.y+box.height*.18,id});
  const touch=(type,touchPoints)=>client.send('Input.dispatchTouchEvent',{type,touchPoints});
  await touch('touchStart',[point(right,1)]);
  await f.waitForFunction(()=>Number(document.getElementById('y').textContent)>1);
  await touch('touchStart',[point(right,1),point(left,2)]);
  await f.waitForFunction(()=>Number(document.getElementById('z').textContent)>.2);
  await touch('touchCancel',[]);
  console.log('Two simultaneous touch controls OK');
  await p.tap('#project');
  const replay=(await import('../../flight/src/replay.mjs')).demoReplay();
  const input=async data=>p.setInputFiles('#file',{name:'big.json',mimeType:'application/json',
    buffer:Buffer.from(JSON.stringify(data))});
  const [dl]=await Promise.all([p.waitForEvent('download'),p.tap('#save')]);
  const w=JSON.parse(await require('node:fs/promises').readFile(await dl.path()));
  w.flight.replay={...replay,ticks:36000,events:Array.from({length:36000},(_,i)=>[i,0,.1,0,0,0])};
  w.explorer.sections=Array.from({length:2000},(_,i)=>({axis:'X',reverse:false,offset:i/1000}));
  w.activeMode='design';
  await input(w);
  await p.tap('#options button');
  f=await ready(p,'design');
  await f.fill('#width','1.08');
  await f.tap('#apply');
  await p.tap('#transfer');
  f=await ready(p,'explore');
  await f.tap('#studyMode');
  assert.equal(await f.locator('#savedSections option').count(),2000);
  await p.setViewportSize({width:844,height:390});
  if(process.env.SHOTS) await p.screenshot({path:process.env.SHOTS+'/wide.png'});
  await p.tap('#project');
  await p.tap('#replay');
  f=await ready(p,'simulate');
  await f.waitForFunction(()=>Number(document.getElementById('tick').textContent)>0);
  assert.match(await f.textContent('#summary'),/Phát lại/);
  await p.setViewportSize({width:1024,height:768});
  await p.evaluate(()=>document.body.style.zoom='125%');
  assert.ok(await p.evaluate(()=>document.body.scrollWidth<=innerWidth+1));
  assert.deepEqual(errors,[]);
  assert.deepEqual(external,[]);
  console.log('Localhost only, 36,000 commands, 2,000 sections, resize, design, replay OK');
}).catch(e=>{console.error(e);process.exitCode=1;});
