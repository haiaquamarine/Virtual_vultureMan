import {moduleFrom,once} from '../../../shared/rig.mjs';

// Compile only pinned I0 entry points. All logic modules remain normal imports.
// Fail on source drift rather than silently mounting an unconnected application.
export const apps={explore:'explorer',design:'mechanical',simulate:'flight'};
export const pins={
  explorer:{
    'index.html':'c9584a443119e901e1697e422b2b4469e41a38a9a234cb038a743745c83f172a',
    'src/app.mjs':'f55be8ffbddf463380f037d008e91e5cbc41d7e59499c154e89729f333cc7f34',
    'src/study.mjs':'ef005080e049201a96c083ed8fb8965d170975c7f05268f2dc4deb7fec80c7e5'
  },
  mechanical:{
    'index.html':'0b5eeddd6d39ffcb914c00719dc68a8ec1a2149475117a62344517c4ff68b75a',
    'src/app.mjs':'60f55b351d790af7f153f0a2d0d0ff1568ad4e9ddef99210c21df527fbbf0745',
    'src/history.mjs':'22cca47650e98a9ba8c91194b06489072e73aee3b76c61172d80d541c07dbec6',
    'src/workbench.mjs':'fcd07e348ea6a75385a7c341763f58bb4729ad82d98824405efd37a238632018'
  },
  flight:{
    'index.html':'1a34fe0f477c464c5d63debc1aa775db71286bf3534e85d6af5e3b9f1edef240',
    'src/app.mjs':'3c4acb44304be513591881ca97d3cd090548ed67fa0c1f243e44cd821a436078'
  }
};
export async function verify(text,hash) {
  text=text.replaceAll('\r\n','\n');
  const digest=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(text));
  if(Array.from(new Uint8Array(digest),v=>v.toString(16).padStart(2,'0')).join('')!==hash)
    throw Error('Mã ứng dụng đã khác I0. Hãy kiểm tra điểm nối.');
  return text;
}
export async function loadSources(mode) {
  const app=apps[mode],base=new URL('../../'+app+'/',import.meta.url);
  const files=await Promise.all(Object.entries(pins[app]).map(async([path,hash])=>{
    const r=await fetch(new URL(path,base));
    if(!r.ok) throw Error('Không tải được '+app+'/'+path);
    return [path,await verify(await r.text(),hash)];
  }));
  return {base,files:Object.fromEntries(files)};
}
export function transform(mode,files) {
  let code=files['src/app.mjs'];
  const replace=(marker,value)=>{code=once(code,marker,value);};
  if(mode==='explore') {
    // Keep the suite journal in this project, separate from the standalone storage key.
    const study=once(files['src/study.mjs'].replace('function setupStudy({','function setupStudy(port,{'),'let journal=readJournal()',`const localStorage={
      getItem:()=>JSON.stringify(port.w.explorer),
      setItem:(_,text)=>{Object.assign(port.w.explorer,JSON.parse(text));port.changed();}
    };let journal=readJournal()`);
    replace("import { setupStudy } from './study.mjs';",study);
    replace('study=setupStudy({','study=setupStudy(port,{');
    replace('function start(rig) {','export function mount(port) { const {rig}=port;');
    replace('selection.select(id);','selection.select(id); port.select(id,fromCanvas?port.hit:null);');
    replace('if (!measureMode) choose(hit?.id??null,true);',
      'if (!measureMode) {port.hit=port.parts.byMesh.get(hit?.object);choose(hit?.id??null,true);}');
    replace("choose('wing.right.outer.l2');\n  rig.frame();",`choose(port.w.explorer.selection);
    rig.frame();
    return {selection,choose,restoreSection,tab,assembly,
      section:()=>cut.plane?{axis,offset:$('position').valueAsNumber,reverse}:null};`);
    code=code.slice(0,code.indexOf('openViewer().then(start)'));
  } else if(mode==='design') {
    // Round-trip history in memory only. Project files never contain the undo stack.
    let history=once(files['src/history.mjs'].replace('snapshot,diff','snapshot'),'export function createHistory()','function createHistory(port)');
    history=once(history,'const dirty=()',`const saved=port.saved.history;
    current=snapshot(port.w.studio.design.changes);draft=saved?snapshot(saved.draft):current;
    if(saved){back.push(...saved.back.map(snapshot));forward.push(...saved.forward.map(snapshot));}
    const dirty=()`);
    history=once(history,'get current()', 'state:()=>({draft,back,forward}),get current()');
    replace("import {createHistory} from './history.mjs';",history);
    replace('history=createHistory()','history=createHistory(port)');
    replace("import {workbench} from './workbench.mjs';",'const workbench=globalThis.suiteBench;');
    replace("async function start() {\n  const rig=await loadViewer($('stage'));",
      'export function mount(port) {const {rig}=port;');
    replace('extra.update(mode);','extra.update(mode);port.applied(history.current,history.dirty,bad);');
    replace('  choose(hatch);',`  const initial=port.w.studio;
    extra.init(initial);
    pose.value=initial.pose;
    for(const b of $('layers').children) if(initial.hidden.includes(b.textContent)) {
      hidden.add(b.textContent); b.setAttribute('aria-pressed','false');
    }
    model.update(history.draft,pose.value,hidden);
    choose(port.w.part);
    if(port.saved.tab) tab(port.saved.tab);
    view.fit();`);
    replace("window.addEventListener('pagehide',e=>{if(!e.persisted) view.dispose();});",
      'return {history,view,extra,choose,get id(){return selected;},get tab(){return mode;},get invalid(){return invalid.size>0;}};');
    code=code.slice(0,code.indexOf('start().catch'));
  } else {
    replace("async function start() {\n  const rig=await loadViewer(stage);",'export function mount(port) {const {rig}=port;');
    replace('const clock=createSession(input);','const clock=port.connect(input);');
    replace('  requestAnimationFrame(frame);\n}',`  requestAnimationFrame(frame);
    camera.value=port.saved.camera??(clock.preview?'cinematic':'orbit');
    select();sync();onChange();
    return {input,clock,sync,stop(){stopped=true;clearInterval(timer);input.clear();}};
    }`);
    code=code.slice(0,code.indexOf('start().catch'));
  }
  return code;
}
export async function entry(mode,{base,files}) {
  const resolve=code=>code.replace(/from (['"])\.\//g,(_,q)=>'from '+q+base.href+'src/');
  if(mode==='design') {
    const source=once(files['src/workbench.mjs'],'return {update,invalidate};',
      `return {update,invalidate,init(p){reference=p.reference.changes;setCut(p.section);},
      state(){return project(history.current,reference,$('pose').value,hidden,section());}};`);
    globalThis.suiteBench=(await moduleFrom(resolve(source))).workbench;
  }
  return moduleFrom(resolve(transform(mode,files)));
}
