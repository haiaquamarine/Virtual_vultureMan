const assert=require('node:assert/strict');
const {run,origin}=require('../../apps/suite/tools/browser.cjs');
run(async browser=>{
  const page=await browser.newPage();
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  page.on('response',r=>{if(r.status()>=400)errors.push(r.url());});
  await page.goto(origin+'/delivery/');
  const movie=page.locator('video');
  await page.waitForFunction(()=>document.querySelector('video').readyState>=1);
  assert.deepEqual(await movie.evaluate(v=>[v.duration,v.videoWidth,v.videoHeight]),[30,1280,540]);
  for(const width of [1440,390]){
    await page.setViewportSize({width,height:850});
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    for(let i=0;i<6;i++){
      await page.selectOption('#angle',{index:i});
      assert.deepEqual(await page.locator('#pair img').evaluateAll(async imgs=>Promise.all(
        imgs.map(async img=>{await img.decode();return [img.naturalWidth,img.naturalHeight];}))),
        [[1136,832],[1136,832]]);
    }
    assert.equal(await page.locator('#gallery button').count(),13);
    await page.locator('#gallery button').first().click();
    for(let i=0;i<13;i++){
      assert.equal(await page.locator('#caption').textContent().then(t=>t.split(' ')[0]),String(i+1));
      assert.deepEqual(await page.locator('#large').evaluate(async img=>{
        await img.decode();return [img.naturalWidth,img.naturalHeight];
      }),[1280,540]);
      await page.keyboard.press('ArrowRight');
    }
    await page.keyboard.press('Escape');
    assert.ok(await page.locator('dialog').isHidden());
    console.log(width,'gallery and comparisons OK');
  }
  for(const [i,t] of [0,6,12,18,25].entries()){
    await page.locator('#chapters button').nth(i).click();
    await page.waitForFunction(t=>{
      const v=document.querySelector('video');
      return !v.seeking&&!v.paused&&v.currentTime>t+.1&&v.currentTime<t+2;
    },t,{timeout:8000});
    await movie.evaluate(v=>v.pause());
    console.log('seek',t,await movie.evaluate(v=>v.currentTime));
  }
  assert.deepEqual(errors,[]);
  console.log('5 chapter seeks OK');
}).catch(e=>{console.error(e);process.exitCode=1;});
