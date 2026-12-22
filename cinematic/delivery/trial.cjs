// Run the browser against a cleanly extracted runtime with no external requests.
const {run,origin,ready}=require('../../apps/suite/tools/browser.cjs');
const assert=require('node:assert/strict');
run(async browser=>{
  const p=await browser.newPage({viewport:{width:1280,height:800}});
  const issues=[];
  p.on('pageerror',e=>issues.push(e.message));
  p.on('response',r=>{if(r.status()>=400)issues.push(r.status()+' '+r.url());});
  await p.route(/^https?:/,r=>{
    if(new URL(r.request().url()).origin===origin)return r.continue();
    issues.push(r.request().url());return r.abort();
  });
  await p.goto(origin+'/cinematic/');
  for(const mode of ['explore','design','simulate']){
    if(mode!=='explore')await p.click('[data-mode='+mode+']');
    const f=await ready(p,mode);
    assert.equal(await p.textContent('#warning'),'');
    assert.ok(await f.evaluate(()=>window.cinematic?.drawn>0));
    if(mode==='explore'){
      await p.click('#appearance');
      await p.selectOption('[name=scene]','hangar');
      await p.check('[name=person]');
      await p.selectOption('[name=finish]','base');
      await p.selectOption('[name=finish]','paint');
      await p.keyboard.press('Escape');
    }
    if(mode==='design'){
      await f.fill('#width','1.20');await f.click('#apply');
    }
    if(mode==='simulate'){
      await f.click('#openJournal');await f.click('#demo');
      await f.waitForFunction(()=>window.flightSample?.tick>2);
    }
    assert.equal(await p.textContent('#warning'),'');
    console.log(mode,'OK');
  }
  await p.goto(origin+'/apps/suite/#explore');
  const old=await ready(p,'explore');
  assert.equal(await old.evaluate(()=>!!window.cinematic),false);
  await p.goto(origin+'/Vulture_MkII_Jet_Variant/viewers/vulture_mkii.html');
  await p.waitForSelector('#stage canvas');
  assert.deepEqual(issues,[]);
  console.log('Suite + viewer, loopback only OK');
  await p.close();
}).catch(e=>{console.error(e);process.exitCode=1;});
