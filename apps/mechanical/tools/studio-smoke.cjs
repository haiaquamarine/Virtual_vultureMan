// Optional Playwright regression against the repo root served over localhost.
const assert=require('node:assert/strict');
const {execFileSync}=require('node:child_process');
const {join}=require('node:path');
const {readFile}=require('node:fs/promises');

async function check(browser,origin='http://127.0.0.1:8000') {
  const v1=execFileSync(process.execPath,[join(__dirname,'inventory.mjs'),'--json']);
  for(const [width,height] of [[1440,900],[390,844]]) {
    const page=await browser.newPage({viewport:{width,height},hasTouch:width===390,isMobile:width===390});
    const errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    page.on('console',msg=>{if(msg.type()==='error') errors.push(msg.text().slice(0,200));});
    const text=id=>page.locator('#'+id).textContent();
    const upload=buffer=>page.setInputFiles('#file',{name:'design.json',mimeType:'application/json',buffer});
    try {
      await page.goto(origin+'/apps/mechanical/');
      await page.waitForSelector('#pose:enabled');
      assert.equal(await page.locator('#part option').count(),451);
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth &&
        !!document.querySelector('#stage canvas').getContext('webgl2')));
      await page.fill('#width','2');
      assert.ok(await page.isDisabled('#apply'));
      assert.match(await text('alert'),/ngoài miền/);
      await page.fill('#width','1.1');
      await page.fill('#angle','0.2');
      assert.match(await text('diff'),/1 → 1.1/);
      assert.ok(await page.isDisabled('#save'));
      await page.click('#cancel');
      assert.equal(await page.inputValue('#width'),'1');
      await page.fill('#width','1.1');
      await page.click('#apply');
      await page.click('#undo');
      assert.equal(await page.inputValue('#width'),'1');
      await page.click('#redo');
      assert.equal(await page.inputValue('#width'),'1.1');
      const [download]=await Promise.all([page.waitForEvent('download'),page.click('#save')]);
      const config=await readFile(await download.path());
      assert.equal(JSON.parse(config).designVersion,2);
      await page.click('#reset');
      await upload(config);
      await page.waitForSelector('#apply:enabled');
      assert.equal(await page.inputValue('#width'),'1.1');
      await page.click('#apply');
      await upload(Buffer.from('{}'));
      await page.waitForSelector('#alert:not(:empty)');
      assert.equal(await page.inputValue('#width'),'1.1');
      await upload(v1);
      await page.waitForSelector('#apply:enabled');
      assert.equal(await page.inputValue('#width'),'1');
      await page.click('#apply');
      await page.fill('#width','1.2');
      await page.fill('#offsetZ','0.1');
      await page.fill('#pivotY','0.06');
      await page.fill('#angle','0.3');
      await page.click('#scanTab');
      assert.match(await text('summary'),/5951 cặp/);
      await page.click('#editTab');
      await page.click('#cancel');
      await page.click('#scanTab');
      assert.match(await text('summary'),/882 mesh · 7 \/ 5949 cặp/);
      await page.locator('#list button').nth(1).click();
      assert.equal(await page.locator('#list button').nth(1).getAttribute('aria-pressed'),'true');
      assert.match(await text('detail'),/body\.waist\.l2\.cabin-roof/);
      await page.selectOption('#scope','all');
      await page.click('#next');
      assert.match(await text('page'),/^2 /);
      await page.selectOption('#kind','ignored');
      assert.equal(await text('badge'),'2');
      assert.match(await text('detail'),/ankleLinks/);
      await page.fill('#find','leg.right');
      assert.equal(await text('badge'),'1');
      await page.locator('#layers button').nth(2).click();
      assert.match(await text('summary'),/882 mesh/);
      await page.check('#visible');
      assert.match(await text('summary'),/341 mesh/);
      await page.uncheck('#visible');
      for (const [pose,count] of [['ground',7547],['boarding',7548],['spread',5949]]) {
        await page.selectOption('#pose',pose);
        assert.ok((await text('summary')).endsWith(count+' cặp'),await text('summary'));
      }
      assert.deepEqual(errors,[]);
      console.log(width,height,'Studio preview, history, JSON v1/v2, AABB, layers, poses OK');
    } catch (e) {
      console.error(errors,await text('alert'),await text('message'));
      throw e;
    } finally {await page.close();}
  }
}
module.exports=check;
if(require.main===module) (async()=>{
  const browser=await require('playwright').chromium.launch();
  try {await check(browser,process.argv[2]);} finally {await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
