# E1 · Kiểm kê Vulture Mk.II

Nguồn là [viewer nền](../Vulture_MkII_Jet_Variant/viewers/vulture_mkii.html) tại commit `6808971`, cùng Git blob `d7737511f4de79d4369e6c03bb715ef47bdbc855` với bản `d2be832`. [Bảng tọa độ](E1_NODES.csv) ghi lại trạng thái khởi động `spread` sau khi cập nhật rig và các thanh trượt cổ chân. [Đặc tả](../Vulture_MkII_Jet_Variant/VULTURE_3D_SPEC_JET_VARIANT.md) cung cấp quy ước trục và ý đồ thiết kế.

## Phạm vi và kết quả

**251 nhóm đã có ID, 0 nhóm chưa ánh xạ, 0 ID trùng.** Mỗi nhóm (part) gộp các mesh cùng lớp trực thuộc một nút rig có tên gần nhất. Một nhóm có thể chứa nhiều chi tiết. Ví dụ, 15 mesh nội thất trên nút eo/ngực dùng chung ID `body.waist.l3`. Số 251 phản ánh cách phân nhóm ở E1, chưa phải danh mục từng linh kiện riêng lẻ.

| Lớp | Nhóm có ID | Mesh cấu tạo | Hiệu ứng | Chưa gắn | Tổng trong layerMeshes |
|---|---:|---:|---:|---:|---:|
| L0 · Khung | 87 | 150 | 0 | 0 | 150 |
| L1 · Cơ khí | 63 | 175 | 0 | 0 | 175 |
| L2 · Vỏ | 99 | 541 | 82 | 10 | 633 |
| L3 · Nội thất | 2 | 16 | 0 | 0 | 16 |
| **Tổng** | **251** | **882** | **82** | **10** | **974** |

- Cây `BodyPivot` có 964 mesh. Trong đó 882 mesh cấu tạo đều có đúng một ID nhóm. 82 tấm hiệu ứng mang cờ `userData.plume` thuộc 41 cụm, được đếm riêng. 10 mesh thuộc hai cụm dự phòng nằm ngoài cây. Cả 964 mesh trên cây đều có mặt trong sổ lớp.
- Phạm vi bỏ qua sàn, bóng, lưới, hình người tham chiếu và các đối tượng cảnh ngoài thân. Ẩn lớp hay giảm độ đục vẫn giữ nguyên danh mục.
- 102 nút có tên gồm 100 khớp trong `moving` và 2 cụm tháo lắp đang gắn. Hai nút `wing.left.shoulder` và `wing.right.shoulder` chỉ truyền chuyển động cho nút con, có 0 mesh trực tiếp. Chúng vẫn có ID nút. Số thanh chỉnh khớp trên giao diện là 70.
- Nếu gặp một nhóm có tên lạ hoặc lớp sai, adapter ghi chẩn đoán. Việc đếm nhóm chưa ánh xạ dựa trên cặp nút và lớp. Tên nút trùng ID làm dừng khởi tạo để tránh ghi đè.

## Hợp đồng dữ liệu v1

[Adapter](../apps/explorer/src/rig-adapter.mjs) nhận trực tiếp `BodyPivot` của Three.js. ID là khóa ngữ nghĩa theo nhóm, phía, vai trò/vị trí trên rig và lớp. Phía trái ứng với s = −1, phải ứng với s = +1. Nút trung tâm dùng `side: "center"`. Tên vị trí do builder đặt được bảo toàn, ví dụ `WingJet-1_9.2` cho ra `wing.left.jet.s9p2`. UUID, nhãn tiếng Việt, thứ tự duyệt và tọa độ khi chạy đều không tham gia tạo ID.

Trong CSV, `parentId` trỏ tới nút có tên gần nhất phía trên. Cột L0–L3 là số mesh trực tiếp theo lớp. Ô dương tương ứng một ID nhóm bằng `nodeId` cộng hậu tố lớp viết thường, ví dụ `leg.left.ankle.l1`. Các nút trung gian vô danh vẫn tham gia phép biến đổi. CSV làm tròn 6 chữ số thập phân. JSON giữ độ chính xác của JavaScript.

- `anchor` là tọa độ khởi tạo do builder ghi trong `userData.anchor`, trước khi áp các độ lệch và tư thế. `world` là vị trí gốc nút trong cảnh ở thời điểm đọc.
- `bounds.min/max` giới hạn theo các trục thế giới, tính từ đỉnh hình học đã biến đổi của các mesh thuộc nhóm. Đơn vị m, +X phải, +Y lên, +Z trước. Dùng rad và s cho góc và thời gian.
- `listParts()` trả về metadata có nhãn, layer, nhóm, phía, nguồn và số mesh. `listNodes()` đọc lại tọa độ. `getMeshes(id)` trả mảng mới chứa tham chiếu thật, bên gọi cần giữ nguyên đối tượng. `getPartId(mesh)` trả ID hoặc null. `getWorldBounds(id)` đọc lại biên ngay cả khi pose đã thay đổi. ID lạ gây RangeError. `audit()` cho biết số lượng và phần chưa khớp.
- Có thể dùng lại adapter khi thay tư thế. Sau thao tác gắn, tháo, thay hoặc chuyển cha của mesh, tạo lại adapter để lập lại danh mục. E1 chưa theo dõi sự kiện thay đổi cây.

