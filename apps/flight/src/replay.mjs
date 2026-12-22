import { createClock } from './clock.mjs';
import { VERSION } from './flight-state.mjs';
import { SEED } from './course.mjs';

export const MAX_TICKS=36000,MAX_BYTES=4_000_000;
const invalid=()=>{throw TypeError('Sai định dạng, phiên bản hoặc giới hạn bản ghi.');};

export function parseReplay(text) {
  if (typeof text!=='string' || text.length>MAX_BYTES) invalid();
  let data;
  try {data=JSON.parse(text);} catch {invalid();}
  if (!data || Object.keys(data).sort().join()!=='events,seed,ticks,version' ||
      data.version!==VERSION || data.seed!==SEED || !Number.isInteger(data.ticks) ||
      data.ticks<1 || data.ticks>MAX_TICKS || !Array.isArray(data.events) ||
      !data.events.length || data.events.length>data.ticks) invalid();
  let last=-1;
  for (const event of data.events) {
    if (!Array.isArray(event) || event.length!==6) invalid();
    const [tick,...cmd]=event;
    if (!Number.isInteger(tick) || tick<=last || tick>=data.ticks || (last===-1 && tick!==0) ||
        cmd.some(v=>!Number.isFinite(v)||Math.abs(v)>1) || ![0,1].includes(cmd[4])) invalid();
    last=tick;
  }
  return data;
}

export function demoReplay() {
  const events=[];
  let ticks=0;
  function hold(n,x=0,y=0,z=0,land=0) {
    events.push([ticks,x,y,z,0,land]);
    ticks+=n;
  }
  hold(72,0,1);hold(48);
  for (const [x,z] of [[0,1],[1,0],[0,-1],[-1,0]]) {
    hold(264,x,0,z);
    hold(48);
  }
  hold(1,0,0,0,1);hold(200);
  return {version:VERSION,seed:SEED,ticks,events};
}

export function playback(data) {
  let index=0;
  return tick=>{
    while (index+1<data.events.length && data.events[index+1][0]<=tick) index++;
    return data.events[index].slice(1);
  };
}

// The live clock never consumes playback commands. Its state and recording
// survive a preview, even when playback is paused or interrupted halfway.
export function createSession(input) {
  const events=[];
  let last=null,preview=null,active;
  const live=createClock(tick=>{
    const cmd=input.read();
    if (tick<MAX_TICKS && (!last || cmd.some((v,i)=>v!==last[i]))) {
      events.push([tick,...cmd]);
      last=cmd;
    }
    return cmd;
  });
  active=live;
  function save() {
    if (!live.state.tick) throw Error('Chưa có dữ liệu.');
    return JSON.stringify({version:VERSION,seed:SEED,ticks:Math.min(live.state.tick,MAX_TICKS),events});
  }
  function play(text) {
    const data=parseReplay(text);
    input.clear();
    const suspended=active.suspended;
    live.setPaused(true);
    preview=data;
    active=createClock(playback(data));
    active.setSuspended(suspended);
  }
  function exit() {
    input.clear();
    live.setSuspended(active.suspended);
    active=live;
    preview=null;
  }
  function reset() {
    if (preview) {play(JSON.stringify(preview));return;}
    input.clear();
    live.reset();
    events.length=0;
    last=null;
  }
  function advance(now) {
    const count=active.advance(now,preview?.ticks);
    if (preview && active.state.tick===preview.ticks && !active.paused) active.setPaused(true);
    return count;
  }
  return {advance,save,play,exit,reset,
    sample:now=>active.sample(now),
    get state(){return active.state;},
    get paused(){return active.paused;},
    get suspended(){return active.suspended;},
    get preview(){return !!preview;},
    get duration(){return preview?.ticks??Math.min(live.state.tick,MAX_TICKS);},
    get recorded(){return Math.min(live.state.tick,MAX_TICKS);},
    get ended(){return !!preview && active.state.tick===preview.ticks;},
    setPaused(value){
      if (this.ended && !value) reset();
      else active.setPaused(value);
    },
    setSuspended:value=>active.setSuspended(value)
  };
}
