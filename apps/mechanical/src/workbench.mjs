import {diff,fields,poses,maxBytes} from './parameters.mjs';
import {sweep} from './sweep.mjs';
import {assembly,project,parseProject,ranges} from './report.mjs';
import {glb} from './glb.mjs';

const $=id=>document.getElementById(id);
function download(name,data) {
  const binary=data instanceof Uint8Array;
  const blob=new Blob([binary?data:JSON.stringify(data,null,2)],{type:binary?'model/gltf-binary':'application/json'});
  const link=document.createElement('a');
  link.href=URL.createObjectURL(blob);
  link.download='vulture-'+name;
  link.click();
  setTimeout(()=>URL.revokeObjectURL(link.href),3000);
}

export function workbench({model,view,history,hidden,selected,alertUser,restore}) {
  let reference={},motion=null;
  const peer=$('peer'),seek=$('seek'),axis=$('axis'),offset=$('offset');
  const section=()=>axis.value?{axis:axis.value,offset:offset.valueAsNumber}:null;
  const current=()=>project(history.current,reference,model.pose,hidden,section());
  const label=id=>Array.from(peer.options).find(o=>o.value===id).text;
  const resetPose=()=>{
    if (model.pose===null) {
      model.update(history.draft,$('pose').value,hidden);
      view.fit();
    }
  };
  function markPair() {
    view.mark(model.parts.get(selected()),model.parts.get(peer.value));
  }
  function invalidate() {
    resetPose();
    motion=null;
    $('samples').hidden=true;
  }
  function plot() {
    // Show only actual observations. Do not interpolate the gap between samples.
    const rows=motion.samples,max=Math.max(...rows.map(row=>row.gap));
    $('peak').textContent='Lớn nhất '+max.toFixed(5);
    $('plot').replaceChildren();
    for(const row of rows) {
      const dot=document.createElementNS('http://www.w3.org/2000/svg','circle');
      dot.setAttribute('cx',6+308*row.time/rows.at(-1).time);
      dot.setAttribute('cy',69-63*row.gap/(max||1));
      dot.setAttribute('r',rows.length>35?2:3);
      $('plot').append(dot);
    }
  }
  function seekSample() {
    const row=motion.samples[seek.valueAsNumber];
    $('plot').querySelector('.active')?.classList.remove('active');
    $('plot').children[seek.valueAsNumber].classList.add('active');
    model.frame(history.draft,row.from,row.to,row.fraction,hidden);
    markPair();
    view.fit(true);
    $('tag').textContent='Mẫu '+(+seek.value+1)+' · '+row.time.toFixed(4)+' s';
    $('instant').textContent=poses[row.from]+' → '+poses[row.to]+' · '+row.time.toFixed(4)+' s · '+
      row.gap.toFixed(7)+' m · '+(row.status==='separated'?'Tách bề mặt':'Trong ngưỡng 10⁻⁷ m');
  }
  function nearest() {
    seek.value=motion.samples.indexOf(motion.minimum);
    seekSample();
  }
  for(const el of [peer,$('route'),$('steps')]) el.oninput=()=>{
    invalidate();
    $('tag').textContent=label(selected());
    markPair();
    alertUser('');
  };
  $('measure').onclick=()=>{
    invalidate();
    try {
      const options={a:selected(),b:peer.value,route:$('route').value.split(','),steps:$('steps').valueAsNumber};
      motion=sweep(model,history.draft,options,hidden);
      alertUser('');
      $('samples').hidden=false;
      const intervals=motion.segments.map(x=>x.interval.toFixed(5)).join(' / ');
      $('minimum').textContent=motion.samples.length+' mẫu · Δt '+intervals+' s · Nhỏ nhất '+
        motion.minimum.gap.toFixed(7)+' m tại '+motion.minimum.time.toFixed(4)+' s';
      plot();
      seek.max=motion.samples.length-1;
      nearest();
    } catch(error) {markPair();alertUser(error.message);}
  };
  seek.oninput=seekSample;
  $('nearest').onclick=nearest;
  $('saveMotion').onclick=()=>download('motion.json',motion);
  $('returnPose').onclick=()=>{
    resetPose();
    $('plot').querySelector('.active')?.classList.remove('active');
    markPair();
    $('tag').textContent=poses[model.pose];
    $('instant').textContent='Đang xem tư thế tĩnh. Kéo thanh để xem mẫu.';
    view.fit();
  };

  function compare() {
    const panel=$('comparison');
    panel.replaceChildren();
    for(const {id,key,before,after} of diff(reference,history.draft)) {
      const row=document.createElement('div');
      const format=v=>v??model.colors.get(id);
      row.textContent=label(id)+' · '+fields[key].label+'  '+format(before)+' → '+format(after)+' '+fields[key].unit;
      panel.append(row);
    }
    if(!panel.childElementCount) panel.textContent='A và B có cùng tham số.';
  }
  $('pin').onclick=()=>{reference=history.draft;compare();};
  $('unpin').onclick=()=>{reference={};compare();};
  function showSection() {
    const cut=section();
    view.clip(cut);
    $('offsetLabel').textContent=cut?cut.axis.toUpperCase()+' ≤ '+cut.offset.toFixed(2)+' m':'Toàn khối';
  }
  function setCut(cut) {
    axis.value=cut?.axis??'';
    offset.disabled=!cut;
    if(cut) {
      [offset.min,offset.max]=ranges[cut.axis];
      offset.value=cut.offset;
    }
    showSection();
  }
  axis.onchange=()=>setCut(axis.value?{axis:axis.value,offset:axis.value==='y'?4:0}:null);
  offset.oninput=showSection;
  function showProject() {
    compare();
    showSection();
    const byLayer=new Map(['L0','L1','L2','L3'].map(k=>[k,0]));
    for(const mesh of model.ids.keys()) {
      const k=mesh.userData.layer;
      byLayer.set(k,byLayer.get(k)+1);
    }
    $('assembly').textContent=Array.from(byLayer,([k,n])=>k+' · '+n+(hidden.has(k)?' (ẩn)':'')).join('   /   ');
    for(const key of ['openProject','saveProject','saveGlb','saveReport']) $(key).disabled=history.dirty;
  }
  $('openProject').onclick=()=>$('projectFile').click();
  $('projectFile').onchange=async e=>{
    const file=e.target.files[0];
    e.target.value='';
    if (!file) return;
    try {
      if(file.size>maxBytes) throw Error('Tệp vượt quá 1 MiB.');
      const p=parseProject(await file.text(),model.inventory);
      if(history.dirty||$('project').hidden||$('projectTab').disabled) throw Error('Mở lại tệp trong Dự án sau khi xử lý bản xem trước.');
      reference=p.reference.changes;
      setCut(p.section);
      restore(p);
    } catch(error) {alertUser(error.message);}
  };
  for(const [id,name,make] of [
    ['saveProject','project.json',current],
    ['saveReport','assembly.json',()=>assembly(model,current(),motion)],
    ['saveGlb','model.glb',()=>glb(model,current())]
  ]) $(id).onclick=()=>{
    try {download(name,make());alertUser('');} catch(error) {alertUser(error.message);}
  };

  function update(mode) {
    resetPose();
    view.clip(null);
    if(mode==='motion') {
      if(peer.value===selected()) peer.selectedIndex=peer.selectedIndex===0?1:0;
      markPair();
      if(motion) seekSample();
    }
    if(mode==='project') {view.mark([],[],model.parts.get(selected()));showProject();}
  }
  for(const child of $('part').children) peer.append(child.cloneNode(true));
  peer.value='body.waist.l2.door-sill';
  return {update,invalidate};
}
