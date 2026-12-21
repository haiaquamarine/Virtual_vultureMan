import { assemblyAt, createExplode } from './explode.mjs';

export function setupAssembly({rig,selection,inspect,tab,changed}) {
  const $=id=>document.getElementById(id);
  const explode=createExplode(rig.T);
  const amount=$('explode'),scope=$('scope'),time=$('assemblyTime');
  const duration=12000;
  let phase=null,playing=false,last=null,refit=false;

  function play(on) {
    playing=on;
    last=null;
    $('playAssembly').textContent=on?'Tạm dừng':'Phát';
    $('playAssembly').setAttribute('aria-pressed',String(on));
  }
  function seek(t) {
    const next=assemblyAt(t);
    const enter=phase?.step!==next.step;
    phase=next;
    scope.value='all';
    amount.value=Math.round(phase.amount*100);
    $('explodeValue').textContent=amount.value+'% · '+phase.layer;
    time.value=Math.round(t*1000);
    $('phase').textContent=(t>=.94?'Đã lắp xong':(phase.step+1)+'/4 · '+phase.layer+' '+phase.label)+' · '+Math.round(t*100)+'%';
    if (enter) {
      selection.select(null);
      selection.showAll();
      for (let i=0;i<4;i++) {
        rig.visible[i]=phase.layers.includes('L'+i);
        rig.alpha[i]=1;
      }
      selection.refresh();
      inspect();
      $('view').value=phase.view;
    }
    refit=true;
    changed();
    if (t===1) play(false);
  }
  function manual() {
    play(false);
    if (phase) {
      phase=null;
      selection.reset();
      inspect();
      time.value=0;
      $('view').value='front';
    }
    $('phase').textContent='L0 → L1 → L3 → L2';
    $('explodeValue').textContent=amount.value+'%';
    refit=true;
    changed();
  }
  function reset() {
    amount.value=0;scope.value='all';
    manual();
    explode.restore();
  }
  function toggle(open) {
    $('assembly').hidden=!open;
    $('assemblyMode').setAttribute('aria-pressed',String(open));
    if (open) tab('info');
    else if (phase) reset();
  }
  function state() {
    return phase ? {amount:phase.amount,scope:phase.layer,progress:phase.progress,step:phase.step+1}
      : {amount:amount.valueAsNumber/100,scope:scope.value,progress:null};
  }
  $('assemblyMode').onclick=()=>toggle($('assembly').hidden);
  amount.oninput=scope.onchange=manual;
  $('assembleAll').onclick=reset;
  time.oninput=()=>{play(false);seek(time.valueAsNumber/1000);};
  $('playAssembly').onclick=()=>{
    if (playing) return play(false);
    if (!phase || phase.progress===1) seek(0);
    play(true);
  };
  // Manual edits leave the timeline. Never let a later step overwrite that edit.
  for (const id of ['layers','view','pose','advanced','tree','focus','hide','isolate','showAll']) {
    const stop=()=>{
      if (!phase) return;
      play(false);phase=null;
      amount.value=0;time.value=0;
      $('explodeValue').textContent='0%';
      $('phase').textContent='L0 → L1 → L3 → L2';
      explode.restore();
      changed();
    };
    for (const event of ['input','change','click']) $(id).addEventListener(event,stop,true);
  }
  rig.beforeUpdate(explode.restore);
  function update(now) {
    if (playing) {
      if (last!==null) seek(Math.min(1,phase.progress+Math.max(0,now-last)/duration));
      last=now;
    }
    const value=state();
    explode.apply(selection.adapter,value.amount,value.scope);
    if (refit || (value.amount && rig.moving && rig.preset)) rig.frame();
    refit=false;
  }
  return {state,update,reset,toggle,get playing(){return playing;}};
}
