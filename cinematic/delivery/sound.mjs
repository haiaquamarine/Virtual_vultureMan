// 30 s original stereo Foley. Deterministic noise, resonant metal, servo motors and wind.
import {fps,frames} from './timeline.mjs';
export const rate=48000;

export function score(){
  const count=rate*frames/fps,pcm=Buffer.alloc(4*count);
  const tau=2*Math.PI;
  const clamp=x=>Math.min(1,Math.max(x,0));
  const ease=x=>{x=clamp(x);return x*x*(3-2*x);};
  const hit=[0.52,4.08,7.61,8.46,9.77,12.12,12.7,14.94,15.25,17.8,27.8,29.41];
  let seed=103,air=0,rumble=0,whine=0,fan=0;
  const noise=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/2147483648)-1;
  const echo=[new Float32Array(9037),new Float32Array(11813)];
  for(let i=0;i<count;i++){
    const t=i/rate,w=t*tau;
    const gate=(a,b,d)=>ease((t-a)/d)*ease((b-t)/d);
    const fade=gate(0,30,.58),flight=gate(16.7,28.22,2.1);
    const sweep=gate(4,7.84,.75)+gate(8.3,9.88,.25)+gate(12,15,.52)+
      gate(15.05,17.95,.61)+gate(28,29.65,.29);
    const gust=gate(18,25,1.6)*(.77+.21*Math.sin(w*.58));
    const wind=noise();
    air+=.18*(wind-air);rumble+=.009*(air-rumble);
    whine+=tau/rate*(109+45*sweep+29*flight+5*Math.sin(w*.61));
    fan+=tau/rate*(37+19*flight+3.5*gust);
    const pulse=.6+.4*Math.sin(.26*w);
    const motor=(.022+sweep*.056)*Math.sin(whine)+sweep*(.026*Math.sin(whine*2)+.017*Math.sin(whine*5));
    const drone=.099*Math.sin(w*55)+.048*pulse*Math.sin(w*82.41)+.024*Math.sin(w*110.1);
    const jet=flight*(.146*Math.sin(fan)+.052*Math.sin(2*fan)+.019*Math.sin(7*fan));
    let thump=0;
    for(const at of hit){
      const u=t-at;
      if(u<0||u>1.3)continue;
      const weight=at===7.61||at===27.8?1.35:.6;
      thump+=weight*(.32*Math.exp(-7*u)*Math.sin(tau*(51*u+.95*(1-Math.exp(-55*u))))+
        .087*Math.exp(-15*u)*Math.sin(tau*273*u)+.19*Math.exp(-42*u)*wind);
    }
    const bass=drone+jet+motor+thump+rumble*(.52+2.52*flight);
    for(let ch=0;ch<2;ch++){
      const pan=1+(ch?1:-1)*Math.sin(.23*w)*.19;
      const room=echo[ch],j=i%room.length;
      const dry=bass+air*(.043+.21*sweep+.58*gust)*pan+.014*flight*noise();
      const signal=dry+.29*room[j];
      room[j]=dry+.42*room[j];
      pcm.writeInt16LE(Math.round(27900*fade*Math.tanh(signal*1.14)),4*i+2*ch);
    }
  }
  return pcm;
}
