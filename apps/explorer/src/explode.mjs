// The frame stays fixed. Offsets are illustrative per E1 group, in parent space (m).
// Specification 6.1 is finer-grained than the live rig, especially at WaistPitch.
export function offsetFor({group,side,id,layer}) {
  const s=side==='left'?-1:side==='right'?1:0;
  if (layer==='L0') return [0,0,0];
  if (group==='cockpit') return [0,.6,1.8];
  if (layer==='L3') return [0,.2,1.5];
  const armor=layer==='L2';
  switch(group) {
    case 'wing':
      if (!armor) return [.28*s,.15,-.35];
      if (id.includes('.mount.')) return [.8*s,1.4,0];
      if (/\.(jet|covert)\./.test(id)) return [.4*s,.4,-.8];
      return [s,1,0];
    case 'tail': return armor?[0,.2,-1.2]:[0,0,-.6];
    case 'leg': return armor?[.8*s,0,.5]:[.35*s,0,-.35];
    case 'arm': return armor?[1.1*s,0,.35]:[.5*s,0,-.25];
    case 'head': return armor?[0,1,.4]:[0,.4,-.3];
    default: return armor?[0,.2,1.3]:[0,.3,-1.2];
  }
}

const phases=[
  {layer:'L0',start:0,end:.22,amount:0,view:'front',label:'Khung xương'},
  {layer:'L1',start:.22,end:.48,amount:.8,view:'rear',label:'Máy móc'},
  {layer:'L3',start:.48,end:.72,amount:.8,view:'cockpit',label:'Khoang lái'},
  {layer:'L2',start:.72,end:.94,amount:.9,view:'front',label:'Vỏ giáp'}
];
export function assemblyAt(t) {
  if (!Number.isFinite(t)||t<0||t>1) throw RangeError('Expected progress in [0,1]');
  const step=phases.findLastIndex(p=>p.start<=t);
  const phase=phases[step];
  const u=Math.min(1,(t-phase.start)/(phase.end-phase.start));
  return {...phase,step,progress:t,amount:phase.amount*(1-u*u*(3-2*u)),
    layers:phases.slice(0,step+1).map(p=>p.layer)};
}

// Restore before the viewer solves joints, collisions, ground contact and linkage lengths.
// Sample fresh local bases after that solve, including meshes animated by the viewer.
export function createExplode(T) {
  let rows=[],indexed=null;
  const moved=[];
  function restore() {
    for (const row of moved) row.mesh.position.copy(row.base);
    moved.length=0;
  }
  function apply(adapter,amount,scope='all') {
    restore();
    if (!Number.isFinite(amount)||amount<0||amount>1) throw RangeError('Invalid amount');
    if (!amount) return;
    if (adapter!==indexed) {
      rows=adapter.listParts().flatMap(part=>{
        const vector=new T.Vector3(...offsetFor(part));
        if (!vector.lengthSq()) return [];
        return adapter.getMeshes(part.id).map(mesh=>({mesh,vector,part,base:new T.Vector3()}));
      });
      indexed=adapter;
    }
    for (const row of rows) {
      const {mesh,base,part,vector}=row;
      if (scope!=='all' && scope!==part.group && scope!==part.layer && scope!==part.id) continue;
      base.copy(mesh.position);
      mesh.position.addScaledVector(vector,amount);
      moved.push(row);
    }
  }
  return {restore,apply};
}

