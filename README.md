# Vulture Mk.II — 3D Model Explorer

Nhánh `feature/3d-model-explorer` dành cho công cụ khám phá cấu tạo 3D và học về mô hình: danh mục bộ phận, chọn/ẩn/cô lập, mặt cắt, tháo lắp, đo đạc. Nền chung: commit `d2be832` (viewer cải tiến).

- [Hướng dẫn phát triển theo giai đoạn](docs/DEVELOPMENT_GUIDE.md)
- [Quy ước giao việc cho Codex](AGENTS.md)
- [Viewer nền (nguyên trạng)](Vulture_MkII_Jet_Variant/viewers/vulture_mkii.html)
- [Prototype lõi kiểm tra](apps/explorer/index.html) (chạy cục bộ, chưa kết nối mesh thực)

## Chạy thử
```bash
node --test apps/explorer/tests/*.test.mjs
python -m http.server 8000
```
Mở http://localhost:8000/apps/explorer/ . Node.js 20+; không cần npm install. Viewer nền vẫn có thể mở HTML trực tiếp. Prototype chỉ thử danh mục mẫu, lọc lớp và đo khoảng cách; chức năng 3D mới sẽ tích hợp ở E1–E4.
