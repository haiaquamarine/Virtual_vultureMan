// Only camera moves and staging. Joint transforms come from the pinned solver.
export const fps=24, frames=720, width=1280, height=540;
export const stills={hangar:67,knee:181,entry:268,rise:335,spread:430,cruise:491,
  valley:548,touchdown:671,fold:698};
const sat=t=>Math.min(1,Math.max(0,t));
const smooth=t=>sat(t)**2*(3-2*sat(t));
export function shot(frame){
  if(!Number.isInteger(frame)||frame<0||frame>=frames)throw RangeError('Frame 0–719');
  const t=frame/fps;
  const move=(a,b)=>sat((t-a)/(b-a));
  const cut=(id,a,b,from,to,start,end,lens,eye1,eye2,look1,look2,scene)=>{
    const u=move(a,b),w=.55*u+.45*smooth(u);
    const mix=(p,q)=>p.map((v,i)=>v+(q[i]-v)*w);
    return {id,t,scene,lens,from,to,fraction:move(start,end),eye:mix(eye1,eye2),look:mix(look1,look2)};
  };
  if(t<6)return cut('scale',0,6,'ground','boarding',4,9.8,39,
    [-9.2,2.15,15.2],[-3.55,3.15,14.25],[2.1,4,-.55],[0,3.94,-.3],'hangar');
  if(t<8.3)return cut('bearing',6,8.3,'ground','boarding',4,9.8,35,
    [3.1,.9,3.85],[2.36,.47,4.01],[.56,.97,1.48],[.6,.58,1.79],'hangar');
  if(t<12)return cut('door',8.3,12,'ground','boarding',4,9.8,42,
    [-1.26,2.56,6.36],[.96,2.41,6.01],[0,2.87,2.27],[0,2.83,2.24],'hangar');
  if(t<15)return cut('rise',12,15,'boarding','ground',12,15,41,
    [4.4,1.45,11.2],[6.4,3.25,13.1],[0,3.32,1],[0,3.82,-.3],'hangar');
  if(t<18)return cut('wings',15,18,'ground','spread',15,17.85,39,
    [4.1,4,14.73],[.35,4.39,16.32],[0,4.22,-.42],[0,4.46,0],'hangar');
  if(t<21.5)return cut('crossing',18,21.5,'vtol','cruise',18,20.2,43,
    [-9,12,13.8],[2.5,12,14.6],[0,6.5,0],[0,6.46,-.32],'alpine');
  if(t<25)return cut('pursuit',21.5,25,'cruise','vtol',23.2,25,39,
    [9.7,14.5,-12.8],[-3.75,11.9,-14.9],[0,6.52,-.9],[0,6.6,0],'alpine');
  if(t<28)return cut('landing',25,28,'vtol','spread',25,27.86,41,
    [-6,3.34,17.3],[-2.8,1.34,16.6],[0,6.98,0],[0,4.55,0],'night');
  return cut('fold',28,30,'spread','ground',28,29.85,40,
    [2.4,6.45,16.37],[6.42,4.84,12.6],[0,4.42,-.13],[0,3.9,-.81],'night');
}
