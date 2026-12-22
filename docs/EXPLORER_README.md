# Vulture Mk.II — 3D Model Explorer

**[Hướng dẫn sử dụng bằng tiếng Việt](EXPLORER_USER_GUIDE.md)** · [Thử xem riêng cánh phải](EXPLORER_USER_GUIDE.md#thu-nhanh) · [Lưu kết quả](EXPLORER_USER_GUIDE.md#luu) · [Gỡ rối](EXPLORER_USER_GUIDE.md#go-roi)

Nhánh `feature/3d-model-explorer` dành cho công cụ khám phá cấu tạo 3D và học về mô hình: danh mục bộ phận, chọn/ẩn/cô lập, mặt cắt, tháo lắp, đo đạc. Nền chung: commit `d2be832` (viewer cải tiến).

- [Hướng dẫn phát triển theo giai đoạn](EXPLORER_DEVELOPMENT_GUIDE.md)
- [Báo cáo kiểm kê E1](E1_INVENTORY.md) · [Tọa độ 102 nút](E1_NODES.csv)
- [Quy ước giao việc cho Codex](../AGENTS.md)
- [Viewer nền (nguyên trạng)](../Vulture_MkII_Jet_Variant/viewers/vulture_mkii.html)
- [Explorer 3D](../apps/explorer/index.html) · [Thao tác, kiểm thử và giới hạn E2–E3](E2_E3_EXPLORER.md)

## Chạy ngoại tuyến

Tải [vulture-explorer.html](../apps/explorer/vulture-explorer.html) bằng **Download raw file** trên GitHub. Mở tệp bằng trình duyệt hỗ trợ WebGL 2, import map, Web Crypto và DecompressionStream. Tệp chứa mô hình, Three.js, mã Explorer và bảng nguồn E1. Có thể mở khi không có Internet.

- **Tháo lắp** cho phép tách theo cụm hoặc phát lắp ráp L0 → L1 → L3 → L2. Nhấn **Lắp lại** để đưa độ tách về 0.
- **Học & ghi chú** (trên điện thoại là **Học**) mở bốn chủ đề, ghi chú theo bộ phận, mặt cắt đã lưu và báo cáo JSON. Ghi chú lưu trong trình duyệt. Xuất JSON trước khi chuyển máy hoặc đổi đường dẫn tệp.
- **Đo FPS trong 5 giây** nằm cuối cột bên phải, trên điện thoại ở cuối thẻ Chi tiết hoặc Điều khiển. Sau khi đo, xuất JSON để lưu kết quả.

Xem [hướng dẫn E4–E6 và các kiểm tra còn mở](E4_E6_RELEASE.md). E4 và E5 đã hoàn thành. E6 có bản ngoại tuyến, còn chờ đo trên thiết bị thật.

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

E1 ánh xạ 882 mesh cấu tạo thành 251 nhóm ở tư thế ban đầu. E2–E3 dùng hình học thực của rig và hiển thị kết quả theo mét. Các số đo chỉ mô tả mô hình hư cấu. Xem báo cáo E1 để đối chiếu với đặc tả. Sau khi sửa mã nguồn, chạy `node apps/explorer/tools/build-offline.mjs` rồi chạy lại bộ kiểm thử để tránh phát hành bản cũ.
