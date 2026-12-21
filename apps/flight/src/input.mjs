const keys=new Set(['a','d','arrowup','arrowdown','arrowleft','arrowright']);

export function createInput() {
  // One source per physical key or pointer. Releasing one must not cancel another.
  const held=new Map();
  function down(source,key) {if (keys.has(key)) held.set(source,key);}
  function up(source) {held.delete(source);}
  function read() {
    const active=new Set(held.values());
    const axis=(positive,negative)=>Number(active.has(positive))-Number(active.has(negative));
    return [axis('d','a'),axis('arrowup','arrowdown'),axis('arrowright','arrowleft')];
  }
  return {down,up,read,clear:()=>held.clear(),active:key=>[...held.values()].includes(key)};
}

export function bindInput(input,clock,{resetView,onChange}) {
  const buttons=[...document.querySelectorAll('[data-key]')];
  const enabled=()=>!clock.paused&&!clock.suspended;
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
  window.addEventListener('blur',()=>suspend(true));
  window.addEventListener('focus',()=>suspend(document.hidden));
  document.addEventListener('visibilitychange',()=>suspend(document.hidden||!document.hasFocus()));
  window.addEventListener('pagehide',()=>suspend(true));
  window.addEventListener('pageshow',()=>suspend(document.hidden||!document.hasFocus()));
  window.addEventListener('keydown',e=>{
    if (e.altKey || e.ctrlKey || e.metaKey || e.target.matches?.('input,textarea,select,[contenteditable]')) return;
    if (e.code==='Space' && !e.target.matches?.('button')) {
      e.preventDefault();
      if (!e.repeat) pause();
      return;
    }
    const key=e.key.toLowerCase();
    if (!keys.has(key)) return;
    e.preventDefault();
    if (enabled() && !e.repeat) {input.down(e.code||key,key);update();}
  });
  window.addEventListener('keyup',e=>{
    input.up(e.code||e.key.toLowerCase());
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
  document.getElementById('pause').onclick=pause;
  document.getElementById('reset').onclick=reset;
  suspend(document.hidden||!document.hasFocus());
}
