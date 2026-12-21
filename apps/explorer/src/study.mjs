import { lessons, readJournal, storageKey, report } from './explorer-state.mjs';

export function setupStudy({tab,applyLesson,section,restoreSection,rig,selection}) {
  const $=id=>document.getElementById(id);
  const status=text=>{$('studyStatus').textContent=text;};
  const note=$('note'),list=$('savedSections'),topic=$('topic');
  let journal=readJournal(),lesson=null,current=null,pending=false;
  try {journal=readJournal(localStorage.getItem(storageKey));}
  catch {status('Không đọc được dữ liệu cục bộ. Có thể xuất JSON trong phiên này.');}
  function save(message) {
    try {
      localStorage.setItem(storageKey,JSON.stringify(journal));
      status(message);
    } catch {status('Chỉ lưu trong phiên này. Hãy xuất JSON để giữ dữ liệu.');}
  }
  function sync() {
    const id=selection.selected;
    if (id!==current) {
      current=id;
      note.value=journal.notes[id]??'';
    }
    $('noteId').textContent=id??'Chọn bộ phận để ghi chú';
    note.disabled=!id;
    $('deleteNote').disabled=!journal.notes[id];
    $('saveSection').disabled=!section();
  }
  function toggle(open) {
    $('study').hidden=!open;
    $('studyMode').setAttribute('aria-pressed',String(open));
    if (open) {tab('info');sync();}
  }
  $('studyMode').onclick=()=>toggle($('study').hidden);
  $('closeStudy').onclick=()=>{toggle(false);$('studyMode').focus();};
  lessons.forEach((step,i)=>topic.add(new Option((i+1)+' · '+step.title,i)));
  function visit(index) {
    const step=lessons[index];
    topic.value=index;
    lesson={index,title:step.title,reference:step.reference};
    applyLesson(step);
    $('explanation').textContent=step.text;
    $('reference').textContent=step.reference;
    sync();
    status('Đã mở '+step.title+'.');
  }
  topic.onchange=()=>visit(Number(topic.value));
  $('replayLesson').onclick=()=>visit(Number(topic.value));
  $('nextLesson').onclick=()=>visit((Number(topic.value)+1)%lessons.length);
  $('prevLesson').onclick=()=>visit((Number(topic.value)+lessons.length-1)%lessons.length);
  note.oninput=()=>{
    if (!current) return;
    if (note.value.trim()) journal.notes[current]=note.value;
    else delete journal.notes[current];
    save('Đã lưu ghi chú theo ID.');
    sync();
  };
  $('deleteNote').onclick=()=>{note.value='';note.oninput();status('Đã xóa ghi chú.');};
  function fillSections(index=0) {
    list.replaceChildren();
    journal.sections.forEach((p,i)=>list.add(new Option(p.axis+(p.reverse?' ≥ ':' ≤ ')+p.offset.toFixed(3)+' m',i)));
    list.selectedIndex=Math.min(index,list.length-1);
    list.disabled=$('loadSection').disabled=$('deleteSection').disabled=!list.length;
  }
  fillSections();
  $('saveSection').onclick=()=>{
    const p=section();
    if (!p) return;
    let index=journal.sections.findIndex(s=>s.axis===p.axis && s.offset===p.offset && s.reverse===p.reverse);
    if (index<0) index=journal.sections.push(p)-1;
    fillSections(index);
    save('Đã lưu mặt cắt theo tọa độ thế giới.');
  };
  $('loadSection').onclick=()=>{
    restoreSection(journal.sections[list.selectedIndex]);
    status('Đã áp dụng mặt cắt.');
  };
  $('deleteSection').onclick=()=>{
    journal.sections.splice(list.selectedIndex,1);
    fillSections();
    save('Đã xóa mặt cắt.');
  };
  $('exportReport').onclick=()=>{pending=true;};
  function exportFrame(data) {
    if (!pending) return;
    pending=false;
    const value=report({rig,selection,section:section(),journal,lesson,...data});
    const file=new Blob([JSON.stringify(value,null,2)],{type:'application/json'});
    const link=document.createElement('a');
    link.href=URL.createObjectURL(file);
    link.download='vulture-explorer.json';
    link.click();
    setTimeout(()=>URL.revokeObjectURL(link.href),30000);
    status('Đã tạo báo cáo cho khung '+data.frame+'.');
  }
  sync();
  return {sync,toggle,exportFrame};
}
