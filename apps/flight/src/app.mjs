import { createClock } from './clock.mjs';
import { bindInput,createInput } from './input.mjs';
import { loadViewer } from './viewer.mjs';
import { createScene } from './scene.mjs';

const $=id=>document.getElementById(id);
const stage=$('stage'),message=$('message');
function showError(error) {
  message.hidden=false;
  message.textContent='Không mở được cảnh 3D. '+error.message;
  $('status').textContent='Chưa sẵn sàng';
  $('controls').disabled=true;
  $('toolbar').disabled=true;
  $('pose').disabled=true;
  $('fit').disabled=true;
}

async function start() {
  const rig=await loadViewer(stage);
  const view=createScene(rig,stage);
  const input=createInput();
  const clock=createClock(input.read);
  const pose=$('pose');
  const canvas=rig.renderer.domElement;
  canvas.tabIndex=0;
  canvas.setAttribute('aria-label','Vulture Mk.II · Kéo để xoay, cuộn hoặc chụm để thu phóng');
  const elements=['x','y','z'].map($);
  let stopped=false;

  function resetView() {
    pose.value='spread';
    view.reset();
    canvas.focus({preventScroll:true});
  }
  function onChange() {
    if (stopped) return;
    $('pause').textContent=clock.paused?'Tiếp tục':'Tạm dừng';
    $('status').textContent=clock.paused?'Tạm dừng':clock.suspended?'Chờ quay lại':'Đang chạy';
    document.body.classList.toggle('paused',clock.paused||clock.suspended);
  }
  function stop(error) {
    stopped=true;
    clearInterval(timer);
    input.clear();
    showError(error);
  }
  $('controls').disabled=false;
  $('toolbar').disabled=false;
  pose.disabled=false;
  $('fit').disabled=false;
  pose.onchange=()=>{view.setPose(pose.value);canvas.focus({preventScroll:true});};
  $('fit').onclick=()=>{view.fit();canvas.focus({preventScroll:true});};
  bindInput(input,clock,{resetView,onChange});
  canvas.addEventListener('webglcontextlost',()=>stop(Error('Mất WebGL. Hãy tải lại trang.')));
  // The timer pumps the accumulator. RAF only samples and renders.
  const timer=setInterval(()=>clock.advance(performance.now()),1000/60);
  let lastTick=-1;
  function frame(now) {
    if (stopped) return;
    const sample=clock.sample(now);
    try {view.render(sample);} catch (error) {stop(error);return;}
    if (sample.tick!==lastTick) {
      const state=clock.state;
      lastTick=state.tick;
      $('tick').textContent=state.tick;
      elements.forEach((el,i)=>{el.textContent=state.position[i].toFixed(2);});
      $('speed').textContent=Math.hypot(...state.velocity).toFixed(2);
    }
    message.hidden=true;
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

start().catch(showError);
