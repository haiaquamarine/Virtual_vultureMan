import {verify} from '../../apps/suite/src/ports.mjs';
const $=s=>document.querySelector(s);
async function start(){
  const res=await fetch(new URL('../../apps/suite/index.html',import.meta.url));
  const html=await verify(await res.text(),'fe6b4c6908c8b9a5c192a3698cd4e56d4a95c7437a7c787a7b62009944a9fb49');
  const doc=new DOMParser().parseFromString(html,'text/html');
  doc.querySelectorAll('script').forEach(s=>s.remove());
  doc.body.append($('#panel').content);
  document.body.replaceWith(doc.body);
  const button=document.createElement('button'),panel=$('#finish'),form=$('#finish form');
  button.id='appearance';
  button.setAttribute('aria-haspopup','dialog');
  button.onclick=()=>panel.showModal();
  $('#version').after(button);
  form.elements.still.checked=matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.appearance={
    options(){return Object.fromEntries([...form.elements].filter(e=>e.name)
      .map(e=>[e.name,e.type==='checkbox'?e.checked:e.value]));},
    status(message=''){
      const base=message||form.elements.finish.value==='base';
      $('.brand small').textContent=base?'Mk.II':'Mk.III';
      $('#warning').textContent=message;
      button.textContent=message?'Mk.II · Lỗi hình ảnh':base?'Mk.II · Diện mạo':'Mk.III · Đo trên II';
    }
  };
  form.onchange=()=>document.querySelector('iframe')?.contentWindow.cinematic?.refresh();
  window.appearance.status();
  await import('../../apps/suite/src/app.mjs');
}
start().catch(e=>{
  const a=document.createElement('a');
  a.href='../apps/suite/';
  a.textContent='Mở Suite Mk.II';
  document.body.replaceChildren(e.message+' ',a);
});
