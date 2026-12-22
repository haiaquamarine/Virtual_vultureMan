# Định hướng phát triển: Mechanical Design Studio

## 1. Mục tiêu sản phẩm
Xây workspace thiết kế concept có tham số: chỉnh các bộ phận hình học và các khớp của mô hình, kiểm tra khoảng hở khi gập/mở, quan sát vỏ bị giao cắt, lắp ráp/đối chiếu các phương án. Kết quả là mô hình ảo và báo cáo hình học có thể tái lập. Không dùng để chế tạo, phân tích chứng nhận an toàn, tối ưu vũ khí hoặc tuyên bố tính khả thi thực tế.

Khác Model Explorer: Explorer chủ yếu đọc và quan sát phiên bản geometry; Studio cho phép sửa tham số và kiểm tra thay đổi. Khác Flight Simulator: Studio đánh giá hình học/động học khớp, không mô phỏng bay ngoài đời.

## 2. Căn cứ và vấn đề từ baseline
- [Blueprint](../Vulture_MkII_Jet_Variant/VULTURE_3D_SPEC_JET_VARIANT.md) mô tả thiết kế giả định: master anchors, L0–L3, PBR, rig và pose.
- [Guide](../Vulture_MkII_Jet_Variant/AI_HTML_SIMULATION_GUIDE.md) nêu pivot, material, FK ground snap, các lưu ý hình học.
- [Visual review](../Vulture_MkII_Jet_Variant/VULTURE_MKII_VISUAL_REVIEW.md): ưu tiên cánh, chân, cockpit, vật liệu, khoảng hở.
- [Viewer hiện hành](../Vulture_MkII_Jet_Variant/viewers/vulture_mkii.html): `joint()`, `part()`, `shell()`, `loft()`, `configuredPose()`, `clearArmArmor()`, `clearTail()`, `transitRoute()`, `updateRig()`. Có các hiệu chỉnh clearance cục bộ; không phải collision engine toàn rig.
- Blueprint và code đã lệch ở số lông cánh, bàn chân, tọa độ gốc đuôi, pose; không tự lấy bảng cũ thay hình học thực. Xác định nguồn từng tham số, lập discrepancy register, có người duyệt khi chọn canonical.
- Dùng +X phải, +Y lên, +Z trước, m, rad; tọa độ master là world/rest, transforms runtime là parent-local. Mỗi thay đổi có provenance và version.

## 3. UX concept
- Viewport 3D, tree/assembly, property inspector; chọn part và chỉnh tham số hình học được phép (kích thước vỏ trừu tượng, offset pivot trực quan, màu, độ mở khớp); preview trước khi apply.
- Danh sách constraint và issue: thiếu reference, giá trị ngoài miền, cảnh báo broad-phase chồng lấn, candidate/confirmed/ignored, pose/sample liên quan và lý do.
- Thanh pose/timeline để kiểm tra liên tục: spread, ground, boarding, chuyển động giữa các pose. Cho phép so sánh trước/sau, restore, undo/redo.
- Sổ phiên bản và report: config versioned, chỉ thay params được khai báo hợp lệ; xuất JSON, tải JSON; baseline không bị ghi đè. Export geometry mô hình về sau.
- Tính năng phát sinh từ các bộ phận dân dụng/trừu tượng như khớp chân, nắp cabin, lớp vỏ, cánh trang trí; không triển khai chức năng vũ khí.

