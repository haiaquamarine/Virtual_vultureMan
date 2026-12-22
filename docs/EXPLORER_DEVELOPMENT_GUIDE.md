# Định hướng phát triển: 3D Model Explorer

## 1. Mục tiêu sản phẩm
Xây một ứng dụng trực quan cho người học và người thiết kế muốn khám phá robot Mk.II: nhìn tổng thể, đi từ cơ cấu lớn đến bộ phận nhỏ, xem trong/ngoài, hiểu quan hệ giữa khớp và lớp, đo kích thước và ghi chú. Không biến đây thành game, CAD kỹ thuật, hay bộ mô phỏng động lực học bay.

## 2. Hiện trạng và căn cứ
Đọc trước khi làm:
- [Đặc tả](../Vulture_MkII_Jet_Variant/VULTURE_3D_SPEC_JET_VARIANT.md): L0–L3, trục mét, bảng khớp, gợi ý explode/clipping.
- [Hướng dẫn AI](../Vulture_MkII_Jet_Variant/AI_HTML_SIMULATION_GUIDE.md): kỹ thuật Three.js, raycaster, material isolation.
- [Đánh giá trực quan](../Vulture_MkII_Jet_Variant/VULTURE_MKII_VISUAL_REVIEW.md).
- [Viewer](../Vulture_MkII_Jet_Variant/viewers/vulture_mkii.html): `joint()`, `part()`, `layerMeshes`, `mats`, `applyLayer()`, `updateRig()`, `fitCamera()`. Three.js r183 được nén nhúng; `part()` đã đặt `userData.layer`, còn tên mesh không phải ID ổn định. 8 tư thế và editor khớp/keyframe đã có; không viết lại vô cớ.

Đặc tả và hiện thực khác nhau (5 so với 16 lông mỗi cánh; 4 ngón so với đế dạng nêm; anchor đuôi đã thay đổi). Lấy geometry/rig hiện hành làm căn cứ đo, giữ đặc tả là ý đồ; lập bảng sai khác thay vì sửa âm thầm.

## 3. UX mục tiêu
- Viewport 3D chiếm diện tích lớn; trái: cây bộ phận, tìm kiếm/toggle lớp; phải: inspector tên, chức năng, nhóm, kích thước, trục, nguồn và chú thích.
- Toolbar: góc nhìn, reset, chọn, đo, cắt lớp, tháo lắp; thao tác chuột/chạm dễ sử dụng.
- Chọn từ cây và click mesh đồng bộ; highlight không được làm thay đổi material chung. Xóa chọn/hiện lại/reset rõ ràng.
- Hướng dẫn học theo chủ đề: khung chịu lực, khớp cánh, cơ cấu chân, khoang lái. Mỗi chủ đề có camera + lớp + bộ phận và giải thích dựa trên nguồn, không bịa thông số.
- Responsive: panel có thể thu gọn nhưng viewport còn đủ diện tích.

