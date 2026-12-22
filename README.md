# Vulture Mk.II — Mechanical Design Studio

Nhánh `feature/mechanical-design-studio` phát triển từ `d2be832`. M1 kiểm kê cấu trúc hình học của mô hình ảo. Toàn bộ dữ liệu ở giai đoạn này chỉ dùng để đọc và đối chiếu.

## Bắt đầu từ báo cáo

1. Mở [Kiểm kê rig Mk.II](docs/M1_INVENTORY.md). Tìm `leg.left.foot` để xem nút cha, neo, vị trí cục bộ, vị trí thế giới và số mesh theo lớp.
2. Đối chiếu [sổ sai khác và các điểm cần duyệt](docs/M1_DISCREPANCIES.md). Ví dụ, hông trái được dịch ra ngoài 0,072 m khi dựng hình nên bàn chân cũng có tọa độ thế giới khác neo khai báo.
3. Mở [viewer nền](Vulture_MkII_Jet_Variant/viewers/vulture_mkii.html) để quan sát các tư thế. Viewer vẫn là tệp HTML độc lập.

## Kiểm tra lại từ mã nguồn

Dùng Node.js 20 trở lên từ gốc repo. Các lệnh dưới đây không cần cài thư viện ngoài.

```bash
node --test apps/mechanical/tests/*.test.mjs
node apps/mechanical/tools/inventory.mjs --check
```

Bỏ `--check` để in báo cáo Markdown. Dùng `--json` để đọc dữ liệu đầy đủ của M1, gồm ma trận, lớp, số đỉnh, số tam giác và các núm chỉnh góc đã quan sát. Chỉ dùng `--write` khi chủ động tạo lại `docs/M1_INVENTORY.md` sau khi xem xét thay đổi nguồn. Lệnh này chỉ ghi báo cáo.

## Demo M0 và tài liệu

Chạy `python -m http.server 8000` từ gốc repo, mở [demo AABB](http://localhost:8000/apps/mechanical/). Giao diện này vẫn chỉ so sánh hai khối trừu tượng. Báo cáo M1 chạy riêng bằng Node.js. Chưa có chỉnh sửa tham số hoặc kiểm tra giao cắt trên mesh thật.

- [Hướng dẫn phát triển và tiến độ](docs/DEVELOPMENT_GUIDE.md)
- [Quy ước cho Codex](AGENTS.md)

Dự án phục vụ thiết kế concept. Các kết quả hình học không xác nhận độ bền, an toàn hay khả năng chế tạo.
