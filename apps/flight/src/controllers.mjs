const clamp=v=>Math.min(1,Math.max(-1,v));
const axis=v=>Number.isFinite(v)?Math.sign(v)*Math.max(0,(Math.abs(clamp(v))-.15)/.85):0;
const idle=()=>[0,0,0,0,0];

export function createControllers(getPad=()=>null) {
  let connected=false,ready=false,pressed=false,device=null;
  const sticks=new Map();
  function clear() {
    ready=false;
    pressed=false;
    for(const {release} of [...sticks.values()]) release();
    sticks.clear();
  }
  function read() {
    let pad;
    try {pad=getPad();} catch {pad=null;}
    const cmd=idle();
    connected=!!pad && pad.mapping==='standard' && pad.connected!==false && pad.axes.length>=4;
    if (!connected || pad.index!==device) {
      device=connected?pad.index:null;
      ready=false;
    }
    if (connected) {
      const [x,z,yaw,y]=Array.from(pad.axes,axis);
      const button=!!pad.buttons[0]?.pressed;
      if (![x,y,z,yaw,button].some(Boolean)) ready=true;
      if (ready) cmd.splice(0,5,x,-y,-z,yaw,Number(button&&!pressed));
      pressed=button;
    }
    for (const {pair,x,y} of sticks.values()) {
      cmd[pair===0?0:3]+=x;
      cmd[pair===0?2:1]-=y;
    }
    return cmd.map(v=>Math.round(clamp(v)*1000)/1000||0);
  }
  function bind(el,pair,enabled) {
    let id=null;
    const dot=el.firstElementChild;
    function release() {
      sticks.delete(pair);
      id=null;
      dot.style.transform='';
    }
    function move(e) {
      if(e.pointerId!==id) return;
      const rect=el.getBoundingClientRect(),r=rect.width*.37;
      const x=(e.clientX-rect.left-rect.width/2)/r,y=(e.clientY-rect.top-rect.height/2)/r;
      const norm=Math.max(1,Math.hypot(x,y));
      dot.style.transform='translate('+x*r/norm+'px,'+y*r/norm+'px)';
      sticks.set(pair,{pair,x:axis(x/norm),y:axis(y/norm),release});
    }
    el.onpointerdown=e=>{
      if (!enabled()||id!==null||e.button!==0) return;
      e.preventDefault();
      id=e.pointerId;
      el.setPointerCapture(id);
      move(e);
    };
    el.onpointermove=move;
    el.onpointerup=el.onpointercancel=el.onlostpointercapture=e=>{
      if(e.pointerId===id) release();
    };
  }
  return {read,clear,bind,get connected(){return connected;},get ready(){return ready;}};
}

export function firstPad() {
  return Array.from(navigator.getGamepads?.()??[]).find(p=>p?.mapping==='standard');
}
