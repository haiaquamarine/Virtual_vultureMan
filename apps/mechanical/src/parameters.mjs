import {validateInventory,units} from './schema.mjs';
import {sha256} from './viewer-hooks.mjs';

export const version=2;
export const poses=Object.freeze({spread:'Đứng mở cánh',ground:'Đứng gập cánh',boarding:'Quỳ mở khoang'});
export const targets=Object.freeze({
  'cockpit.hatch.l2.breastplate':'Nắp khoang lái',
  'body.waist.l2.cabin-roof':'Nóc khoang lái',
  'body.waist.l2.door-sill':'Bệ cửa',
  'leg.left.knee.l2.shin-armor':'Giáp cẳng chân trái',
  'leg.right.knee.l2.shin-armor':'Giáp cẳng chân phải',
  'leg.left.foot.l2.foot-shell':'Vỏ bàn chân trái',
  'leg.right.foot.l2.foot-shell':'Vỏ bàn chân phải'
});
export const hatch='cockpit.hatch.l2.breastplate';
// Sandbox deltas, not limits from the concept spec or from the original dials.
export const fields={
  width:{label:'Tỉ lệ rộng X',min:.8,max:1.2,step:.01,unit:'×',base:1},
  offsetZ:{label:'Dịch vỏ theo Z',min:-.1,max:.1,step:.005,unit:'m',base:0},
  pivotY:{label:'Dịch bản lề Y',min:-.06,max:.06,step:.005,unit:'m',base:0},
  angle:{label:'Bù góc mở X',min:-.3,max:.3,step:.01,unit:'rad',base:0},
  color:{label:'Màu vỏ',unit:'',base:null}
};
export function keysFor(id) {
  if (!Object.hasOwn(targets,id)) throw Error('Chi tiết không được phép sửa.');
  return id===hatch?Object.keys(fields):['width','offsetZ','color'];
}
export function validateValue(key,value) {
  const spec=fields[key];
  if (key==='color') {
    if (typeof value!=='string'||!/^#[0-9a-f]{6}$/i.test(value)) throw Error('Màu phải có dạng #RRGGBB.');
    return value.toLowerCase();
  }
  if (!spec||!Number.isFinite(value)||value<spec.min||value>spec.max)
    throw Error((spec?.label??key)+' ngoài miền cho phép.');
  return value;
}

function record(x) {
  return x!==null && typeof x==='object' && !Array.isArray(x) && Object.getPrototypeOf(x)===Object.prototype;
}

// Canonical, sparse, immutable snapshot. Reject a whole bad proposal before
// looking up a mesh. No parent IDs, arbitrary transforms or extra keys in v2.
export function snapshot(changes={}) {
  if (!record(changes)) throw Error('Danh sách thay đổi không hợp lệ.');
  const clean={};
  for (const id of Object.keys(changes).sort()) {
    const allowed=keysFor(id),row=changes[id],values={};
    if (!record(row)) throw Error('Sai cấu trúc tham số.');
    for (const key of Object.keys(row).sort()) {
      if (!allowed.includes(key)) throw Error('Tham số bị từ chối: '+key);
      const value=validateValue(key,row[key]);
      if (value!==fields[key].base) values[key]=value;
    }
    if (Object.keys(values).length) clean[id]=Object.freeze(values);
  }
  return Object.freeze(clean);
}

export function diff(a,b) {
  const entries=[];
  for (const id of Object.keys(targets)) for(const key of keysFor(id)) {
    const before=a[id]?.[key]??fields[key].base,after=b[id]?.[key]??fields[key].base;
    if (before!==after) entries.push({id,key,before,after});
  }
  return entries;
}

export function serialize(changes) {
  return JSON.stringify({designVersion:version,baselineSha256:sha256,units,changes:snapshot(changes)},null,2);
}
function same(a,b) {
  if (a===b) return true;
  if (!a||!b||typeof a!=='object'||typeof b!=='object'||Array.isArray(a)!==Array.isArray(b)) return false;
  const keys=Object.keys(a);
  return keys.length===Object.keys(b).length && keys.every(k=>Object.hasOwn(b,k)&&same(a[k],b[k]));
}
export const maxBytes=1024*1024;
export function parseConfig(text,inventory) {
  if (typeof text!=='string'||text.length>maxBytes||new TextEncoder().encode(text).length>maxBytes) throw Error('Tệp vượt quá 1 MiB.');
  let cfg;
  try {cfg=JSON.parse(text);} catch {throw Error('Không đọc được JSON.');}
  if (cfg?.designVersion===1) {
    // M1 had no editable properties. Only a verified, unchanged inventory maps to defaults.
    validateInventory(cfg);
    if (!same(cfg,inventory)) throw Error('Kiểm kê M1 khác viewer hiện tại.');
    return snapshot();
  }
  if (!record(cfg)||cfg.designVersion!==version||cfg.baselineSha256!==sha256||
      Object.keys(cfg).sort().join()!=='baselineSha256,changes,designVersion,units'||!same(cfg.units,units))
    throw Error('Sai phiên bản, nguồn, đơn vị hoặc cấu trúc cấu hình.');
  return snapshot(cfg.changes);
}