## 4. Kiến trúc
```
apps/mechanical/
  index.html           # Studio M2–M6
  studio.css
  sandbox.html         # demo AABB trừu tượng M0
  src/geometry.mjs     # primitive AABB validation + relation
  src/ids.mjs          # ID theo chức năng, bên và vị trí trên rig
  src/schema.mjs       # kiểm tra dữ liệu M1 phiên bản 1
  src/rig-adapter.mjs  # đọc cây và đối chiếu đăng ký theo lớp
  src/transforms.mjs   # ma trận cục bộ, thế giới và đơn vị
  tools/baseline.mjs   # chạy bản viewer đã kiểm tra trong Node
  tools/inventory.mjs  # báo cáo M1
  src/viewer-hooks.mjs # xác minh nguồn và đọc cây ban đầu
  src/viewer.mjs       # khởi tạo bản riêng trong trình duyệt
  src/model.mjs        # áp thay đổi cục bộ lên bản sao
  src/parameters.mjs   # miền giá trị và cấu hình v2
  src/history.mjs      # xem trước, áp dụng, hoàn tác và làm lại
  src/clearance.mjs    # AABB thế giới, phân loại và ngoại lệ
  src/viewport.mjs     # chọn mesh, khung và màu đánh dấu
  src/app.mjs          # giao diện, bộ lọc và tệp JSON
  tools/browser-smoke.cjs
  tools/studio-smoke.cjs
  tests/
  src/surface.mjs      # khoảng cách bề mặt tam giác trong hệ thế giới
  src/sweep.mjs        # lấy mẫu theo đồng hồ chuyển động của viewer
  src/report.mjs       # hai cấu hình, mặt cắt và chỉ mục lắp ráp
  src/glb.mjs          # glTF nhị phân tĩnh
  src/workbench.mjs    # giao diện Chuyển động và Dự án
  tools/benchmark.mjs
  tools/release-smoke.cjs
  tools/package.py
```

Cấu hình chỉnh sửa [v2](M2_M3_INTEGRATION.md) chỉ lưu phần thay đổi và nguồn tham chiếu. Cây rig được đọc lại từ viewer theo kiểm kê M1. Cấu trúc dự kiến cho dữ liệu tổng hợp gồm `designVersion`, `coordinateSystem`, `units`, `parts[{id, parentId, layer, source, editableProps}]`, `joints[{id, parentId, restTransform, visualLimits}]`, `constraints[]`. Không chép kích thước từ spec vô điều kiện; đọc actual geometry rồi đối chiếu. Stable IDs semantic, world matrix nhất quán; validate missing parent/cycle/range/schema, có migration version.

Pipeline: load config -> validate -> apply/preview to rig adapter -> update hierarchy/matrixWorld -> broad phase (world AABB) -> narrow phase trên cặp đã chọn (cây hộp bao và khoảng cách tam giác) -> issue report -> rollback/apply. AABB có false positive, không coi là xác nhận mesh chạm. Các cặp liền kề/bao lồng chủ ý cần allowlist có lý do và phạm vi. Không vô hiệu hóa warning chỉ để báo cáo xanh. Với open/close pose động, sample theo tick/pose, ghi rõ khoảng lấy mẫu; không khẳng định không va chạm giữa các mẫu. Giữ geometry clone và material theo lớp độc lập; cập nhật bounding boxes và disposal đúng cách.

## 5. Lộ trình
| Mốc | Việc chính | Tiêu chí hoàn thành |
|---|---|---|
| M0 | Seed AABB/validation, test và demo trừu tượng | Chạm, hở, overlap phân biệt; invalid bị từ chối; chưa mapping model |
| M1 | Rig inventory, stable ID, schema version, discrepancy register | Report parent/anchor/units/source; schema test; baseline không đổi |
| M2 | Parametric editing giới hạn, preview, undo/redo và config JSON | Thay tham số cô lập; reset khôi phục; giá trị invalid/cycle bị chặn; snapshot diff |
| M3 | Lắp khít: broad-phase AABB từ world geometry, allowlist giải thích, highlight | Không trộn local/world; false positives gắn candidate; fixture tách/chạm/chồng lấn đúng |
| M4 | Kiểm tra clearance xuyên chuỗi pose, narrow phase có fixture | Báo thời điểm/pose/part, reproducible; không nhầm sample-based với liên tục; hiển thị khoảng hở quan sát được |
| M5 | Compare phiên bản, report lắp ráp/mặt cắt, export model ảo (glTF nếu khả thi) | Round trip config/version; giữ vật liệu, layer, đơn vị và pose; report nguồn/giới hạn |
| M6 | Regression, tối ưu, tài liệu, đóng gói | Kiểm thử các pose/camera/mobile; benchmark có thật; console sạch; báo vấn đề tồn tại |

