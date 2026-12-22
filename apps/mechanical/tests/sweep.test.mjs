import test from 'node:test';
import assert from 'node:assert/strict';
import {loadBaseline,three as T} from '../tools/baseline.mjs';
import {createModel} from '../src/model.mjs';
import {surfaceDistance} from '../src/surface.mjs';
import {measure,sweep} from '../src/sweep.mjs';
import {hatch} from '../src/parameters.mjs';

const near=(actual,expected)=>assert.ok(Math.abs(actual-expected)<1e-6,actual+' vs '+expected);
const distance=(a,b)=>surfaceDistance(T,[a],[b]);
const box=(...size)=>new T.Mesh(new T.BoxGeometry(...size));

test('narrow phase rejects overlapping AABBs of parallel rods and measures the gap',()=>{
  const a=box(4,.2,.2),b=a.clone();
  a.rotation.z=b.rotation.z=Math.PI/4;
  b.position.set(-.35,.35,0);
  const model={T,parts:new Map([['a',[a]],['b',[b]]])};
  const hit=measure(model,'a','b');
  assert.equal(hit.relation,'overlap-candidate');
  assert.equal(hit.status,'separated');
  near(hit.gap,Math.hypot(.35,.35)-.2);
  assert.throws(()=>measure(model,'a','a'));
});

test('surface distance handles nesting, separation, face contact, overlap and scales',()=>{
  const a=box(2,2,2),b=box(1,1,1);
  near(distance(a,b),.5);
  b.position.x=1.5;
  near(distance(a,b),0);
  b.position.x=1.4;
  near(distance(a,b),0);
  b.position.x=3;
  b.scale.x=2;
  near(distance(a,b),1);
  near(surfaceDistance(T,[a,b],[box(6,6,6)]),0);
});

test('piercing, coplanar crossing and closest interior edges',()=>{
  function triangle(...numbers) {
    const g=new T.BufferGeometry();
    g.setAttribute('position',new T.Float32BufferAttribute(numbers,3));
    return new T.Mesh(g);
  }
  const a=triangle(-2,0,0,2,0,0,0,3,0);
  near(distance(a,triangle(0,1,-1,0,1,1,0,2,1)),0);
  const b=triangle(0,-2,0,0,2,0,.2,-2,0);
  near(distance(a,b),0);
  b.position.z=1;
  near(distance(a,b),1);
  near(distance(a,triangle(0,-1,1,0,1,1,0,0,3)),1);
});

test('sampling uses the viewer clock, restores applied pose/layers and is repeatable',()=>{
  const m=createModel(loadBaseline()),changes={[hatch]:{width:1.05}},hidden=new Set(['L2']);
  const spec={a:hatch,b:'body.waist.l2.door-sill',route:['spread','ground','boarding'],steps:4};
  m.update(changes,'ground',hidden);
  const mesh=m.parts.get(hatch)[0],before=mesh.matrixWorld.toArray();
  const r=sweep(m,changes,spec,hidden);
  assert.equal(r.samples.length,9);
  assert.equal(r.samples.at(-1).time,3);
  assert.equal(r.continuous,false);
  assert.equal(r.segments[0].interval,.375);
  assert.ok(r.samples.at(-1).gap>.8);
  assert.equal(m.pose,'ground');
  assert.equal(mesh.visible,false);
  assert.deepEqual(mesh.matrixWorld.toArray(),before);
  assert.deepEqual(sweep(m,changes,spec,hidden),r);
  for(const bad of [{steps:1},{steps:3.5},{route:['ground','ground']},{a:spec.b}])
    assert.throws(()=>sweep(m,changes,{...spec,...bad},hidden));
  assert.equal(m.pose,'ground');
  m.dispose();
});
