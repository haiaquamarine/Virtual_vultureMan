import { setupPerformance, createBatches } from './performance.mjs';
import { setupStudy } from './study.mjs';
import { setupAssembly } from './assembly.mjs';
import { openViewer } from './viewer.mjs';
import { createSelection, pick, focusPart, bindTap, isVisible } from './selection.mjs';
import { createSection, axisRange } from './section.mjs';
import { createMeasurement, dimensions } from './measurement.mjs';
import { filterParts, LAYERS } from './inspection.mjs';

const $=id=>document.getElementById(id);
const main=document.querySelector('main');
const groupNames={body:'Thân',head:'Đầu và cổ',cockpit:'Khoang lái',wing:'Cánh',tail:'Đuôi',arm:'Tay',leg:'Chân'};
const layers=['Khung xương','Máy móc','Vỏ giáp','Buồng lái'];
const functions=[
  'Khung và các thanh liên kết của cụm.',
  'Các chi tiết cơ khí chuyển động cùng khớp.',
  'Các tấm che và bề mặt ngoài của cụm.',
  'Các chi tiết bên trong khoang lái.'
];
const fmt=value=>Number(value.toFixed(3)).toFixed(3);
const tuple=point=>point.map(fmt).join(' / ');
const pressed=(el,on)=>el.setAttribute('aria-pressed',String(on));
function show(id,value) {
  if ($(id).textContent!==String(value)) $(id).textContent=value;
}