## 6. Kiểm thử
- Unit M0: AABB finite positive volume, tolerance, separated/touching/overlap, gap; `node --test apps/mechanical/tests/*.test.mjs`.
- M1–M2: hierarchy cycle/missing parent, unit conversions, rest/local matrix round trip, invalid schema, undo/redo, config migration.
- M3–M4: fixture geometry biết kết quả (box tách, chạm, overlap; rotated slender shapes với false-positive); bounding box world after scale/rotate; layer opacity không làm mất kiểm tra geometry trừ khi chọn chế độ visible-only.
- Regression: 8 pose, layer, camera fit, transition, boarding foot contact và keyframe; đảm bảo baseline viewer nguyên trạng. Test desktop/mobile.
- Báo cáo phân biệt broad-phase candidate và thực sự giao cắt; không tuyên bố độ bền/an toàn, không biến tolerance hiển thị thành clearance chế tạo.

## 7. Prompt đã dùng cho M1
"Đọc AGENTS.md, README, docs/DEVELOPMENT_GUIDE.md trên feature/mechanical-design-studio. Thực hiện M1 duy nhất: inventory geometry + hierarchy, stable semantic IDs, schema versioned và discrepancy register; test validation. Không sửa viewer nền, không tự chọn số liệu canonical khi còn mâu thuẫn, chưa làm M2. Cập nhật hướng dẫn và báo những điểm chưa xác minh."
M2 và M3 đã được thực hiện cùng đợt theo yêu cầu. Đợt tiếp theo hoàn tất M4–M6 trên cùng nhánh.

## 8. Tiến độ

- [x] M0: seed AABB demo + kiểm thử.
- [x] M1 hoàn thành [kiểm kê rig](M1_INVENTORY.md), ID ổn định, schema phiên bản 1 và [sổ sai khác](M1_DISCREPANCIES.md).
- [x] M2 hoàn thành chỉnh sửa 7 chi tiết, xem trước, so sánh thay đổi, hoàn tác, làm lại, khôi phục và nạp/lưu JSON v2.
- [x] M3 hoàn thành AABB thế giới ở 3 tư thế tĩnh, đánh dấu theo cặp mesh, bộ lọc và ngoại lệ có lý do.
- [x] M4 đo khoảng cách bề mặt từng cặp qua các mẫu chuyển động có thời điểm và tư thế.
- [x] M5 so sánh A/B, lưu và mở dự án, báo cáo lắp ráp và mặt cắt, xuất GLB.
- [x] M6 kiểm thử hồi quy, tối ưu, đo hiệu năng, hướng dẫn và đóng gói ZIP.

### Xác minh M4–M6

- [x] 36/36 kiểm thử Node.js đạt. Đã đối chiếu tua đến mẫu riêng với chạy tuần tự và kiểm tra khung hình gốc ở 8 tư thế × 3 góc camera × 2 tỉ lệ màn hình.
- [x] Chromium 143 ở 1440×900 và 390×844 giả lập cảm ứng đã kiểm tra M0, viewer, Studio, nạp và xuất JSON, GLB, chuyển tư thế và lớp. Không ghi nhận lỗi console.
- [x] Đã đọc lại 882 biến đổi và vật liệu trong bài kiểm tra GLB. Tệp xuất từ trình duyệt qua bộ xác thực glTF với 0 lỗi, 0 cảnh báo.
- [x] Đã đối chiếu SHA-256 viewer và báo cáo M1, đo hiệu năng và kiểm tra gói giải nén. Xem [hướng dẫn phát hành, phương pháp và giới hạn](M4_M6_RELEASE.md).

### Xác minh M2–M3

- [x] 27/27 kiểm thử Node.js 24.24.0 đạt. Mỗi tư thế đối chiếu đủ 882 ma trận thế giới và tập cặp nhóm với phép so sánh vét cạn. Có mẫu tách, chạm, chồng lấn và dương tính giả.
- [x] Chromium 143 ở 1440×900 và 390×844 giả lập cảm ứng đã kiểm tra Studio, demo M0 và viewer. Đã thử nạp kiểm kê M1, lưu và nạp lại v2, bộ lọc, ngoại lệ, đổi tư thế và lớp.
- [x] Báo cáo M1 tái lập được. Viewer nền giữ nguyên SHA-256. Demo M0 giữ nguyên nội dung, chuyển sang `sandbox.html`.
- [x] Đã ghi [phạm vi, cách tái lập và các vấn đề chưa giải quyết](M2_M3_INTEGRATION.md). M3 chỉ phân loại hộp bao tại từng tư thế.

