# Vulture Mk.II — Mechanical Design Studio

Nhánh `feature/mechanical-design-studio` phát triển từ `d2be832`. Studio cho chỉnh thử 7 chi tiết, tìm các cặp hộp bao chồng lấn, đo khoảng cách giữa hai nhóm theo chuyển động, so sánh hai cấu hình và xuất mô hình GLB. Viewer nền vẫn mở độc lập và không bị ghi đè khi chỉnh sửa.

**[Hướng dẫn sử dụng Mechanical Design Studio](docs/USER_GUIDE.md)** có 8 bài thực hành kèm kết quả đối chiếu, từ mở ứng dụng và chỉnh nắp khoang lái đến đo chuyển động, so sánh A/B, lưu dự án và xuất GLB.

## Chạy Studio

Từ thư mục gốc của repo, chạy lệnh sau với Python 3.

```bash
python -m http.server 8000 --bind 127.0.0.1
```

1. Mở [Mechanical Design Studio](http://127.0.0.1:8000/apps/mechanical/) trong trình duyệt có WebGL 2. Trang dùng Three.js nhúng sẵn trong viewer. Hãy mở qua localhost để trình duyệt có thể đọc và xác minh nguồn.
2. Nhấn **Cận cảnh** với **Nắp khoang lái** đang chọn. Trong **Tham số**, thử đổi tỉ lệ rộng X từ 1 thành 1.1. Xem giá trị trước và sau trong **Thay đổi**.
3. Mở **Lắp khít** ngay khi đang xem trước. Chọn một dòng để nhìn hai khung màu. Hộp bao chồng nhau chỉ cho biết cặp cần xem xét, chưa xác nhận hai bề mặt giao nhau.
4. Quay lại **Tham số** và chọn **Bỏ xem trước** hoặc **Áp dụng**. Sau khi áp dụng, bạn có thể hoàn tác, làm lại hoặc **Lưu JSON**. Lưu tệp trước khi tải lại trang.
5. Mở **Chuyển động**, chọn **Nắp khoang lái** và **Bệ cửa**. Nhấn **Đo khoảng cách bề mặt**, sau đó kéo thanh thời gian. Mỗi chấm ứng với một mẫu đã đo.
6. Mở **Dự án** để ghim cấu hình A, so với B, cắt theo X/Y/Z, lưu cả hai phiên bản, tải báo cáo lắp ráp hoặc xuất GLB tĩnh. Mở lại bằng **Mở dự án** để khôi phục cả tư thế và lớp ẩn.

Đọc [hướng dẫn chỉnh sửa M2–M3](docs/M2_M3_INTEGRATION.md) và [hướng dẫn M4–M6, kết quả kiểm thử và vấn đề tồn đọng](docs/M4_M6_RELEASE.md).

## Đóng gói để chạy trên máy khác

Từ thư mục gốc, chạy `python apps/mechanical/tools/package.py` với Python 3. Giải nén `Mechanical-Design-Studio-M6.zip`, vào thư mục `Mechanical-Design-Studio` và chạy lệnh máy chủ ở trên. Bản Studio dùng tài nguyên trong repo và không cần npm khi sử dụng.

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
