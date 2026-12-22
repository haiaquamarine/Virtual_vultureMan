import test from 'node:test';
import assert from 'node:assert/strict';
import { createClock, MAX_STEPS } from '../src/clock.mjs';
import { createInput } from '../src/input.mjs';
import { initialState, step, advance, DT } from '../src/flight-state.mjs';

test('30/60/120 Hz produce identical state for a tick-indexed command sequence',()=>{
  const command=tick=>tick<97?[0,1,0]:tick<206?[1,0,1]:tick<350?[-1,-1,0]:[0,0,0];
  let expected=initialState();
  for (let i=0;i<600;i++) expected=step(expected,command(i));
  for (const hz of [30,60,120]) {
    const clock=createClock(command);
    for (let i=0;i<=hz*10;i++) {
      const now=i*1000/hz;
      clock.advance(now);
      const before=clock.state;
      clock.sample(now);clock.sample(now+1);
      assert.equal(clock.state,before);
    }
    assert.deepEqual(clock.state,expected);
  }
});

test('fixed steps are bounded and long stalls leave no catch-up debt',()=>{
  const c=createClock(()=>[1,0,0]);
  c.advance(0);
  assert.equal(c.advance(5000),MAX_STEPS);
  assert.equal(c.advance(5000),0);
  assert.equal(c.advance(4900),0);
  assert.equal(c.advance(5000+DT*1000),1);
  assert.deepEqual(c.state,advance(initialState(),[1,0,0],MAX_STEPS+1));
  assert.throws(()=>c.advance(NaN));
  assert.throws(()=>c.sample(NaN));
});

test('interpolation is read-only, bounded and never integrates another step',()=>{
  const c=createClock(()=>[0,1,0]);
  c.advance(0);c.advance(25);
  const state=c.state;
  assert.equal(state.tick,1);
  assert.ok(Math.abs(c.sample(25).position[1]-state.position[1]*.5)<1e-12);
  assert.equal(c.sample(1000).position[1],state.position[1]);
  c.sample(25).position[0]=100;
  assert.equal(c.state.position[0],0);
  assert.throws(()=>{state.velocity[1]=99;});
  assert.throws(()=>{state.orientation[3]=0;});
  assert.throws(()=>step({...state,version:1}));
  assert.throws(()=>step(state,Array(3)));
});

test('pause, hidden tab for 5 s, focus return and reset discard fractional ticks',()=>{
  const input=createInput(),c=createClock(input.read);
  input.down('key','up');
  c.advance(0);c.advance(30);
  const before=c.state;
  input.clear();c.setSuspended(true);
  c.advance(2000);c.setSuspended(false);c.advance(5030);
  assert.equal(c.state,before);
  assert.equal(c.advance(5040),0);
  c.setPaused(true);c.setSuspended(true);c.setSuspended(false);
  c.advance(10000);
  assert.equal(c.state,before);
  c.setPaused(false);c.advance(10001);c.advance(10018);
  assert.deepEqual(c.state,step(before));
  c.setPaused(true);c.reset();
  assert.deepEqual(c.state,initialState());
  assert.equal(c.paused,false);
  assert.equal(c.advance(20000),0);
  assert.deepEqual(c.sample(20000).position,[0,0,0]);
});

test('keyboard and multiple pointer sources release independently',()=>{
  const input=createInput();
  input.down('KeyD','right');input.down(12,'right');input.down(18,'up');input.down(21,'forward');
  assert.deepEqual(input.read(),[1,1,1,0,0]);
  input.up('KeyD');
  assert.deepEqual(input.read(),[1,1,1,0,0]);
  input.down('KeyA','left');input.down('ArrowDown','down');
  assert.deepEqual(input.read(),[0,0,1,0,0]);
  input.up(12);input.up(21);
  assert.deepEqual(input.read(),[-1,0,0,0,0]);
  input.clear();
  assert.deepEqual(input.read(),[0,0,0,0,0]);
});
