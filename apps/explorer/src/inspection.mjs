export const LAYERS = Object.freeze(['L0','L1','L2','L3']);

// Draft metadata: IDs are proposed, not connected to existing viewer meshes.
export const SEED_PARTS = Object.freeze([
  {id:'frame.chest',label:'Khung ngực',layer:'L0',source:'concept',description:'Khung cấu trúc quanh khoang lái.'},
  {id:'mechanical.ankle',label:'Cơ cấu cổ chân',layer:'L1',source:'concept',description:'Minh họa nhóm khớp cơ khí.'},
  {id:'armor.wing',label:'Vỏ cánh',layer:'L2',source:'concept',description:'Nhóm tấm che bên ngoài cánh.'},
  {id:'cockpit.seat',label:'Ghế buồng lái',layer:'L3',source:'concept',description:'Vị trí ngồi trong khoang.'}
].map(Object.freeze));

export function validateCatalog(parts) {
  if (!Array.isArray(parts)) throw TypeError('Catalog must be an array');
  const seen = new Set();
  for (const part of parts) {
    if (!part || typeof part.id !== 'string' || !part.id.trim() ||
      typeof part.label !== 'string' || !part.label.trim() || !LAYERS.includes(part.layer)) {
      throw TypeError('Invalid catalog row');
    }
    if (seen.has(part.id)) throw Error('Duplicate id: '+part.id);
    seen.add(part.id);
  }
  return true;
}
const normalize = value => value.normalize('NFD').replace(/\p{Diacritic}/gu,'').replace(/[đĐ]/g,'d').toLowerCase();
export function filterParts(parts, {query='', layers=LAYERS}={}) {
  validateCatalog(parts);
  if (typeof query !== 'string' || !Array.isArray(layers) || !layers.every(l=>LAYERS.includes(l))) throw TypeError('Invalid filter');
  const terms=normalize(query.trim()).split(/\s+/);
  return parts.filter(p=>{
    const text=normalize(p.id+' '+p.label+' '+(p.description??''));
    return layers.includes(p.layer) && terms.every(term=>text.includes(term));
  });
}
function point(p) { return Array.isArray(p) && p.length===3 && p.every(Number.isFinite); }
export function measure(a,b) {
  if (!point(a)||!point(b)) throw TypeError('Expected finite XYZ points');
  const delta=b.map((x,i)=>x-a[i]);
  const distance=Math.hypot(...delta);
  if (!Number.isFinite(distance)) throw RangeError('Distance overflow');
  return {unit:'m',delta,distance};
}
