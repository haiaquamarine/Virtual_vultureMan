const {run,origin,ready}=require('./browser.cjs');
const assert=require('node:assert/strict');
const fs=require('node:fs/promises');
const url=origin+'/apps/suite/';
const hatch='cockpit.hatch.l2.breastplate';
async function check(browser,mobile) {
  const viewport=mobile?{width:390,height:844}:{width:1440,height:900};
  const p=await browser.newPage({viewport,isMobile:mobile,hasTouch:mobile});
  const errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  const capture=async name=>{
    if(process.env.SHOTS) await p.screenshot({path:process.env.SHOTS+'/'+name+viewport.width+'.png'});
  };
  const click=(el,selector)=>mobile?el.tap(selector):el.click(selector);
  const nav=async mode=>{await click(p,'[data-mode='+mode+']');return ready(p,mode);};
  const checkLayout=async f=>{
    for(const frame of [p.mainFrame(),f]) assert.ok(await frame.evaluate(()=>document.body.scrollWidth<=innerWidth+1));
    assert.equal(p.frames().length,2);
  };
  try {
    await p.goto(url+'#explore');
    let f=await ready(p,'explore');
    await checkLayout(f);
    await capture('explore');
    if(mobile) await click(f,'[data-tab=tree]');
    await f.fill('#search','cockpit.hatch.l2');
    await click(f,'[data-part="cockpit.hatch.l2"]');
    async function measure(expected) {
      await f.waitForFunction(n=>document.querySelector('#dimensions span')?.textContent.includes(n),expected);
    }
    await measure('1.200');
    await click(f,'#studyMode');await f.fill('#note','Nắp khoang · vị trí A');await click(f,'#closeStudy');
    await click(p,'#transfer');
    await click(p,'#options button:has-text("Nắp khoang lái")');
    f=await ready(p,'design');
    await checkLayout(f);
    assert.equal(await f.inputValue('#part'),hatch);
    await f.fill('#width','1.2');
    await capture('design');
    f=await nav('explore');await measure('1.200');
    f=await nav('design');
    assert.equal(await f.inputValue('#width'),'1.2');
    await f.fill('#color','#209fa1');
    await click(f,'#apply');
    await click(p,'#transfer');f=await ready(p,'explore');await measure('1.440');
    await click(f,'#studyMode');assert.match(await f.inputValue('#note'),/vị trí A/);
    f=await nav('design');
    await click(f,'#undo');
    await click(p,'#transfer');f=await ready(p,'explore');await measure('1.200');
    f=await nav('design');await click(f,'#redo');
    await click(f,'#projectTab');await click(f,'#pin');
    console.log(viewport.width,'selected, draft, apply, A/B, 1.20 → 1.44 → 1.20, undo+redo OK');
    f=await nav('simulate');
    await checkLayout(f);
    await click(p,'#newFlight');
    await click(p,'#options button:has-text("áp dụng")');
    await p.waitForFunction(()=>document.querySelector('#version').textContent.includes('Bản 3'));
    f=await ready(p,'simulate');
    await capture('flight');
    await f.selectOption('#view','chase');
    await p.keyboard.down('ArrowUp');
    await f.waitForFunction(()=>Number(document.querySelector('#y').textContent)>0);
    f=await nav('design');await p.keyboard.up('ArrowUp');
    f=await nav('simulate');
    assert.equal(await f.textContent('#status'),'Tạm dừng');
    const tick=await f.textContent('#tick');
    await p.waitForTimeout(350);
    assert.equal(await f.textContent('#tick'),tick);
    assert.ok(Number(tick)>0);
    await click(f,'#pause');
    await f.waitForFunction(n=>Number(document.querySelector('#tick').textContent)>n,+tick);
    await click(f,'#openJournal');await click(f,'#demo');
    await f.waitForFunction(()=>Number(document.querySelector('#tick').textContent)>1);
    f=await nav('explore');f=await nav('simulate');
    assert.equal(await f.textContent('#status'),'Tạm dừng');
    assert.match(await f.textContent('#summary'),/Phát lại/);
    await click(f,'#openJournal');await click(f,'#return');
    console.log(viewport.width,'live and preview resume paused OK');
    await click(p,'#project');
    const dl=p.waitForEvent('download');await click(p,'#save');
    const buffer=await fs.readFile(await (await dl).path()),w=JSON.parse(buffer);
    assert.equal(w.flight.design.changes[hatch].width,1.2);
    assert.equal(w.flight.replay.version,3);
    assert.equal(w.studio.reference.changes[hatch].width,1.2);
    const upload=buffer=>p.setInputFiles('#file',{name:'workspace.json',mimeType:'application/json',buffer});
    await upload(Buffer.from('{}'));await p.waitForSelector('#notice:text("Chọn dự án")');
    await upload(buffer);await click(p,'#cancel');
    assert.equal(await p.isVisible('#files'),true);
    await upload(buffer);await click(p,'#options button');
    f=await ready(p,'simulate');
    assert.match(await f.textContent('#summary'),/Phát lại/);
    f=await nav('explore');await measure('1.440');
    await click(f,'#studyMode');assert.match(await f.inputValue('#note'),/vị trí A/);
    if(mobile) {
      await p.setViewportSize({width:844,height:390});
      await checkLayout(f);
      await capture('landscape');
    }
    assert.deepEqual(errors,[]);
    console.log(viewport.width,'JSON, invalid input, cancellation, selection and Unicode OK');
  } catch(e) {
    console.error(viewport,errors,await p.textContent('#message'),await p.textContent('#version'),await p.textContent('#notice'));
    await capture('error');
    throw e;
  } finally {await p.close();}
}
run(async browser=>{
  if(!process.env.ONLY_MOBILE) await check(browser,false);
  if(!process.env.ONLY_DESKTOP) await check(browser,true);
}).catch(e=>{console.error(e);process.exitCode=1;});
