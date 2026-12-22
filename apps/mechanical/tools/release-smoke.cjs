const assert=require('node:assert/strict');
const {readFile}=require('node:fs/promises');

async function check(browser,origin='http://127.0.0.1:8000',validate) {
  for(const [width,height] of [[1440,900],[390,844]]) {
    const page=await browser.newPage({viewport:{width,height},isMobile:width===390,hasTouch:width===390});
    const errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    page.on('console',msg=>{if(msg.type()==='error') errors.push(msg.text().slice(0,200));});
    const text=id=>page.locator('#'+id).textContent();
    async function save(id) {
      const [file]=await Promise.all([page.waitForEvent('download'),page.click('#'+id)]);
      return readFile(await file.path());
    }
    const upload=buffer=>page.setInputFiles('#projectFile',{name:'project.json',mimeType:'application/json',buffer});
    try {
      await page.goto(origin+'/apps/mechanical/');
      await page.waitForSelector('#pose:enabled');
      await page.click('#motionTab');
      await page.click('#measure');
      assert.match(await text('minimum'),/17 mẫu/);
      assert.equal(await page.locator('#plot circle').count(),17);
      await page.fill('#seek','16');
      assert.equal(await page.locator('#plot circle:last-child').getAttribute('class'),'active');
      assert.match(await text('instant'),/0.9597846 m/);
      await page.click('#nearest');
      assert.equal(await page.inputValue('#seek'),'0');
      const motion=JSON.parse(await save('saveMotion'));
      assert.equal(motion.samples.at(-1).time,3);
      assert.equal(motion.continuous,false);
      await page.click('#projectTab');
      const first=JSON.parse(await save('saveReport'));
      assert.deepEqual(first.motion,motion);
      await page.click('#editTab');
      await page.fill('#width','1.1');
      await page.click('#projectTab');
      assert.ok(await page.isDisabled('#saveGlb'));
      assert.match(await text('comparison'),/1 → 1.1/);
      await page.click('#pin');
      await page.click('#editTab');
      await page.fill('#width','1.2');
      await page.click('#apply');
      await page.selectOption('#pose','boarding');
      await page.locator('#layers button').first().click();
      await page.click('#projectTab');
      assert.match(await text('comparison'),/1.1 → 1.2/);
      for(const axis of ['x','z','y']) await page.selectOption('#axis',axis);
      await page.fill('#offset','2.25');
      const project=await save('saveProject');
      await page.selectOption('#pose','spread');
      await page.click('#unpin');
      await upload(Buffer.from('{}'));
      await page.waitForSelector('#alert:not(:empty)');
      assert.equal(await page.inputValue('#pose'),'spread');
      await upload(project);
      await page.waitForFunction(()=>document.getElementById('pose').value==='boarding');
      assert.deepEqual(JSON.parse(await save('saveProject')),JSON.parse(project));
      const report=JSON.parse(await save('saveReport'));
      assert.equal(report.motion,null);
      assert.equal(report.parts.length,451);
      assert.ok(report.counts.some(row=>row.crossingMeshes>0));
      assert.equal(report.counts[0].visible,0);
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
      const bytes=await save('saveGlb');
      const doc=JSON.parse(bytes.subarray(20,20+bytes.readUInt32LE(12)).toString());
      assert.deepEqual(doc.asset.extras.project,report.project);
      assert.equal(doc.meshes.length,882);
      assert.equal(doc.images.length,2);
      if (validate) await validate(bytes);
      assert.deepEqual(errors,[]);
      console.log(width,height,'Sweep, comparison, project, report, clipping and GLB OK');
    } catch(e) {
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
