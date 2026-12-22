import {sha256} from '../apps/mechanical/src/viewer-hooks.mjs';
import {parseConfig,serialize,hatch} from '../apps/mechanical/src/parameters.mjs';
import {project,parseProject} from '../apps/mechanical/src/report.mjs';
import {parseReplay,MAX_BYTES} from '../apps/flight/src/replay.mjs';
import {readJournal} from '../apps/explorer/src/explorer-state.mjs';

export const modes=['explore','design','simulate'];
export const maxSize=8*1024*1024;
const json=JSON.stringify;
const bytes=s=>new TextEncoder().encode(s).length;
function check(ok,what) {if(!ok) throw Error('Dữ liệu không hợp lệ · '+what);}
function keys(obj,fields) {
  check(obj&&typeof obj==='object'&&!Array.isArray(obj)&&
    Object.keys(obj).sort().join(' ')===fields.split(' ').sort().join(' '),fields);
}
export function empty() {
  return {workspaceVersion:1,baselineSha256:sha256,activeMode:'explore',revision:0,
    studio:project({}, {},'spread',[],null),part:hatch,
    explorer:{selection:'wing.right.outer.l2',notes:{},sections:[]},
    flight:{revision:0,design:JSON.parse(serialize({})),replay:null}};
}
export function validate(w,ids) {
  keys(w,'workspaceVersion baselineSha256 activeMode revision studio part explorer flight');
  check(w.workspaceVersion===1&&w.baselineSha256===sha256,'phiên bản hoặc viewer');
  check(modes.includes(w.activeMode)&&Number.isSafeInteger(w.revision)&&w.revision>=0,'chế độ / phiên bản');
  const studio=parseProject(json(w.studio));
  check(ids.owner.has(w.part),'chi tiết Studio');
  const e=w.explorer;
  keys(e,'selection notes sections');
  check(e.selection===null||ids.children.has(e.selection),'lựa chọn Explorer');
  check(e.notes&&typeof e.notes==='object'&&!Array.isArray(e.notes)&&Array.isArray(e.sections),'ghi chú');
  for(const [id,note] of Object.entries(e.notes))
    check(ids.children.has(id)&&typeof note==='string'&&note.trim()&&note.length<=2000,'ID hoặc ghi chú');
  for(const p of e.sections) {
    keys(p,'axis offset reverse');
    check(['X','Y','Z'].includes(p.axis)&&Number.isFinite(p.offset)&&typeof p.reverse==='boolean','mặt cắt');
  }
  const f=w.flight;
  keys(f,'revision design replay');
  const changes=parseConfig(json(f.design));
  check(Number.isSafeInteger(f.revision)&&f.revision>=0&&f.revision<=w.revision,'phiên bản bay');
  check(f.revision!==0||!Object.keys(changes).length,'bản gốc');
  check(f.revision!==w.revision||json(changes)===json(studio.design.changes),'liên kết thiết kế');
  const replay=f.replay===null?null:parseReplay(json(f.replay));
  check(bytes(json(w))<=maxSize,'giới hạn 8 MiB');
  return {...w,studio,explorer:{selection:e.selection,...readJournal(json(e))},
    flight:{revision:f.revision,design:JSON.parse(serialize(changes)),replay}};
}

// A legacy file starts a separate project. Keep the old project until validation succeeds.
export function readFile(text,ids) {
  check(typeof text==='string'&&bytes(text)<=maxSize,'giới hạn 8 MiB');
  const data=JSON.parse(text),w=empty();
  if(data?.workspaceVersion!==undefined) return validate(data,ids);
  if(data?.projectVersion!==undefined||data?.designVersion===2) {
    w.studio=data.projectVersion!==undefined?parseProject(text):project(parseConfig(text),{},'spread',[],null);
    w.revision=1;
    w.part=Object.keys(w.studio.design.changes)[0]??hatch;
    w.activeMode='design';
  } else if(data?.version===3) {
    check(bytes(text)<=MAX_BYTES,'replay quá lớn');
    w.flight.replay=parseReplay(text);
    w.activeMode='simulate';
  } else if(data?.schema==='vulture.explorer/1'&&data.source?.sha256===sha256) {
    w.explorer={notes:data.notes,sections:data.sections,selection:data.selection?.id??null};
  } else throw Error('Chọn dự án Suite, cấu hình v2, dự án Studio, báo cáo Explorer v1 hoặc replay v3.');
  return validate(w,ids);
}
export function pinFlight(w,original) {
  const revision=original?0:w.revision;
  return {revision,design:original?empty().flight.design:structuredClone(w.studio.design),replay:null};
}
