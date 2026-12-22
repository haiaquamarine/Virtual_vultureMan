import test from 'node:test';
import assert from 'node:assert/strict';
import { initialState,advance,step,DT } from '../src/flight-state.mjs';
import { createClock } from '../src/clock.mjs';
import { createInput,defaults } from '../src/input.mjs';
import { heading } from '../src/hud.mjs';

const climb=[0,1,0],forward=[0,0,1],land=[0,0,0,0,1],idle=[0,0,0];
const airborne=advance(initialState(),climb,90);
const cruise=advance(airborne,forward,120);

test('yaw rotates the local axes, diagonal speed stays bounded and heading wraps',()=>{
  const right=advance(airborne,[0,0,0,1],60);
  assert.equal(heading(right.yaw),'090°');
  const moving=advance(right,forward,90);
  assert.ok(moving.position[0]>5 && Math.abs(moving.position[2])<1e-9);
  const side=advance(right,[1,0,0],90);
  assert.ok(side.position[2]<-5 && Math.abs(side.position[0])<1e-9);
  assert.equal(heading(-Math.PI/2),'270°');
  assert.equal(heading(2*Math.PI-.0001),'000°');
  const diagonal=advance(right,[99,1,40,2],120);
  assert.ok(Math.hypot(...diagonal.velocity)<=5);
  assert.ok(Math.abs(Math.hypot(...diagonal.orientation)-1)<1e-12);
  assert.deepEqual(advance(initialState(),forward,60).position,[0,0,0]);
});

test('remapping swaps conflicting keys, preserves defaults and consumes landing once',()=>{
  const input=createInput();
  input.down('KeyW','forward');
  assert.ok(input.remap('up','KeyW'));
  assert.equal(input.lookup('KeyW'),'up');
  assert.equal(input.lookup('ArrowUp'),'forward');
  assert.deepEqual(input.read(),[0,0,0,0,0]);
  assert.equal(input.remap('up','Space'),false);
  assert.equal(input.remap('invalid','KeyB'),false);
  input.down('KeyL','land');
  assert.equal(input.read()[4],1);
  assert.equal(input.read()[4],0);
  input.restore();
  for(const [action,key] of Object.entries(defaults)) assert.equal(input.lookup(key),action);
});

test('hover, cruise hysteresis, assisted descent, go-around and full stop',()=>{
  assert.equal(airborne.mode,'hover');
  assert.equal(cruise.mode,'cruise');
  assert.equal(cruise.sweep,1);
  assert.equal(advance(cruise,idle,8).mode,'cruise');
  assert.equal(advance(cruise,idle,16).mode,'hover');
  assert.equal(advance(airborne,[1,0,0],90).mode,'hover');
  const low=advance(initialState(),climb,18);
  assert.equal(advance(low,forward,120).mode,'hover');
  const landing=step(cruise,land);
  assert.equal(landing.mode,'landing');
  assert.equal(step(landing,climb).mode,'hover');
  let s=landing;
  for (let i=0;i<500 && s.mode!=='ground';i++) {
    const next=step(s,idle);
    assert.ok(next.position[1]>=0 && next.position[1]<=s.position[1]);
    assert.ok(Math.abs(next.sweep-s.sweep)<=DT+1e-9);
    s=next;
  }
  assert.equal(s.mode,'ground');
  assert.equal(s.position[1],0);
  assert.deepEqual(s.velocity,idle);
  assert.equal(s.sweep,0);
  assert.equal(step(s,land).mode,'ground');
});

test('invalid yaw, quaternion, mode, blend, position and commands are rejected',()=>{
  for(const patch of [{yaw:NaN},{orientation:[0,0,1,0]},{mode:'bad'},{sweep:-.1},{position:[0,-1,0]}]) {
    assert.throws(()=>step({...airborne,...patch}));
  }
  for(const cmd of [[0,0,0,Infinity],[0,0,0,0,NaN],Array(5),[],null]) assert.throws(()=>step(airborne,cmd));
});

test('same 600 ticks at 30/60/120 Hz cover all modes, yaw and interpolated rotation',()=>{
  const command=i=>i<90?climb:i<130?[0,0,0,1]:i<270?forward:i===270?land:idle;
  let expected;
  for (const rate of [30,60,120]) {
    const c=createClock(command),trace=[],seen=new Set();
    for(let i=0;i<=rate*10;i++) {
      const t=i*1000/rate;
      c.advance(t);
      const sample=c.sample(t);
      assert.ok(Math.abs(Math.hypot(...sample.orientation)-1)<1e-10);
      seen.add(c.state.mode);
      if (i%(rate/30)===0) trace.push(c.state);
    }
    assert.equal(c.state.tick,600);
    assert.equal(c.state.mode,'ground');
    assert.equal(seen.size,4);
    if (expected) assert.deepEqual(trace,expected);
    expected=trace;
  }
});
