import {viewerModule,source} from '../apps/explorer/src/viewer.mjs';
import {viewerSource} from '../apps/flight/src/viewer.mjs';
import {loadViewer} from '../apps/mechanical/src/viewer.mjs';
import {observations} from '../apps/mechanical/src/viewer-hooks.mjs';
import {hatch} from '../apps/mechanical/src/parameters.mjs';
import {registry,decorate} from './parts.mjs';

export function once(code,marker,replace) {
  if(code.split(marker).length!==2) throw Error('Cần đối chiếu lại điểm nối '+marker.slice(0,48));
  return code.replace(marker,()=>replace);
}
export async function moduleFrom(text) {
  const url=URL.createObjectURL(new Blob([text],{type:'text/javascript'}));
  try {return await import(url);} finally {URL.revokeObjectURL(url);}
}

// Both compilers verify the reviewed viewer SHA before any instrumentation.
export async function compile(raw,mode) {
  const e=mode==='explore';
  let code=e?await viewerModule(raw):(await viewerSource(raw)).moduleText;
  code=once(code,'function start(T) {','function start(T) {const {observe,angle}=hooks;');
  code=once(code,'  setKnobs([9,136,16,75]);','  observe(body);setKnobs([9,136,16,75]);');
  if(e) {
    code=once(code,'function mount(T)','function mount(T,hooks)');
    code=once(code,'hatch.rotation.x=kneel?-2.16:0;','hatch.rotation.x=(kneel?-2.16:0)+angle;');
    code=once(code,'pods, applyLayer,','pods, movingNodes:moving, ankleLinks, mats, applyLayer,');
  } else {
    code=once(code,'viewport,devicePixelRatio=', 'viewport,hooks,devicePixelRatio=');
    code=once(code,'waist,flames,updateLinks,','waist,flames,updateLinks,layerMeshes,pods,ankleLinks,mats,');
  }
  return code;
}
const $=id=>document.getElementById(id);
export async function createRig(mode,changes) {
  if(!crypto.subtle) throw Error('Mở qua localhost hoặc HTTPS.');
  if(mode==='design') {
    const rig=await loadViewer($('stage'));
    return {rig,parts:registry(rig)};
  }
  const response=await fetch(new URL('../'+source,import.meta.url));
  if(!response.ok) throw Error('Không đọc được viewer nền.');
  const raw=await response.text(),code=await compile(raw,mode);
  const doc=new DOMParser().parseFromString(raw,'text/html');
  const packed=Uint8Array.from(atob(doc.getElementById('three-bundle').textContent.trim()),c=>c.charCodeAt(0));
  const stream=new Blob([packed]).stream().pipeThrough(new DecompressionStream('gzip'));
  const [T,bridge]=await Promise.all([moduleFrom(await new Response(stream).text()),moduleFrom(code)]);
  const hooks={...observations(T),angle:changes[hatch]?.angle??0};
  let rig;
  if(mode==='explore') {
    const controls=doc.querySelector('aside');
    $('viewport').prepend(doc.getElementById('stage'));
    $('advanced').append(controls);
    rig=bridge.mount(T,hooks);
    $('layerSlot').append($('layers'));
    $('poseSlot').append($('pose'));
    controls.querySelectorAll('section')[1].remove();
    controls.querySelector('h2').textContent='Lên khoang';
    $('jointEditor').open=false;
  } else rig=bridge.mount(T,doc,$('stage'),hooks);
  // Explorer's public moving getter means "animation active", not the joint list.
  const parts=registry({...rig,...hooks,moving:rig.movingNodes??rig.moving});
  decorate(rig,parts,changes);
  return {rig,parts};
}
