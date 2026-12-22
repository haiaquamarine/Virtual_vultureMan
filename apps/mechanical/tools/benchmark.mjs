// Warm, serial Node measurements. Exclude file loading, rendering and downloads.
import {cpus,arch,platform} from 'node:os';
import {loadBaseline} from './baseline.mjs';
import {createModel} from '../src/model.mjs';
import {collectBoxes,inspect} from '../src/clearance.mjs';
import {hatch} from '../src/parameters.mjs';
import {sweep} from '../src/sweep.mjs';
import {assembly,project} from '../src/report.mjs';

const model=createModel(loadBaseline());
const p=project({}, {}, 'spread',new Set(),{axis:'x',offset:0});
const options={a:hatch,b:'body.waist.l2.door-sill',route:['spread','ground','boarding'],steps:8};
const results=[];
for (const [task,runs,fn] of [
  ['world boxes',21,()=>collectBoxes(model.parts).length],
  ['M3 pairs',11,()=>inspect(model).issues.length],
  ['M4 samples',5,()=>sweep(model,{},options).samples.length],
  ['M5 report groups',11,()=>assembly(model,p).parts.length]
]) {
  const count=fn(),times=[];
  for(let i=0;i<runs;i++) {
    const before=performance.now();
    const next=fn();
    times.push(performance.now()-before);
    if (count!==next) throw Error('Inconsistent '+task);
  }
  times.sort((a,b)=>a-b);
  results.push({task,count,runs,medianMs:+times[runs>>1].toFixed(2),maxMs:+times.at(-1).toFixed(2)});
}
console.log(JSON.stringify({node:process.version,platform:platform(),arch:arch(),cpu:cpus()[0].model,results},null,2));
model.dispose();
