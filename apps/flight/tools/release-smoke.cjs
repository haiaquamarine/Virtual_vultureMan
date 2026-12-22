// Run the actual self-contained distribution with Chromium networking disabled.
const assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url');
const path=require('node:path');

async function check(browser) {
  const url=pathToFileURL(path.resolve(__dirname,'../offline.html')).href;
  const page=await browser.newPage({viewport:{width:390,height:844},hasTouch:true,isMobile:true});
  const errors=[],network=[];
  page.on('pageerror',e=>errors.push(e.message.slice(0,180)));
  page.on('console',m=>{if(m.type()==='error') errors.push(m.text().slice(0,180));});
  page.on('request',r=>{if(/^https?:/.test(r.url())) network.push(r.url());});
  const click=id=>page.tap('#'+id);
  const text=id=>page.textContent('#'+id);
  const wait=fn=>page.waitForFunction(fn,null,{timeout:60000});
  try {
    await page.context().setOffline(true);
    await page.goto(url);
    await page.waitForSelector('#controls:not([disabled])',{timeout:15000});
    await click('touch');
    const cdp=await page.context().newCDPSession(page);
    const pads=await page.locator('.stick').all();
    const [left,right]=await Promise.all(pads.map(p=>p.boundingBox()));
    const point=(b,id)=>({x:b.x+b.width/2,y:b.y+b.height*.18,id});
    const send=(type,touchPoints)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints});
    await send('touchStart',[point(right,1)]);
    await wait(()=>Number(document.getElementById('y').textContent)>1);
    await send('touchStart',[point(right,1),point(left,2)]);
    await wait(()=>Number(document.getElementById('z').textContent)>.2);
    await send('touchCancel',[]);
    await click('pause');
    assert.ok(await page.evaluate(()=>[...document.querySelectorAll('.stick i')].every(el=>!el.style.transform)));
    const before=await text('tick');
    const stats=await Promise.all(['x','y','z','speed'].map(text));
    await click('openJournal');
    const [file]=await Promise.all([page.waitForEvent('download'),click('download')]);
    const stream=await file.createReadStream(),chunks=[];
    for await (const chunk of stream) chunks.push(chunk);
    const bytes=Buffer.concat(chunks);
    assert.equal(JSON.parse(bytes).ticks,Number(before));
    await page.setInputFiles('#file',{name:'bad.json',mimeType:'application/json',buffer:Buffer.from('{}')});
    await wait(()=>document.getElementById('notice').textContent.length>0);
    assert.equal(await text('tick'),before);
    await page.setInputFiles('#file',{name:'flight.json',mimeType:'application/json',buffer:bytes});
    await wait(()=>document.getElementById('status').textContent==='Đã phát hết');
    assert.deepEqual(await Promise.all(['x','y','z','speed'].map(text)),stats);
    await click('openJournal');
    await click('demo');
    await wait(()=>document.getElementById('route').textContent.startsWith('Hoàn tất'));
    assert.equal(await page.inputValue('#view'),'cinematic');
    await click('openJournal');
    await click('return');
    await wait(()=>document.getElementById('status').textContent==='Tạm dừng');
    assert.equal(await text('tick'),before);
    assert.deepEqual(await Promise.all(['x','y','z','speed'].map(text)),stats);
    assert.deepEqual(network,[]);
    assert.deepEqual(errors,[]);
    console.log('Offline: touch, export, invalid/valid import, replay, demo route, return, no network or console errors');
  } catch(error) {
    console.error(errors,network,await text('message'),await text('status'),await text('route'),await text('tick'));
    throw error;
  } finally {await page.close();}
}
module.exports=check;
if(require.main===module) (async()=>{
  const browser=await require('playwright').chromium.launch();
  try {await check(browser);} finally {await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
