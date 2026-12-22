import {once,moduleFrom} from '../../shared/rig.mjs';
import {verify} from '../../apps/suite/src/ports.mjs';

const source=new URL('../../apps/suite/src/',import.meta.url);
async function pinned(name,hash){
  const file=new URL(name+'.mjs',source);
  const res=await fetch(file);
  if(!res.ok) throw Error('Thiếu '+name);
  return (await verify(await res.text(),hash))
    .replace(/^import (.*) from '([.][^']+)'/gm,(_,spec,path)=>"import "+spec+" from '"+new URL(path,file).href+"'");
}
let finish;
const ready=new Promise(resolve=>{finish=resolve;});
const pending=async (...args)=>{await ready;if(window.mount===pending)throw Error('Thiếu module Suite');return window.mount(...args);};
window.mount=pending;
try{
  const [ports,frame,{connect},asset]=await Promise.all([
    pinned('ports','d3624bbdb861982023c547b2812d98998bc352b74d3b7652af2fff170a550b1a'),
    pinned('frame','b5b095a6303aaf8a441d85498544b92afd5ecc45bbc4ae3ee8fe13ddc487dee3'),
    import('./display.mjs'),fetch(new URL('../asset.json',import.meta.url)).then(r=>{if(!r.ok)throw Error('Thiếu asset.json');return r.json();})
  ]);
  // Expose the actual editable copy and the exact sample sent to Flight.
  // Keep the original entry compiler, pin checks, session and clock.
  window.connectVisual=(mode,rig,parts,ui)=>connect(mode,rig,parts,ui,asset,parent.appearance);
  window.adapt=(mode,code)=>{
    if(mode==='explore')code=once(code,'const hit=pick(rig,selection.adapter,ndc,cut.plane);',
      'let hit=pick(rig,selection.adapter,ndc,cut.plane); if(!measureMode)hit=window.cinematic?.hit(ndc,hit)??hit;');
    if(mode==='simulate')code=once(code,'return {input,clock,sync,stop()', 'return {view,input,clock,sync,stop()');
    return mode==='design'?
    once(code,'return {history,view,extra,choose,','return {model,history,view,extra,choose,'):
    mode==='simulate'?once(code,'view.render(sample);','window.flightSample=sample;view.render(sample);'):once(code,'},createBatches(rig));','},((draw)=>render=>{window.cinematic?.before();draw(render);})(createBatches(rig)));');
  };
  window.visualPorts=await moduleFrom(once(ports.replace('import.meta.url',JSON.stringify(new URL('ports.mjs',source).href)),'resolve(transform(mode,files))',
    'resolve(window.adapt(mode,transform(mode,files)))'));
  let code=once(frame,frame.split('\n')[0],'const {loadSources,entry}=window.visualPorts;');
  code=once(code,'ui=program.mount(port);','ui=program.mount(port); window.cinematic=window.connectVisual(mode,rig,parts,ui);');
  code=once(code,'suspend();dead=true;','suspend();dead=true;window.cinematic?.dispose();');
  await moduleFrom(code);
}catch(e){
  parent.appearance.status(e.message+' · Đã chọn Mk.II. Tải lại để thử lại.');
  await import('../../apps/suite/src/frame.mjs');
}finally{finish();
}
