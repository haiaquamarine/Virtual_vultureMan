# Vulture Mk.II — Mechanical Design Studio

Nhánh `feature/mechanical-design-studio` phát triển từ `d2be832`. Studio dùng dữ liệu kiểm kê M1 để chỉnh thử 7 chi tiết (M2) và đánh dấu các cặp hộp bao cần xem xét (M3). Viewer nền vẫn mở độc lập và không bị ghi đè khi chỉnh sửa.

## Chạy Studio

Từ thư mục gốc của repo, chạy lệnh sau với Python 3.

```bash
python -m http.server 8000 --bind 127.0.0.1
```

1. Mở [Mechanical Design Studio](http://127.0.0.1:8000/apps/mechanical/) trong trình duyệt có WebGL 2. Trang dùng Three.js nhúng sẵn trong viewer. Hãy mở qua localhost để trình duyệt có thể đọc và xác minh nguồn.
2. Nhấn **Cận cảnh** với **Nắp khoang lái** đang chọn. Trong **Tham số**, thử đổi tỉ lệ rộng X từ 1 thành 1.1. Xem giá trị trước và sau trong **Thay đổi**.
3. Mở **Lắp khít** ngay khi đang xem trước. Chọn một dòng để nhìn hai khung màu. Hộp bao chồng nhau chỉ cho biết cặp cần xem xét, chưa xác nhận hai bề mặt giao nhau.
4. Quay lại **Tham số** và chọn **Bỏ xem trước** hoặc **Áp dụng**. Sau khi áp dụng, bạn có thể hoàn tác, làm lại hoặc **Lưu JSON**. Lưu tệp trước khi tải lại trang.

Xem [hướng dẫn M2–M3, ví dụ kiểm tra và các điểm còn mở](docs/M2_M3_INTEGRATION.md).

## Đối chiếu với nguồn M1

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

Trên cùng máy chủ, mở [demo AABB M0](http://127.0.0.1:8000/apps/mechanical/sandbox.html) để so sánh hai khối trừu tượng.

- [Hướng dẫn phát triển và tiến độ](docs/DEVELOPMENT_GUIDE.md)
- [Quy ước cho Codex](AGENTS.md)

Dự án phục vụ thiết kế concept. Các kết quả hình học không xác nhận độ bền, an toàn hay khả năng chế tạo.
