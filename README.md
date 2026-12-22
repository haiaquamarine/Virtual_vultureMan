# Vulture Mk.II · Design & Simulation Suite

**Nhánh `integration/vulture-suite` · I0 hoàn thành.** Ba ứng dụng chạy độc lập trong cùng một repo và đọc cùng viewer nền. Hãy mở đúng đường dẫn của từng ứng dụng. Giao diện chuyển chế độ thuộc I1. Thay đổi trong Studio chưa tự chuyển sang Explorer hay Flight.

## Chạy từ mã nguồn

Trong thư mục chứa `apps/` và `Vulture_MkII_Jet_Variant/`, dùng Python 3 để phục vụ các tệp qua localhost.

```bash
python -m http.server 8000 --bind 127.0.0.1
```

Trên Windows có thể thay `python` bằng `py`. Giữ terminal mở, dùng trình duyệt có WebGL 2 và chọn một trong các đường dẫn sau. Nhấn Ctrl+C để dừng máy chủ.

| Ứng dụng | Mở trên máy của bạn | Thử ngay | Hướng dẫn |
|---|---|---|---|
| 3D Model Explorer | [Explorer](http://127.0.0.1:8000/apps/explorer/) | Tìm cánh phải, chọn Cô lập rồi Đặt lại | [Thực hành](docs/EXPLORER_USER_GUIDE.md) · [Chạy nhanh](docs/EXPLORER_README.md) |
| Flight Simulator | [Flight](http://127.0.0.1:8000/apps/flight/) | Chọn Bám đuôi, giữ ↑ để cất cánh rồi nhấn L để hạ | [Thực hành](docs/FLIGHT_USER_GUIDE.md) · [Chạy nhanh](docs/FLIGHT_README.md) |
| Mechanical Design Studio | [Studio](http://127.0.0.1:8000/apps/mechanical/) | Chỉnh tỉ lệ rộng nắp khoang lái thành 1.1 rồi bỏ xem trước | [Thực hành](docs/MECHANICAL_USER_GUIDE.md) · [Chạy nhanh](docs/MECHANICAL_README.md) |

Bản [Explorer HTML](apps/explorer/vulture-explorer.html) và [Flight HTML](apps/flight/offline.html) mở trực tiếp sau khi tải tệp gốc. Studio dùng localhost, kể cả khi chạy từ [gói ZIP riêng](docs/MECHANICAL_README.md). Nếu dùng ZIP Studio, chỉ đường dẫn Studio có sẵn. [Viewer gốc](Vulture_MkII_Jet_Variant/viewers/vulture_mkii.html) vẫn mở độc lập.

## Phát triển

- [Quy ước làm việc](AGENTS.md) · [Kiến trúc và ranh giới giữa các chế độ](docs/ARCHITECTURE.md)
- [Hướng dẫn triển khai I0–I8](docs/DEVELOPMENT_GUIDE.md) · [Checklist, nguồn nhập và kết quả kiểm thử](docs/INTEGRATION_STATUS.md)
- [Danh mục các hướng dẫn sử dụng](docs/USER_GUIDE.md) · [Đặc tả mô hình](Vulture_MkII_Jet_Variant/VULTURE_3D_SPEC_JET_VARIANT.md)

Chạy từ gốc repo đầy đủ với Node.js 20+ trong Bash. Kiểm thử logic không cần cài gói npm.

```bash
node --test apps/*/tests/*.test.mjs
node apps/flight/tools/build-offline.mjs --check
node apps/mechanical/tools/inventory.mjs --check
```

Bộ kiểm thử Explorer cũng dựng bản HTML trong bộ nhớ và so với tệp phát hành. Xem [cách chạy trên trình duyệt](docs/DEVELOPMENT_GUIDE.md#kiem-thu) nếu cần kiểm tra giao diện.

Mô hình và chuyển động phục vụ khám phá concept hư cấu, phi tác chiến. Các phép đo và mô phỏng không xác nhận độ bền, an toàn hoặc khả năng bay thực tế.
