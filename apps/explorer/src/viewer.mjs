// Share the reviewed offline viewer without maintaining a second copy of its rig.
export const source = 'Vulture_MkII_Jet_Variant/viewers/vulture_mkii.html';
export const sha256 = '4ee3e97e854eefbc8de4aa4104afbe208894b7319338a1deda33bdb0b803ac59';

export async function viewerModule(html) {
  const clean = html.replaceAll('\r\n', '\n');
  const hash = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(clean));
  const hex = Array.from(new Uint8Array(hash), x=>x.toString(16).padStart(2,'0')).join('');
  if (hex !== sha256) throw Error('Viewer đã thay đổi. Kiểm tra lại phiên bản và adapter trước khi chạy.');
  const start = clean.indexOf('function start(T) {');
  const end = clean.indexOf('</script>', start);
  const code = clean.slice(start,end).trim();
  const render = 'renderer.render(scene,camera);';
  if (start < 0 || !code.endsWith('}') || code.split(render).length !== 2) throw Error('Sai cấu trúc viewer');
  // Inject only the pre-render callback and a small bridge in the in-memory module.
  return `const $ = id => document.getElementById(id);
    export function mount(T) {
      let beforeRender = () => {};
      ${code.slice(0,-1).replace(render, 'beforeRender(now); '+render)}
      return {
        T, scene, body, renderer, camera, orbit, layerMeshes, visible, alpha,
        pods, applyLayer, frame, selectPose, setPanMode,
        onFrame(fn) { beforeRender = fn; },
        manualCamera() { usePreset = false; },
        get pose() { return pose; },
        get moving() { return Boolean(transition || playback || pods.some(p=>p.action)); }
      };
      }
      return start(T);
    }`;
}

async function importBlob(data) {
  const url = URL.createObjectURL(new Blob([data],{type:'text/javascript'}));
  try { return await import(url); } finally { URL.revokeObjectURL(url); }
}

export async function openViewer() {
  if (!crypto.subtle) throw Error('Hãy mở Explorer qua localhost hoặc HTTPS.');
  const response = await fetch(new URL('../../../'+source, import.meta.url));
  if (!response.ok) throw Error('Không tìm thấy viewer. Khởi động máy chủ từ thư mục gốc repo.');
  const html = await response.text();
  const moduleText = await viewerModule(html);
  const doc = new DOMParser().parseFromString(html,'text/html');
  const packed = Uint8Array.from(atob(doc.getElementById('three-bundle').textContent.trim()),c=>c.charCodeAt(0));
  const stream = new Blob([packed]).stream().pipeThrough(new DecompressionStream('gzip'));
  const [T,bridge] = await Promise.all([importBlob(await new Response(stream).blob()), importBlob(moduleText)]);
  const stage = doc.getElementById('stage');
  const controls = doc.querySelector('aside');
  document.getElementById('viewport').prepend(stage);
  document.getElementById('advanced').append(controls);
  const rig = bridge.mount(T);
  // Move the original DOM nodes with their event handlers intact.
  document.getElementById('layerSlot').append(document.getElementById('layers'));
  document.getElementById('poseSlot').append(document.getElementById('pose'));
  controls.querySelectorAll('section')[1].remove();
  controls.querySelector('h2').textContent='Lên khoang';
  document.getElementById('jointEditor').open=false;
  return rig;
}
