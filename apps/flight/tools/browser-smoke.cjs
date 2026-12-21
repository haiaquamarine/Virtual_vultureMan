// Optional integration test. Start the HTTP server from the repository root.
const assert=require('node:assert/strict');

async function check(browser,url='http://localhost:8000/apps/flight/') {
  for (const touch of [true,false]) {
    const viewport=touch?{width:390,height:844}:{width:1440,height:900};
    const page=await browser.newPage({viewport,isMobile:touch,hasTouch:touch});
    const errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    page.on('console',m=>{if(m.type()==='error') errors.push(m.text().slice(0,250));});
    const click=selector=>touch?page.tap(selector):page.click(selector);
    const tick=async()=>Number(await page.textContent('#tick'));
    const frame=()=>page.evaluate(()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(()=>done()))));
    try {
      await page.goto(url);
      await page.waitForSelector('#controls:not([disabled])');
      await page.waitForFunction(()=>Number(document.getElementById('tick').textContent)>0);
      assert.ok(await page.evaluate(()=>{
        const canvas=document.querySelector('canvas');
        return canvas.getContext('webgl2') && document.body.scrollWidth<=innerWidth &&
          document.getElementById('reset').getBoundingClientRect().bottom<=innerHeight &&
          Math.abs(canvas.width/canvas.height-canvas.clientWidth/canvas.clientHeight)<.01;
      }));
      for (const pose of ['ground','vtol','cruise','boarding','spread']) {
        await page.selectOption('#pose',pose);
        await frame();
        for (const axis of 'xyz') assert.equal(await page.textContent('#'+axis),'0.00');
      }
      if (touch) {
        // Use Chromium's touch events so the button must retain pointer capture.
        const client=await page.context().newCDPSession(page);
        const r=await page.locator('[data-key=arrowup]').boundingBox();
        await client.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:r.x+20,y:r.y+15}]});
        await page.waitForFunction(()=>Number(document.getElementById('y').textContent)>0);
        await client.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
      } else {
        const r=await page.locator('canvas').boundingBox();
        await page.mouse.move(r.x+200,r.y+200);
        await page.mouse.down();
        await page.mouse.move(r.x+310,r.y+180,{steps:3});
        await page.mouse.up();
        await page.keyboard.down('ArrowUp');
        await page.waitForFunction(()=>Number(document.getElementById('y').textContent)>0);
        await page.keyboard.up('ArrowUp');
      }
      assert.equal(await page.locator('.held').count(),0);
      await click('#fit');
      await page.keyboard.press('Space');
      await frame();
      const frozen=await tick();
      assert.equal(await page.textContent('#status'),'Tạm dừng');
      await page.keyboard.down('d');
      await page.waitForTimeout(150);
      assert.equal(await tick(),frozen);
      await click('#pause');
      await page.keyboard.up('d');
      await page.waitForFunction(n=>Number(document.getElementById('tick').textContent)>n,frozen);
      assert.equal(await page.textContent('#x'),'0.00');
      await page.keyboard.down('d');
      await page.waitForFunction(()=>Number(document.getElementById('x').textContent)>0);
      await page.evaluate(()=>window.dispatchEvent(new Event('blur')));
      await frame();
      assert.equal(await page.locator('.held').count(),0);
      await page.keyboard.up('d');
      await page.evaluate(()=>window.dispatchEvent(new Event('focus')));
      await click('#reset');await frame();
      for (const axis of ['x','y','z','speed']) assert.equal(await page.textContent('#'+axis),'0.00');
      if (!touch) {
        await page.keyboard.press('Space');
        assert.equal(await page.textContent('#status'),'Tạm dừng');
        await page.keyboard.press('Space');
        await page.keyboard.down('ArrowRight');
        await page.waitForFunction(()=>Number(document.getElementById('z').textContent)>0);
        // Simulate a hidden tab while timers are still running. The clock must stop.
        await page.evaluate(()=>{
          Object.defineProperty(document,'hidden',{configurable:true,value:true});
          document.dispatchEvent(new Event('visibilitychange'));
        });
        await frame();
        assert.equal(await page.locator('.held').count(),0);
        await page.keyboard.up('ArrowRight');
        const before=await tick();
        await page.waitForTimeout(5000);
        assert.equal(await tick(),before);
        await page.evaluate(()=>{
          delete document.hidden;
          document.dispatchEvent(new Event('visibilitychange'));
        });
        await page.waitForFunction(n=>Number(document.getElementById('tick').textContent)>n,before);
        assert.ok(await tick()-before<60);
      }
      await page.setViewportSize({width:viewport.width-24,height:viewport.height-32});
      await frame();
      assert.ok(await page.evaluate(()=>{
        const c=document.querySelector('canvas');
        return Math.abs(c.width/c.height-c.clientWidth/c.clientHeight)<.01;
      }));
      assert.deepEqual(errors,[]);
      console.log(viewport,'5 poses, movement, pause, focus, reset, resize, console OK');
    } catch(e) {
      console.error(errors,await page.textContent('#message'),await page.textContent('#status'));
      throw e;
    } finally {await page.close();}
  }
  const blocked=await browser.newPage();
  try {
    await blocked.addInitScript(()=>{
      const get=HTMLCanvasElement.prototype.getContext;
      HTMLCanvasElement.prototype.getContext=function(type,...args) {
        return type==='webgl2'?null:get.call(this,type,...args);
      };
    });
    await blocked.goto(url);
    await blocked.waitForFunction(()=>document.getElementById('message').textContent.includes('WebGL 2'));
    assert.ok(await blocked.isDisabled('#reset'));
    console.log('Missing WebGL 2 warning OK');
  } finally {await blocked.close();}
}
module.exports=check;
if (require.main===module) (async()=>{
  const browser=await require('playwright').chromium.launch();
  try {await check(browser,process.argv[2]);} finally {await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
