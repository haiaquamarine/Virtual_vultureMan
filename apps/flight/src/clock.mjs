import { DT, initialState, orientation, step } from './flight-state.mjs';

export const MAX_STEPS=6;
const tickMs=1000*DT;
const epsilon=1e-9; // In ticks, only for floating point error at exact boundaries.

export function createClock(command) {
  let current=initialState(),previous=current;
  let last=null,remainder=0,paused=false,suspended=false;
  function discard() {
    last=null;
    remainder=0;
    previous=current;
  }
  function advance(now,end=Infinity) {
    if (!Number.isFinite(now)) throw TypeError('Invalid time');
    if (paused || suspended) return 0;
    if (last===null) {last=now;return 0;}
    if (now<=last) return 0;
    remainder+=(now-last)/tickMs;
    last=now;
    const due=Math.floor(remainder+epsilon);
    // Drop excess full ticks, not the fractional interpolation interval.
    remainder=Math.max(0,remainder-due);
    const count=Math.min(due,MAX_STEPS,Math.max(0,end-current.tick));
    for (let i=0;i<count;i++) {
      previous=current;
      current=step(current,command(current.tick));
    }
    return count;
  }
  // Read-only, at most one tick behind. Never extrapolate or advance on render.
  function sample(now) {
    if (!Number.isFinite(now)) throw TypeError('Invalid time');
    const elapsed=last===null?0:Math.max(0,now-last)/tickMs;
    const alpha=Math.min(1,remainder+elapsed);
    const position=previous.position.map((v,i)=>v+(current.position[i]-v)*alpha);
    const mix=key=>previous[key]+(current[key]-previous[key])*alpha;
    const yaw=mix('yaw');
    return {position,orientation:orientation(yaw),yaw,sweep:mix('sweep'),time:mix('time'),
      gate:current.gate,tick:current.tick,mode:current.mode};
  }
  return {advance,sample,
    get state(){return current;},
    get paused(){return paused;},
    get suspended(){return suspended;},
    setPaused(value){paused=Boolean(value);discard();},
    setSuspended(value){suspended=Boolean(value);discard();},
    reset(){current=initialState();paused=false;discard();}
  };
}
