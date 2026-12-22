import {loadSources,entry} from './ports.mjs';
import {createRig} from '../../../shared/rig.mjs';
import {modes} from '../../../shared/workspace.mjs';

const $=id=>document.getElementById(id);
async function install({base,files}) {
  const doc=new DOMParser().parseFromString(files['index.html'],'text/html');
  doc.querySelectorAll('script').forEach(s=>s.remove());
  document.head.append(Object.assign(document.createElement('base'),{href:base.href}));
  const style=doc.querySelector('link[rel=stylesheet]');
  const loaded=new Promise((resolve,reject)=>{
    style.onload=resolve;
    style.onerror=()=>reject(Error('Thiếu giao diện '+style.href));
  });
  document.head.append(style);
  document.body.replaceWith(doc.body);
  document.title=doc.title;
  const overrides=document.createElement('style');
  overrides.textContent=`
    header .brand,header .product,header h1{display:none}
    header:before{content:attr(data-title);font-weight:650;font-size:14px;color:#d0e3e7;margin-right:auto}
    header{height:48px!important;min-height:0!important;padding:4px 16px!important;background:#13252e;gap:10px!important}
    header a{margin-left:0}
    header button{padding:7px 10px!important}
    :focus-visible{outline:3px solid #ffc779!important;outline-offset:1px}
    @media(min-width:981px){main{height:calc(100dvh - 48px)!important}}
    @media(max-width:650px){header{padding:3px 9px!important;gap:6px!important;justify-content:space-between}
      header:before{display:none} header a{font-size:12px}header button{font-size:12px}
      header .actions{margin:auto}}
    @media(max-width:380px){header a{display:none}}
    @media(max-height:490px){
      body{overflow:auto}
      main{min-height:245px}
      header{height:42px!important;padding:2px 8px!important}
      #viewport #tip{display:none}
      #viewport #modes{bottom:8px}
    }
  `;
  document.head.append(overrides);
  document.querySelector('header').dataset.title=doc.title.split(' · ').find(s=>!s.includes('Vulture'))??doc.title;
  await loaded;
}

function cameraState(rig) {
  return {position:rig.camera.position.toArray(),target:rig.orbit.target.toArray(),
    fov:rig.camera.fov,max:rig.orbit.maxDistance,view:$('view').value};
}
function restoreExplore(rig,ui,s) {
  if(!s.camera) return;
  const {selection}=ui;
  const selected=selection.selected;
  rig.lessonPose(s.pose);
  rig.visible.splice(0,4,...s.visible);
  rig.alpha.splice(0,4,...s.alpha);
  for(const id of s.hidden) {
    selection.select(id);
    selection.toggleHidden();
  }
  selection.select(selected);
  if(s.isolated===selected&&selected) selection.isolate();
  selection.refresh();
  ui.choose(selected);
  const cam=s.camera;
  $('view').value=cam.view;
  rig.frame();
  if(s.section) ui.restoreSection(s.section);
  ui.tab(s.tab);
  // The first viewer frame finishes the pose and fits the scene.
  requestAnimationFrame(()=>{
    rig.manualCamera();
    rig.orbit.maxDistance=cam.max;
    rig.camera.fov=cam.fov;
    rig.camera.updateProjectionMatrix();
    rig.camera.position.fromArray(cam.position);
    rig.orbit.target.fromArray(cam.target);
    rig.orbit.update();
  });
}

async function mount(mode,state,services) {
  if(!modes.includes(mode)) throw Error('Chế độ không tồn tại.');
  if(!crypto.subtle) throw Error('Cần localhost hoặc HTTPS.');
  const files=await loadSources(mode);
  const [,program]=await Promise.all([install(files),entry(mode,files)]);
  const {w,saved}=structuredClone(state);
  const flight=mode==='simulate',explore=mode==='explore';
  const {rig,parts}=await createRig(mode,flight?w.flight.design.changes:w.studio.design.changes);
  if(!document.defaultView||!window.frameElement) {
    rig.renderer.dispose();
    throw Error('Chế độ đã đóng.');
  }
  const canvas=rig.renderer.domElement;
  if(explore) $('note').placeholder='Lưu dự án Suite để giữ ghi chú sau khi đóng tab…';
  let dead=false,hit=saved.hit,ui;
  let version=JSON.stringify(w.studio.design.changes);
  const port={
    rig,parts,w,saved,
    changed:()=>services.changed(w.revision),
    select(id,detail){w.explorer.selection=id;hit=detail??null;},
    applied(changes,draft,bad){
      const next=JSON.stringify(changes);
      if(next!==version) {version=next;w.revision++;port.changed();}
      services.draft(draft,bad);
    },
    connect:input=>services.connect(input)
  };
  ui=program.mount(port);
  if(explore) {
    $('studyStatus').textContent='Ghi chú chỉ được giữ trong phiên cho tới khi bạn lưu dự án Suite.';
  }
  if(flight) {
    // A native dialog's close event can lag the next keydown by a frame.
    window.addEventListener('keydown',event=>{
      if(event.code==='Space'&&!$('bindings').open&&!$('journal').open&&
          event.target===$('mapping')&&ui.clock.suspended) {
        event.preventDefault();
        event.stopImmediatePropagation();
        canvas.focus();ui.sync();$('pause').click();
      }
    },true);
  }
  function restoreState() {
    if(explore) {
      restoreExplore(rig,ui,saved);
      if(saved.hit&&new Map(parts.pairs).get(saved.hit)===ui.selection.selected) hit=saved.hit;
    }
  }
  function getState() {
    let memory;
    if(explore) {
      const id=ui.selection.selected;
      w.explorer.selection=id;
      memory={camera:cameraState(rig),pose:rig.pose,tab:document.body.dataset.tab,
        visible:rig.visible.slice(),alpha:rig.alpha.slice(),hidden:ui.selection.hiddenIds,
        isolated:ui.selection.isolated,hit:hit??null,section:ui.section(),
        transient:!$('ruler').hidden||ui.assembly.state().amount>0||rig.moving};
    } else if(flight) {
      memory={camera:$('view').value};
    } else {
      w.part=ui.id;
      w.studio=ui.extra.state();
      memory={history:ui.history.state(),tab:ui.tab,invalid:ui.invalid,draft:ui.history.dirty};
    }
    return {w,saved:memory};
  }
  function suspend() {
    if(dead) return;
    if(flight) {ui.stop();services.disconnect(ui.input);}
    if(explore) rig.renderer.setAnimationLoop(null);
  }
  function resume() {
    if(flight) {canvas.focus({preventScroll:true});ui.sync();}
  }
  function dispose() {
    if(dead) return;
    suspend();dead=true;
    if(mode==='design') ui.view.dispose();
    else {rig.orbit.dispose();rig.renderer.dispose();}
    rig.renderer.forceContextLoss();
  }
  canvas.addEventListener('webglcontextlost',()=>{if(!dead) services.failure('Mất WebGL 2. Hãy thử lại.');});
  window.addEventListener('keydown',event=>services.key(event),true);
  for(const event of ['input','change']) document.addEventListener(event,port.changed,true);
  if(mode==='design') for(const id of ['pin','unpin','layers']) $(id).addEventListener('click',port.changed);
  restoreState();
  return {getState,suspend,resume,restoreState,dispose,pairs:parts.pairs};
}
window.mount=mount;
