const {run,ready,origin}=require('./browser.cjs');
const assert=require('node:assert/strict');
const url=origin+'/apps/suite/';
run(async browser=>{
  const p=await browser.newPage({viewport:{width:1024,height:768}});
  const errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  await p.addInitScript(()=>{
    Object.defineProperty(window,'localStorage',{get(){throw Error('Blocked storage');}});
  });
  await p.goto(url+'#missing');
  await p.waitForSelector('#retry');
  await p.click('#retry');
  let f=await ready(p,'explore');
  await f.click('#measureMode');
  await p.click('[data-mode=design]');
  await p.click('#cancel');
  assert.equal(await f.isVisible('#ruler'),true);
  await f.click('#selectMode');
  await p.route('**/mechanical/src/app.mjs',r=>r.fulfill({status:404,body:'offline'}));
  await p.keyboard.press('Alt+2');
  await p.waitForSelector('#back');
  await p.click('#back');
  await ready(p,'explore');
  await p.unroute('**/mechanical/src/app.mjs');
  await p.evaluate(()=>{for(const k of ['design','simulate','explore','design'])
    document.querySelector('[data-mode='+k+']').click();});
  f=await ready(p,'design');
  assert.equal(p.frames().length,2);
  await f.fill('#width','7');
  await p.click('[data-mode=simulate]');
  await p.waitForSelector('#choices[open]');
  await p.keyboard.press('Escape');
  await f.click('#cancel');
  await f.fill('#width','1.12');
  await p.keyboard.press('Alt+3');
  assert.ok(p.url().endsWith('#design'));
  await f.click('#apply');
  await f.click('#focus');
  await p.keyboard.press('Alt+3');
  f=await ready(p,'simulate');
  await f.click('#mapping');
  await f.click('#bindings .heading button:last-child');
  await p.keyboard.press('Space');
  await f.waitForFunction(()=>document.getElementById('status').textContent==='Tạm dừng');
  await p.keyboard.press('Alt+p');
  await p.waitForSelector('#files[open]');
  await p.keyboard.press('Escape');
  assert.deepEqual(errors,[]);
  await p.close();
  for(const mode of ['explore','design','simulate']) {
    const blocked=await browser.newPage();
    await blocked.addInitScript(()=>{
      const get=HTMLCanvasElement.prototype.getContext;
      HTMLCanvasElement.prototype.getContext=function(type,...args) {
        return type==='webgl2'?null:get.call(this,type,...args);
      };
    });
    await blocked.goto(url+'#'+mode);
    await blocked.waitForSelector('#retry');
    assert.match(await blocked.textContent('#message'),/WebGL/i);
    await blocked.close();
  }
  console.log('Deep links, blocked storage, cancellation, failure recovery, keyboard, rapid switches, no WebGL OK');
}).catch(e=>{console.error(e);process.exitCode=1;});
