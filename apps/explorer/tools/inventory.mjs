import { pathToFileURL } from 'node:url';
import { loadBaseline, source, sha256 } from './baseline.mjs';
import { createRigAdapter } from '../src/rig-adapter.mjs';
import { LAYERS } from '../src/inspection.mjs';

export function inventory(rig, adapter=createRigAdapter(rig.body)) {
  const nodes=adapter.listNodes();
  const parts=adapter.listParts().map(part=>({
    ...part, bounds:adapter.getWorldBounds(part.id),
  }));
  const registered=new Set(rig.layerMeshes.flat());
  const attached=new Set();
  rig.body.traverse(obj=>{ if (obj.isMesh) attached.add(obj); });
  const detached=[...registered].filter(mesh=>!attached.has(mesh));
  const layers=LAYERS.map((layer,i)=>{
    const rows=parts.filter(p=>p.layer===layer);
    return {layer,parts:rows.length,meshes:rows.reduce((n,p)=>n+p.meshCount,0),
      registered:rig.layerMeshes[i].length,
      effects:rig.layerMeshes[i].filter(m=>m.userData.plume).length,
      detached:detached.filter(m=>m.userData.layer===layer).length};
  });
  const partNodes=new Set(parts.map(p=>p.nodeId));
  const audit={
    ...adapter.audit(), layers, registered:registered.size,
    detached:detached.length, unregistered:[...attached].filter(m=>!registered.has(m)).length,
    moving:rig.moving.length, nodes:nodes.length,
    transformOnly:nodes.filter(n=>!partNodes.has(n.id)).map(n=>n.id),
  };
  return {
    schemaVersion:adapter.schemaVersion,source,sha256,
    pose:rig.capture().pose, units:{length:'m',angle:'rad',time:'s'},
    axes:{right:'+X',up:'+Y',forward:'+Z'},
    audit,nodes,parts,
  };
}

// Compact, reviewable snapshot. A non-zero L column denotes one part
// whose ID is the node ID plus ".l0", ".l1", ".l2" or ".l3".
export function nodeTable(report) {
  const counts=new Map(report.parts.map(p=>[p.id,p.meshCount]));
  const header='nodeId,viewerName,parentId,anchorX,anchorY,anchorZ,worldX,worldY,worldZ,L0,L1,L2,L3';
  const rows=report.nodes.map(node=>{
    const coords=[...node.anchor,...node.world].map(n=>Number(n.toFixed(6)));
    const layers=LAYERS.map(layer=>counts.get(node.id+'.'+layer.toLowerCase())??0);
    return [node.id,node.name,node.parentId,...coords,...layers].join(',');
  });
  return [header,...rows].join('\n')+'\n';
}

if (process.argv[1] && import.meta.url===pathToFileURL(process.argv[1]).href) {
  const rig=loadBaseline();
  const pose=process.argv[2]??'spread';
  if (!Object.hasOwn(rig.poses,pose)) throw RangeError('Unknown pose: '+pose);
  if (pose!=='spread') {
    rig.selectPose(pose);
    rig.tick();
  }
  const report=inventory(rig);
  if (process.argv[3]==='--nodes') process.stdout.write(nodeTable(report));
  else console.log(JSON.stringify(report,null,2));
  const a=report.audit;
  if (a.unmapped.length || a.unknownNodes.length || a.unregistered) process.exitCode=1;
}
