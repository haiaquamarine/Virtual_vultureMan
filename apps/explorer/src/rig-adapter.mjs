// No renderer or DOM dependency. Accept the live THREE.Group named BodyPivot.
import { LAYERS, validateCatalog } from './inspection.mjs';

export const SCHEMA_VERSION = 1;
const central = new Map([
  ['BodyPivot', ['body.root','Thân chính']],
  ['WaistPitch', ['body.waist','Eo và ngực']],
  ['CanopyHatch', ['cockpit.hatch','Nắp khoang']],
  ['BoardingSteps', ['cockpit.steps','Bậc lên xuống']],
  ['PelvicKeel', ['body.keel','Vây hông']],
  ['NeckPan', ['head.neck','Cổ']],
  ['HeadTilt', ['head.tilt','Đầu']],
  ['TailSweep', ['tail.sweep','Khớp quét đuôi']],
  ['TailRoot', ['tail.root','Gốc đuôi']],
]);
const paired = new Map([
  ['Scapula', ['wing.mount','Bệ vai cánh']],
  ['WingShoulder', ['wing.shoulder','Vai cánh']],
  ['WingPitch', ['wing.inner','Cánh trong']],
  ['WingElbow', ['wing.outer','Cánh ngoài']],
  ['WingtipFold', ['wing.tip','Đầu cánh']],
  ['Hip', ['leg.hip','Hông và đùi']],
  ['Knee', ['leg.knee','Gối và cẳng chân']],
  ['Ankle', ['leg.ankle','Cổ chân']],
  ['FootGimbal', ['leg.foot','Bàn chân']],
  ['ToeHinge', ['leg.toe','Mũi chân']],
  ['ArmShoulder', ['arm.shoulder','Vai và bắp tay']],
  ['ArmElbow', ['arm.elbow','Khuỷu tay']],
  ['ForearmRoll', ['arm.forearm','Cẳng tay']],
  ['ArmPod', ['arm.pod-a','Hộp A']],
  ['ArmPodB', ['arm.pod-b','Hộp B']],
]);
const sides = {left:'trái', right:'phải', center:'giữa'};
const layerLabels = {L0:'khung',L1:'cơ khí',L2:'vỏ',L3:'nội thất'};
const sideOf = s => s < 0 ? 'left' : s > 0 ? 'right' : 'center';

function descriptor(name) {
  if (central.has(name)) return [...central.get(name), 'center'];
  const pair = /^([A-Za-z]+)(-?1)$/.exec(name);
  if (pair && paired.has(pair[1])) {
    const [path,label]=paired.get(pair[1]);
    const [group,role]=path.split('.');
    const side=sideOf(Number(pair[2]));
    return [group+'.'+side+'.'+role,label,side];
  }
  // A station is part of the builder's joint name, never a child/mesh index.
  const wing = /^Wing(Jet|Covert)(-?1)_(0|[1-9]\d*(?:\.\d+)?)$/.exec(name);
  if (wing) {
    const [,kind,sign,station]=wing;
    const side=sideOf(Number(sign));
    const label=kind==='Jet'?'Lông cánh':'Lông phủ';
    return ['wing.'+side+'.'+kind.toLowerCase()+'.s'+station.replace('.','p'),label+' '+station,side];
  }
  const tail = /^TailFeather(-?[1-4]|0)$/.exec(name);
  if (tail) {
    const rank=Math.abs(Number(tail[1])), side=sideOf(Number(tail[1]));
    return ['tail.'+side+'.feather.r'+rank,'Lông đuôi '+rank,side];
  }
  return null;
}

const byId = (a,b) => a.id < b.id ? -1 : a.id > b.id ? 1 : 0;
function xyz(values) {
  if (values?.length!==3 || !values.every(Number.isFinite)) throw Error('Invalid XYZ');
  return [...values];
}

