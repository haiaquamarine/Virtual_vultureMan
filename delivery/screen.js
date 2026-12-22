'use strict';
const find=s=>document.querySelector(s);
const movie=find('video'),dialog=find('dialog');
const scenes=[[0,'Nhà chứa'],[6,'Gối và cửa'],[12,'Mở cánh'],[18,'Hành trình'],[25,'Tiếp đất']];
const pairs=[
  ['spread-front','Toàn thân','So độ dày quanh cổ, năm đốt eo và các vòng ở ba vị trí gập trên mỗi cánh.'],
  ['spread-top','Nhìn từ trên','Theo đường ghép tấm và gân dọc của từng dãy lông.'],
  ['spread-wingRoot','Gốc cánh','Đối chiếu vòng chỉ thị, nẹp mép và cụm ổ trục.'],
  ['spread-ankle','Cổ chân','Tìm hai tai đỡ mới quanh chốt đồng ở đầu dưới của ty.'],
  ['boarding-cockpit','Khoang lái','So khóa, màn hình phụ, đệm ghế và bậc cửa.'],
  ['cruise-front','Hành trình','Chiều rộng phủ bì khi hành trình xấp xỉ 20,73 m ở cả hai phiên bản.']
];
const plates=[['hangar','Tỉ lệ người và máy'],['knee','Gối hạ xuống'],['entry','Cửa mở'],
  ['rise','Đứng lên'],['spread','Mở cánh'],['cruise','Hành trình'],['valley','Qua thung lũng'],
  ['touchdown','Chạm sân'],['fold','Thu cánh'],['plan','Nhìn từ trên'],['sensor','Đầu và ngực'],
  ['access','Người ở cửa khoang'],['ankle','Cổ chân']];
const buttons=scenes.map(([time,title])=>{
  const b=document.createElement('button'),s=document.createElement('span');
  s.textContent='00:'+String(time).padStart(2,'0');
  b.append(s,title);
  b.onclick=()=>{movie.currentTime=time;movie.play().catch(()=>movie.focus());};
  find('#chapters').append(b);
  return b;
});
// Simple localhost servers may ignore byte ranges. A local Blob keeps all
// five chapters seekable without changing the server or shipping a player.
async function prepare(){
  buttons.forEach(b=>b.disabled=true);
  movie.addEventListener('loadedmetadata',()=>{
    buttons.forEach(b=>b.disabled=false);
  },{once:true});
  const source=movie.src;
  if(location.protocol==='http:'||location.protocol==='https:'){
    try{
      const res=await fetch(source);
      if(!res.ok)throw Error(res.status);
      const url=URL.createObjectURL(await res.blob());
      movie.src=url;
      window.addEventListener('pagehide',event=>{
        if(!event.persisted)URL.revokeObjectURL(url);
      });
    }catch{
      movie.src=source;
    }
  }
  movie.preload='metadata';
  movie.load();
}
prepare();
function chapter(){
  const index=scenes.findLastIndex(([t])=>movie.currentTime>=t);
  buttons.forEach((el,i)=>el.setAttribute('aria-pressed',String(i===index)));
}
movie.addEventListener('timeupdate',chapter);
chapter();
const select=find('#angle');
for(const [name,label] of pairs)select.add(new Option(label,name));
function compare(){
  const [name,label,note]=pairs[select.selectedIndex];
  find('#before').src='../docs/cinematic/reference/'+name+'.jpg';
  find('#after').src='../docs/c10/comparison/'+name+'.jpg';
  find('#before').alt=label+' · Mk.II';
  find('#after').alt=label+' · Mk.III';
  find('#detail').textContent=note;
}
select.onchange=compare;
compare();
let index=0;
function show(n){
  index=(n+plates.length)%plates.length;
  const [id,title]=plates[index];
  find('#large').src='../docs/c10/stills/'+id+'.jpg';
  find('#large').alt=title;
  find('#caption').textContent=(index+1)+' / '+plates.length+' · '+title;
  if(!dialog.open)dialog.showModal();
}
plates.forEach(([id,title],i)=>{
  const button=document.createElement('button'),img=new Image(),label=document.createElement('span');
  img.src='../docs/c10/stills/'+id+'.jpg';
  img.alt='';img.loading='lazy';
  label.textContent=title;
  button.append(img,label);
  button.onclick=()=>show(i);
  find('#gallery').append(button);
});
find('#prev').onclick=()=>show(index-1);
find('#next').onclick=()=>show(index+1);
find('#close').onclick=()=>dialog.close();
dialog.onkeydown=e=>{
  if(e.key==='ArrowLeft')show(index-1);
  if(e.key==='ArrowRight')show(index+1);
};
