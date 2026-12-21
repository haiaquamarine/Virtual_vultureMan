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
  index.html           # demo AABB trừu tượng
  src/geometry.mjs     # primitive AABB validation + relation
  tests/
  # module dự kiến M1+
  src/schema.mjs
  src/rig-adapter.mjs
  src/parameters.mjs
  src/transforms.mjs
  src/constraints.mjs
  src/clearance.mjs
  src/sweep.mjs
  src/history.mjs
  src/report.mjs
  src/ui/
```
Data-first, tách model param khỏi view. Cấu trúc draft: `designVersion`, `coordinateSystem`, `units`, `parts[{id, parentId, layer, source, editableProps}]`, `joints[{id, parentId, restTransform, visualLimits}]`, `constraints[]`. Không chép kích thước từ spec vô điều kiện; đọc actual geometry rồi đối chiếu. Stable IDs semantic, world matrix nhất quán; validate missing parent/cycle/range/schema, có migration version.

Pipeline: load config -> validate -> apply/preview to rig adapter -> update hierarchy/matrixWorld -> broad phase (world AABB) -> narrow phase trong tương lai (mesh/OBB hoặc BVH có xác thực) -> issue report -> rollback/apply. AABB có false positive, không coi là xác nhận mesh chạm. Các cặp liền kề/bao lồng chủ ý cần allowlist có lý do và phạm vi. Không vô hiệu hóa warning chỉ để báo cáo xanh. Với open/close pose động, sample theo tick/pose, ghi rõ khoảng lấy mẫu; không khẳng định không va chạm giữa các mẫu. Giữ geometry clone và material theo lớp độc lập; cập nhật bounding boxes và disposal đúng cách.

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

## 7. Prompt sử dụng Codex
"Đọc AGENTS.md, README, docs/DEVELOPMENT_GUIDE.md trên feature/mechanical-design-studio. Thực hiện M1 duy nhất: inventory geometry + hierarchy, stable semantic IDs, schema versioned và discrepancy register; test validation. Không sửa viewer nền, không tự chọn số liệu canonical khi còn mâu thuẫn, chưa làm M2. Cập nhật hướng dẫn và báo những điểm chưa xác minh."
Sau đó giao M2, M3 ... từng phiên riêng.

## 8. Tiến độ
- [x] M0: seed AABB demo + kiểm thử.
- [ ] M1: inventory / schema.
- [ ] M2: chỉnh sửa tham số.
- [ ] M3: broad phase.
- [ ] M4: sweep / narrow phase.
- [ ] M5: report và export.
- [ ] M6: release.

### Xác minh seed
- Unit test: 4/4 đạt (Node.js v24 trong môi trường tạo nhánh).
- JavaScript của HTML: đã kiểm tra cú pháp module.
- Browser trực tiếp: chưa xác minh; môi trường test thiếu binary Chromium. Chạy smoke test giao diện trên máy local trước giai đoạn tiếp theo.
