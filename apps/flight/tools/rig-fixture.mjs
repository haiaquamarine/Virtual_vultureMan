// Node-only inspection fixture. Only execute the reviewed, pinned viewer.
// No code is written to the HTML. The scene graph, geometry, poses and camera
// calculations run the original start(T) with a minimal non-rendering host.
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { gunzipSync } from 'node:zlib';
import { compileFunction } from 'node:vm';

import { source, sha256, viewerSource } from '../src/viewer.mjs';
const html = readFileSync(new URL('../../../' + source, import.meta.url), 'utf8').replaceAll('\r\n', '\n');
if (createHash('sha256').update(html).digest('hex') !== sha256) {
  throw Error('Viewer changed. Review code, model IDs and regression data before updating the pin.');
}
const bundle = html.match(/<script id="three-bundle"[^>]*>([^<]+)<\/script>/)[1];
const js = gunzipSync(Buffer.from(bundle, 'base64'));
export const three = await import('data:text/javascript;base64,' + js.toString('base64'));
const start = html.slice(html.indexOf('function start(T) {'), html.indexOf('</script>', html.indexOf('function start(T) {'))).trim();
const {moduleText}=await viewerSource(html);
const bridge=await import('data:text/javascript;base64,'+Buffer.from(moduleText).toString('base64'));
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
      get valueAsNumber() { return Number(this.value); },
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
  domElement = {setAttribute:noop,style:{}};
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

// Expose closure references only to this local fixture, after initialization.
const baseline = compileFunction(
  '"use strict"; const $ = document.getElementById; ' + start.slice(0,-1) +
  'return {body,scene,moving,renderer,selectPose}; } return start(T);',
  ['T','document','devicePixelRatio','performance','ResizeObserver','Option','localStorage'],
  {filename:source}
);
export function loadBaseline() {
  const {get,document}=makeHost();
  const rig=baseline(runtime,document,1,{now:()=>0},class { observe(){} },
    class {constructor(text,value){Object.assign(this,{text,value});}}, {getItem:()=>null});
  const tick=()=>rig.renderer.tick(5000);
  tick();
  return {...rig,get,tick};
}

export function loadRig() {
  const {get,document}=makeHost();
  return bridge.mount(runtime,document,get('stage'));
}
