import { createHud } from './hud.mjs';
import { createSession } from './replay.mjs';
import { bindJournal } from './journal.mjs';
import { createControllers,firstPad } from './controllers.mjs';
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
  $('view').disabled=true;
  $('mapping').disabled=true;
  $('touch').disabled=true;
  $('openJournal').disabled=true;
  $('land').disabled=true;
  $('fit').disabled=true;
}

async function start() {
  const rig=await loadViewer(stage);
  const view=createScene(rig,stage);
  let storage;
  try {storage=window.localStorage;} catch {storage=null;}
  const input=createInput(createControllers(firstPad),storage);
  const clock=createSession(input);
  const camera=$('view');
  const canvas=rig.renderer.domElement;
  canvas.tabIndex=0;
  canvas.setAttribute('aria-label','Vulture Mk.II · Kéo để xoay, cuộn hoặc chụm để thu phóng');
  const hud=createHud();
  const focusView=()=>canvas.focus({preventScroll:true});
  let stopped=false;
  function select() {
    stage.dataset.view=camera.value;
    view.select(camera.value);
    $('fit').hidden=camera.value!=='orbit';
    $('hint').textContent={
      orbit:'Kéo để xoay · Cuộn hoặc chụm để thu phóng',
      chase:'Bám đuôi · Xoay thân để đổi hướng',
      cinematic:'Điện ảnh · Camera tự xoay theo thời gian bay',
      cockpit:'Buồng lái · Góc nhìn ổn định'
    }[camera.value];
    focusView();
  }
  function resetView() {
    camera.value='orbit';
    view.reset();
    select();
  }
  function onChange() {
    if (!stopped) hud(clock);
  }
  function stop(error) {
    stopped=true;
    clearInterval(timer);
    input.clear();
    showError(error);
  }
  $('controls').disabled=false;
  $('toolbar').disabled=false;
  camera.disabled=false;
  $('mapping').disabled=false;
  $('fit').disabled=false;
  camera.onchange=select;
  $('fit').onclick=select;
  $('touch').disabled=false;
  $('openJournal').disabled=false;
  const sync=bindInput(input,clock,{resetView,onChange,focusView});
  bindJournal(clock,input,{sync,focusView,select,refresh:onChange});
  canvas.addEventListener('webglcontextlost',()=>stop(Error('Mất WebGL. Hãy tải lại trang.')));
  // The timer pumps the accumulator. RAF only samples and renders.
  const timer=setInterval(()=>clock.advance(performance.now()),1000/60);
  let lastTick=-1;
  function frame(now) {
    if (stopped) return;
    const sample=clock.sample(now);
    try {view.render(sample);} catch (error) {stop(error);return;}
    if (sample.tick!==lastTick) {
      lastTick=sample.tick;
      hud(clock);
    }
    message.hidden=true;
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

start().catch(showError);
