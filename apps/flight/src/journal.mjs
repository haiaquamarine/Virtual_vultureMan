import { demoReplay,MAX_BYTES,MAX_TICKS } from './replay.mjs';
import { DT } from './flight-state.mjs';

export function bindJournal(clock,input,{sync,focusView,select,refresh}) {
  const $=id=>document.getElementById(id);
  const dialog=$('journal');
  const notice=$('notice');
  const show=()=>{
    const s=clock.state;
    $('elapsed').textContent=(s.time).toFixed(1)+' s';
    $('travel').textContent=s.path.toFixed(1)+' m';
    $('peak').textContent=s.highest.toFixed(1)+' m';
    $('maximum').textContent=s.fastest.toFixed(2)+' m/s';
    $('course').textContent=s.gate>4?'Hoàn tất':Math.min(4,s.gate)+'/4 cổng';
    $('controller').textContent=input.controllers.connected?
      (input.controllers.ready?'Đã kết nối':'Thả cần về giữa'):'Chưa kết nối';
    $('record').textContent='Bản ghi chuyến bay của bạn · '+(clock.recorded*DT).toFixed(1)+' s'+
      (clock.recorded===MAX_TICKS?' · Đã đạt giới hạn 10 phút':'');
    $('watch').disabled=$('download').disabled=!clock.recorded;
    $('return').hidden=!clock.preview;
  };
  function watch(text) {
    clock.play(text);
    $('view').value='cinematic';
    select();
    dialog.close();
  }
  $('openJournal').onclick=()=>{
    input.clear();
    dialog.showModal();
    sync();
    show();
    notice.textContent='';
  };
  dialog.onclose=()=>{focusView();sync();refresh();};
  $('demo').onclick=()=>watch(JSON.stringify(demoReplay()));
  $('watch').onclick=()=>watch(clock.save());
  $('return').onclick=()=>{
    clock.exit();
    $('view').value='chase';
    select();
    dialog.close();
  };
  $('download').onclick=()=>{
    const url=URL.createObjectURL(new Blob([clock.save()],{type:'application/json'}));
    const link=document.createElement('a');
    link.href=url;
    link.download='vulture-flight.json';
    link.click();
    setTimeout(()=>URL.revokeObjectURL(url),1000);
  };
  $('import').onclick=()=>$('file').click();
  $('file').onchange=async e=>{
    const file=e.target.files[0];
    e.target.value='';
    if (!file) return;
    try {
      if (file.size>MAX_BYTES) throw Error('Tệp vượt quá 4 MB.');
      const text=await file.text();
      if (dialog.open) watch(text);
    } catch (error) {notice.textContent=error.message;}
  };
}
