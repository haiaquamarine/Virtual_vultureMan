# Vulture Mk.II — 3D Model Explorer

Nhánh `feature/3d-model-explorer` dành cho công cụ khám phá cấu tạo 3D và học về mô hình: danh mục bộ phận, chọn/ẩn/cô lập, mặt cắt, tháo lắp, đo đạc. Nền chung: commit `d2be832` (viewer cải tiến).

- [Hướng dẫn phát triển theo giai đoạn](docs/DEVELOPMENT_GUIDE.md)
- [Báo cáo kiểm kê E1](docs/E1_INVENTORY.md) · [Tọa độ 102 nút](docs/E1_NODES.csv)
- [Quy ước giao việc cho Codex](AGENTS.md)
- [Viewer nền (nguyên trạng)](Vulture_MkII_Jet_Variant/viewers/vulture_mkii.html)
- [Explorer 3D](apps/explorer/index.html) · [Thao tác, kiểm thử và giới hạn E2–E3](docs/E2_E3_EXPLORER.md)

## Chạy thử
```bash
node --test apps/explorer/tests/*.test.mjs
node apps/explorer/tools/inventory.mjs spread > inventory-spread.json
python -m http.server 8000
```
Mở [Explorer trên localhost](http://localhost:8000/apps/explorer/) bằng trình duyệt hỗ trợ WebGL 2. Chạy máy chủ từ gốc repo. Explorer đọc trực tiếp viewer nền qua localhost hoặc HTTPS. Viewer nền vẫn mở được dưới dạng HTML ngoại tuyến. Ứng dụng và kiểm thử Node.js 20+ không cần cài gói npm. Kiểm thử trình duyệt riêng dùng Playwright.

## Khám phá mô hình

- Tìm `canh phai ngoai` hoặc chọn trực tiếp trên mô hình. Bảng chi tiết hiển thị ID, lớp, khớp, số mesh và kích thước nhóm. Thử **Cận cảnh**, **Cô lập**, **Ẩn** và **Hiện lại các bộ phận**.
- Chọn **Đo 2 điểm** rồi chạm hai bề mặt. **Mặt cắt** cho phép chọn trục, kéo vị trí và đảo phía giữ lại. **Đặt lại** đưa bốn lớp về 100%, bỏ đo, cắt và chọn, trở về tư thế mở cánh.
- Trên điện thoại, dùng các thẻ **Bộ phận**, **Chi tiết** và **Điều khiển** bên dưới mô hình.

E1 ánh xạ 882 mesh cấu tạo thành 251 nhóm ở tư thế ban đầu. E2–E3 dùng hình học thực của rig và hiển thị kết quả theo mét. Các số đo chỉ mô tả mô hình hư cấu. Xem báo cáo E1 để đối chiếu với đặc tả. E4–E6 còn trong lộ trình.
