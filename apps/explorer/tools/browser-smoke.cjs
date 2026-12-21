// Optional Playwright check against a server rooted at the repository.
const assert=require('node:assert/strict');
const fs=require('node:fs/promises');

async function smoke(browser,url='http://localhost:8000/apps/explorer/') {
  for (const [width,height,touch] of [[390,844,true],[1440,900,false]]) {
    const page=await browser.newPage({viewport:{width,height},hasTouch:touch,isMobile:touch});
    const errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    page.on('console',m=>{if (m.type()==='error') errors.push(m.text());});
    const loc=s=>page.locator(s);
    const click=s=>touch?loc(s).tap():loc(s).click();
    const tab=async name=>{if (touch) await click(`#tabs [data-tab="${name}"]`);};
    const frame=()=>page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve()))));
    const hit=async dx=>{
      const r=await loc('#stage canvas').boundingBox();
      const x=r.x+r.width/2+dx,y=r.y+r.height/2;
      if (touch) await page.touchscreen.tap(x,y);
      else await page.mouse.click(x,y);
    };
    try {
      await page.goto(url);
      await loc('main').waitFor({state:'visible'});
      await frame();
      assert.equal(await loc('#tree button').count(),251);
      assert.equal(await loc('#jointDials input[type=range]').count(),70);
      assert.equal(await loc('#view option').count(),11);
      assert.equal(await loc('#pose option').count(),8);
      assert.ok(await page.evaluate(()=>document.body.scrollWidth<=innerWidth && document.body.scrollHeight<=innerHeight));
      await tab('tree');
      await loc('#search').fill('dau giua vo');
      const head='[data-part="head.tilt.l2"]';
      await click(head);
      assert.equal(await loc('#identity').textContent(),'head.tilt.l2');
      await click('#hide');
      assert.ok(await loc(head).isDisabled());
      await click('#hide');
      await click('#boxOn');
      await click('#isolate');
      await click('#focus');
      await frame();
      await click('#measureMode');
      await hit(-9);
      await hit(9);
      await frame();
      const distance=await loc('#distance').textContent();
      assert.ok(parseFloat(distance)>0 && distance.endsWith(' m'),distance);
      assert.match(await loc('#points').textContent(),/ΔXYZ/);
      await click('#erase');
      await frame();
      assert.equal(await loc('#distance').textContent(),'Chọn điểm A');
      await click('#selectMode');
      await click('#unselect');
      await hit(0);
      await frame();
      assert.equal(await loc('#tree [aria-current=true]').getAttribute('data-part'),'head.tilt.l2');
      assert.equal(await loc('#identity').textContent(),'head.tilt.l2');
      console.log(width,'tree, visibility, focus, picking, ruler',distance);
      await click('#cutMode');
      for (const axis of 'XYZ') {
        await click(`[data-axis="${axis}"]`);
        await loc('#position').press('ArrowRight');
        assert.ok((await loc('#planeValue').textContent()).includes(axis+' ≤'));
        await click('#reverse');
        assert.ok((await loc('#planeValue').textContent()).includes(axis+' ≥'));
        await click('#reverse');
      }
      await click('#cutOff');
      await tab('tree');
      await click('#layers .layer:nth-child(3) input[type=checkbox]');
      assert.ok(await loc(head).isDisabled());
      await loc('#layers .layer:first-child input[type=range]').press('Home');
      await click('#reset');
      assert.deepEqual(await loc('#layers input').evaluateAll(els=>els.map(e=>e.type==='range'?e.value:e.checked)),
        Array(4).fill([true,'100']).flat());
      assert.ok(await loc('#detail').isHidden() && await loc('#slice').isHidden() && await loc('#ruler').isHidden());
      console.log(width,'sections and reset');
      for (const pose of await loc('#pose option').evaluateAll(els=>els.map(e=>e.value))) {
        await loc('#pose').selectOption(pose);
        await page.waitForFunction(name=>document.querySelector('#sample').textContent.startsWith(name+' ·'),pose);
        await page.waitForTimeout(3000);
        await frame();
      }
      await loc('#view').selectOption('rear');
      await frame();
      if (!touch) {
        await loc('#stage canvas').hover();
        await page.mouse.wheel(0,-120);
        await frame();
      }
      await page.setViewportSize({width:width-30,height:height-30});
      await frame();
      await page.setViewportSize({width,height});
      await frame();
      await tab('rig');
      if (!touch) await click('#advanced>summary');
      await click('#studio>summary');
      await click('#addKey');
      const downloaded=page.waitForEvent('download');
      await click('#exportKeys');
      const data=await fs.readFile(await (await downloaded).path());
      assert.equal(JSON.parse(data).keys.length,1);
      await loc('#motionFile').setInputFiles({name:'keys.json',mimeType:'application/json',buffer:data});
      await page.waitForFunction(()=>document.querySelector('#editStatus').textContent.includes('Đã nạp 1'));
      assert.deepEqual(errors,[]);
      console.log(width,'poses, resize, camera, keyframe round trip passed');
    } catch(e) {
      console.error(width,errors,await loc('#loading').textContent(),await loc('#points').textContent());
      throw e;
    } finally {await page.close();}
  }
}

module.exports=smoke;
if (require.main===module) (async()=>{
  const browser=await require('playwright').chromium.launch();
  try {await smoke(browser,process.argv[2]);} finally {await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
