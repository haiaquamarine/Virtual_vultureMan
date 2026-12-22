import {workbench} from './workbench.mjs';
import {loadViewer} from './viewer.mjs';
import {createModel} from './model.mjs';
import {viewport} from './viewport.mjs';
import {createHistory} from './history.mjs';
import {diff,fields,keysFor,targets,hatch,serialize,parseConfig,maxBytes,poses} from './parameters.mjs';
import {inspect} from './clearance.mjs';

const $=id=>document.getElementById(id);
const label=id=>targets[id]??id;
const alertUser=text=>{$('alert').textContent=text;};
function line(container,text) {
  const row=document.createElement('div');
  row.textContent=text;
  container.append(row);
}

async function start() {
  const rig=await loadViewer($('stage'));
  const model=createModel(rig),history=createHistory(),hidden=new Set();
  const view=viewport(rig,model,$('stage'),choose);
  const part=$('part'),pose=$('pose');
  let selected=hatch,mode='editor',report=null,issue=null,page=0;
  const invalid=new Set();

  function options(title,ids) {
    const group=document.createElement('optgroup');
    group.label=title;
    for(const id of ids) group.append(new Option(label(id),id));
    part.append(group);
  }
  options('Có thể chỉnh sửa',Object.keys(targets));
  const all=[...model.parts.keys()].sort();
  for(const prefix of new Set(all.map(id=>id.split('.')[0])))
    options(prefix+' · chỉ đọc',all.filter(id=>id.startsWith(prefix+'.')&&!Object.hasOwn(targets,id)));

  function restore(p) {
    history.change(p.design.changes);
    history.apply();
    pose.value=p.pose;
    hidden.clear();
    for(const layer of p.hidden) hidden.add(layer);
    for(const button of $('layers').children)
      button.setAttribute('aria-pressed',String(!hidden.has(button.textContent)));
    editFields();
    refresh();
    view.fit();
  }
  const extra=workbench({model,view,history,hidden,selected:()=>selected,alertUser,restore});

  function choose(id) {
    if (invalid.size) {part.value=selected;return;}
    extra.invalidate();
    selected=id;
    alertUser('');
    $('badge').textContent='';
    part.value=id;
    $('path').textContent=id+' · '+model.parts.get(id).length+' mesh';
    page=0;
    issue=null;
    editFields();
    update();
  }
  function editFields() {
    const panel=$('fields');
    panel.replaceChildren();
    if (!Object.hasOwn(targets,selected)) {
      line(panel,'Chỉ đọc. Mở Lắp khít để xem các cặp liên quan.');
      return;
    }
    for(const key of keysFor(selected)) {
      const spec=fields[key],group=document.createElement('div');
      group.className='field';
      const value=history.draft[selected]?.[key]??spec.base??model.colors.get(selected);
      const title=document.createElement('label'),input=document.createElement('input');
      title.textContent=spec.label+' '+spec.unit;
      input.type=key==='color'?'color':'number';
      input.id=key;
      input.value=value;
      title.append(input);
      group.append(title);
      function edit(next) {
        try {
          const row={...history.draft[selected],[key]:next};
          if (key==='color'&&next===model.colors.get(selected)) delete row.color;
          history.change({...history.draft,[selected]:row});
          invalid.delete(key);
          input.removeAttribute('aria-invalid');
          refresh();
        } catch (e) {
          invalid.add(key);
          input.setAttribute('aria-invalid','true');
          alertUser(e.message);
          update();
        }
      }
      if (key==='color') input.oninput=()=>edit(input.value);
      else {
        const range=document.createElement('input');
        range.type='range';
        range.setAttribute('aria-label',spec.label);
        for (const el of [range,input]) {
          Object.assign(el,{min:spec.min,max:spec.max,step:el===range?spec.step:'any'});
          el.title=spec.min+' … '+spec.max+' '+spec.unit;
        }
        range.value=value;
        range.oninput=()=>{input.value=range.value;edit(input.valueAsNumber);};
        input.oninput=()=>{range.value=input.value;edit(input.valueAsNumber);};
        group.append(range);
      }
      panel.append(group);
    }
  }

  function update() {
    const dirty=history.dirty,bad=!!invalid.size;
    const changes=dirty?diff(history.current,history.draft):diff({},history.current);
    $('apply').disabled=!dirty||bad;
    $('cancel').disabled=!dirty&&!bad;
    $('undo').disabled=!history.canUndo||bad;
    $('redo').disabled=!history.canRedo||bad;
    $('reset').disabled=bad||dirty||!changes.length;
    $('save').disabled=dirty||bad;
    $('load').disabled=dirty||bad;
    for(const id of ['scanTab','motionTab','projectTab']) $(id).disabled=bad;
    part.disabled=bad;
    $('status').textContent=bad?'Cần sửa':dirty?'Đang xem trước':changes.length?'Đã áp dụng':'Bản gốc';
    $('tag').textContent=bad?'Giữ bản hợp lệ gần nhất':dirty?'Xem trước · '+changes.length+' thay đổi':label(selected);
    $('diff').replaceChildren();
    if (!changes.length) line($('diff'),'Chưa thay đổi tham số.');
    for(const {id,key,before,after} of changes) {
      const format=v=>v??model.colors.get(id);
      line($('diff'),label(id)+' · '+fields[key].label+'  '+format(before)+' → '+format(after)+' '+fields[key].unit);
    }
    extra.update(mode);
    if (mode==='issues') showIssues();
    if (mode==='editor') view.mark(model.parts.get(selected));
  }
  function refresh() {
    if (!invalid.size) alertUser('');
    extra.invalidate();
    model.update(history.draft,pose.value,hidden);
    report=null;
    page=0;
    issue=null;
    $('badge').textContent='';
    update();
  }
  function action(fn) {
    fn();
    invalid.clear();
    editFields();
    refresh();
  }
  $('apply').onclick=()=>action(history.apply);
  $('cancel').onclick=()=>action(history.cancel);
  $('reset').onclick=()=>action(history.reset);
  $('undo').onclick=()=>action(history.undo);
  $('redo').onclick=()=>action(history.redo);
  document.addEventListener('keydown',e=>{
    if (!(e.ctrlKey||e.metaKey)||e.target.matches('input,select')) return;
    const key=e.key.toLowerCase();
    if (key==='z'||key==='y') {
      e.preventDefault();
      $(key==='y'||e.shiftKey?'redo':'undo').click();
    }
  });
  $('save').onclick=()=>{
    const url=URL.createObjectURL(new Blob([serialize(history.current)],{type:'application/json'}));
    const a=document.createElement('a');
    a.href=url;
    a.download='vulture-design-v2.json';
    a.click();
    setTimeout(()=>URL.revokeObjectURL(url),1000);
  };
  $('load').onclick=()=>$('file').click();
  $('file').onchange=async e=>{
    const file=e.target.files[0];
    e.target.value='';
    if (!file) return;
    try {
      if(file.size>maxBytes) throw Error('Tệp vượt quá 1 MiB.');
      const values=parseConfig(await file.text(),model.inventory);
      if (history.dirty||invalid.size) throw Error('Hãy áp dụng hoặc bỏ bản xem trước rồi nạp lại.');
      history.change(values);
      tab('editor');
      choose(Object.keys(values)[0]??hatch);
      refresh();
      if (!history.dirty) alertUser('Cấu hình trùng với bản hiện tại.');
    } catch(error) {alertUser(error.message);}
  };

  const status={candidate:'Ứng viên',touch:'Chạm hộp',ignored:'Ngoại lệ'};
  function showIssues() {
    report??=inspect(model,$('visible').checked);
    const query=$('find').value.trim().toLowerCase();
    const rows=report.issues.filter(r=>($('scope').value==='all'||r.a.id===selected||r.b.id===selected)
      && ($('kind').value==='all'||r.status===$('kind').value)
      && (!query||[r.key,label(r.a.id),label(r.b.id)].join(' ').toLowerCase().includes(query)));
    const size=8,pages=Math.max(1,Math.ceil(rows.length/size));
    page=Math.min(page,pages-1);
    $('badge').textContent=rows.length;
    $('summary').textContent=poses[report.pose]+' · '+report.meshCount+' mesh · '+rows.length+' / '+report.issues.length+' cặp';
    $('page').textContent=(page+1)+' / '+pages;
    $('prev').disabled=page===0;
    $('next').disabled=page+1===pages;
    const visible=rows.slice(page*size,(page+1)*size);
    if (!visible.includes(issue)) issue=visible[0];
    $('detail').replaceChildren();
    $('list').replaceChildren();
    if (!issue) {
      line($('list'),'Không có cặp phù hợp với bộ lọc.');
      view.mark(model.parts.get(selected));
      return;
    }
    const {a,b}=issue;
    view.mark([a.mesh],[b.mesh]);
    line($('detail'),'A · '+a.id);
    line($('detail'),'B · '+b.id);
    line($('detail'),status[issue.status]+' · '+issue.count+' cặp mesh · ΔXYZ (m) '+issue.overlap.map(v=>v.toFixed(5)).join(' / '));
    if (issue.reason) line($('detail'),issue.reason);
    if (!a.mesh.visible||!b.mesh.visible) line($('detail'),'Có lớp đang ẩn. Khung vẫn đánh dấu vị trí.');
    for(const r of visible) {
      const button=document.createElement('button'),type=document.createElement('small');
      type.textContent=status[r.status];
      button.append(type,label(r.a.id)+' ↔ '+label(r.b.id));
      button.setAttribute('aria-pressed',String(r===issue));
      button.onclick=()=>{issue=r;showIssues();view.fit(true);};
      $('list').append(button);
    }
  }
  const tabs={editor:'editTab',issues:'scanTab',motion:'motionTab',project:'projectTab'};
  function tab(next) {
    mode=next;
    for(const [key,id] of Object.entries(tabs)) {
      $(id).setAttribute('aria-pressed',String(key===mode));
      $(key).hidden=key!==mode;
    }
    alertUser('');
    update();
    $('panelHost').scrollTop=0;
  }
  for(const [key,id] of Object.entries(tabs)) $(id).onclick=()=>tab(key);
  for(const id of ['scope','kind','find','visible']) $(id).oninput=()=>{
    if (id==='visible') report=null;
    page=0;
    showIssues();
  };
  $('prev').onclick=()=>{page--;showIssues();};
  $('next').onclick=()=>{page++;showIssues();};
  part.onchange=()=>choose(part.value);
  pose.onchange=()=>{refresh();view.fit();};
  $('focus').onclick=()=>view.fit(true);
  $('fit').onclick=()=>view.fit();
  for (const [i,name] of ['Khung','Cơ khí','Vỏ','Nội thất'].entries()) {
    const layer='L'+i,button=document.createElement('button');
    button.textContent=layer;
    button.title=name;
    button.setAttribute('aria-pressed','true');
    button.onclick=()=>{
      if (hidden.has(layer)) hidden.delete(layer); else hidden.add(layer);
      button.setAttribute('aria-pressed',String(!hidden.has(layer)));
      refresh();
    };
    $('layers').append(button);
  }
  choose(hatch);
  for (const id of ['editTab','scanTab','pose','focus','fit']) $(id).disabled=false;
  $('message').hidden=true;
  window.addEventListener('pagehide',e=>{if(!e.persisted) view.dispose();});
}

start().catch(error=>{
  $('message').textContent='Không thể mở Studio. '+error.message;
  console.error(error);
});
