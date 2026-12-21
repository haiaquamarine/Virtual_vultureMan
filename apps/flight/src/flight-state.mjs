import { constrain,progress,distance,gates } from './course.mjs';
// Fictional arcade controls. Metres, seconds, radians. +Z forward, +X right.
export const DT=1/60, VERSION=3;
const SPEED=5, RESPONSE=5, TURN_RATE=Math.PI/2;
const modes=['ground','hover','cruise','landing'];
const clamp=x=>Math.max(-1,Math.min(1,x));
const finite=(v,n)=>Array.isArray(v)&&v.length===n&&
  Array.from({length:n},(_,i)=>Number.isFinite(v[i])).every(Boolean);

export function orientation(yaw) {
  return [0,Math.sin(yaw/2),0,Math.cos(yaw/2)];
}
function snapshot(tick,time,position,velocity,yaw,mode,sweep,prev) {
  return Object.freeze({version:VERSION,tick,time,mode,yaw,sweep,
    gate:progress(prev?.gate??0,position),
    path:prev?prev.path+distance(position,prev.position):0,
    highest:Math.max(prev?.highest??0,position[1]),
    fastest:Math.max(prev?.fastest??0,Math.hypot(...velocity)),
    orientation:Object.freeze(orientation(yaw)),
    position:Object.freeze(position),velocity:Object.freeze(velocity)});
}
export function initialState() {
  return snapshot(0,0,[0,0,0],[0,0,0],0,'ground',0);
}
function valid(s) {
  return s && s.version===VERSION && modes.includes(s.mode) &&
    Number.isSafeInteger(s.tick) && s.tick>=0 && s.tick<Number.MAX_SAFE_INTEGER &&
    Number.isFinite(s.time) && s.time>=0 && finite(s.velocity,3) &&
    finite(s.position,3) && s.position[1]>=0 && Number.isFinite(s.yaw) &&
    finite(s.orientation,4) && orientation(s.yaw).every((v,i)=>Math.abs(s.orientation[i]-v)<1e-9) &&
    Number.isInteger(s.gate) && s.gate>=0 && s.gate<=gates.length+1 &&
    [s.path,s.highest,s.fastest].every(n=>Number.isFinite(n)&&n>=0) &&
    Number.isFinite(s.sweep) && s.sweep>=0 && s.sweep<=1;
}

// Command: local right, up, forward, optional turn and one-shot landing request.
// A positive climb command cancels assisted landing even before touchdown.
export function step(state,command=[0,0,0],dt=DT) {
  if (!valid(state) || ![3,4,5].includes(command?.length) || !finite(command,command.length) ||
      !Number.isFinite(dt) || dt<=0 || dt>.1) {
    throw TypeError('Invalid arcade state, command or timestep');
  }
  let [right,up,forward,turn=0,land=0]=command.map(clamp);
  const height=state.position[1];
  const landing=height>0 && up<=0 && (land>0 || state.mode==='landing');
  if (landing) {
    right=forward=turn=0;
    up=-Math.min(.75,.16+height*.26);
  } else if (height===0 && up<=0) {
    right=forward=0;
  }

  // Keep yaw continuous across north. Only the readout wraps at 360 degrees.
  const yaw=state.yaw+turn*TURN_RATE*dt;
  const sin=Math.sin(yaw),cos=Math.cos(yaw);
  const rate=SPEED/Math.max(1,Math.hypot(right,up,forward));
  const target=[right*cos+forward*sin,up,forward*cos-right*sin];
  const alpha=1-Math.exp(-RESPONSE*dt);
  const velocity=state.velocity.map((v,i)=>v+(target[i]*rate-v)*alpha);
  const position=state.position.map((p,i)=>p+velocity[i]*dt);
  if (!finite(position,3)||!finite(velocity,3)) throw RangeError('Arcade overflow');
  constrain(position,velocity);
  const ahead=velocity[0]*sin+velocity[2]*cos;
  // Separate entry and exit thresholds prevent toggling near cruise speed.
  const cruise=state.mode==='cruise'
    ? position[1]>3 && ahead>1.7 : forward>0 && position[1]>=4 && ahead>=3.2;
  const mode=position[1]===0?'ground':landing?'landing':cruise?'cruise':'hover';
  const sweep=Math.min(1,Math.max(0,state.sweep+(mode==='cruise'?dt:-dt)));
  return snapshot(state.tick+1,state.time+dt,position,velocity,yaw,mode,
    mode==='ground'?0:sweep,state);
}

export function advance(state,command,ticks) {
  if (!Number.isInteger(ticks)||ticks<0||ticks>36000) throw RangeError('Invalid tick count');
  let next=state;
  for(let i=0;i<ticks;i++) next=step(next,command);
  return next;
}
