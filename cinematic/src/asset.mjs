import {targets,keysFor} from '../../apps/mechanical/src/parameters.mjs';

export function catalog(parts){
  if(parts.count!==882||parts.groups.size!==451||new Set(parts.pairs.map(([,p])=>p)).size!==251)
    throw Error('Sai kiểm kê Mk.II');
  return {asset:'vulture.mkiii',version:1,units:'m',parts:parts.pairs.map(([id,select])=>{
    const [,parent,layer]=id.match(/^(.+)\.(l[0-3])\./);
    return {id,parent,layer,select,edit:Object.hasOwn(targets,id)?keysFor(id):[]};
  }).sort((a,b)=>a.id<b.id?-1:1)};
}
export function validate(asset,parts){
  const template=catalog(parts),map=new Map(template.parts.map(r=>[r.id,r]));
  if(!asset||asset.asset!==template.asset||asset.version!==1||asset.units!=='m'||!Array.isArray(asset.parts))
    throw Error('Sai phiên bản Mk.III');
  for(const {id,parent,layer,select,edit} of asset.parts){
    const row=map.get(id);
    if(!row||row.parent!==parent||!parts.objects.has(parent)||row.layer!==layer||select!==row.select||
       JSON.stringify(edit)!==JSON.stringify(row.edit)) throw Error('Sai hoặc trùng mã '+id);
    map.delete(id);
  }
  if(map.size) throw Error('Thiếu mã Mk.III');
  return template;
}
export function lod(value,mode,width){
  return value==='auto'?(width<550?0:mode==='simulate'?1:2):Math.min(3,Math.max(0,Number(value)||0));
}
