import {readFileSync,writeFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {inspectRig} from '../src/rig-adapter.mjs';
import {layers} from '../src/schema.mjs';
import {xyz} from '../src/transforms.mjs';
import {loadBaseline} from './baseline.mjs';

const triple=v=>v.map(n=>Number(n.toFixed(6))).join(', ');
const code=s=>'`'+s+'`';
function table(rows) {
  return rows.map(r=>'| '+r.join(' | ')+' |').join('\n');
}

export function markdown({inventory:m,layerCounts}) {
  const nodes=[...m.joints,...m.frames];
  const counts=layerCounts.map(l=>[l.layer,l.parts,l.geometry,l.effects,l.spares,l.registered]);
  const total=counts[0].slice(1).map((_,i)=>counts.reduce((s,row)=>s+row[i+1],0));
  const offsets=nodes.filter(n=>xyz(n.worldRest).some((v,i)=>Math.abs(n.anchor[i]-v)>1e-9));
  const rows=nodes.map(node=>{
    const parts=m.parts.filter(p=>p.parentId===node.id);
    const meshes=layers.map(layer=>parts.filter(p=>p.layer===layer)
      .reduce((sum,p)=>sum+p.meshes.length,0));
    return [code(node.id),code(node.name),node.parentId?code(node.parentId):'—',
      triple(node.anchor),triple(xyz(node.restTransform)),triple(xyz(node.worldRest)),meshes.join(' / ')];
  });
  const limits=nodes.reduce((sum,n)=>sum+n.visualLimits.length,0);
  return [
    '# M1 — Kiểm kê rig Mk.II','',
    'Tạo tự động bằng [inventory.mjs](../apps/mechanical/tools/inventory.mjs). Đọc [sổ sai khác và giới hạn](M1_DISCREPANCIES.md) trước khi sử dụng số liệu.','',
    '## Nguồn và cách đọc','',
    '- Mọi hàng lấy từ [viewer nền](../'+m.source.path+'), SHA-256 '+code(m.source.sha256)+'.',
    '- Phiên bản cấu trúc dữ liệu '+m.designVersion+'. Đơn vị m, rad, s. Trục +X phải, +Y lên, +Z trước. Các bộ ba XYZ bên dưới tính bằng mét, làm tròn tới 6 chữ số sau dấu phẩy.',
    '- **Neo** lấy từ '+code('userData.anchor')+'. **Cục bộ** là vị trí tương đối với cha. **Thế giới** là vị trí tính từ chuỗi ma trận sau khi dựng cây, trước lần áp tư thế đầu tiên. Đây là mốc kiểm kê, chưa phải tư thế '+code('spread')+' đã hiệu chỉnh.',
    '- Cột L0–L3 đếm mesh hình học trực tiếp dưới từng nút, kể cả lớp ẩn. Không cộng lại mesh con cháu. Hai cặp tên AxisSeat và ForearmBasis do adapter đặt cho nhóm đổi hệ trục vô danh.',
    '- Có '+m.joints.length+' khớp, '+m.frames.length+' nhóm phụ và '+limits+' liên kết giữa núm chỉnh góc với khớp. Có '+offsets.length+' nút có vị trí thế giới khác neo khai báo trên 10⁻⁹ m ở ít nhất một trục.','',
    '## Kiểm tra số lượng','',
    table([['Lớp','Nhóm chi tiết','Mesh hình học','Hiệu ứng','Dự phòng rời','Đăng ký'],
      ['---','---:','---:','---:','---:','---:'],...counts,['Tổng',...total]]),'',
    '## Cây khớp và nhóm phụ','',
    table([['ID','Tên trong rig hoặc bí danh','ID cha','Neo XYZ','Cục bộ XYZ','Thế giới XYZ','L0 / L1 / L2 / L3'],
      ['---','---','---','---','---','---','---'],...rows]),'',
    '## Tra cứu nhóm chi tiết','',
    'Ghép ID cha, mã lớp chữ thường và vai trò bằng dấu chấm. Ví dụ '+code('leg.left.foot.l2.foot-sole')+'. Số trong ngoặc là số mesh cùng vai trò. Bản JSON từ dòng lệnh có đầy đủ ma trận và số đỉnh, tam giác của từng mesh.','',
    table([['ID cha','Lớp','Vai trò (số mesh)'],['---','---','---'],...nodes.flatMap(n=>layers.flatMap(layer=>{
      const parts=m.parts.filter(p=>p.layer===layer && p.parentId===n.id);
      return parts.length?[[code(n.id),layer,parts.map(p=>code(p.role)+' ('+p.meshes.length+')').join(', ')]]:[];
    }))]),''
  ].join('\n');
}

if (process.argv[1] && import.meta.url===pathToFileURL(process.argv[1]).href) {
  const report=inspectRig(loadBaseline());
  const target=new URL('../../../docs/M1_INVENTORY.md',import.meta.url);
  switch (process.argv[2]) {
    case '--json': console.log(JSON.stringify(report.inventory)); break;
    case '--write': writeFileSync(target,markdown(report)); break;
    case '--check':
      if (readFileSync(target,'utf8').replaceAll('\r\n','\n')!==markdown(report))
        throw Error('Inventory has drifted. Review the differences before regenerating.');
      console.log('M1 inventory matches the reviewed viewer and report.');
      break;
    case undefined: process.stdout.write(markdown(report)); break;
    default: throw Error('Usage: node apps/mechanical/tools/inventory.mjs [--json|--check|--write]');
  }
}
