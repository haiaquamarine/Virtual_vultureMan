import {surfaceDistance,epsilon} from './surface.mjs';
import {snapshot,poses,serialize} from './parameters.mjs';
import {compareBoxes} from './geometry.mjs';
import {worldBox} from './clearance.mjs';

function groupBox(meshes) {
  const boxes=meshes.map(worldBox);
  const extrema=(name,fn)=>[0,1,2].map(k=>fn(...boxes.map(b=>b[name][k])));
  return {min:extrema('min',Math.min),max:extrema('max',Math.max)};
}

export function measure(model,a,b) {
  const left=model.parts.get(a),right=model.parts.get(b);
  if (!left||!right||a===b) throw Error('Hãy chọn hai nhóm khác nhau.');
  const relation=compareBoxes(groupBox(left),groupBox(right)).relation;
  const gap=surfaceDistance(model.T,left,right);
  return {relation,gap,status:gap<=epsilon?'within-tolerance':'separated'};
}

export function sweep(model,changes,{a,b,route,steps},hidden=new Set()) {
  const pose=model.pose,values=snapshot(changes);
  if (!pose||!Number.isInteger(steps)||steps<2||steps>30||!Array.isArray(route)||
      route.length<2||route.length>3||route.some((p,i)=>!Object.hasOwn(poses,p)||p===route[i-1]))
    throw Error('Chuỗi tư thế hoặc số khoảng không hợp lệ.');
  const samples=[],segments=[];
  let offset=0;
  try {
    for(let i=1;i<route.length;i++) {
      const from=route[i-1],to=route[i];
      let duration;
      const first=i===1?0:1;
      for(let j=first;j<=steps;j++) {
        const fraction=j/steps;
        duration=model.frame(values,from,to,fraction,hidden,j>first);
        samples.push({from,to,fraction,time:offset+fraction*duration,...measure(model,a,b)});
      }
      segments.push({from,to,duration,interval:duration/steps});
      offset+=duration;
    }
  } finally {
    model.update(values,pose,hidden);
  }
  const minimum=samples.reduce((best,row)=>row.gap<best.gap?row:best);
  return {a,b,route:[...route],steps,segments,samples,minimum,epsilon,
    method:'sampled world triangle surface distance',continuous:false,includesHidden:true,
    design:JSON.parse(serialize(values))};
}