// Read actual transformed vertices, including invisible layers. Never modify
// shared geometry, bounding boxes, userData, materials or local transforms.
function worldBounds(meshes) {
  const min=[Infinity,Infinity,Infinity], max=[-Infinity,-Infinity,-Infinity];
  const point=meshes[0].position.clone();
  for (const mesh of meshes) {
    mesh.updateWorldMatrix(true,false);
    const vertices=mesh.geometry.getAttribute('position');
    if (!vertices?.count) throw Error('Missing vertex positions');
    for (let i=0;i<vertices.count;i++) {
      point.fromBufferAttribute(vertices,i).applyMatrix4(mesh.matrixWorld);
      for (let axis=0;axis<3;axis++) {
        const value=point.getComponent(axis);
        min[axis]=Math.min(value,min[axis]);
        max[axis]=Math.max(value,max[axis]);
      }
    }
  }
  return {unit:'m',min:xyz(min),max:xyz(max)};
}

export function createRigAdapter(body) {
  if (!body?.isGroup || body.name!=='BodyPivot') throw TypeError('Expected BodyPivot group');
  const nodes=new Map(), parts=new Map(), membership=new WeakMap();
  const unmapped=[], unknownNodes=[];
  const missingGroups=new Map();
  let total=0, effects=0;
  function visit(object,owner,unknown=null) {
    if (object.isGroup && object.name) {
      const spec=descriptor(object.name);
      if (spec) {
        const [id,label,side]=spec;
        if (nodes.has(id)) throw Error('Duplicate node id: '+id);
        owner={id,label,side,object,parentId:owner?.id??null};
        nodes.set(id,owner);
        unknown=null;
      } else {
        unknown=object;
        unknownNodes.push(object.name);
        owner=null; // Never silently reassign future assemblies to a known ancestor.
      }
    }
    if (object.isMesh) {
      total++;
      const {layer,plume}=object.userData;
      if (plume) effects++;
      else if (!owner || !LAYERS.includes(layer)) {
        const node=unknown??owner.object;
        if (!missingGroups.has(node)) missingGroups.set(node,new Set());
        missingGroups.get(node).add(layer);
        unmapped.push({node:node.name,mesh:object.name,layer:layer??null,
          reason:!owner?'unknown-node':'invalid-layer'});
      } else {
        const id=owner.id+'.'+layer.toLowerCase();
        if (!parts.has(id)) {
          const label=[owner.label,sides[owner.side],layerLabels[layer]].join(' · ');
          parts.set(id,{id,label,group:owner.id.split('.')[0],side:owner.side,layer,
            nodeId:owner.id,source:'viewer',meshes:[]});
        }
        parts.get(id).meshes.push(object);
        membership.set(object,id);
      }
    }
    for (const child of object.children) visit(child,owner,unknown);
  }
  visit(body,null);
  const catalog=[...parts.values()].map(({meshes,...data})=>
    Object.freeze({...data,meshCount:meshes.length})).sort(byId);
  validateCatalog(catalog);
  const mapped=total-effects-unmapped.length;
  const unmappedParts=[...missingGroups.values()].reduce((sum,set)=>sum+set.size,0);
  function lookup(id) {
    if (!parts.has(id)) throw RangeError('Unknown part id: '+id);
    return parts.get(id).meshes;
  }
  function listNodes() {
    return [...nodes.values()].map(({object,id,parentId,side,label})=>({
      id,parentId,side,label,name:object.name,anchor:xyz(object.userData.anchor),
      world:xyz(object.getWorldPosition(object.position.clone()).toArray()),
    })).sort(byId);
  }
  return Object.freeze({
    schemaVersion:SCHEMA_VERSION,
    listNodes,
    listParts:()=>catalog.slice(),
    getMeshes:id=>lookup(id).slice(),
    getPartId:mesh=>membership.get(mesh)??null,
    getWorldBounds:id=>worldBounds(lookup(id)),
    audit:()=>({total,effects,mapped,unmapped:unmapped.map(row=>({...row})),
      mappedParts:catalog.length,unmappedParts,unknownNodes:unknownNodes.slice().sort()}),
  });
}
