// Abstract arcade kinematics. Not an engineering or aerodynamic model.
export const DT=1/60;
const SPEED=5, RESPONSE=5, GROUND=0;
export function initialState() { return {tick:0,time:0,position:[0,0,0],velocity:[0,0,0]}; }
const clamp=x=>Math.max(-1,Math.min(1,x));
function finite3(v){return Array.isArray(v)&&v.length===3&&v.every(Number.isFinite);}
export function step(state, command=[0,0,0], dt=DT) {
  if (!state||!finite3(state.position)||!finite3(state.velocity)||!Number.isSafeInteger(state.tick)||state.tick<0||
      !Number.isFinite(state.time)||state.time<0||!finite3(command)||!Number.isFinite(dt)||dt<=0||dt>.1) {
    throw TypeError('Invalid arcade state, command or timestep');
  }
  const bounded=command.map(clamp);
  const magnitude=Math.hypot(...bounded);
  const norm=bounded.map(v=>v/Math.max(1,magnitude));
  const alpha=1-Math.exp(-RESPONSE*dt);
  const velocity=state.velocity.map((v,i)=>v+(norm[i]*SPEED-v)*alpha);
  const position=state.position.map((p,i)=>p+velocity[i]*dt);
  if(position[1]<=GROUND){position[1]=GROUND;velocity[1]=Math.max(0,velocity[1]);}
  return {tick:state.tick+1,time:state.time+dt,position,velocity};
}
export function advance(state,command,ticks){
  if(!Number.isInteger(ticks)||ticks<0||ticks>36000) throw RangeError('Invalid tick count');
  let next=state;
  for(let i=0;i<ticks;i++)next=step(next,command);
  return next;
}
