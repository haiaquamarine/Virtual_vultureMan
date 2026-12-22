import {createSession} from '../apps/flight/src/replay.mjs';

// Own the clock in the shell, detached from documents and GPU resources.
export function flightSession() {
  let input=null;
  const clock=createSession({
    read:()=>Array.from(input.read()),
    clear:()=>input?.clear()
  });
  function connect(port) {input=port;input.clear();clock.setSuspended(false);}
  function disconnect(port) {
    if(input!==port) return;
    input.clear();
    input=null;
    clock.setPaused(true);
    clock.setSuspended(true);
  }
  return {clock,connect,disconnect};
}
