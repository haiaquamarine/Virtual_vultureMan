import {source,sha256,instrument,observations} from './viewer-hooks.mjs';

async function moduleFrom(data) {
  const url=URL.createObjectURL(new Blob([data],{type:'text/javascript'}));
  try {return await import(url);} finally {URL.revokeObjectURL(url);}
}

// Reuse the reviewed builder and pose solver in an isolated DOM. Keep the
// viewer's timeline and render loop out of the studio.
export async function loadViewer(stage) {
  if (!crypto.subtle) throw Error('Mở Studio bằng localhost hoặc HTTPS.');
  if (!document.createElement('canvas').getContext('webgl2')) throw Error('Cần WebGL 2 để dựng mô hình.');
  const response=await fetch(new URL('../../../'+source,import.meta.url));
  if (!response.ok) throw Error('Hãy mở máy chủ từ gốc repo.');
  const html=(await response.text()).replaceAll('\r\n','\n');
  const digest=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(html));
  if (Array.from(new Uint8Array(digest),n=>n.toString(16).padStart(2,'0')).join('')!==sha256)
    throw Error('Viewer đã thay đổi. Cần đối chiếu lại kiểm kê M1.');
  const doc=new DOMParser().parseFromString(html,'text/html');
  const packed=Uint8Array.from(atob(doc.getElementById('three-bundle').textContent.trim()),c=>c.charCodeAt(0));
  const stream=new Blob([packed]).stream().pipeThrough(new DecompressionStream('gzip'));
  const start=instrument(html.slice(html.indexOf('function start(T) {'),html.indexOf('  const focusDelta=')));
  const links=html.slice(html.indexOf('    for(const {ankle,from,to,sleeve,shaft} of ankleLinks)'),
    html.indexOf("    if($('jointEditor').open)"));
  const bridge=`export function mount(T,document,stageHost,{observe,dial}) {
    const $=id=>id==='stage'?stageHost:document.getElementById(id);
    const localStorage={getItem:()=>null};
    class ResizeObserver {observe(){}}
    ${start}
    function settle(fraction) {
      const {start,duration}=transition;
      updateRig(start+duration*fraction);
      ${links}
      drawDisplay(0);
      body.updateMatrixWorld(true);
      return duration/1000;
    }
    function bake(name) {
      selectPose(name);
      settle(1);
    }
    function sample(from,to,fraction,resume) {
      if(!resume) {bake(from);selectPose(to);}
      return settle(fraction);
    }
    return {T,scene,body,moving,layerMeshes,pods,ankleLinks,renderer,orbit,camera,bake,sample};
    }
    return start(T);
  }`;
  const [T,api]=await Promise.all([moduleFrom(await new Response(stream).blob()),moduleFrom(bridge)]);
  const hooks=observations(T);
  return {...api.mount(T,doc,stage,hooks),...hooks};
}
