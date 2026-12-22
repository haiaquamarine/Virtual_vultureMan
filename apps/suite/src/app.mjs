import {manager} from './mode-manager.mjs';
import {catalog} from '../../../shared/parts.mjs';
import {empty,modes,validate,readFile,pinFlight,maxSize} from '../../../shared/workspace.mjs';
import {flightSession} from '../../../shared/session.mjs';
import {targets} from '../../mechanical/src/parameters.mjs';

const $=id=>document.getElementById(id);
const buttons=[...document.querySelectorAll('[data-mode]')];
const mount=manager($('host'));
const clone=value=>structuredClone(value);
function workspace(w=empty()) {
  return {w,memory:{},flight:null,dirty:false,ids:null};
}
let project=workspace(),current=null,request=0,busy=false;
let retry=()=>{},back=()=>{};
function label(n) {return n?'Bản '+n:'Bản gốc';}
function paint(mode=project.w.activeMode) {
  const {w,memory}=project;
  const flight=mode==='simulate';
  for(const b of buttons) {
    if(b.dataset.mode===mode) b.setAttribute('aria-current','page');
    else b.removeAttribute('aria-current');
  }
  const status=memory.design?.invalid?' · Cần sửa':memory.design?.draft?' · Có bản nháp':'';
  $('version').textContent=flight?'Bay · '+label(w.flight.revision)+(w.flight.revision!==w.revision?' / Mới '+w.revision:''):
    label(w.revision)+status;
  $('transfer').textContent={explore:'Mở trong Design',design:'Đo trong Explore',simulate:'Về Design'}[mode];
  $('newFlight').hidden=!flight;
  for(const id of ['newFlight','transfer','project']) $(id).disabled=busy||!mount.active;
}
function snapshot() {
  if(!mount.active||!current) return;
  const {w,saved}=clone(mount.active.getState());
  project.w=w;
  project.memory[current]=saved;
  if(current==='simulate'&&project.flight?.clock.recorded)
    w.flight.replay=JSON.parse(project.flight.clock.save());
}
function choices(title,detail,rows=[]) {
  const dialog=$('choices');
  if(dialog.open) return Promise.resolve(null);
  $('question').textContent=title;
  $('explain').textContent=detail;
  $('options').replaceChildren();
  return new Promise(resolve=>{
    let result=null;
    for(const [value,caption] of rows) {
      const b=document.createElement('button');
      b.textContent=caption;
      b.onclick=()=>{result=value;dialog.close();};
      $('options').append(b);
    }
    $('cancel').onclick=()=>dialog.close();
    dialog.onclose=()=>resolve(result);
    dialog.showModal();
    $('cancel').focus();
  });
}
function report(message) {
  return choices('Vulture Suite',message);
}
function route(name) {
  history.replaceState(null,'','#'+name);
}
function key(event) {
  if(!event.altKey||event.ctrlKey||event.metaKey||event.repeat||document.querySelector('dialog[open]')||
    event.target.closest?.('input,textarea,select,[contenteditable],dialog')) return;
  const mode=modes[Number(event.key)-1];
  if(!mode&&event.code!=='KeyP') return;
  event.preventDefault();
  if(mode) navigate(mode);
  else $('project').click();
}
function showError(message,again,previous) {
  busy=false;
  $('overlay').hidden=false;
  $('message').textContent=message;
  $('retry').hidden=false;
  $('back').hidden=!previous;
  retry=again;back=previous;
  paint();
}
$('retry').onclick=()=>retry();
$('back').onclick=()=>back?.();

async function launch(mode,next=project) {
  const ticket=++request,prior=project;
  const last=prior.w.activeMode;
  const previous=prior.ids?()=>launch(last,prior):mode!=='explore'?()=>launch('explore',prior):null;
  const again=()=>launch(mode,next);
  busy=true;
  current=null;
  $('overlay').hidden=false;
  $('retry').hidden=$('back').hidden=true;
  $('message').textContent='Đang nạp '+buttons[modes.indexOf(mode)].textContent+'…';
  paint(mode);
  const session=next.flight??flightSession();
  let connected;
  function disconnect(input) {
    session.disconnect(input);
    connected=null;
  }
  try {
    const state={w:{...next.w,activeMode:mode},saved:next.memory[mode]??{}};
    const api=await mount.mount(mode,state,{
      key,disconnect,
      connect(input){
        connected=input;session.connect(input);
        return session.clock;
      },
      changed(revision){
        next.dirty=true;
        next.w.revision=revision;
        if(!busy) paint();
      },
      draft(draft,invalid){
        next.memory.design={...next.memory.design,draft,invalid};
        if(!busy) paint();
      },
      failure(message){
        if(!busy) snapshot();
        mount.dispose();
        showError(message,again,previous);
      }
    });
    if(!api||ticket!==request) {
      if(connected) disconnect(connected);
      return;
    }
    next.ids=catalog(clone(api.pairs));
    if(mode==='simulate') next.flight=session;
    project=next;
    current=mode;
    project.w.activeMode=mode;
    route(mode);
    busy=false;
    $('overlay').hidden=true;
    paint();
    api.resume();
  } catch(error) {
    if(connected) disconnect(connected);
    if(ticket!==request) return;
    mount.dispose();
    showError(error.message,again,previous);
  }
}

