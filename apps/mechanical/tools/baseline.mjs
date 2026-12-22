// Node-only inspection fixture. Only execute the reviewed, pinned viewer.
// No code is written to the HTML. The scene graph, geometry, poses and camera
// calculations run the original start(T) with a minimal non-rendering host.
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { gunzipSync } from 'node:zlib';
import { compileFunction } from 'node:vm';
import { source,sha256,instrument,observations } from '../src/viewer-hooks.mjs';
export { source,sha256 };
const html = readFileSync(new URL('../../../' + source, import.meta.url), 'utf8').replaceAll('\r\n', '\n');
if (createHash('sha256').update(html).digest('hex') !== sha256) {
  throw Error('Viewer changed. Review code, model IDs and regression data before updating the pin.');
}
const bundle = html.match(/<script id="three-bundle"[^>]*>([^<]+)<\/script>/)[1];
const js = gunzipSync(Buffer.from(bundle, 'base64'));
export const three = await import('data:text/javascript;base64,' + js.toString('base64'));
const start = html.slice(html.indexOf('function start(T) {'), html.indexOf('</script>', html.indexOf('function start(T) {'))).trim();
const noop = () => {};

function makeHost() {
  const elements = new Map();
  const ctx = {
    createRadialGradient: () => ({addColorStop:noop}),
    createImageData: (w,h) => ({data:new Uint8ClampedArray(w*h*4)}),
    putImageData:noop, fillRect:noop, beginPath:noop, arc:noop, stroke:noop,
    moveTo:noop, lineTo:noop, fillText:noop,
  };
  function element(id = '') {
    const el = {
      id, value:'', checked:false, options:[], children:[], lastChild:{},
      get valueAsNumber() {
        // Pinned viewer ranges have step=1. Match browser quantization in transitions.
        return this.min===undefined?Number(this.value):Math.max(+this.min,Math.min(+this.max,Math.round(+this.value)));
      },
      append(child) { this.children.push(child); },
      add(opt) { if (!this.options.length) this.value=opt.value; this.options.push(opt); },
      getContext:()=>ctx, prepend:noop, setAttribute:noop, addEventListener:noop,
      replaceChildren:noop, querySelector:()=>({}), querySelectorAll:()=>[element(),element()],
      set innerHTML(markup) {
        const match = markup.match(/<input id="([^"]+)" type="range" min="([^"]+)" max="([^"]+)"/);
        if (match) {
          const [,key,min,max] = match;
          Object.assign(element(key), {min,max,labels:[this],parentElement:this});
        }
      }
    };
    if (id) elements.set(id,el);
    return el;
  }
  // Use the actual select options, including defaults, from the pinned document.
  for (const [,id,body] of html.matchAll(/<select id="([^"]+)"[^>]*>(.*?)<\/select>/gs)) {
    const select = element(id);
    for (const [,value,text] of body.matchAll(/<option value="([^"]+)">([^<]*)<\/option>/g)) {
      select.add({value,text});
    }
  }
  const get = id => elements.get(id) ?? element(id);
  get('seconds').value='1.5';
  return {get, document:{getElementById:get,createElement:()=>element(),querySelector:()=>element()}};
}

class Renderer {
  domElement = {setAttribute:noop};
  setPixelRatio() {}
  setSize() {}
  setAnimationLoop(callback) { this.tick=callback; }
  render(scene) { scene.updateMatrixWorld(true); }
}
class Orbit {
  target = new three.Vector3();
  mouseButtons = {};
  touches = {};
  constructor(camera) { this.camera=camera; }
  addEventListener() {}
  update() { this.camera.lookAt(this.target); }
}
const runtime = {
  ...three, WebGLRenderer:Renderer, OrbitControls:Orbit,
  PMREMGenerator:class { fromScene(){return {texture:null};} dispose(){} },
  RoomEnvironment:class { dispose(){} },
};

const instrumented=instrument(start);
const build = compileFunction(
  '"use strict"; const $ = document.getElementById; ' + instrumented.slice(0,-1) +
  'return {body,moving,layerMeshes,renderer,poses,selectPose,pods,ankleLinks,camera,frame,get transition(){return transition;}}; } return start(T);',
  ['T','document','devicePixelRatio','performance','ResizeObserver','Option','localStorage','observe','dial'],
  {filename:source}
);

export function loadBaseline() {
  const {document}=makeHost();
  const {rest,limits,observe,dial}=observations(three);
  const rig=build(runtime,document,1,{now:()=>0},class { observe(){} },
    class {constructor(text,value){Object.assign(this,{text,value});}}, {getItem:()=>null},observe,dial);
  const tick=()=>rig.renderer.tick(5000);
  tick();
  const bake=name=>{rig.selectPose(name);tick();};
  function sample(from,to,fraction,resume) {
    if(!resume) {bake(from);rig.selectPose(to);}
    const {start,duration}=rig.transition;
    rig.renderer.tick(start+duration*fraction);
    return duration/1000;
  }
  function cameraFor(view,aspect) {
    rig.camera.aspect=aspect;
    rig.camera.updateProjectionMatrix();
    document.getElementById('view').value=view;
    rig.frame();
    rig.camera.updateMatrixWorld(true);
    return rig.camera;
  }
  return {...rig,T:three,rest,limits,tick,bake,sample,cameraFor,source:{path:source,sha256}};
}
