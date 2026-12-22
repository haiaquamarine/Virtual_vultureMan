// Run Suite's scenarios unchanged apart from destination. Fail if Mk.III fell back.
const fs=require('node:fs'),path=require('node:path');
const name=process.argv[3]??'smoke';
if(!['smoke','navigation','benchmark'].includes(name))throw Error('Unknown scenario');
const dir=path.resolve(__dirname,'../../apps/suite/tools');
const scenario=fs.readFileSync(path.join(dir,name+'.cjs'),'utf8')
  .replaceAll('/apps/suite/','/cinematic/');
const helpers=require(path.join(dir,'browser.cjs'));
process.env.CYCLES_ONLY='1';
const ready=async(p,mode)=>{
  // Replacing a project can keep the same hash. Wait for the modal close event
  // that starts the replacement before querying the new frame.
  await p.waitForFunction(()=>!document.querySelector('#files[open],#choices[open]'),null,{timeout:60000});
  const f=await helpers.ready(p,mode);
  const warning=await p.textContent('#warning');
  if(warning||!await f.evaluate(()=>!!window.cinematic))throw Error(warning||'Thiếu Mk.III');
  return f;
};
require('node:vm').compileFunction(scenario,['require'])(id=>
  id==='./browser.cjs'?{...helpers,ready}:require(id));