## 4. Kiến trúc
```
apps/explorer/
  index.html          # giao diện Explorer, dùng explorer.css
  src/inspection.mjs # hàm thuần: validate catalog, lọc, đo
  tests/            # node:test
  src/rig-adapter.mjs # E1, đọc BodyPivot và ánh xạ các nhóm mesh
  tools/baseline.mjs  # E1, dựng rig trong Node.js
  tools/inventory.mjs # E1, xuất JSON và CSV
  src/viewer.mjs      # kiểm tra SHA-256, nạp rig và Three.js từ viewer
  src/app.mjs         # cây, inspector, công cụ và cập nhật theo khung hình
  src/selection.mjs   # chọn, lớp, cô lập và camera
  src/section.mjs     # mặt cắt và kiểm tra phía giữ lại
  src/measurement.mjs # hai điểm neo, đường đo và kích thước hộp
  tools/browser-smoke.cjs # kiểm thử Playwright tùy chọn
  src/explode.mjs     # vector tách theo nhóm và các mốc thời gian
  src/assembly.mjs    # tách, tua và điều khiển lắp ráp
  src/explorer-state.mjs # nội dung học, dữ liệu lưu và báo cáo
  src/study.mjs       # giao diện bài học, ghi chú và mặt cắt đã lưu
  src/performance.mjs # gộp lệnh vẽ, giảm vẽ lại và đo FPS
  tools/build-offline.mjs # tạo vulture-explorer.html
  tools/release-smoke.cjs # kiểm thử bản phát hành ngoại tuyến
```
Adapter phân ranh model và UI: `listParts()`, `getMeshes(partId)`, `getWorldBounds(partId)`, `setLayerVisibility()`, `focus(partId)`. Khi đăng ký mesh, dùng ID có nghĩa, side và nhóm, không suy từ index/UUID ngẫu nhiên; schema có version, source và đơn vị. Một part có thể gồm nhiều mesh. Catalog seed chỉ là minh họa, không tự coi đã mapping thực tế.
Selection resolve ancestors, bỏ floor/grid/light/plume, mesh ẩn và phần bị clip; giữ highlight riêng. Camera dùng bounds hiện hành, không phá điều khiển orbit. UI state tách khỏi pose/rig.
Đo khoảng cách nhận 2 điểm world-space (m) trên mesh thực; trước khi raycast cập nhật matrixWorld; nếu pose hoặc explode đổi, reset phép đo hoặc lưu anchor local và tính lại rõ ràng. Clipping cần filter cả raycast và visual, dùng material riêng khi cần. Explode phải dựa trên local base transform + offset, luôn quay về đúng gốc, không tích lũy. Khi animate, xác định rõ có khóa explode hay tính offset theo pivot.

## 5. Lộ trình (đã hoàn thành E0–E5, E6 đang xác minh)
| Mốc | Việc chính | Đầu ra / điều kiện đạt |
|---|---|---|
| E0 | Seed độc lập; hợp đồng dữ liệu, đo khoảng cách, test | Prototype chạy HTTP và unit test xanh; chưa khai báo tích hợp |
| E1 | Inventory mesh/coordinate, mapping stable ID, adapter đọc rig; giữ viewer cũ | Báo cáo số part mapped/unmapped; không duplicate ID; pose/góc/lớp baseline không đổi |
| E2 | Cây part, tìm kiếm, chọn/raycast, focus, isolate, inspector + metadata nguồn | Chọn hai chiều; mesh ẩn không được chọn; reset khôi phục mọi layer; desktop/mobile |
| E3 | Đo 2 điểm, mặt cắt X/Y/Z, đo kích thước bounding box | Đo hình chuẩn biết trước đúng; đơn vị m; clip đảo hướng chính xác; clear/reset |
| E4 | Explode theo nhóm + timeline lắp ráp L0→L1→L3→L2, camera theo bước | Amount 0 khớp bản gốc; 0→1→0 lặp không drift; không lưu state sai vị trí |
| E5 | Guided tours, ghi chú, section preset, xuất report JSON | Tua lại reproducible; ghi nguồn; kiểm thử sử dụng bàn phím và touch |
| E6 | Tối ưu draw calls, memory, đóng gói offline/release | Đo fps device thực; console sạch; mở bản standalone offline; checklist hoàn tất |

## 6. Kiểm thử và dữ liệu
- Unit: duplicate id, layer invalid, từ khóa tiếng Việt có dấu/không dấu, số đo biết trước, nonfinite. Toàn bộ: `node --test apps/explorer/tests/*.test.mjs`.
- Browser: 1440×900, 390×844; từng pose spread, ground, boarding, vtol và các pose còn lại; kiểm tra chọn/ẩn/zoom/resize.
- Hồi quy: camera full cánh, khoang mở, foot contact, 8 pose, 70 điều khiển, keyframe import/export; không làm mất các tính năng baseline.
- Với mỗi output đo, ghi pose/frame, layer state, coordinate system, đơn vị, source. Chỉ gọi là số đo mô hình, không phải số đo sản phẩm chế tạo.

