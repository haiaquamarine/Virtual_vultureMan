import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import {loadBaseline} from '../../apps/mechanical/tools/baseline.mjs';
import {registry} from '../../shared/parts.mjs';
import {worldBox} from '../../apps/mechanical/src/clearance.mjs';
import {compareBoxes} from '../../apps/mechanical/src/geometry.mjs';
import {surfaceDistance} from '../../apps/mechanical/src/surface.mjs';
import {createModel} from '../../apps/mechanical/src/model.mjs';
import {hatch} from '../../apps/mechanical/src/parameters.mjs';
import {assemble} from '../src/display.mjs';
import {access} from '../src/cabin.mjs';

const baseline=JSON.parse(readFileSync(new URL('../../docs/cinematic/baseline.json',import.meta.url)));
const round=n=>{assert.ok(Number.isFinite(n));return +n.toFixed(6);};
const data={asset:'vulture.mkiii',version:1,units:['m','s','rad'],poses:{},runs:[],edits:[]};
function build(){
  const rig=loadBaseline(),{T}=rig,parts=registry(rig);
  const rows=assemble(T,parts.groups,x=>x);
  const links=new Map();
  for(const r of rows){
    const mesh=new T.Mesh(r.geometry);
    mesh.matrixAutoUpdate=false;
    links.set(r.key,mesh);
  }
  function update(r){
    const mesh=links.get(r.key);
    if(r.space==='access'){
      if(!access(T,r.owner,mesh.matrix))return null;
    }else mesh.matrix.copy(r.owner.matrixWorld);
    mesh.matrix.multiply(r.local);
    mesh.matrixWorldNeedsUpdate=true;
    return mesh;
  }
  return {rig,T,parts,rows,links,update};
}
for(const [name,base] of Object.entries(baseline.poses)){
  const {rig,T,rows,update,parts}=build();
  rig.bake(name);rig.body.updateMatrixWorld(true);
  const box=new T.Box3(new T.Vector3(...base.full.min),new T.Vector3(...base.full.max));
  const d=data.poses[name]={before:base.full.size,spar:base.wingBoxSpan,frame:base.wingFrameSpan};
  const steps=[],counts=[0,0,0,0];
  for(const r of rows){
    if(r.flag==='platform'||r.flag==='power')continue;
    const m=update(r);
    if(!m)continue;
    const b=worldBox(m);
    if(r.key.includes('/step'))steps.push([b.max[1],b.max[2]].map(round));
    box.expandByPoint(new T.Vector3(...b.min));box.expandByPoint(new T.Vector3(...b.max));
    const n=(m.geometry.index?.count??m.geometry.attributes.position.count)/3;
    for(let i=r.level;i<4;i++)counts[i]+=n;
  }
  d.after=box.getSize(new T.Vector3()).toArray().map(round);
  d.triangles=counts.map(n=>n+baseline.totals.triangles);
  if(name==='boarding'){
    for(const m of [...parts.groups.get('cockpit.steps.l2.boarding-tread'),...parts.groups.get('body.waist.l2.door-sill')]){
      const {y,z}=new T.Vector3(0,.5,.5).applyMatrix4(m.matrixWorld);
      steps.push([round(y),round(z)]);
    }
    d.leadingEdgesYZ=steps.sort((a,b)=>a[0]-b[0]);
  }
}
const id='leg.right.ankle.l1.unnamed-cylinder-geometry';
const sill='body.waist.l2.door-sill',roof='body.waist.l2.cabin-roof';
const chains=[['spread','ground','boarding'],['vtol','cruise','falcon'],['falcon','mantle','dive']];
data.columns=['seconds','leftPinLug','rightPinLug','leftWebFrame','rightWebFrame','minKneeY','minFootY','hatchX','stepZ','hatchSill','innerOuter','outerTip','footX','footZ'];
for(const chain of chains)for(const path of [chain,[...chain].reverse()])for(const n of [8,16]){
  const {rig,T,parts,rows,update}=build();
  const get=id=>parts.groups.get(id);
  const samples=[],run={path,n,samples};
  data.runs.push(run);
  const checks=['left','right'].map(side=>{
    const ankle=id.replace('right',side);
    const pin=get(ankle).find(m=>m.geometry.parameters.radiusTop===.049);
    const piece=key=>rows.find(r=>r.key===ankle+'/'+key);
    return {pin,lug:piece('lug1'),web:piece('web'),frame:get('leg.'+side+'.ankle.l0.unnamed-buffer-geometry')};
  });
  const joints=['inner','outer','tip'].map(k=>rows.find(r=>r.key==='wing.right.'+k+'.l2.dorsal-plate/socket'));
  let t=0;
  for(let j=0;j<2;j++){
    let duration;
    for(let i=0;i<=n;i++){
      duration=rig.sample(path[j],path[j+1],i/n,i>0);
      if(i===0&&j)continue;
      rig.body.updateMatrixWorld(true);
      const distance=(a,b)=>surfaceDistance(T,a,b);
      const lower=group=>Math.min(...['left','right'].flatMap(s=>get('leg.'+s+'.'+group).map(m=>worldBox(m).min[1])));
      const leg=get('leg.right.foot.l2.foot-sole')[0].getWorldPosition(new T.Vector3());
      const hubs=joints.map(update);
      // AABB lower bound first. Only evaluate close hub pairs exactly.
      const gap=(a,b)=>{
        const g=compareBoxes(worldBox(a),worldBox(b)).boxGap;
        return g>.1?g:distance([a],[b]);
      };
      samples.push([t+duration*i/n,...checks.map(c=>distance([c.pin],[update(c.lug)])),
        ...checks.map(c=>distance([update(c.web)],c.frame)),lower('knee.l2.knee-pad'),lower('foot.l2.foot-sole'),
        parts.objects.get('cockpit.hatch').rotation.x,parts.objects.get('cockpit.steps').position.z,
        distance(get(hatch),get(sill)),gap(hubs[0],hubs[1]),gap(hubs[1],hubs[2]),leg.x,leg.z].map(round));
    }
    t+=duration;
  }
}
const {rig,T}=build(),model=createModel(rig);
for(const sign of [-1,0,1]){
  const changes=Object.fromEntries([hatch,sill,roof].map(id=>[id,{width:1+.2*sign,offsetZ:.1*sign}]));
  Object.assign(changes[hatch],{pivotY:.06*sign,angle:.3*sign});
  for(const [from,to] of [['ground','boarding'],['boarding','ground']]){
    const samples=[];
    for(let i=0;i<=32;i++){
      const duration=model.frame(changes,from,to,i/32,new Set(),i>0);
      const gap=id=>surfaceDistance(T,model.parts.get(hatch),model.parts.get(id));
      samples.push([duration*i/32,gap(sill),gap(roof)].map(round));
    }
    data.edits.push({sign,from,to,samples});
  }
}
model.dispose();
if(process.argv.includes('--check')){
  assert.deepEqual(data,JSON.parse(readFileSync(new URL('../../docs/mkiii/measures.json',import.meta.url))));
  console.log('8 poses, 12 scans, 6 hatch sweeps OK');
}else console.log(JSON.stringify(data).replaceAll('],[','],\n['));