### Xác minh M1

- [x] Đối chiếu 974 mesh đăng ký theo L0–L3, gồm 882 mesh hình học đang gắn, 82 hiệu ứng và 10 mesh dự phòng rời. Báo cáo có 100 khớp, 6 nhóm phụ và 451 nhóm chi tiết.
- [x] 16/16 kiểm thử Node.js 24.24.0 đạt, bao gồm 4 bài M0. Đã kiểm tra ID khi đảo thứ tự, đủ 8 tư thế, lớp ẩn, đơn vị, ma trận hai chiều, nút cha thiếu, chu trình, phạm vi và dữ liệu sai.
- [x] Chromium 143.0.7499.0 ở 1440×900 và 390×844 giả lập cảm ứng qua kiểm tra demo M0, mở viewer, đổi tư thế, camera, lớp và thêm mốc động tác. Không ghi nhận lỗi console trong hai lượt.
- [x] Đối chiếu báo cáo tự sinh và mã băm viewer. Không thay đổi viewer, đặc tả hay trang mẫu M0.

### Hợp đồng dữ liệu M1

`designVersion = 1` là phiên bản đầu tiên của cấu trúc kiểm kê. Không có cấu hình M0 để chuyển đổi. Bộ đọc từ chối phiên bản khác, không tự sửa dữ liệu. Việc chuyển đổi cấu hình chỉnh sửa nằm ngoài M1.

- `source` ở gốc chứa đường dẫn và SHA-256 của viewer. Giá trị `viewer` trên mỗi nút và chi tiết tham chiếu nguồn đó. Không trộn số liệu đặc tả vào cây thực.
- `joints` là các khớp do viewer đăng ký trong `moving`. `frames` là nhóm phụ cần giữ để dựng đúng cây. Chỉ `body.root` có cha rỗng. `anchor` là neo khai báo. `restTransform` tương đối với cha, `worldRest` bằng ma trận thế giới của cha nhân ma trận cục bộ. Mỗi ma trận gồm 16 số theo thứ tự cột của Three.js.
- ID dựa vào tên nút, chức năng, bên và vị trí đã khai báo. Ví dụ `WingJet-1_9.2` thành `wing.left.jet.s9p2`. Không dùng UUID, thứ tự phần tử con hay tọa độ khi đang chuyển động.
- `parts` nhóm mesh theo ID cha, lớp và vai trò. Mỗi mesh có loại hình học, số đỉnh, số tam giác và ma trận cục bộ ban đầu. `editableProps` và `constraints` phải rỗng. Giới hạn thanh chỉnh góc chỉ là dữ liệu quan sát.
- [Sổ sai khác](M1_DISCREPANCIES.md) ghi các vấn đề chưa giải quyết, phạm vi quan sát và nguồn cần duyệt. Các quyết định về số liệu chuẩn vẫn chờ duyệt.

Chạy các lệnh từ gốc repo. Ba lệnh đầu chỉ cần Node.js 20 trở lên.

```bash
node --test apps/mechanical/tests/*.test.mjs
node apps/mechanical/tools/inventory.mjs --check
node apps/mechanical/tools/inventory.mjs --json
```

Để kiểm thử giao diện, khởi động máy chủ như trong [README](MECHANICAL_README.md). Chạy ba lệnh sau trong môi trường có Playwright và Chromium.

```bash
node apps/mechanical/tools/browser-smoke.cjs
node apps/mechanical/tools/studio-smoke.cjs
node apps/mechanical/tools/release-smoke.cjs
```

Ba công cụ dùng các ngữ cảnh trình duyệt tạm. Có thể truyền địa chỉ máy chủ làm đối số đầu tiên nếu đổi cổng.
