const {run,origin,ready}=require('../../apps/suite/tools/browser.cjs');
const assert=require('node:assert/strict');
run(async browser=>{
  const p=await browser.newPage({viewport:{width:1280,height:800}});
  const errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  await p.goto(origin+'/cinematic/#explore');
  let f=await ready(p,'explore');
  await f.evaluate(()=>cinematic.ui.choose('cockpit.hatch.l2'));
  await f.click('#studyMode');await f.fill('#note','Bản lề');await f.click('#closeStudy');
  const check=await f.evaluate(()=>{
    const {ui,rig,refresh}=cinematic;
    const form=parent.document.querySelector('#finish form');
    const counts=[];
    for(const level of ['0','1','2','3','0']){
      form.elements.level.value=level;refresh();
      counts.push(cinematic.drawn);
      if(ui.selection.selected!=='cockpit.hatch.l2')throw Error('selection');
      const v=ui.selection.adapter.getWorldBounds(ui.selection.selected);
      if(!v)throw Error('bounds');
    }
    document.querySelector('#cutMode').click();if(!ui.section())throw Error('section inactive');
    const before=JSON.stringify(ui.section());
    form.elements.level.value='2';refresh();
    if(JSON.stringify(ui.section())!==before)throw Error('cut changed');
    document.querySelector('#cutOff').click();
    ui.selection.setLayerVisibility(2,false);refresh();
    const remaining=cinematic.drawn;
    ui.selection.setLayerVisibility(2,true);refresh();
    rig.selectPose('ground');
    return {counts,remaining};
  });
  console.log('levels',check);
  assert.equal(check.counts[0],check.counts.at(-1));
  assert.ok(check.counts[2]>check.remaining);
  await f.evaluate(()=>cinematic.rig.selectPose('boarding'));
  await f.waitForFunction(()=>!cinematic.rig.moving);
  await f.evaluate(()=>cinematic.rig.lessonPose('spread'));
  await f.waitForFunction(()=>!cinematic.rig.moving);
  await f.click('#studyMode');
  assert.equal(await f.inputValue('#note'),'Bản lề');await f.click('#closeStudy');
  await p.click('[data-mode=design]');f=await ready(p,'design');
  const left='leg.left.knee.l2.shin-armor',right=left.replace('left','right');
  for(const [id,color] of [[left,'#e23040'],[right,'#237cf1']]){
    await f.selectOption('#part',id);await f.fill('#color',color);await f.click('#apply');
  }
  await f.click('#undo');await f.click('#redo');
  await f.click('#projectTab');
  const event=p.waitForEvent('download');await f.click('#saveGlb');
  const bytes=require('node:fs').readFileSync(await (await event).path());
  assert.equal(bytes.readUInt32LE(0),0x46546c67);
  const doc=JSON.parse(bytes.subarray(20,20+bytes.readUInt32LE(12)).toString());
  assert.equal(doc.meshes.length,882);
  const changes=doc.asset.extras.project.design.changes;
  assert.equal(changes[left].color,'#e23040');
  assert.equal(changes[right].color,'#237cf1');
  console.log('GLB',bytes.length,doc.meshes.length,doc.images.length);
  assert.equal(await p.textContent('#warning'),'');
  assert.deepEqual(errors,[]);
}).catch(e=>{console.error(e);process.exitCode=1;});
