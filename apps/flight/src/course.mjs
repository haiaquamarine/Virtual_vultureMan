// Synthetic plateau. The surrounding hills never enter the playable volume.
export const SEED=43127;
export const LIMIT=60, CEILING=40, RADIUS=4.5;
export const gates=Object.freeze([[0,6,22],[22,6,22],[22,6,0],[0,6,0]].map(p=>Object.freeze(p)));
export const home=Object.freeze([0,0,0]);
export const distance=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]);

export function constrain(position,velocity) {
  for (const i of [0,1,2]) {
    const lower=i===1?0:-LIMIT,upper=i===1?CEILING:LIMIT;
    if (position[i]<=lower) {
      position[i]=lower;
      velocity[i]=Math.max(0,velocity[i]);
    } else if (position[i]>=upper) {
      position[i]=upper;
      velocity[i]=Math.min(0,velocity[i]);
    }
  }
  if (position[1]===0) velocity.fill(0);
}
export function progress(gate,position) {
  if (gate<gates.length) return gate+Number(distance(position,gates[gate])<=RADIUS);
  if (gate===gates.length && position[1]===0 && distance(position,home)<=3.5) return gate+1;
  return gate;
}

export function navigation({gate,position,yaw}) {
  const [x,y,z]=position;
  if (y>=CEILING-.1) return 'Chạm trần 40 m · Hạ độ cao';
  if (Math.max(Math.abs(x),Math.abs(z))>=LIMIT-.1) return 'Biên sân tập · Quay về giữa sân';
  if (gate>gates.length) return 'Hoàn tất · Đã hạ cánh tại sân';
  const goal=gates[gate]??home;
  const angle=Math.atan2(goal[0]-x,goal[2]-z)-yaw;
  const arrow=['↑','↗','→','↘','↓','↙','←','↖'][(Math.round(angle*4/Math.PI)%8+8)%8];
  if (gate===gates.length && Math.hypot(x,z)<=3.5) return 'Đã qua 4 cổng · Hạ cánh tại đây';
  const label=gate<gates.length?'Cổng '+(gate+1)+'/4':'Về sân';
  return label+'  '+arrow+'  '+Math.round(Math.hypot(goal[0]-x,goal[2]-z))+' m · Cao '+goal[1]+' m';
}
