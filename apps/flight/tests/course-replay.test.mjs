import test from 'node:test';
import assert from 'node:assert/strict';
import { initialState,advance,step } from '../src/flight-state.mjs';
import { LIMIT,CEILING,progress,gates } from '../src/course.mjs';
import { createInput } from '../src/input.mjs';
import { createControllers } from '../src/controllers.mjs';
import { createSession,parseReplay,demoReplay,MAX_TICKS,MAX_BYTES } from '../src/replay.mjs';

test('horizontal edges and ceiling stop outward velocity, inward flight stays possible',()=>{
  const top=advance(initialState(),[0,1,0],660);
  assert.equal(top.position[1],CEILING);
  assert.equal(top.velocity[1],0);
  for(const axis of [0,2]) for(const sign of [-1,1]) {
    const cmd=[0,0,0];
    cmd[axis]=sign;
    const edge=advance(top,cmd,820);
    assert.equal(edge.position[axis],sign*LIMIT);
    assert.equal(edge.velocity[axis],0);
    cmd[axis]*=-1;
    assert.ok(Math.abs(step(edge,cmd).position[axis])<LIMIT);
    assert.equal(advance(edge,[0,-1,0],650).position[1],0);
  }
});

test('route requires altitude, order and landing at home',()=>{
  assert.equal(progress(0,gates[1]),0);
  assert.equal(progress(0,[0,0,22]),0);
  assert.equal(progress(0,gates[0]),1);
  assert.equal(progress(1,gates[0]),1);
  assert.equal(progress(4,[0,.01,0]),4);
  assert.equal(progress(4,[8,0,0]),4);
  assert.equal(progress(4,[0,0,0]),5);
});

test('demo finishes all gates, identical stats and exact final tick at 30/60/120 Hz',()=>{
  let expected;
  for (const hz of [30,60,120]) {
    const clock=createSession(createInput());
    const data=demoReplay();
    clock.play(JSON.stringify(data));
    for(let i=0;i<=hz*28;i++) clock.advance(i*1000/hz);
    assert.ok(clock.ended&&clock.paused);
    assert.equal(clock.state.tick,data.ticks);
    assert.equal(clock.state.gate,5);
    assert.equal(clock.state.mode,'ground');
    assert.ok(Math.abs(clock.state.path-100)<.2);
    assert.ok(Math.abs(clock.state.highest-6)<1e-9);
    if (expected) assert.deepEqual(clock.state,expected);
    expected=clock.state;
    clock.setPaused(false);
    assert.equal(clock.state.tick,0);
    assert.equal(clock.paused,false);
  }
});

test('recording round-trip, no pilot override or lost progress on return',()=>{
  const input=createInput(),c=createSession(input);
  input.down('Up','up');
  c.advance(0);
  for(let i=1;i<=22;i++) c.advance(i*100);
  input.clear();
  input.down('W','forward');
  c.advance(2300);
  c.advance(2350);
  const saved=c.save(),before=c.state;
  assert.equal(parseReplay(saved).events.length,2);
  assert.throws(()=>c.play('{}'));
  assert.equal(c.state,before);
  c.play(saved);
  input.down('left','turnLeft');
  for(let i=0;i<30;i++) c.advance(100*i);
  assert.deepEqual(c.state,before);
  assert.equal(c.save(),saved);
  c.exit();
  assert.equal(c.state,before);
  assert.ok(c.paused);
  c.reset();
  assert.deepEqual(c.state,initialState());
  assert.equal(c.recorded,0);
});

test('strict replay import rejects unsupported or malformed data before playback',()=>{
  const valid=demoReplay();
  for(const change of [{version:1},{seed:3},{ticks:0},{ticks:MAX_TICKS+1},{unknown:true},
    {events:[]},{events:[[1,0,0,0,0,0]]},{events:[[0,0,0,0,0,.1]]},
    {events:[[0,0,0,0,0,0],[0,1,0,0,0,0]]},{events:[[0,1,1,2,0,0]]},
    {events:[[0,null,0,0,0,0]]},{events:[[0,0,0,0]]},{events:[[0,0,0,0,0,0],[valid.ticks,1,0,0,0,0]]}]) {
    assert.throws(()=>parseReplay(JSON.stringify({...valid,...change})));
  }
  assert.throws(()=>parseReplay(' '.repeat(MAX_BYTES+1)));
  assert.throws(()=>parseReplay('{'));
});

test('gamepad deadzone, neutral rearm, single landing edge and disconnect',()=>{
  let pad={index:0,mapping:'standard',axes:[1,0,0,0],buttons:[{pressed:false}]};
  const controls=createControllers(()=>pad);
  const idle=[0,0,0,0,0];
  assert.deepEqual(controls.read(),idle);
  pad.axes[0]=.1;
  assert.deepEqual(controls.read(),idle);
  pad.axes=[1,-1,-1,-1];
  pad.buttons[0].pressed=true;
  assert.deepEqual(controls.read(),[1,1,1,-1,1]);
  assert.deepEqual(controls.read(),[1,1,1,-1,0]);
  controls.clear();
  assert.deepEqual(controls.read(),idle);
  pad=null;
  assert.deepEqual(controls.read(),idle);
  assert.equal(controls.connected,false);
});

test('only complete and unique stored key bindings survive reload',()=>{
  let raw;
  const storage={setItem(k,data){raw=data;},getItem(){return raw;}};
  const fresh=()=>createInput(undefined,storage);
  fresh().remap('up','KeyI');
  assert.equal(fresh().lookup('KeyI'),'up');
  raw=JSON.stringify({...JSON.parse(raw),up:'KeyD'});
  assert.equal(fresh().lookup('ArrowUp'),'up');
  raw='{';
  assert.equal(fresh().lookup('ArrowUp'),'up');
  const privateMode=createInput(undefined,{setItem(){throw Error();}});
  privateMode.remap('up','KeyI');
  assert.equal(privateMode.lookup('KeyI'),'up');
  assert.equal(privateMode.persistent,false);
});

test('ten-minute cap keeps the first interval and does not stop live simulation',()=>{
  const c=createSession(createInput());
  for(let i=0;i<=MAX_TICKS/6+2;i++) c.advance(i*100);
  assert.ok(c.state.tick>MAX_TICKS);
  const data=parseReplay(c.save());
  assert.equal(data.ticks,MAX_TICKS);
  assert.equal(data.events.length,1);
});

test('pausing and hiding playback do not advance the event stream or cause catch-up',()=>{
  const c=createSession(createInput());
  c.play(JSON.stringify(demoReplay()));
  c.advance(0);
  c.advance(100);
  const before=c.state;
  c.setSuspended(true);
  c.advance(5100);
  c.setSuspended(false);
  c.advance(5200);
  c.setPaused(true);
  c.advance(8000);
  c.setPaused(false);
  c.advance(8100);
  assert.equal(c.state,before);
  c.advance(8117);
  assert.deepEqual(c.state,step(before,[0,1,0]));
});