## 7. Cách giao việc cho Codex
Prompt đã dùng cho E1: "Đọc AGENTS.md, README và docs/DEVELOPMENT_GUIDE.md của nhánh feature/3d-model-explorer. Thực hiện E1 duy nhất: lập inventory, thống nhất stable ID và tạo rig-adapter đọc geometry hiện hành. Giữ baseline. Viết test và cập nhật tiến độ; không làm E2."
Việc tiếp theo của E6 là đo trên thiết bị thật theo [quy trình xác minh](E4_E6_RELEASE.md). Chỉ đánh dấu E6 hoàn thành sau khi ghi kết quả kèm bối cảnh đo.

## 8. Tiến độ
- [x] E0: seed catalog, hàm lọc/đo, test và trang demo.
- [x] E1: [kiểm kê và adapter đọc rig](E1_INVENTORY.md) · [CSV tọa độ](E1_NODES.csv). 251 nhóm, 882 mesh cấu tạo, 0 nhóm chưa ánh xạ, 0 ID trùng.
- [x] E2: cây và tìm kiếm, chọn hai chiều, tô sáng, ẩn/cô lập, camera và bảng chi tiết.
- [x] E3: đo hai điểm, hộp bao theo trục thế giới, mặt cắt X/Y/Z, đảo phía và đặt lại.
- [x] E4: tách theo nhóm, lắp ráp theo lớp, tua và camera theo bước.
- [x] E5: bốn chủ đề, ghi chú, mặt cắt đã lưu, báo cáo JSON, bàn phím và cảm ứng giả lập.
- [ ] E6: tối ưu, đóng gói và xác minh hiệu năng.
  - [x] Gộp mesh lặp khi vẽ, tái sử dụng lớp tô sáng và giảm vẽ lại khi đứng yên.
  - [x] Tạo tệp HTML độc lập và kiểm tra dựng lại từ mã nguồn.
  - [x] Mở HTML khi ngắt mạng trên Chromium, kiểm thử bàn phím và chạm giả lập, không có lỗi console ở hai lượt cuối.
  - [x] Chạy lại kiểm thử hồi quy qua localhost ở 1440×900 và 390×844.
  - [ ] Đo FPS trên thiết bị thật và ghi kết quả vào báo cáo.

### Xác minh E4–E6

Xem [kết quả, cách kiểm tra và giới hạn](E4_E6_RELEASE.md). Tệp viewer gốc giữ nguyên. Số đo khi tách cụm mô tả trạng thái minh họa trên màn hình.

### Xác minh E2–E3

- [Hướng dẫn kiểm thử, kết quả và vấn đề còn mở](E2_E3_EXPLORER.md). Đạt 20/20 kiểm thử Node.js, gồm hồi quy E0–E1. Đạt kiểm thử Chromium ở 1440×900 và 390×844 giả lập cảm ứng.
- Giữ nguyên viewer nền. Khi cập nhật viewer, phải kiểm tra lại adapter, cầu nối lúc nạp và kết quả kiểm kê trước khi đổi mã băm.

### Xác minh E1 (tại thời điểm hoàn thành E1)

- Chạy `node --test apps/explorer/tests/*.test.mjs` tại thư mục gốc. Cả 11 kiểm thử đạt trên Node.js 24.
- Xuất báo cáo bằng `node apps/explorer/tools/inventory.mjs spread`. Xem [phạm vi và giới hạn](E1_INVENTORY.md#sai-khác-và-giới-hạn-còn-mở) trước khi dùng kết quả.
- Kiểm tra logic trong Node.js đã bao phủ 8 tư thế, 11 góc camera và 4 lớp. Khi hoàn thành E1 chưa có xác minh trực quan WebGL. Kết quả mới ở mục E2–E3 phía trên.

### Xác minh seed (lịch sử E0)
- Unit test: 4/4 đạt (Node.js v24 trong môi trường tạo nhánh).
- JavaScript của HTML: đã kiểm tra cú pháp module.
- E0 chưa chạy trình duyệt do thiếu Chromium. E2–E3 đã thay giao diện thử nghiệm bằng Explorer và bổ sung kiểm thử trình duyệt.
