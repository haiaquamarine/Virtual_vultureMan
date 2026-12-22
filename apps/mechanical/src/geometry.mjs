// Axis-aligned world-space boxes of abstract components, not mesh collision.
const finite3=a=>Array.isArray(a)&&a.length===3&&[...a].every(Number.isFinite);
export function validateBox(b){
  if(!b||!finite3(b.min)||!finite3(b.max)||b.min.some((x,i)=>x>=b.max[i]))throw TypeError('Expected nondegenerate finite AABB');
  return true;
}
export function fromCenterSize(center,size){
  if(!finite3(center)||!finite3(size)||size.some(s=>s<=0))throw TypeError('Expected finite center and positive XYZ size');
  const box={min:center.map((v,i)=>v-size[i]/2),max:center.map((v,i)=>v+size[i]/2)};
  validateBox(box);return box;
}
export function compareBoxes(a,b,tolerance=1e-6){
  validateBox(a);validateBox(b);
  if(!Number.isFinite(tolerance)||tolerance<0)throw TypeError('Invalid tolerance');
  const overlap=a.max.map((v,i)=>Math.min(v,b.max[i])-Math.max(a.min[i],b.min[i]));
  const gap=overlap.map(n=>Math.max(0,-n));
  const relation=overlap.some(n=>n<-tolerance)?'separated':overlap.every(n=>n>tolerance)?'overlap-candidate':'touching-within-tolerance';
  return {relation,overlap,boxGap:Math.hypot(...gap),unit:'m'};
}