function start(rig) {
  const {T,body,scene,camera,renderer,orbit}=rig;
  const perf=setupPerformance(rig);
  const selection=createSelection(rig);
  const cut=createSection(rig,selection.accent);
  const ruler=createMeasurement(rig);
  const box=new T.Box3Helper(new T.Box3(),0xffca77);
  box.visible=false;
  scene.add(box);
  const originalLayers=[...$('layers').children];
  let study;
  let burn=$('burn').checked;
  let measureMode=false,axis='X',reverse=false,frameNo=0,lastRead=-Infinity;
  let parts,nodes,byId,topology,treeButtons;
  const mounted=()=>rig.pods.map(p=>p.pod.parent ? p.pod.name : '-').join('/');
  const selected=()=>byId.get(selection.selected);

  function tab(name) {
    document.body.dataset.tab=name;
    for (const button of $('tabs').children) pressed(button,button.dataset.tab===name);
    if (name==='rig') $('advanced').open=true;
    $('right').scrollTop=0;
  }
  for (const button of $('tabs').children) button.onclick=()=>tab(button.dataset.tab);
  tab('info');

  function catalog() {
    topology=mounted();
    nodes=new Map(selection.adapter.listNodes().map(n=>[n.id,n]));
    parts=selection.adapter.listParts().map(p=>({
      ...p,description:[groupNames[p.group],layers[Number(p.layer[1])],p.layer,nodes.get(p.nodeId).name].join(' ')
    }));
    byId=new Map(parts.map(p=>[p.id,p]));
    buildTree();
  }
  function branch(parent,label,count,expanded) {
    const folder=document.createElement('details');
    const summary=document.createElement('summary');
    const total=document.createElement('span');
    total.textContent=count;
    summary.append(total,label);
    folder.append(summary);
    folder.open=expanded;
    parent.append(folder);
    return folder;
  }
  function buildTree() {
    const query=$('search').value.trim();
    const results=filterParts(parts,{query});
    show('count',query?`${results.length} / ${parts.length}`:parts.length);
    treeButtons=new Map();
    const tree=$('tree');
    tree.replaceChildren();
    if (!results.length) tree.textContent='Không tìm thấy bộ phận.';
    for (const [key,name] of Object.entries(groupNames)) {
      const rows=results.filter(p=>p.group===key);
      if (!rows.length) continue;
      const open=Boolean(query)||selected()?.group===key;
      const folder=branch(tree,name,rows.length,open);
      for (const [side,label] of [['center','Giữa'],['left','Trái'],['right','Phải']]) {
        const subset=rows.filter(p=>p.side===side);
        if (!subset.length) continue;
        const target=subset.length===rows.length ? folder :
          branch(folder,label,subset.length,Boolean(query)||selected()?.side===side);
        for (const part of subset) {
          const button=document.createElement('button');
          const tag=document.createElement('b');
          tag.textContent=part.layer;
          button.dataset.part=part.id;
          button.title=part.id;
          button.append(tag,part.label.split(' · ')[0]+' · '+part.label.split(' · ')[2]);
          button.onclick=()=>choose(part.id);
          target.append(button);
          treeButtons.set(part.id,button);
        }
      }
    }
    markTree();
  }
  function markTree() {
    for (const [id,button] of treeButtons) {
      const part=byId.get(id),i=Number(part.layer[1]);
      button.setAttribute('aria-current',String(id===selection.selected));
      const dim=!rig.visible[i] || !rig.alpha[i] || selection.isHidden(id) ||
        (selection.isolated && selection.isolated!==id);
      button.classList.toggle('dim',Boolean(dim));
      button.disabled=Boolean(dim);
    }
  }
  function reveal() {
    const button=treeButtons.get(selection.selected);
    if (!button) return;
    for (let p=button.parentElement;p!==$('tree');p=p.parentElement) p.open=true;
    button.scrollIntoView({block:'nearest'});
  }
  function syncLayers() {
    originalLayers.forEach((row,i)=>{
      const [check,slider]=row.querySelectorAll('input');
      check.checked=rig.visible[i];slider.value=Math.round(100*rig.alpha[i]);
      row.querySelector('output').textContent=slider.value+'%';
    });
    markTree();
    const visibility=selection.isolated ? ' · Cô lập '+selection.isolated :
      selection.hiddenIds.length ? ' · Ẩn '+selection.hiddenIds.join(', ') : '';
    show('layerState',LAYERS.map((l,i)=>l+' '+(rig.visible[i]?Math.round(rig.alpha[i]*100)+'%':'tắt')).join(' · ')+visibility);
  }
  function inspect() {
    const p=selected();
    $('detail').hidden=!p;
    $('empty').hidden=Boolean(p);
    $('unselect').disabled=!p;
    if (p) {
      const node=nodes.get(p.nodeId),i=Number(p.layer[1]);
      show('label',p.label);
      show('identity',p.id);
      show('node',node.name);
      show('group',groupNames[p.group]);
      show('meshCount',p.meshCount);
      show('layer',p.layer+' · '+layers[i]);
      show('description',functions[i]);
      show('isolate',selection.isolated?'Thoát cô lập':'Cô lập');
      pressed($('isolate'),!!selection.isolated);
      show('hide',selection.isHidden(p.id)?'Hiện':'Ẩn');
      const hidden=!rig.visible[i] || !rig.alpha[i] || selection.isHidden(p.id);
      $('focus').disabled=hidden;
      show('hiddenNote',hidden?'Nhóm này đang bị ẩn. Bật lớp hoặc hiện lại bộ phận.':'');
    }
    syncLayers();
    study?.sync();
    lastRead=-Infinity;
  }
  function choose(id,fromCanvas=false) {
    selection.select(id);
    if (fromCanvas && id && !treeButtons.has(id)) { $('search').value='';buildTree(); }
    inspect();
    if (id) {
      tab('info');
      reveal();
    }
  }
  $('search').oninput=buildTree;
  $('tabs').querySelector('[data-tab=tree]').addEventListener('click',()=>{if (!$('search').value) reveal();});
  $('unselect').onclick=()=>choose(null);
  $('isolate').onclick=()=>{selection.isolate();inspect();};
  $('hide').onclick=()=>{selection.toggleHidden();inspect();};
  $('showAll').onclick=()=>{selection.showAll();inspect();};
  $('focus').onclick=()=>focusPart(rig,selection.adapter.getWorldBounds(selection.selected));
  originalLayers.forEach((row,i)=>{
    const [check,slider]=row.querySelectorAll('input');
    const update=()=>{selection.setLayerVisibility(i,check.checked,slider.valueAsNumber/100);inspect();};
    check.onchange=slider.oninput=update;
  });


  function setMeasure(on) {
    measureMode=on;
    $('ruler').hidden=!on;
    pressed($('selectMode'),!on);
    pressed($('measureMode'),on);
    renderer.domElement.style.cursor=on?'crosshair':'grab';
    if (!on) ruler.clear();
    else tab('info');
    lastRead=-Infinity;
  }
  $('selectMode').onclick=()=>setMeasure(false);
  $('measureMode').onclick=()=>{study.toggle(false);setMeasure(!measureMode);};
  $('erase').onclick=()=>{ruler.clear();lastRead=-Infinity;};
  function refreshCut(recenter=false) {
    if ($('slice').hidden) return;
    const pos=$('position');
    if (recenter) {
      const [lo,hi]=axisRange(T,body,axis);
      pos.min=lo;pos.max=hi;pos.value=(lo+hi)/2;
    }
    cut.set(axis,pos.valueAsNumber,reverse);
    show('planeValue',`Giữ ${axis} ${reverse?'≥':'≤'} ${fmt(pos.valueAsNumber)} m`);
    for (const button of document.querySelectorAll('[data-axis]')) pressed(button,axis===button.dataset.axis);
    pressed($('reverse'),reverse);
    lastRead=-Infinity;
  }
  function setCut(on) {
    $('slice').hidden=!on;
    pressed($('cutMode'),on);
    if (on) {tab('info');refreshCut(true);}
    else {cut.set(null);lastRead=-Infinity;}
    study?.sync();
  }
  $('cutMode').onclick=()=>{study.toggle(false);setCut($('slice').hidden);};
  $('cutOff').onclick=()=>setCut(false);
  $('reverse').onclick=()=>{reverse=!reverse;refreshCut();};
  $('position').oninput=()=>refreshCut();
  for (const button of document.querySelectorAll('[data-axis]')) {
    button.onclick=()=>{axis=button.dataset.axis;refreshCut(true);};
  }
  bindTap(renderer.domElement,ndc=>{
    const hit=pick(rig,selection.adapter,ndc,cut.plane);
    if (!measureMode) choose(hit?.id??null,true);
    else if (hit) {ruler.add(hit);tab('info');lastRead=-Infinity;}
  });

  function readout(sample) {
    const p=selected();
    box.visible=false;
    if (p) {
      const bounds=selection.adapter.getWorldBounds(p.id);
      const node=body.getObjectByName(nodes.get(p.nodeId).name);
      show('pivot',tuple(node.getWorldPosition(new T.Vector3()).toArray())+' m');
      const size=dimensions(bounds);
      for (const [i,el] of [...$('dimensions').children].entries()) {
        el.lastChild.nodeValue=fmt(size[i]);
      }
      box.box.min.fromArray(bounds.min);box.box.max.fromArray(bounds.max);
      box.visible=$('boxOn').checked && selection.adapter.getMeshes(p.id).some(m=>isVisible(m,body));
    }
    show('sample',`${rig.pose} · khung ${frameNo}`);
    const display=assembly.state();
    show('displayState',display.amount?'Đo khi tách '+Math.round(100*display.amount)+'% · '+display.scope:'');
    if (measureMode) {
      const result=sample?.result;
      show('distance',result ? fmt(result.distance)+' m' : sample?'Chọn điểm B':'Chọn điểm A');
      const rows=sample ? sample.coords.map((pt,i)=>`${'AB'[i]} · ${tuple(pt)} m\n${sample.ids[i]}`) : [];
      if (result) rows.push('ΔXYZ · '+tuple(result.delta)+' m');
      show('points',rows.join('\n'));
      show('tip',result?'Chạm để đo lại · '+fmt(result.distance)+' m':sample?'Chạm bề mặt tại điểm B':'Chạm bề mặt tại điểm A');
    } else {
      show('tip',$('pan').getAttribute('aria-pressed')==='true'?'Kéo để dịch khung':'Kéo để xoay · Cuộn hoặc chụm để thu phóng');
    }
  }
  const assembly=setupAssembly({rig,selection,inspect,tab,changed:()=>{lastRead=-Infinity;}});
  function applyLesson(step) {
    assembly.reset();assembly.toggle(false);
    setMeasure(false);setCut(false);axis='X';reverse=false;
    $('boxOn').checked=false;
    rig.setPanMode(false);
    rig.lessonPose(step.pose);
    selection.reset();
    rig.visible.forEach((_,i)=>rig.visible[i]=step.layers.includes(i));
    selection.refresh();
    $('search').value='';buildTree();
    choose(step.id);
    $('view').value=step.view;
    rig.frame();
  }
  function restoreSection(p) {
    axis=p.axis;reverse=p.reverse;
    setCut(true);
    const pos=$('position');
    pos.min=Math.min(Number(pos.min),p.offset);
    pos.max=Math.max(Number(pos.max),p.offset);
    pos.value=p.offset;
    refreshCut();
  }
  study=setupStudy({rig,selection,tab,applyLesson,restoreSection,
    section:()=>cut.plane?{axis,offset:$('position').valueAsNumber,reverse}:null});
  $('assemblyMode').addEventListener('click',()=>study.toggle(false));
  let wasMoving=false;
  rig.onFrame(now=>{
    frameNo++;
    // Keyframe playback can also change plume visibility and reapply L2.
    if (burn!==$('burn').checked) {
      burn=$('burn').checked;
      selection.refresh();
    }
    if (mounted()!==topology) {
      selection.reindex();catalog();inspect();
    }
    assembly.update(now);
    if (wasMoving && !rig.moving) {
      refreshCut(true);
      lastRead=-Infinity;
    }
    wasMoving=rig.moving;
    selection.sync();
    const sample=ruler.update(cut.plane);
    study.exportFrame({frame:frameNo,display:assembly.state(),sample,performance:perf.snapshot()});
    if (now-lastRead>=100) {readout(sample);lastRead=now;}
    return perf.update(now,assembly.playing);
  },createBatches(rig));
  $('boxOn').onchange=()=>{lastRead=-Infinity;};
  $('pose').addEventListener('change',()=>{rig.frame();});
  $('reset').onclick=()=>{
    study.toggle(false);
    assembly.reset();assembly.toggle(false);
    selection.reset();
    setMeasure(false);setCut(false);axis='X';reverse=false;
    $('boxOn').checked=false;
    $('search').value='';
    rig.setPanMode(false);
    $('view').value='front';
    rig.selectPose('spread');
    rig.frame();
    buildTree();inspect();tab('info');
  };
  for (const axis of 'XYZ') {
    const item=document.createElement('span'),label=document.createElement('b');
    label.textContent=axis+' (m)';
    item.append(label,document.createTextNode(''));
    $('dimensions').append(item);
  }
  catalog();
  setMeasure(false);
  $('loading').hidden=true;
  main.hidden=false;
  choose('wing.right.outer.l2');
  rig.frame();
}

openViewer().then(start).catch(error=>{
  console.error(error);
  $('loading').hidden=false;
  show('loading','Không mở được Explorer. '+error.message+' Kiểm tra WebGL 2 và máy chủ HTTP.');
});
