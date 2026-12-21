import { navigation } from './course.mjs';
const labels={ground:'Trên mặt đất',hover:'Bay treo',cruise:'Hành trình',landing:'Đang hạ cánh'};
export function heading(yaw) {
  const deg=Math.round(yaw*180/Math.PI);
  return String((deg%360+360)%360).padStart(3,'0')+'°';
}
export function createHud() {
  const $=id=>document.getElementById(id);
  const fields=['x','y','z','tick','speed','heading','mode','altitude'];
  const nodes=fields.map($);
  const tape=$('tape');
  const marks=Array.from({length:11},()=>{
    const mark=document.createElement('span');
    tape.append(mark);
    return mark;
  });
  let lastAngle=null;
  function compass(yaw) {
    const angle=yaw*180/Math.PI;
    if (angle===lastAngle) return;
    lastAngle=angle;
    const center=Math.round(angle/15);
    tape.style.transform='translateX('+((center-angle/15)*48)+'px)';
    marks.forEach((el,i)=>{
      const n=(((center+i-5)*15)%360+360)%360;
      el.textContent=({0:'+Z',90:'+X',180:'−Z',270:'−X'})[n]??String(n);
    });
  }
  return clock=>{
    const {position:[x,y,z],velocity,tick,mode,yaw}=clock.state;
    const nav=navigation(clock.state);
    const s=clock.state;
    const summary=clock.preview?
      'Phát lại · '+(s.time).toFixed(1)+' / '+(clock.duration/60).toFixed(1)+' s · Nhật ký để thoát':
      'Giả lập · '+s.path.toFixed(1)+' m · Đỉnh '+s.highest.toFixed(1)+' m';
    if ($('summary').textContent!==summary) $('summary').textContent=summary;
    $('controls').disabled=clock.preview;
    $('touch').disabled=clock.preview;
    $('mapping').disabled=clock.preview;
    const reset=clock.preview?'Xem từ đầu':'Đặt lại';
    if ($('reset').textContent!==reset) $('reset').textContent=reset;
    if ($('route').textContent!==nav) $('route').textContent=nav;
    compass(yaw);
    const values=[x.toFixed(2),y.toFixed(2),z.toFixed(2),String(tick),
      Math.hypot(...velocity).toFixed(2),heading(yaw),labels[mode],y.toFixed(1)];
    nodes.forEach((node,i)=>{
      if (node.textContent!==values[i]) node.textContent=values[i];
    });
    const status=clock.ended?'Đã phát hết':clock.paused?'Tạm dừng':clock.suspended?'Đang chờ':'Đang chạy';
    if ($('status').textContent!==status) $('status').textContent=status;
    const banner=clock.paused||clock.suspended?status:clock.preview?'Phát lại':'';
    if ($('hudStatus').textContent!==banner) $('hudStatus').textContent=banner;
    $('land').disabled=clock.preview||clock.paused||clock.suspended||mode==='ground'||mode==='landing';
    const action=clock.ended?'Phát lại':clock.paused?'Tiếp tục':'Tạm dừng';
    if ($('pause').textContent!==action) $('pause').textContent=action;
    document.body.classList.toggle('paused',clock.paused||clock.suspended);
  };
}
