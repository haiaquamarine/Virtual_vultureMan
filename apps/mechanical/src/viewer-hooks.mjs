import { radians } from './transforms.mjs';

export const source='Vulture_MkII_Jet_Variant/viewers/vulture_mkii.html';
export const sha256='4ee3e97e854eefbc8de4aa4104afbe208894b7319338a1deda33bdb0b803ac59';

// Instrument a private in-memory copy. Fail closed if a hook is ambiguous.
// Rest is the assembled hierarchy before the first preset or floor correction.
function before(code,marker,hook) {
  const chunks=code.split(marker);
  if (chunks.length!==2) throw Error('Missing or ambiguous viewer marker: '+marker);
  return chunks[0]+hook+marker+chunks[1];
}

export function instrument(start) {
  const restHook=before(start,'  setKnobs([9,136,16,75]);','observe(body);');
  return before(restHook,'    const input=slider(id,label,min,max,',
    'dial(id,targets,axis,mirror,min,max,trim);');
}

export function observations(three) {
  const rest=new Map(),limits=new Map();
  function observe(body) {
    body.traverse(node=>rest.set(node,new three.Matrix4().compose(
      node.position,node.quaternion,node.scale).toArray()));
  }
  function dial(id,targets,axis,mirror,min,max,trim) {
    for (const {s,g} of targets) {
      const sign=mirror && s<0?-1:1;
      const range=[min,max].map(v=>radians(v*sign)).sort((a,b)=>a-b);
      if (!limits.has(g)) limits.set(g,[]);
      limits.get(g).push({id,axis,kind:trim?'trim':'angle',range});
    }
  }
  return {rest,limits,observe,dial,source:{path:source,sha256}};
}
