import { createControllers } from './controllers.mjs';
export const defaults=Object.freeze({
  forward:'KeyW',back:'KeyS',left:'KeyA',right:'KeyD',
  turnLeft:'KeyQ',turnRight:'KeyE',up:'ArrowUp',down:'ArrowDown',land:'KeyL'
});
const names={ArrowUp:'↑',ArrowDown:'↓',ArrowLeft:'←',ArrowRight:'→'};
export const keyLabel=code=>names[code]??code.replace(/^(Key|Digit)/,'');

const configKey='vulture.flight.keys.v1';
const validCode=code=>typeof code==='string' && /^(Key[A-Z]|Digit[0-9]|Arrow(Up|Down|Left|Right))$/.test(code);
export function createInput(controllers=createControllers(),storage=null) {
  const held=new Map();
  let mapping={...defaults},request=false;
  let persistent=false;
  try {
    const saved=JSON.parse(storage?.getItem(configKey)??'null');
    const keys=Object.keys(defaults);
    if (saved && Object.keys(saved).length===keys.length &&
        keys.every(k=>validCode(saved[k])) && new Set(Object.values(saved)).size===keys.length) mapping=saved;
  } catch { /* Storage is optional on file URLs and in private windows. */ }
  function persist() {
    try {
      if (storage) storage.setItem(configKey,JSON.stringify(mapping));
      persistent=!!storage;
    } catch {persistent=false;}
  }
  function down(source,action) {
    if (action==='land') request=true;
    else if (Object.hasOwn(defaults,action)) held.set(source,action);
  }
  function up(source) {held.delete(source);}
  function clear() {held.clear();request=false;controllers.clear();}
  function read() {
    const active=new Set(held.values());
    const axis=(positive,negative)=>Number(active.has(positive))-Number(active.has(negative));
    const command=[axis('right','left'),axis('up','down'),axis('forward','back'),
      axis('turnRight','turnLeft'),Number(request)];
    request=false;
    const pad=controllers.read();
    return command.map((v,i)=>Math.max(-1,Math.min(1,v+pad[i])));
  }
  function remap(action,code) {
    if (!Object.hasOwn(defaults,action) || !validCode(code))
      return false;
    const other=lookup(code);
    if (other) mapping[other]=mapping[action];
    mapping[action]=code;
    persist();
    clear();
    return true;
  }
  const lookup=code=>Object.keys(mapping).find(k=>mapping[k]===code);
  return {down,up,read,clear,lookup,remap,key:action=>mapping[action],
    controllers,get persistent(){return persistent;},
    restore(){mapping={...defaults};persist();clear();},
    active:key=>[...held.values()].includes(key)};
}

export function bindInput(input,clock,{resetView,onChange,focusView}) {
  const $=id=>document.getElementById(id);
  const buttons=[...document.querySelectorAll('#controls [data-key]')];
  const dialog=$('bindings');
  let pending=null;
  const enabled=()=>!clock.preview&&!clock.paused&&!clock.suspended&&!dialog.open;
  document.querySelectorAll('.stick').forEach((el,i)=>input.controllers.bind(el,i,enabled));
  $('touch').onclick=()=>{
    input.clear();
    $('sticks').hidden=!$('sticks').hidden;
    $('controls').hidden=!$('sticks').hidden;
    $('touch').textContent=$('sticks').hidden?'Cần lái':'Bàn phím';
    update();
    focusView();
  };
  function update() {
    for (const b of buttons) b.classList.toggle('held',input.active(b.dataset.key));
    onChange();
  }
  function pause() {
    input.clear();
    clock.setPaused(!clock.paused);
    update();
  }
  function reset() {
    input.clear();
    clock.reset();
    resetView();
    update();
  }
  function suspend(value) {
    input.clear();
    clock.setSuspended(value);
    update();
  }
  const fields=[];
  for (const button of [...buttons,$('land')]) {
    const action=button.dataset.key;
    const field=document.createElement('button');
    const text=button.querySelector('span').textContent;
    field.type='button';
    field.onclick=()=>{
      pending=action;
      $('prompt').textContent='Nhấn phím mới cho “'+text+'”';
    };
    $('choices').append(field);
    fields.push({action,field,text,button});
  }
  function labels() {
    pending=null;
    $('storage').textContent=input.persistent?'Đã lưu phím trên trình duyệt này.':'Phím trùng sẽ hoán đổi. Cấu hình được lưu khi trình duyệt cho phép.';
    $('prompt').textContent='Chọn thao tác rồi nhấn chữ cái, số hoặc phím mũi tên.';
    for (const {action,field,text,button} of fields) {
      const key=keyLabel(input.key(action));
      field.textContent=text+' · '+key;
      button.querySelector('kbd').textContent=key;
    }
  }
  labels();
  $('mapping').onclick=()=>{
    labels();
    dialog.showModal();
    suspend(true);
  };
  function reportStorage() {
    if (!input.persistent) $('storage').textContent='Không lưu được trên trình duyệt. Phím chỉ có hiệu lực trong phiên này.';
  }
  $('defaults').onclick=()=>{input.restore();labels();reportStorage();};
  const sync=()=>suspend(document.hidden||!document.hasFocus()||dialog.open||$('journal').open);
  dialog.onclose=()=>{focusView();sync();};
  window.addEventListener('blur',()=>suspend(true));
  window.addEventListener('focus',sync);
  document.addEventListener('visibilitychange',sync);
  window.addEventListener('pagehide',()=>suspend(true));
  window.addEventListener('pageshow',sync);
  window.addEventListener('keydown',e=>{
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    if ($('journal').open) return;
    if (dialog.open) {
      if (pending && !e.repeat && !['Tab','Escape','Enter','Space'].includes(e.code)) {
        e.preventDefault();
        if (input.remap(pending,e.code)) {labels();reportStorage();}
        else $('prompt').textContent='Hãy chọn chữ cái, số hoặc phím mũi tên.';
      }
      return;
    }
    if (e.target.matches?.('input,textarea,select,[contenteditable]')) return;
    if (e.code==='Space' && !e.target.matches?.('button')) {
      e.preventDefault();
      if (!e.repeat) pause();
      return;
    }
    const action=input.lookup(e.code);
    if (!action) return;
    e.preventDefault();
    if (enabled() && !e.repeat) {input.down(e.code,action);update();}
  });
  window.addEventListener('keyup',e=>{
    input.up(e.code);
    update();
  });
  for (const button of buttons) {
    button.addEventListener('pointerdown',e=>{
      if (!enabled() || e.button!==0) return;
      e.preventDefault();
      button.setPointerCapture(e.pointerId);
      input.down(e.pointerId,button.dataset.key);
      update();
    });
    for (const event of ['pointerup','pointercancel','lostpointercapture']) {
      button.addEventListener(event,e=>{input.up(e.pointerId);update();});
    }
    button.addEventListener('keydown',e=>{
      if (e.code!=='Space' && e.code!=='Enter') return;
      e.preventDefault();
      if (enabled()&&!e.repeat) {input.down(e.code,button.dataset.key);update();}
    });
    button.addEventListener('blur',()=>{input.up('Space');input.up('Enter');update();});
  }
  $('land').onclick=()=>{if (enabled()) input.down('button','land');focusView();};
  $('pause').onclick=()=>{pause();focusView();};
  $('reset').onclick=reset;
  sync();
  return sync;
}
