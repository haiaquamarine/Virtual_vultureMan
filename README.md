# Vulture Mk.III · Cinematic

**Nhánh `feature/vulture-mkiii-cinematic`** · [Lộ trình C0–C10](docs/CINEMATIC_DEVELOPMENT_GUIDE.md) · [Checklist và kiểm thử](docs/CINEMATIC_STATUS.md)

C0 ghi lại hình dáng, kích thước và các điểm cơ khí cần làm rõ trước khi nâng cấp. Xem [hồ sơ Mk.II](docs/cinematic/C0_BASELINE.md) và [20 ảnh tham chiếu](docs/cinematic/reference/README.md). C1–C8 đã có bản thử tương tác. C9 có bốn mức chi tiết và kết quả thử trên Chromium, còn chờ thiết bị thật. C10 đã có phim, 13 ảnh, 6 cặp đối chiếu với C0 và gói tương tác chạy cục bộ.

## Hướng dẫn sử dụng Mk.III

**[Đọc hướng dẫn đầy đủ và thực hành](docs/CINEMATIC_USER_GUIDE.md)** · [Mở khoang và so tỉ lệ người](docs/CINEMATIC_USER_GUIDE.md#mo-khoang) · [Tùy chỉnh diện mạo](docs/CINEMATIC_USER_GUIDE.md#dien-mao) · [Chỉnh nắp, đo lại và bay thử](docs/CINEMATIC_USER_GUIDE.md#lien-ket) · [Lưu và mở dự án](docs/CINEMATIC_USER_GUIDE.md#luu)

## Xem C10

[Phim 30 giây](delivery/film/Vulture-MkIII.mp4) · [Ảnh, bảng cảnh và cách dựng lại](docs/c10/README.md) · [ZIP tương tác](delivery/interactive/Vulture-MkIII-local.zip)

![Mk.III trong hành trình qua thung lũng](docs/c10/stills/cruise.jpg)

Nếu đã tải cả nhánh, chạy máy chủ từ gốc repo rồi mở [phòng chiếu](http://127.0.0.1:8000/delivery/). Có thể chọn từng cảnh, đổi góc đối chiếu và phóng to ảnh. Để chỉ chạy mô hình, giải nén riêng ZIP tương tác và làm theo `START.txt`.

## Dùng thử Mk.III

Từ bản tải đầy đủ nhánh này, chạy lệnh máy chủ trong phần “Chạy từ mã nguồn” bên dưới rồi mở [Mk.III trên localhost](http://127.0.0.1:8000/cinematic/#explore). Nhấn **Mk.III · Đo trên II** để đổi bối cảnh, mức chi tiết, vật liệu hoặc quay về Mk.II. Các phép đo và GLB vẫn dùng hình học Mk.II. Cài đặt hiển thị chỉ giữ trong tab.

[Hướng dẫn và ảnh so sánh C1–C9](docs/mkiii/README.md) · [Kiểm thử và giới hạn](docs/mkiii/TESTS.md) · [Đoạn đối chiếu quỳ](docs/mkiii/motion/design.webp) · [Đối chiếu bay](docs/mkiii/motion/simulate.webp)

![Đầu, vai và cửa trên bản Mk.III thử nghiệm](docs/mkiii/views/c6-studio.jpg)

Các đường dẫn Suite và ứng dụng độc lập dưới đây vẫn mở Mk.II.

## Vulture Mk.II · Design & Simulation Suite

**Nguồn `integration/vulture-suite` tại [c608090](https://github.com/haiaquamarine/Virtual_vultureMan/commit/c60809064721188fe801bb2c5e1b7f26e5f433f7)** · [Hướng dẫn sử dụng và bài tập](docs/USER_GUIDE.md) · [Kiểm thử, checklist và giới hạn](docs/INTEGRATION_STATUS.md)

Vulture Suite cho phép chọn bộ phận trong Explore, chỉnh sửa trong Design, đo lại và chốt hình học cho một chuyến bay Simulate. Dự án JSON lưu được phiên bản đang áp dụng, cấu hình A/B, ghi chú và bản ghi chuyến bay. Ba ứng dụng độc lập và viewer gốc vẫn dùng được qua đường dẫn riêng.

## Chạy từ mã nguồn

Trong thư mục chứa `apps/` và `Vulture_MkII_Jet_Variant/`, dùng Python 3 để phục vụ các tệp qua localhost.

```bash
python -m http.server 8000 --bind 127.0.0.1
```

Trên Windows có thể thay `python` bằng `py`. Giữ terminal mở và dùng trình duyệt có WebGL 2. Nhấn Ctrl+C để dừng máy chủ.

### [Mở Vulture Suite](http://127.0.0.1:8000/apps/suite/)

- **Explore** — tìm `cockpit.hatch.l2`, chọn nhóm và nhấn **Mở trong Design**.
- **Design** — chọn nắp khoang lái, đặt tỉ lệ rộng X thành 1.2, nhấn **Áp dụng** rồi **Đo trong Explore**. Ở tư thế đứng mở cánh, kích thước X tăng từ khoảng 1,20 m lên 1,44 m.
- **Simulate** — chọn **Chuyến mới** rồi chọn bản đã áp dụng. Khi quay lại chuyến cũ, nhấn **Tiếp tục**. Mỗi chuyến giữ riêng phiên bản hình học.
- **Dự án** — lưu trước khi đóng tab. Bản nháp và lịch sử hoàn tác chỉ tồn tại trong phiên. Xem [các kiểu JSON hỗ trợ](docs/USER_GUIDE.md).

### Dùng từng ứng dụng độc lập

Dùng các trang dưới đây nếu muốn mở riêng một công cụ. Chỉnh sửa ở trang độc lập không tự đồng bộ sang Suite.

| Ứng dụng | Mở trên máy của bạn | Thử ngay | Hướng dẫn |
|---|---|---|---|
| 3D Model Explorer | [Explorer](http://127.0.0.1:8000/apps/explorer/) | Tìm cánh phải, chọn Cô lập rồi Đặt lại | [Thực hành](docs/EXPLORER_USER_GUIDE.md) · [Chạy nhanh](docs/EXPLORER_README.md) |
| Flight Simulator | [Flight](http://127.0.0.1:8000/apps/flight/) | Chọn Bám đuôi, giữ ↑ để cất cánh rồi nhấn L để hạ | [Thực hành](docs/FLIGHT_USER_GUIDE.md) · [Chạy nhanh](docs/FLIGHT_README.md) |
| Mechanical Design Studio | [Studio](http://127.0.0.1:8000/apps/mechanical/) | Chỉnh tỉ lệ rộng nắp khoang lái thành 1.1 rồi bỏ xem trước | [Thực hành](docs/MECHANICAL_USER_GUIDE.md) · [Chạy nhanh](docs/MECHANICAL_README.md) |

Bản [Explorer HTML](apps/explorer/vulture-explorer.html) và [Flight HTML](apps/flight/offline.html) mở trực tiếp sau khi tải tệp gốc. Studio dùng localhost, kể cả khi chạy từ [gói ZIP riêng](docs/MECHANICAL_README.md). Nếu dùng ZIP Studio, chỉ đường dẫn Studio có sẵn. [Viewer gốc](Vulture_MkII_Jet_Variant/viewers/vulture_mkii.html) vẫn mở độc lập.

## Gói localhost

Tải nhánh bằng **Code → Download ZIP** hoặc tạo gói gọn chứa Suite, ba ứng dụng, viewer, tài liệu, kiểm thử và công cụ từ gốc repo.

```bash
python apps/suite/tools/package.py Vulture-Suite.zip
```

Giải nén, vào thư mục `Vulture-Suite` rồi chạy máy chủ như trên. Có thể ngắt Internet khi chạy tại máy. Mở `index.html` của Suite bằng file:// sẽ thiếu quyền nạp module. Công cụ từ chối ghi đè ZIP đã tồn tại. Xem [cách kiểm tra bản phân phối](docs/SUITE_RELEASE.md).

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
