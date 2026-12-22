import {snapshot,diff} from './parameters.mjs';

export function createHistory() {
  const back=[],forward=[];
  let current=snapshot(),draft=current;
  const dirty=()=>diff(current,draft).length>0;
  function change(value) {
    draft=snapshot(value);
  }
  function apply() {
    if (!dirty()) return;
    back.push(current);
    if (back.length>50) back.shift();
    current=draft;
    forward.length=0;
  }
  function move(from,to) {
    if (dirty()) throw Error('Áp dụng hoặc bỏ bản xem trước.');
    if (!from.length) return;
    to.push(current);
    current=draft=from.pop();
  }
  return {
    get current(){return current;},get draft(){return draft;},
    get dirty(){return dirty();},
    get canUndo(){return !!back.length&&!dirty();},get canRedo(){return !!forward.length&&!dirty();},
    change,apply,cancel(){draft=current;},reset(){change({});apply();},
    undo(){move(back,forward);},redo(){move(forward,back);}
  };
}
