// One browsing context owns one mode. Removing it also revokes DOM listeners,
// observers, queued animation frames and pending downloads in that realm.
export function manager(host) {
  let generation=0,current=null;
  function dispose() {
    generation++;
    const old=current;
    current=null;
    old?.cancel();
    try {old?.api?.dispose();} finally {old?.frame.remove();}
  }
  async function mount(mode,state,services) {
    dispose();
    const id=generation,frame=document.createElement('iframe');
    frame.title={explore:'3D Model Explorer',design:'Mechanical Design Studio',simulate:'Flight Simulator'}[mode];
    frame.src='./frame.html';
    const valid=()=>id===generation;
    let cancel,timer;
    const cancelled=new Promise(resolve=>{cancel=()=>resolve(null);});
    const job=new Promise((resolve,reject)=>{
      timer=setTimeout(()=>reject(Error('Quá thời gian tải. Hãy kiểm tra máy chủ và WebGL 2.')),30000);
      frame.onload=async()=>{
        try {
          if(!valid()) return;
          const start=frame.contentWindow.mount;
          if(!start) throw Error('Không nạp được module Suite.');
          const guarded={};
          for(const [key,fn] of Object.entries(services)) guarded[key]=(...args)=>{
            if(!valid()&&key!=='disconnect') return;
            return fn(...args);
          };
          const api=await start(mode,state,guarded);
          if(valid()) resolve(api);
        } catch(e){reject(Error(e.message));}
      };
    });
    current={frame,cancel};
    host.replaceChildren(frame);
    try {
      const api=await Promise.race([cancelled,job]);
      if(!valid()||!api) return null;
      current.api=api;
      frame.onload=null;
      return api;
    } catch(e) {
      if(valid()) {dispose();throw e;}
      return null;
    } finally {clearTimeout(timer);}
  }
  return {mount,dispose,get active(){return current?.api;}};
}
