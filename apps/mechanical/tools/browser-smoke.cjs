// Optional regression check with Playwright and Chromium on a local HTTP server.
const assert=require('node:assert/strict');
async function check(browser,origin='http://127.0.0.1:8000') {
  for (const [width,height] of [[1440,900],[390,844]]) {
    const page=await browser.newPage({viewport:{width,height},hasTouch:width===390,isMobile:width===390});
    const errors=[];
    page.on('pageerror',error=>errors.push(error.message));
    page.on('console',m=>{if(m.type()==='error') errors.push(m.text().slice(0,180));});
    try {
      await page.goto(origin+'/apps/mechanical/sandbox.html');
      const result=page.locator('#result');
      for (const [center,expected] of [['2.5,0,0','Tách rời'],['2,0,0','Chạm'],
        ['1,0,0','Ứng viên giao cắt'],['1,,0','Dữ liệu không hợp lệ']]) {
        await page.fill('#center',center);
        const actual=await result.innerText();
        assert.ok(actual.includes(expected),center+" expected "+expected+", saw "+actual);
      }
      await page.click('main a');
      await page.waitForSelector('#stage canvas');
      await page.waitForFunction(()=>document.querySelector('#message').textContent==='');
      assert.ok(await page.evaluate(()=>!!document.querySelector('#stage canvas').getContext('webgl2')));
      assert.equal(await page.locator('#pose option').count(),8);
      await page.selectOption('#pose','boarding');
      await page.selectOption('#view','cockpit');
      await page.waitForTimeout(2300);
      const layer=page.locator('#layers input[type=checkbox]').first();
      await layer.uncheck();
      await layer.check();
      await page.locator('#studio summary').click();
      await page.click('#addKey');
      assert.equal(await page.locator('#timeline option').count(),1);
      await page.selectOption('#pose','spread');
      await page.selectOption('#view','front');
      await page.waitForTimeout(2300);
      for(const [name,view] of [['ground','rear'],['vtol','top'],['cruise','front'],
        ['dive','rear'],['falcon','top'],['mantle','front']]) {
        await page.selectOption('#pose',name);
        await page.selectOption('#view',view);
        await page.click('#reframe');
        await page.waitForTimeout(3050);
        assert.equal(await page.inputValue('#pose'),name);
        assert.equal(await page.inputValue('#view'),view);
        assert.ok(await page.evaluate(()=>!document.querySelector('#stage canvas').getContext('webgl2').isContextLost()));
      }
      assert.deepEqual(errors,[]);
      console.log(width,height,'AABB, baseline, pose, camera, layer, keyframe OK');
    } catch (err) {
      console.error(errors,await page.locator('#message').textContent({timeout:500}).catch(()=>null));
      throw err;
    } finally {await page.close();}
  }
}
module.exports=check;
if (require.main===module) (async()=>{
  const browser=await require('playwright').chromium.launch();
  try {await check(browser,process.argv[2]);} finally {await browser.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