async function navigate(mode,patch) {
  if(!modes.includes(mode)) {
    route(project.w.activeMode);
    return report('Đường dẫn không hợp lệ. Chọn Explore, Design hoặc Simulate.');
  }
  if(document.querySelector('dialog[open]')) return;
  if(mode===current&&mount.active) {route(mode);mount.active.resume();return;}
  snapshot();
  route(project.w.activeMode);
  if(current==='design'&&project.memory.design.invalid)
    return report('Sửa giá trị ngoài miền hoặc chọn Bỏ xem trước trước khi chuyển.');
  if(current==='explore'&&project.memory.explore.transient) {
    if(!await choices('Rời Explore?','Phép đo tạm, chuyển động và độ tách sẽ đặt lại. Hãy xuất báo cáo trong Học nếu cần giữ kết quả.',[[true,'Tiếp tục chuyển']])) return;
  }
  const next=patch?{...project,w:clone(project.w),memory:clone(project.memory)}:project;
  patch?.(next);
  return launch(mode,next);
}
buttons.forEach((b,i)=>{
  b.onclick=()=>navigate(b.dataset.mode);
  b.onkeydown=e=>{
    if(['ArrowLeft','ArrowRight'].includes(e.key)) {
      e.preventDefault();buttons[(i+(e.key==='ArrowLeft'?2:1))%3].focus();
    }
  };
});
$('transfer').onclick=async()=>{
  snapshot();
  const {w,ids,memory}=project;
  if(current==='simulate') return navigate('design');
  if(current==='design') {
    const id=ids.owner.get(w.part);
    if(!id) return report('Không có chi tiết tương ứng trong Explorer.');
    return navigate('explore',next=>{
      next.w.explorer.selection=id;
      next.memory.explore={...next.memory.explore,hit:w.part,tab:'info',
        hidden:[],isolated:null,visible:[true,true,true,true],alpha:[1,1,1,1],section:null};
    });
  }
  let list;
  try {list=ids.options(w.explorer.selection,memory.explore.hit);}
  catch(e) {return report(e.message);}
  const part=list.length===1?list[0]:await choices('Chọn chi tiết trong nhóm',w.explorer.selection,
    list.map(id=>[id,targets[id]??('Chỉ đọc · '+id)]));
  if(!part) return;
  if(!targets[part]&&!await choices('Chi tiết chỉ đọc',part+' · Có thể kiểm tra lắp khít và đo trong Studio.',[[true,'Xem trong Design']])) return;
  navigate('design',next=>{
    next.w.part=part;
    next.memory.design={...next.memory.design,tab:'editor'};
  });
};

$('newFlight').onclick=async()=>{
  snapshot();
  const rev=project.w.revision;
  const type=await choices('Chuyến bay mới','Thay phiên và bản ghi chuyến cũ. Chọn Hủy rồi lưu dự án nếu bạn muốn giữ bản ghi.',
    [['original','Dùng bản gốc'],...(rev?[['applied','Dùng bản đã áp dụng · '+rev]]:[])]);
  if(!type) return;
  const next={...project,w:clone(project.w),memory:{...project.memory},flight:null,dirty:true};
  next.w.flight=pinFlight(next.w,type==='original');
  delete next.memory.simulate;
  launch('simulate',next);
};

const dialog=$('files');
$('project').onclick=()=>{
  snapshot();
  $('summary').textContent=label(project.w.revision)+' · '+Object.keys(project.w.explorer.notes).length+
    ' ghi chú · '+(project.w.flight.replay?.ticks??0)+' bước đã ghi';
  $('notice').textContent=project.memory.design?.draft?'Có bản nháp. Lưu dự án chỉ lấy bản đã áp dụng.':'';
  $('replay').disabled=!project.w.flight.replay;
  dialog.showModal();
};
$('close').onclick=()=>dialog.close();
$('save').onclick=()=>{
  try {
    snapshot();
    const data=validate(project.w,project.ids);
    const a=document.createElement('a');
    a.download='Vulture-'+data.revision+'.vulture.json';
    a.href=URL.createObjectURL(new Blob([JSON.stringify(data)],{type:'application/json'}));
    a.click();
    setTimeout(()=>URL.revokeObjectURL(a.href),5000);
    project.dirty=!!project.memory.design?.draft;
    $('notice').textContent='Đã tạo '+a.download+' từ bản đã áp dụng.';
  } catch(e){$('notice').textContent=e.message;}
};
$('open').onclick=()=>$('file').click();
async function replace(w) {
  if(!dialog.open) return;
  const ok=await choices('Thay dự án đang mở?','Bản nháp, lịch sử và chuyến bay hiện tại sẽ mất. Hủy để lưu trước.',[[true,'Thay dự án']]);
  if(!ok) return;
  dialog.close();
  const next=workspace(w);
  if(w.flight.replay) {
    next.flight=flightSession();
    next.flight.clock.play(JSON.stringify(w.flight.replay));
    next.flight.clock.setPaused(true);
  }
  launch(w.activeMode,next);
}
$('new').onclick=()=>replace(empty());
$('file').onchange=async e=>{
  const file=e.target.files[0];e.target.value='';
  if(!file) return;
  try {
    if(file.size>maxSize) throw Error('Tệp vượt 8 MiB.');
    await replace(readFile(await file.text(),project.ids));
  } catch(err){$('notice').textContent=err.message;}
};
$('replay').onclick=async()=>{
  dialog.close();
  const next={...project,flight:project.flight??flightSession(),memory:{...project.memory,simulate:{camera:'cinematic'}}};
  next.flight.clock.play(JSON.stringify(project.w.flight.replay));
  await launch('simulate',next);
  if(project===next&&current==='simulate') next.flight.clock.setPaused(false);
};
window.addEventListener('keydown',key);
window.addEventListener('hashchange',()=>navigate(location.hash.slice(1)));
window.addEventListener('beforeunload',event=>{
  if(project.dirty||project.flight?.clock.recorded||project.memory.design?.invalid) {event.preventDefault();event.returnValue=true;}
});
const initial=location.hash.slice(1)||'explore';
if(modes.includes(initial)) launch(initial);
else showError('Đường dẫn không hợp lệ. Hãy chọn một chế độ.',()=>launch('explore'));
