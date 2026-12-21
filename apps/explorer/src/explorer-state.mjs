import { source, sha256 } from './viewer.mjs';

export const lessons=[
  {title:'Khung chịu lực',pose:'spread',view:'front',id:'body.waist.l0',layers:[0],
    text:'Theo các thanh từ hông lên ngực. WaistPitch nối khung ngực với thân và mang theo hai gốc cánh khi cúi. Hãy quan sát đường nối giữa các cụm.',
    reference:'Rig · BodyPivot → WaistPitch'},
  {title:'Khớp cánh',pose:'spread',view:'wingElbow',id:'wing.right.outer.l1',layers:[0,1],
    text:'Ở khuỷu cánh phải, đoạn ngoài nối với đoạn trong qua WingElbow1. Quan sát các chi tiết cơ khí khi lớp vỏ được ẩn. Thử đổi sang tư thế gập cánh.',
    reference:'Rig · WingPitch1 → WingElbow1'},
  {title:'Cơ cấu chân',pose:'ground',view:'ankle',id:'leg.right.ankle.l1',layers:[0,1],
    text:'Tìm các thanh nối ở cổ chân phải. Khi góc cổ chân đổi, viewer tính lại chiều dài phần ống và trục để nối hai đầu. Đây là chuyển động minh họa.',
    reference:'Rig · Ankle1 và ankleLinks'},
  {title:'Khoang lái',pose:'boarding',view:'cockpit',id:'body.waist.l3',layers:[0,1,2,3],
    text:'Ở tư thế quỳ, nắp khoang mở và bậc bước ra trước. Nhóm sáng gồm nhiều chi tiết nội thất cùng gắn vào khung ngực. Thử ẩn L2 để nhìn xuyên vỏ.',
    reference:'Rig · WaistPitch, CanopyHatch và BoardingSteps'}
];

export const storageKey='vulture.explorer.v1.'+sha256;
export function readJournal(raw) {
  const journal={notes:{},sections:[]};
  if (!raw) return journal;
  const saved=JSON.parse(raw);
  for (const [id,note] of Object.entries(saved?.notes??{})) {
    if (/^[a-z0-9.-]+\.l[0-3]$/.test(id) && typeof note==='string' && note.trim())
      journal.notes[id]=note.slice(0,2000);
  }
  if (Array.isArray(saved?.sections)) for (const p of saved.sections) {
    if (['X','Y','Z'].includes(p?.axis) && Number.isFinite(p.offset) && typeof p.reverse==='boolean')
      journal.sections.push({axis:p.axis,offset:p.offset,reverse:p.reverse});
  }
  return journal;
}

export function report({rig,selection,frame,section,display,sample,journal,lesson,performance}) {
  const id=selection.selected;
  const bounds=id?selection.adapter.getWorldBounds(id):null;
  return {
    schema:'vulture.explorer/1',createdAt:new Date().toISOString(),
    source:{path:source,sha256,catalog:'docs/E1_NODES.csv',spec:'VULTURE_3D_SPEC_JET_VARIANT.md, section 6',
      geometry:'viewer',offsets:'illustrative local offsets',notes:'user'},
    coordinates:{space:'viewer world',unit:'m',x:'right',y:'up',z:'forward'},
    pose:rig.pose,frame,transition:rig.moving,
    camera:{position:rig.camera.position.toArray(),target:rig.orbit.target.toArray(),fovDegrees:rig.camera.fov},
    layers:rig.visible.map((visible,i)=>({id:'L'+i,visible,opacity:rig.alpha[i]})),
    hidden:selection.hiddenIds,isolated:selection.isolated,
    selection:id?{id,boundsBeforeClip:bounds,size:bounds.max.map((n,i)=>n-bounds.min[i])}:null,
    display,section,measurement:sample,lastLesson:lesson,
    notes:{...journal.notes},sections:journal.sections.slice(),performance
  };
}
