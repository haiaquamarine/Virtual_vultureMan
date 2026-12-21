import test from 'node:test';
import assert from 'node:assert/strict';
import {initialState,step,advance,DT} from '../src/flight-state.mjs';
test('rest and deterministic replay',()=>{
 const a=initialState();assert.deepEqual(step(a).position,[0,0,0]);
 assert.deepEqual(advance(a,[1,1,0],120),advance(initialState(),[1,1,0],120));
 assert.deepEqual(a,initialState());
});
test('positive vertical moves up and descent stops at ground',()=>{
 const up=advance(initialState(),[0,1,0],60);assert.ok(up.position[1]>0);
 const down=advance(up,[0,-1,0],300);assert.equal(down.position[1],0);assert.equal(down.velocity[1],0);
});
test('input saturation and normalized diagonal',()=>{
 const a=advance(initialState(),[200,0,200],120);
 const b=advance(initialState(),[1,0,1],120);
 assert.deepEqual(a,b);assert.ok(Math.hypot(...a.velocity)<=5);
});
test('reject invalid state/command/time',()=>{
 assert.throws(()=>step(initialState(),[NaN,0,0]));
 assert.throws(()=>step(initialState(),[0,0,0],.2));
 assert.throws(()=>advance(initialState(),[0,0,0],-1));
 assert.equal(step(initialState(),[0,0,0],DT).tick,1);
});
