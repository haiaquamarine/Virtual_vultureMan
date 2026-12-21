// Only measure an actively rendered flight. Do not count idle UI frames.
const os=require('node:os');
async function benchmark(browser,url='http://localhost:8000/apps/flight/') {
  console.log(browser.version(),os.platform(),os.cpus()[0].model,os.cpus().length);
  for (const [width,height] of [[1440,900],[390,844]]) {
    const page=await browser.newPage({viewport:{width,height},deviceScaleFactor:1});
    try {
      await page.goto(url);
      await page.waitForSelector('#controls:not([disabled])');
      await page.selectOption('#view','chase');
      await page.keyboard.down('ArrowUp');
      await page.waitForFunction(()=>Number(document.getElementById('y').textContent)>=5);
      await page.keyboard.up('ArrowUp');
      await page.keyboard.down('e');
      await page.waitForTimeout(1500);
      console.log(await page.evaluate(async()=>{
        const c=document.querySelector('canvas'),gl=c.getContext('webgl2');
        const info=gl.getExtension('WEBGL_debug_renderer_info');
        const gpu=info?gl.getParameter(info.UNMASKED_RENDERER_WEBGL):gl.getParameter(gl.RENDERER);
        const tick=()=>Number(document.getElementById('tick').textContent);
        const frame=()=>new Promise(resolve=>requestAnimationFrame(()=>resolve(performance.now())));
        const start=await frame(),intervals=[],first=tick();
        let last=start;
        do {
          const now=await frame();
          intervals.push(now-last);
          last=now;
        } while(last-start<10000);
        intervals.sort((a,b)=>a-b);
        if (tick()<=first || document.hidden) throw Error('Inactive simulation');
        return {gpu,viewport:[innerWidth,innerHeight],canvas:[c.width,c.height],frames:intervals.length,
          ms:Math.round(last-start),ticks:tick()-first,fps:+(1000*intervals.length/(last-start)).toFixed(2),
          p95ms:Math.round(intervals[Math.ceil(.95*intervals.length)-1])};
      }));
    } finally {await page.close();}
  }
}
module.exports=benchmark;
if(require.main===module) (async()=>{
  const b=await require('playwright').chromium.launch();
  try {await benchmark(b,process.argv[2]);} finally {await b.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
