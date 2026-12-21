// Run with Playwright installed outside the application. No web server required for file URLs.
const assert=require('node:assert/strict');
const fs=require('node:fs/promises');
const {pathToFileURL}=require('node:url');
const path=require('node:path');
const offline=pathToFileURL(path.resolve(__dirname,'../vulture-explorer.html')).href;

async function check(browser,url=offline,benchmark=true) {
  for (const touch of [true,false]) {
    const viewport=touch?{width:390,height:844}:{width:1440,height:900};
    const page=await browser.newPage({viewport,hasTouch:touch,isMobile:touch});
    const errors=[],external=[];
    page.on('pageerror',e=>errors.push(e.message));
    page.on('console',m=>{if(m.type()==='error') errors.push(m.text().slice(0,150));});
    page.on('request',r=>{if (/^https?:/.test(r.url())) external.push(r.url());});
    if (url.startsWith('file:')) await page.context().setOffline(true);
    const el=s=>page.locator('#'+s);
    const press=s=>touch?el(s).tap():el(s).press('Enter');
    const frame=()=>page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve()))));
    const save=async()=>{
      const wait=page.waitForEvent('download');
      await press('exportReport');
      return JSON.parse(await fs.readFile(await (await wait).path()));
    };
    try {
      await page.goto(url);await page.locator('main').waitFor();
      await press('assemblyMode');
      await el('explode').press('End');await frame();
      assert.equal(await el('explodeValue').textContent(),'100%');
      for (const [value,view,visible] of [[0,'front','1000'],[220,'rear','1100'],[480,'cockpit','1101'],[720,'front','1111'],[1000,'front','1111'],[220,'rear','1100']]) {
        await el('assemblyTime').evaluate((e,v)=>{e.value=v;e.dispatchEvent(new Event('input'));},value);
        await frame();
        assert.equal(await el('view').inputValue(),view);
        assert.equal(await page.locator('#layers input[type=checkbox]').evaluateAll(els=>els.map(e=>Number(e.checked)).join('')),visible);
      }
      await press('playAssembly');
      await page.waitForFunction(()=>document.querySelector('#phase').textContent.includes('100%'));
      assert.match(await el('explodeValue').textContent(),/^0%/);
      await press('reset');
      await press('studyMode');
      await press('replayLesson');await frame();
      const a=await save();
      assert.equal(a.selection.id,'body.waist.l0');
      for (const id of ['wing.right.outer.l1','leg.right.ankle.l1','body.waist.l3','body.waist.l0']) {
        await press('nextLesson');await frame();
        assert.equal(await el('identity').textContent(),id);
      }
      const b=await save();
      for (const key of ['pose','layers','selection','lastLesson']) assert.deepEqual(a[key],b[key],key);
      for (const key of ['position','target']) {
        assert.ok(a.camera[key].every((v,i)=>Math.abs(v-b.camera[key][i])<1e-9),key);
      }
      assert.equal(a.camera.fovDegrees,b.camera.fovDegrees);
      await el('note').fill('Ghi chú thử <b>01</b>');
      await press('cutMode');await press('reverse');await press('studyMode');
      await press('saveSection');
      await press('cutMode');await press('studyMode');
      await press('loadSection');
      const report=await save();
      assert.equal(report.notes['body.waist.l0'],'Ghi chú thử <b>01</b>');
      assert.equal(report.section.reverse,true);
      assert.deepEqual(report.section,report.sections[0]);
      assert.ok(report.source.sha256 && report.coordinates.unit==='m');
      await page.reload();await page.locator('main').waitFor();
      await press('studyMode');await press('replayLesson');await frame();
      assert.equal(await el('note').inputValue(),'Ghi chú thử <b>01</b>');
      assert.equal(await page.locator('#savedSections option').count(),1);
      await press('deleteNote');await press('deleteSection');await press('reset');
      console.log(viewport.width,'assembly, lessons, notes, sections, JSON, reload OK');
      if (benchmark) {
        await page.waitForTimeout(2200);
        await press('benchmark');
        await page.waitForFunction(()=>document.querySelector('#benchmark').disabled===false);
        console.log(viewport.width,await el('stats').textContent());
        assert.match(await el('stats').textContent(),/FPS/);
      }
      if (url.startsWith('file:')) assert.deepEqual(external,[]);
      assert.deepEqual(errors,[]);
    } catch(error) {
      console.error(viewport.width,errors,await el('loading').textContent());
      throw error;
    } finally {await page.close();}
  }
}
module.exports=check;
if (require.main===module) (async()=>{
  const browser=await require('playwright').chromium.launch();
  try {await check(browser,process.argv[2]);} finally {await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