## Tái lập từ thư mục gốc

Dùng Node.js 20 trở lên, không cần cài gói ngoài. Chạy từng lệnh độc lập.

```bash
node --test apps/explorer/tests/*.test.mjs
node apps/explorer/tools/inventory.mjs spread > inventory-spread.json
node apps/explorer/tools/inventory.mjs boarding > inventory-boarding.json
node apps/explorer/tools/inventory.mjs spread --nodes > nodes-spread.csv
```

Mỗi lần xuất khởi động lại từ `spread` rồi đi đến tư thế yêu cầu. Báo cáo JSON gồm phiên bản, đường dẫn, SHA-256, tư thế, đơn vị, trục, `audit`, `nodes` và `parts`. CLI trả mã lỗi nếu có mesh chưa ánh xạ, nút lạ hoặc mesh trên cây thiếu trong sổ lớp. Có thể đọc trực tiếp từ mã chạy trên Node.js ở thư mục gốc.

```js
import { loadBaseline } from './apps/explorer/tools/baseline.mjs';
import { createRigAdapter } from './apps/explorer/src/rig-adapter.mjs';

const rig = loadBaseline();
const adapter = createRigAdapter(rig.body);
const part = 'wing.right.tip.l2';
console.log(adapter.getMeshes(part).length); // 6
console.log(adapter.getWorldBounds(part));
```

## Sai khác và giới hạn còn mở

| Hạng mục | Đặc tả hoặc anchor | Viewer đang chạy |
|---|---|---|
| Cánh | 5 pivot phản lực mỗi bên | 16 vị trí phản lực và 12 lông phủ mỗi bên, có các trạm 9.2/9.4/9.6/9.8 |
| Bàn chân | 4 ngón mỗi bên | Đế và một mũi nêm gập mỗi bên |
| Gốc đuôi | Z = −0,32 m trong đặc tả | Anchor Z = −0,62 m. Vị trí thế giới có thể đổi theo tư thế |
| Đầu | Anchor Y = 7,45 m | Y = 7,553 m khi mở cánh do cộng 0,103 m |
| Vai tay và hông | Anchor X lần lượt ±0,92 và ±0,58 m | X lần lượt ±1,044 và ±0,652 m ở tư thế mở cánh |
| Tư thế | 5 tư thế chuẩn | 8 tư thế, bổ sung dive, falcon, mantle |

Giữ cả hai nguồn để đối chiếu. Chưa quyết định giá trị nào sẽ thay thế đặc tả. Việc nhóm theo pivot khiến các chi tiết đồng lớp cùng pivot chưa phân biệt riêng, chẳng hạn ghế và màn hình. Các mesh ở bên trái và phải do một nút giữa trực tiếp quản lý vẫn thuộc nhóm giữa. Khi đổi quy tắc nhóm hoặc tên pivot, cần xem lại tương thích ID và phiên bản schema.

[Trình dựng kiểm thử](../apps/explorer/tools/baseline.mjs) kiểm tra SHA-256 sau chuẩn hóa CRLF trước khi nạp mã viewer cố định. Công cụ giải nén Three.js từ HTML và lấy tham chiếu trong phạm vi hàm `start` ở bộ nhớ. Bản HTML gốc không thay đổi. Khi mã nguồn viewer đổi, phải xem lại phép trích xuất, ánh xạ và bảng hồi quy trước khi cập nhật mã băm.

11 kiểm thử đạt trên Node.js 24, gồm 4 test E0 và 7 test E1. Bộ test dùng hình học, logic tư thế, tính vị trí camera và dữ liệu keyframe gốc. Đã so sánh trạng thái trước và sau khi đọc với 8 tư thế, 11 góc nhìn, 4 lớp và kiểm tra JSON keyframe. Các phần DOM, canvas, WebGL và OrbitControls được thay bằng đối tượng mô phỏng trong Node. Máy chạy thiếu Chromium và trình duyệt đám mây không kết nối được localhost. Chưa xác minh hình ảnh, thao tác chuột/chạm, tải tệp qua giao diện hoặc khung 1440×900 và 390×844. Trang E0 vẫn dùng dữ liệu mẫu. E1 chưa nối giao diện hay thêm công cụ tương tác.
