# Vulture Mk.II — Mechanical Design Studio

Nhánh `feature/mechanical-design-studio` dành cho thiết kế hình học mô hình, kiểm tra lắp khít, ràng buộc khớp, clearance và so sánh các phiên bản thiết kế số. Base: `d2be832`. Đây là công cụ thiết kế concept, không phải CAD/CAE sản xuất hay xác nhận độ bền.

- [Hướng dẫn phát triển](docs/DEVELOPMENT_GUIDE.md)
- [Quy ước cho Codex](AGENTS.md)
- [Viewer nền](Vulture_MkII_Jet_Variant/viewers/vulture_mkii.html)
- [Prototype kiểm tra bounding box hai khối mẫu](apps/mechanical/index.html)

## Chạy thử
```bash
node --test apps/mechanical/tests/*.test.mjs
python -m http.server 8000
```
Mở http://localhost:8000/apps/mechanical/ . Node.js 20+, không cần npm install. Prototype chỉ kiểm tra AABB của hai khối trừu tượng, chưa đo mesh thực hoặc thiết kế chế tạo.
