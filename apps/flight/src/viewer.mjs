// Load only the reviewed Mk.II builder, pose solver and ankle linkage code.
// No second renderer loop, motion editor, saved keyframes or viewer camera tracking.
export const source='Vulture_MkII_Jet_Variant/viewers/vulture_mkii.html';
export const sha256='4ee3e97e854eefbc8de4aa4104afbe208894b7319338a1deda33bdb0b803ac59';

export async function viewerSource(raw) {
  const html=raw.replaceAll('\r\n','\n');
  const digest=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(html));
  const hash=Array.from(new Uint8Array(digest),x=>x.toString(16).padStart(2,'0')).join('');
  if (hash!==sha256) throw Error('Viewer nền đã đổi. Cần kiểm tra lại adapter F1.');
  function between(start,end) {
    const a=html.indexOf(start),b=html.indexOf(end,a);
    if (a<0 || b<0) throw Error('Không tìm thấy đoạn mã rig.');
    return html.slice(a,b);
  }
  const builder=between('function start(T) {','  const focusOffset=');
  const vectors=between('  const linkEnd=new T.Vector3()', '  const focusDelta=');
  const links=between('    for(const {ankle,from,to,sleeve,shaft} of ankleLinks)',"    if($('jointEditor').open)");
  const moduleText=`export function mount(T,document,viewport,devicePixelRatio=globalThis.devicePixelRatio??1) {
    const $=id=>id==='stage'?viewport:document.getElementById(id);
    ${builder}
    const playback=null;
    function stopPlayback() {}
    ${vectors}
    function bake(name) {
      selectPose(name);
      updateRig(transition.start+transition.duration+1);
      updateLinks();
      drawDisplay(0);
    }
    function updateLinks() {
      ${links}
    }
    return {T,scene,body,origin,moving,renderer,camera,orbit,floor,grid,shadow,
      waist,flames,updateLinks,
      contacts:legs.flatMap(leg=>leg.patches.map(p=>p.shadow)),bake};
    }
    return start(T);
  }`;
  return {html,moduleText};
}

async function importModule(source) {
  const url=URL.createObjectURL(new Blob([source],{type:'text/javascript'}));
  try {return await import(url);} finally {URL.revokeObjectURL(url);}
}

export async function loadViewer(viewport) {
  if (!globalThis.crypto?.subtle) throw Error('Mở bằng localhost hoặc HTTPS để kiểm tra viewer.');
  if (!document.createElement('canvas').getContext('webgl2')) {
    throw Error('Không khởi tạo được WebGL 2. Kiểm tra trình duyệt và tăng tốc đồ họa.');
  }
  const embedded=document.getElementById('offline-viewer');
  let raw;
  if (embedded) {
    const compressed=Uint8Array.from(atob(embedded.textContent),c=>c.charCodeAt(0));
    raw=await new Response(new Blob([compressed]).stream().pipeThrough(new DecompressionStream('gzip'))).text();
  } else {
    const response=await fetch(new URL('../../../'+source,import.meta.url));
    if (!response.ok) throw Error('Không tìm thấy viewer. Hãy chạy máy chủ từ gốc repo.');
    raw=await response.text();
  }
  const {html,moduleText}=await viewerSource(raw);
  if (embedded) document.querySelector('header a').href=URL.createObjectURL(new Blob([html],{type:'text/html'}));
  // Inert controls supply only the viewer's internal pose presets, never flight input.
  const doc=new DOMParser().parseFromString(html,'text/html');
  const packed=Uint8Array.from(atob(doc.getElementById('three-bundle').textContent.trim()),c=>c.charCodeAt(0));
  const stream=new Blob([packed]).stream().pipeThrough(new DecompressionStream('gzip'));
  const [T,bridge]=await Promise.all([importModule(await new Response(stream).blob()),importModule(moduleText)]);
  return bridge.mount(T,doc,viewport);
}
