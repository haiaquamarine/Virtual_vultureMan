# Vulture Mk.III · Checklist C0–C10

**22/12/2026 · C0 hoàn thành. C1–C8 đã triển khai bản thử. C9 chờ nghiệm thu phần cứng. C10 đã bàn giao trong nhánh.** Nhánh `feature/vulture-mkiii-cinematic` tách từ `integration/vulture-suite` tại [c60809064721188fe801bb2c5e1b7f26e5f433f7](https://github.com/haiaquamarine/Virtual_vultureMan/commit/c60809064721188fe801bb2c5e1b7f26e5f433f7).

[Hướng dẫn từng mốc](CINEMATIC_DEVELOPMENT_GUIDE.md) · [Hồ sơ nền](cinematic/C0_BASELINE.md) · [20 ảnh](cinematic/reference/README.md) · [Dữ liệu đo](cinematic/baseline.json) · [Tình trạng Suite](INTEGRATION_STATUS.md)

[Dùng thử và ảnh minh chứng](mkiii/README.md) · [Kiểm thử](mkiii/TESTS.md) · [Nhật ký C1–C9 và vấn đề mở](#log-mkiii)

## Tiến độ

Dấu chọn C1–C8 ghi nhận phần triển khai và thử nghiệm trong phạm vi hiển thị. Các đánh giá thẩm mỹ, độ hở chưa xác định và phần cứng cần thử tiếp có trong bảng cuối trang.

- [x] [C0](CINEMATIC_DEVELOPMENT_GUIDE.md#c0) · Kiểm kê, ảnh đối chiếu, kích thước và định hướng thẩm mỹ.
  - [x] Ghi commit cha, SHA-256 viewer và các cây nguồn cần giữ.
  - [x] Đếm khớp, lớp, nhóm, hình học và vật liệu, tách hiệu ứng và mảnh rời.
  - [x] Đo tám tư thế, phân biệt dầm chính, khung cánh và kích thước phủ bì.
  - [x] Kiểm tra hai cổ chân, bậc lên xuống, mép cửa và tiếp xúc gối.
  - [x] Chụp 20 ảnh từ 11 góc, bao phủ cả tám tư thế, kèm tỉ lệ người ở góc quỳ.
  - [x] Lập bảng màu đề xuất, tiêu chí quan sát, hướng dẫn, nhật ký và danh sách vấn đề.
  - [x] Chạy hồi quy, kiểm thử C0, kiểm tra ảnh, chạy Suite trên Chromium và kiểm tra gói thử.
- [x] [C1](CINEMATIC_DEVELOPMENT_GUIDE.md#c1) · Kiến trúc, ID và phương án tương thích.
- [x] [C2](CINEMATIC_DEVELOPMENT_GUIDE.md#c2) · Dáng, đầu, thân, eo và chân.
- [x] [C3](CINEMATIC_DEVELOPMENT_GUIDE.md#c3) · Cánh, lông, đuôi và điểm gập.
- [x] [C4](CINEMATIC_DEVELOPMENT_GUIDE.md#c4) · Liên kết cơ khí, tiếp xúc và khoảng hở.
- [x] [C5](CINEMATIC_DEVELOPMENT_GUIDE.md#c5) · Khoang, lối vào và góc người lái.
- [x] [C6](CINEMATIC_DEVELOPMENT_GUIDE.md#c6) · Vật liệu, UV và chi tiết bề mặt.
- [x] [C7](CINEMATIC_DEVELOPMENT_GUIDE.md#c7) · Bối cảnh và ánh sáng.
- [x] [C8](CINEMATIC_DEVELOPMENT_GUIDE.md#c8) · Hoạt ảnh, camera và hiệu ứng.
- [ ] [C9](CINEMATIC_DEVELOPMENT_GUIDE.md#c9) · LOD, tích hợp và hiệu năng thiết bị.
  - [x] LOD 0–3, giữ mã chọn, thử ẩn lớp, mặt cắt, ghi chú, hoàn tác và GLB.
  - [x] Thử dự án cũ, lỗi tệp, quay lại Mk.II, mất WebGL, 30 lần chuyển chế độ, phát lại.
  - [x] Ghi chi phí đo được trong máy ảo và tách kết quả giả lập.
  - [ ] GPU thật, điện thoại thật, cảm ứng, tay cầm và ngưỡng FPS, p95, bộ nhớ đã thống nhất.
- [x] [C10](CINEMATIC_DEVELOPMENT_GUIDE.md#c10) · [Bộ ảnh, phim, gói trình diễn và bàn giao](c10/README.md).
  - [x] Lập bảng 9 cảnh, ghi camera, ánh sáng, phiên bản, nguồn âm thanh và giả định chuyển động.
  - [x] Chụp 13 ảnh, đặt 6 ảnh cùng điều kiện bên cạnh ảnh gốc C0.
  - [x] Kết xuất 720 khung 3D và kiểm tra phim trên trình phát độc lập.
  - [x] Dựng lại khung 67, kiểm tra ZIP sạch, chạy hồi quy và cập nhật hướng dẫn.
  - [x] Ghi [mã SHA-256](c10/SHA256SUMS) và vấn đề còn mở. Giữ nguyên trạng thái C9 và I8.

## Nhật ký C0 · 22/12/2026

C0 bổ sung hồ sơ và công cụ đo độc lập trong `tools/cinematic/`. Chúng đọc viewer bằng bộ đọc kiểm kê hiện có hoặc mở HTML cục bộ để chụp ảnh. Ứng dụng không nhập các công cụ này. Chưa có bộ nạp, mô hình, giao diện hay thay đổi định dạng dự án Mk.III.

### Bảo toàn nguồn

SHA-256 viewer trước và sau đều là `4ee3e97e854eefbc8de4aa4104afbe208894b7319338a1deda33bdb0b803ac59`. Các mã dưới đây là Git tree của commit cha. So chúng bằng `git ls-tree HEAD Vulture_MkII_Jet_Variant apps shared dist` với commit C0.

| Cây nguồn | Git tree giữ nguyên |
|---|---|
| `Vulture_MkII_Jet_Variant/` | `334e3d9546f4c4c2f6a7a464e51e40118eae9818` |
| `apps/` | `4c755557668e9eab3cc9b89e61df4747ac536768` |
| `shared/` | `79f201ba92f1018ac0daae51da608f8a16cb2801` |
| `dist/` | `03c877cbfa7cce50c66211020268edbfdefd0674` |

Thử nghiệm dùng bản sao 145 tệp khớp mã Git ở commit cha. Ba ảnh tham khảo đời cũ và ZIP phát hành không cần để chạy các bài thử, được giữ bằng cây Git gốc. ZIP tạo thử dùng đường dẫn tạm. Để đọc đủ hồ sơ và chạy các lệnh C0, lấy cả nhánh từ GitHub.

### Kiểm thử đã chạy

Node.js 24.24.0, Python 3, Playwright 1.62.1, Chromium 143.0.7499.0, WebGL 2 bằng SwiftShader. Chạy từ gốc repo. [Lệnh tái lập](CINEMATIC_DEVELOPMENT_GUIDE.md#kiem-thu) dùng cổng 8000 làm ví dụ.

| Lệnh hoặc bài kiểm tra | Kết quả |
|---|---|
| `node --test apps/*/tests/*.test.mjs` | 109/109 đạt, không bỏ qua |
| `node --test apps/*/tests/*.test.mjs tools/cinematic/*.test.mjs` | 115/115 đạt gồm 109 bài cũ và 6 bài [C0](../tools/cinematic/c0.test.mjs), không bỏ qua |
| `node tools/cinematic/audit.mjs --check` | Khớp dữ liệu kiểm kê, hộp bao tám tư thế, chốt và bậc |
| `node apps/flight/tools/build-offline.mjs --check` và `node apps/mechanical/tools/inventory.mjs --check` | HTML Flight và kiểm kê M1 khớp. Bộ Node kiểm tra cả nội dung Explorer ngoại tuyến |
| `node tools/cinematic/capture.cjs <thư-mục-mới>` | 20 JPEG, tất cả giải mã được ở 1136 × 832. Đã xem bảng ảnh và kiểm tra SHA-256 của từng tệp |
| `node apps/suite/tools/smoke.cjs http://127.0.0.1:8210` | Đạt ở 1440 × 900 và 390 × 844 giả lập, có thử xoay ngang. Nắp 1,20 → 1,44 → 1,20 m, nháp, áp dụng, A/B, hoàn tác, làm lại, tạm dừng, phát lại, nhập JSON, hủy và ghi chú Unicode |
| `node apps/suite/tools/navigation.cjs http://127.0.0.1:8211` | Đạt các ca liên kết trực tiếp, chặn lưu trữ, hủy, lỗi nạp, chuyển nhanh, phím tắt và thiếu WebGL 2 |
| `python apps/suite/tools/package.py <zip-mới>` rồi `python -m zipfile -t <zip-mới>` | Tạo và kiểm tra toàn vẹn gói thử thành công. Gói phát hành hiện có được giữ nguyên |

**Lỗi gặp khi chuẩn bị ảnh.** Lần đầu công cụ chụp ẩn thanh công cụ trước khi chọn camera nên Playwright hết thời gian chờ. Đã giới hạn việc ẩn vào đúng thời điểm chụp và chạy lại toàn bộ. Không sửa viewer. Kết quả giao diện dùng phần mềm giả lập, không dùng để kết luận FPS trên thiết bị thật.

### Vấn đề còn mở và nơi xử lý dự kiến

| Mã | Cách tái hiện và bằng chứng | Xử lý ở mốc sau |
|---|---|---|
| C0-01 | So `spread` và `ground`. Phủ bì 19,843 / 8,275 m khác số danh nghĩa 15,6 / khoảng 4,2 m | C2–C3 giữ số đo hiện tại làm mốc hình ảnh, ghi lý do nếu thay tỉ lệ |
| C0-02 | Chọn góc cổ chân. Cả hai chốt tiếp xúc với ty, cách mảnh gần nhất của cụm cổ chân và bàn chân khoảng 38 mm ở ba tư thế | C4 kiểm tra cách thể hiện điểm đỡ và chuyển động hai chiều |
| C0-03 | Quỳ và bật hình người 1,75 m. Mép thấp nhất của bậc dưới ở 1,625 m | C5 làm rõ đường tiếp cận từ sàn tới ghế |
| C0-04 | Đối chiếu [M1-01 đến M1-09](M1_DISCREPANCIES.md), đặc biệt số lông, mũi chân, góc nắp, các điểm neo | C1–C5 giữ dấu vết phiên bản và phân biệt đề xuất với thay đổi đã duyệt |
| C0-05 | Bản gốc khóa mã nguồn và số mảnh. Các mức đa giác Mk.III mới là dự kiến | C1 kiểm tra tương thích, C9 đo trên GPU, điện thoại và tay cầm thật. I8 vẫn mở |

**Cách đối chiếu lại.** Mở commit cha trong bản tải riêng để chạy Suite gốc. Mọi kết quả Mk.III về sau phải được lưu tách khỏi `baseline.json` và `reference/`. Thêm mục nhật ký mới theo ngày sau mỗi mốc, giữ lại các giới hạn của lần chạy trước.

<a name="log-mkiii"></a>

## Nhật ký C1–C9 · 22/12/2026

Mốc xuất phát [8e26806](https://github.com/haiaquamarine/Virtual_vultureMan/commit/8e2680664981949844a60af9955e9b6322f275af). Mở [điểm thử riêng](../cinematic/index.html) qua máy chủ localhost. [Hồ sơ kiểm tra](mkiii/README.md) ghi đầu vào, quy ước, từng trường hợp và kết quả. **Cách quay lại chung cho từng mốc** là chọn Mk.II trong bảng diện mạo, hoặc lưu dự án và mở ở Suite gốc. Các phiên bản trước và bộ tham chiếu C0 giữ nguyên.

| Mốc | Thay đổi và bằng chứng |
|---|---|
| C1 | [Danh mục v1](../cinematic/asset.json), kiểm 882 mesh, 451 nhóm Design, 251 nhóm Explore, bảy mã sửa được. Mẫu hỏng quay về Mk.II. |
| C2 | [Đầu và cổ](mkiii/views/c2-head.jpg), khung eo, ngực và gót. [Tám hộp bao](mkiii/measures.json) giữ điểm nối và phép đo gốc. |
| C3 | [Cánh](mkiii/views/c3-top.jpg), ba ổ mỗi bên, 16 lông chính và 12 lông phủ mỗi cánh, chín lan đuôi. Sửa sai trục gân lông phát hiện ở lượt chụp đầu tiên. |
| C4 | Hai giá cổ chân, ống, vòng, kẹp. [12 lượt đo](mkiii/measures.json) hai chiều đều cho tiếp xúc ở chốt–tai và bụng giá–khung. |
| C5 | [Thang bảy bậc](mkiii/views/c5-entry.jpg), thử sàn thay thế, người 1,75 m, chi tiết buồng lái, HUD. Nới khung góc quỳ. Đo sáu lượt nắp với bệ và nóc. |
| C6 | [Bảng mẫu](mkiii/views/c6-swatches.jpg), bản đồ tuyến tính sinh cục bộ, vát mép, mòn ở khóa và ty. GLB kiểm tra hai màu giữ nguyên 882 mesh Mk.II. |
| C7 | Studio, nhà chứa, núi, đường băng. Tách hiệu ứng, loại bầu trời ban ngày của Flight khi chọn đêm. [Phép thử đèn và ống kính](mkiii/TESTS.md). |
| C8 | [Đứng và quỳ](mkiii/motion/design.webp), [phát lại bốn cổng](mkiii/motion/simulate.webp), hiệu ứng theo mẫu bay, bốn camera, giảm chuyển động. |
| C9 | Bốn LOD, kiểm thử liên chế độ và [30 lần chuyển](mkiii/cycles.txt). 123 kiểm thử tự động đạt. [Lệnh và chi phí](mkiii/TESTS.md). |

**Bảo toàn.** SHA-256 viewer trước và sau vẫn là `4ee3e97e854eefbc8de4aa4104afbe208894b7319338a1deda33bdb0b803ac59`. 20 ảnh C0 đúng mã băm. Các cây bảo vệ giữ mã như bảng C0. Không thay đổi I8. Tại thời điểm chốt C1–C9, C10 chưa thực hiện.

### Các vấn đề còn mở

| Mã | Phạm vi và cách kiểm tra tiếp |
|---|---|
| C2-01 | Bản dựng thủ tục vẫn có các mặt phẳng và góc cứng, nhất là vùng mỏ, cổ và cẳng. Cần duyệt mỹ thuật ở cự ly quay thật. Chưa đánh giá đạt chất lượng phim. |
| C3-01 | Dầm và sải phủ bì khác nhau. Cần rà từng khe lông, vai, dây và vỏ hai bên trong các chuyển động xen giữa. Dữ liệu hiện có chỉ sàng lọc các ổ phải và kiểm tra hình ở góc mẫu. |
| C4-01 | Giá mới nối được về mặt hiển thị. Zero không cho biết độ xuyên. Phép đo chủ động của Design vẫn thấy khoảng hở Mk.II. Chưa đo sâu xuyên hay kiểm tra tải. |
| C5-01 | Nắp–bệ và nắp–nóc có mẫu 0, kể cả ở biên trên. Cần rà tổ hợp tham số độc lập và đường quét tay vịn. Thang co giãn theo bậc cũ, chưa mô phỏng cơ cấu cất thang. Người mẫu chỉ dùng so tỉ lệ. |
| C6-01 | Mật độ UV sau co giãn và đường nối ở góc lướt cần duyệt thêm. Kính dùng vật liệu tối. GLB và phép đo không bao gồm hình học bổ sung. |
| C7-01 | Phản xạ phòng, quầng sáng và làm mờ là xấp xỉ. Sương gần khó phân biệt. Nhà chứa và nền không có va chạm, có thể che máy khi bay xuyên. |
| C8-01 | Độ trễ áp dụng ở chi tiết lông. Đường bay, động tác, luồng gốc và giải tiếp xúc của Mk.II vẫn giữ nguyên. Chưa kiểm tra liên tục trượt từng mũi chân và mọi trường hợp đổi hướng giữa chừng. |
| C9-01 | Chưa đo GPU thật, VRAM, cảm ứng và tay cầm thật. Cần chốt thiết bị mục tiêu, ngưỡng tải, FPS, p95 và bộ nhớ rồi chạy lại. Chưa có kết luận hiệu năng phát hành. |
| C9-02 | Bộ nối phụ thuộc phiên bản Suite. Nếu đổi mã nguồn, cần đối chiếu mốc ghim và chạy lại hồi quy. Không bỏ kiểm tra SHA. |

## Nhật ký C10 · 22/12/2026

**Đầu vào** là [e36bca0](https://github.com/haiaquamarine/Virtual_vultureMan/commit/e36bca0f7a298e64fd9c0e441f1ac3a9b6a325f4). Xem [hồ sơ dựng và bảng cảnh](c10/README.md), [phim](../delivery/film/Vulture-MkIII.mp4), [gói cục bộ](../delivery/interactive/Vulture-MkIII-local.zip) và [21 mã SHA-256](c10/SHA256SUMS). Toàn bộ mã dựng nằm trong `cinematic/delivery/`. Trang xem phim riêng tại `/delivery/`. Bản tương tác sử dụng mã C1–C9 hiện có. C10 không thêm phụ thuộc cho ứng dụng.

### Kết quả thực chạy

- Linux, Node.js 24.24.0, Python 3.12.16, Chromium 143.0.7499.0, Playwright 1.62.1, Three.js r183, ANGLE SwiftShader, FFmpeg 7.1.6. Không dùng kết quả trên máy ảo để nghiệm thu GPU.
- **126/126 kiểm thử Node đạt**, không bỏ qua. Ba bài mới kiểm tra thời gian, camera và điểm cắt, thời điểm chọn ảnh, độ dài và tính lặp lại của âm thanh. Bài chọn ảnh phát hiện khung 424 còn đang mở cánh. Đã chuyển ảnh sang khung 430 và chạy lại cả bộ.
- **Dựng và kiểm phim.** Kiểm tra trước 25 khung, dựng 720 khung ở 1280 × 540, 24 fps. Dựng lại riêng khung 67 trong trình duyệt mới và so `cmp` trùng từng byte. ffprobe đếm 720 khung và hai luồng dài 30 giây. FFmpeg giải mã hết, FFplay phát đến cuối, mã thoát 0, không ghi cảnh báo với đầu ra SDL giả lập. Xem lại bảng ảnh trích mỗi hai giây. Chưa nghe trên loa thật.
- **Trang chiếu.** Kiểm tra 1440 và 390 px, đủ 13 ảnh, sáu cặp 1136 × 832, phóng to, phím mũi tên và Esc. Lượt đầu tua không ổn định với máy chủ HTTP cục bộ. Đã nạp phim vào Blob để tua độc lập với hỗ trợ Range. Chạy lại đạt cả năm mốc 0, 6, 12, 18, 25 giây. Chromium phát từ đầu đến sự kiện kết thúc ở giây 30, báo 720 khung và không có lỗi video. Đã sửa bước chụp đối chiếu để phục hồi đúng vật liệu sàn C0 trước khi vẽ.
- **Gói dùng thử.** Giải nén mới, 83 tệp, 82/82 mã trong `SHA256SUMS` đúng. Đóng gói lại bằng cùng phiên bản Python cho kết quả giống từng byte. Chặn mọi yêu cầu HTTP khác nguồn localhost. Đã mở Explore, bật người, đổi Mk.II rồi trở lại Mk.III, áp dụng hệ số rộng trong Design, chạy demo Simulate, mở Suite gốc và viewer. Không báo thiếu tệp hay tải ngoài. Công cụ đóng gói Suite cũ tạo được ZIP riêng 145 tệp và kiểm tra nén đạt.
- **Hồi quy.** Flight ngoại tuyến đúng 382.993 byte. Kiểm kê Mechanical, audit C0, danh mục, tám tư thế, 12 lượt chuyển và sáu lượt nắp đều khớp. 20/20 ảnh gốc trong kho đúng SHA-256. Điều hướng Suite đạt khi thử liên kết sâu, bàn phím, chuyển nhanh, chặn lưu trữ, mất tệp và thiếu WebGL 2.
- **Suite gốc.** Luồng chọn nắp, áp dụng, đo A/B, hoàn tác, phát lại, hủy và tải JSON, ghi chú Unicode đạt ở 1440 × 900. Lượt giả lập 390 × 844 có một lần đọc trạng thái cũ. Chạy lại riêng với `ONLY_MOBILE=1` đạt cả ba nhóm, gồm xoay sang 844 × 390. Xem C10-03.

**Chụp lại C0.** Tạo đủ 20 JPEG trong thư mục mới, 17 tệp trùng từng byte. Ba tệp chụp lại khác SHA-256. Dùng Pillow để tính trung bình trị tuyệt đối của hiệu hai ảnh RGB trên tất cả pixel và kênh, theo thang 0–255. Kết quả là 0,00080 với `boarding-front`, 0,01128 với `spread-wingRoot` và 0,16419 với `boarding-cockpit`. Chưa tách được ảnh hưởng của thời điểm chụp và kết xuất phần mềm. Giữ bộ C0 gốc làm chuẩn cho cả sáu cặp so sánh.

### Lệnh đối chiếu

Chạy ở gốc repo. Đặt `origin=http://127.0.0.1:8000` và `out=$(mktemp -d)`. Dùng máy chủ và môi trường trong [hướng dẫn C10](c10/README.md) cho các bài trình duyệt. Hồ sơ này cũng ghi lệnh dựng khung, mã hóa, thử ZIP sạch và thử trang chiếu.

```bash
node --test apps/*/tests/*.test.mjs tools/cinematic/*.test.mjs cinematic/tests/*.test.mjs
node apps/flight/tools/build-offline.mjs --check
node apps/mechanical/tools/inventory.mjs --check
node tools/cinematic/audit.mjs --check
node cinematic/tools/measure.mjs --check
node cinematic/tools/catalog.mjs | cmp - cinematic/asset.json
(cd docs/cinematic/reference && sha256sum -c SHA256SUMS)
sha256sum -c docs/c10/SHA256SUMS
node tools/cinematic/capture.cjs "$out/c0"
python apps/suite/tools/package.py "$out/Suite.zip"
python -m zipfile -t "$out/Suite.zip"
node apps/suite/tools/smoke.cjs "$origin"
ONLY_MOBILE=1 node apps/suite/tools/smoke.cjs "$origin"
node apps/suite/tools/navigation.cjs "$origin"
movie=delivery/film/Vulture-MkIII.mp4
ffprobe -v error -count_frames -show_streams "$movie"
ffmpeg -xerror -i "$movie" -vf 'blackdetect=d=0.55:pix_th=0.05,freezedetect=n=-55dB:d=0.5' -af volumedetect -f null -
SDL_VIDEODRIVER=dummy SDL_AUDIODRIVER=dummy SDL_RENDER_DRIVER=software ffplay -autoexit -loglevel warning "$movie"
```

**Bảo toàn và quay lại.** SHA-256 của viewer trước và sau là `4ee3e97e854eefbc8de4aa4104afbe208894b7319338a1deda33bdb0b803ac59`. Đối chiếu mã cây Git cho `Vulture_MkII_Jet_Variant`, `apps`, `shared`, `dist`, `docs/cinematic` và `tools/cinematic` với đầu vào. Để dùng lại bản cũ, mở `/apps/suite/` hoặc đường dẫn viewer nền. Không cần thay thế ZIP cũ, di chuyển dữ liệu hay hợp nhất nhánh.

### Vấn đề còn mở sau C10

- **C10-01.** Cảnh bay, góc nghiêng và chuyển động địa hình được dàn dựng. Có cắt cảnh, chưa kiểm chứng quỹ đạo vật lý. Chất lượng bề mặt và rìa cánh chịu giới hạn WebGL, mức 2 và nén 1280 × 540. Cần đánh giá trên màn hình và loa thật.
- **C10-02.** Chưa thử Safari, Firefox, thiết bị cảm ứng thật và máy thiếu bộ giải mã H.264/AAC. Có thể tải MP4 và mở bằng trình phát độc lập. Trạng thái C9 và I8 cùng các giới hạn C1–C9 ở trên vẫn giữ nguyên.
- **C10-03.** Bài `apps/suite/tools/smoke.cjs` dòng 91 có thể đọc `Giả lập` khi thanh trạng thái đang báo `Đang nạp Simulate…` thay vì chờ `Phát lại` sau khi thay dự án giữ nguyên hash. Lỗi xuất hiện trong lượt đầu chạy đồng thời với kết xuất, không lặp lại ở lần thử riêng. Chưa xác định tần suất. Giữ nguyên Suite và bài thử gốc. Khi điều tra, đối chiếu thời điểm đóng hộp thoại và thay iframe theo [bộ chạy Mk.III](../cinematic/tools/regress.cjs).

## Kiểm tra hướng dẫn sử dụng · 22/12/2026

- [x] Thêm [hướng dẫn Mk.III](CINEMATIC_USER_GUIDE.md) và liên kết từ README trên nền [653c418](https://github.com/haiaquamarine/Virtual_vultureMan/commit/653c418c5b54b9d15bfda4e90a613f4fc6c2049f). Phạm vi chỉ gồm tài liệu. Giữ nguyên trạng thái C9, I8 và các vấn đề đã ghi.
- [x] Chạy `node --test apps/*/tests/*.test.mjs tools/cinematic/*.test.mjs cinematic/tests/*.test.mjs` đạt 126/126. Kiểm tra SHA-256 đúng 20 ảnh C0 và 21 tệp bàn giao C10. Viewer trước và sau vẫn là `4ee3e97e854eefbc8de4aa4104afbe208894b7319338a1deda33bdb0b803ac59`.
- [x] Chạy `node cinematic/tools/regress.cjs "$origin" smoke` tại 1440 × 900 và 390 × 844 giả lập, gồm chuyển chế độ, đo 1,200 → 1,440 → 1,200 m, áp dụng, hoàn tác, làm lại, ghim A/B, tạm dừng chuyến, nhập JSON và ghi chú Unicode. `node cinematic/tools/workflow.cjs "$origin"` đạt ở bốn mức chi tiết và xuất GLB 882 mảnh.
- [x] Thử thêm bằng Playwright trên Chromium 143.0.7499.0 với SwiftShader, đổi thang sang sàn khi quỳ. Lặp bài đo nắp và bệ cửa ở 8 khoảng mỗi chặng. Mỗi lượt có 17 mẫu, tại 3 giây lần lượt được 0,9597846 m và 0,9535649 m sau khi bù 0,1 rad.
- [x] `node cinematic/delivery/presentation.cjs "$origin"` đạt với 13 ảnh, sáu cặp đối chiếu và năm mốc phim. Dùng `node cinematic/delivery/render.cjs "$origin" "$out/frame67" 67` rồi `cmp "$out/frame67/0067.jpg" docs/c10/stills/hangar.jpg` cho kết quả trùng từng byte. Dùng máy chủ và thư mục tạm như mục lệnh C10.
- [x] Kiểm tra Markdown bằng Pandoc ở chế độ GFM, đối chiếu các liên kết nội bộ và mở kiểm tra 14 ảnh minh họa. Chưa thử các bước cài đặt trên Windows, macOS hay thao tác trên điện thoại và tay cầm thật. Bộ thử Mk.III đạt ở lượt này, vẫn giữ ghi nhận C10-03 của bài Suite gốc.
