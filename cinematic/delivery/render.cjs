// Run against a localhost checkout. The output directory must be new.
const {run,origin}=require('../../apps/suite/tools/browser.cjs');
const fs=require('node:fs'),path=require('node:path');
const [out,range='all']=process.argv.slice(3);
if(!out)throw Error('Usage: render.cjs http://127.0.0.1:8000 NEW_DIR [all|proof|stills|N|start-end]');
run(async browser=>{
  const {frames,stills}=await import('./timeline.mjs');
  const proof=[0,65,140,145,172,197,201,225,245,287,288,332,360,395,431,432,490,517,558,599,600,666,679,698,719];
  const [start,end]=range.split('-').map(Number);
  const list=range==='all'?Array.from({length:frames},(_,i)=>i):range==='proof'?proof:
    range==='stills'?Object.values(stills):Array.from({length:(end??start)-start+1},(_,i)=>i+start);
  if(!list.length||list.some(i=>!Number.isInteger(i)||i<0||i>=frames))throw Error('Invalid frame range');
  fs.mkdirSync(out);
  const p=await browser.newPage({viewport:{width:1280,height:720}});
  const errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  p.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,500));});
  await p.goto(origin+'/cinematic/delivery/stage.html');
  const info=await p.evaluate(async()=>{
    window.filmStudio=await (await import('./studio.mjs')).studio();
    const {T,renderer}=filmStudio.rig;
    const gl=renderer.getContext(),ext=gl.getExtension('WEBGL_debug_renderer_info');
    return [T.REVISION,gl.getParameter(ext?ext.UNMASKED_RENDERER_WEBGL:gl.RENDERER)];
  });
  console.log(browser.version(),info);
  const t=Date.now();
  for(const [n,i] of list.entries()){
    const jpeg=await p.evaluate(([i,scale])=>filmStudio.film(i,scale),[i,range==='proof'?.5:1]);
    if(errors.length||!jpeg)throw Error(errors.join('\n')||'Empty frame');
    const name=range==='stills'?Object.keys(stills)[n]:String(i).padStart(4,'0');
    fs.writeFileSync(path.join(out,name+'.jpg'),Buffer.from(jpeg,'base64'),{flag:'wx'});
    if(n%24===0||n===list.length-1)console.log(i,Date.now()-t,'ms');
  }
  await p.close();
}).catch(e=>{console.error(e);process.exitCode=1;});
