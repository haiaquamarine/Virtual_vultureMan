# Vulture Mk.II — 3D Model Explorer

Nhánh `feature/3d-model-explorer` dành cho công cụ khám phá cấu tạo 3D và học về mô hình: danh mục bộ phận, chọn/ẩn/cô lập, mặt cắt, tháo lắp, đo đạc. Nền chung: commit `d2be832` (viewer cải tiến).

- [Hướng dẫn phát triển theo giai đoạn](docs/DEVELOPMENT_GUIDE.md)
- [Báo cáo kiểm kê E1](docs/E1_INVENTORY.md) · [Tọa độ 102 nút](docs/E1_NODES.csv)
- [Quy ước giao việc cho Codex](AGENTS.md)
- [Viewer nền (nguyên trạng)](Vulture_MkII_Jet_Variant/viewers/vulture_mkii.html)
- [Prototype lõi kiểm tra](apps/explorer/index.html) (chạy cục bộ, chưa kết nối mesh thực)

## Chạy thử
```bash
node --test apps/explorer/tests/*.test.mjs
node apps/explorer/tools/inventory.mjs spread > inventory-spread.json
python -m http.server 8000
```
Mở http://localhost:8000/apps/explorer/ . Node.js 20+; không cần npm install. Viewer nền vẫn có thể mở HTML trực tiếp. E1 đọc rig thật bằng công cụ Node.js và ánh xạ 882 mesh cấu tạo thành 251 nhóm. Trang prototype E0 vẫn dùng danh mục mẫu. Xem báo cáo E1 để biết quy tắc ID, phạm vi kiểm thử và các sai khác với đặc tả.
