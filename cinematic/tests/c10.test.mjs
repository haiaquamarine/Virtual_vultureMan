import test from 'node:test';
import assert from 'node:assert/strict';
import {shot, fps, frames, width, height, stills} from '../delivery/timeline.mjs';
import {score, rate} from '../delivery/sound.mjs';

test('C10 • 30 seconds and nine continuous shot ranges with finite camera transforms',()=>{
  assert.deepEqual([fps,frames,width,height],[24,720,1280,540]);
  const cuts=[];
  for(let i=0;i<frames;i++){
    const s=shot(i);
    assert.equal(s.t,i/24);
    if(s.id!==cuts.at(-1)?.[1])cuts.push([i,s.id]);
    assert.ok(s.fraction>=0&&s.fraction<=1);
    assert.ok([...s.eye,...s.look,s.lens].every(Number.isFinite));
    assert.ok(s.lens>0&&s.lens<90&&Math.hypot(...s.eye.map((v,j)=>v-s.look[j]))>1);
    assert.equal(s.scene,i<432?'hangar':i<600?'alpine':'night');
  }
  assert.deepEqual(cuts,[[0,'scale'],[144,'bearing'],[200,'door'],[288,'rise'],[360,'wings'],
    [432,'crossing'],[516,'pursuit'],[600,'landing'],[672,'fold']]);
  for(const v of [-1,2.3,720,NaN,'2'])assert.throws(()=>shot(v),RangeError);
});

test('C10 • contact, boarding, cruise and folding plates sample the intended poses',()=>{
  assert.equal(new Set(Object.values(stills)).size,9);
  for(const key of ['entry','spread','cruise','touchdown'])assert.equal(shot(stills[key]).fraction,1);
  const fold=shot(stills.fold);
  assert.equal(fold.from,'spread');
  assert.equal(fold.to,'ground');
  assert.ok(fold.fraction>0&&fold.fraction<1);
  assert.deepEqual(shot(67),shot(stills.hangar));
});

test('C10 • seeded stereo mix has exact length, fades, dynamics and headroom',()=>{
  const audio=score();
  assert.equal(audio.length,30*rate*4);
  assert.equal(audio.readInt32LE(0),0);
  assert.equal(audio.readInt32LE(audio.length-4),0);
  assert.ok(audio.equals(score()));
  let peak=0,stereo=false;
  for(let j=0;j<audio.length;j+=4){
    const l=audio.readInt16LE(j),r=audio.readInt16LE(j+2);
    peak=Math.max(peak,Math.abs(l),Math.abs(r));
    stereo ||= l!==r;
  }
  assert.ok(stereo&&peak>12000&&peak<32000);
});
