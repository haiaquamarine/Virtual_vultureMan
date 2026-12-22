# Vulture Mk.III · Checklist C0–C10

**22/12/2026 · C0 hoàn thành. C1 chưa bắt đầu.** Nhánh `feature/vulture-mkiii-cinematic` tách từ `integration/vulture-suite` tại [c60809064721188fe801bb2c5e1b7f26e5f433f7](https://github.com/haiaquamarine/Virtual_vultureMan/commit/c60809064721188fe801bb2c5e1b7f26e5f433f7).

[Hướng dẫn từng mốc](CINEMATIC_DEVELOPMENT_GUIDE.md) · [Hồ sơ nền](cinematic/C0_BASELINE.md) · [20 ảnh](cinematic/reference/README.md) · [Dữ liệu đo](cinematic/baseline.json) · [Tình trạng Suite](INTEGRATION_STATUS.md)

## Tiến độ

- [x] [C0](CINEMATIC_DEVELOPMENT_GUIDE.md#c0) · Kiểm kê, ảnh đối chiếu, kích thước và định hướng thẩm mỹ.
  - [x] Ghi commit cha, SHA-256 viewer và các cây nguồn cần giữ.
  - [x] Đếm khớp, lớp, nhóm, hình học và vật liệu, tách hiệu ứng và mảnh rời.
  - [x] Đo tám tư thế, phân biệt dầm chính, khung cánh và kích thước phủ bì.
  - [x] Kiểm tra hai cổ chân, bậc lên xuống, mép cửa và tiếp xúc gối.
  - [x] Chụp 20 ảnh từ 11 góc, bao phủ cả tám tư thế, kèm tỉ lệ người ở góc quỳ.
  - [x] Lập bảng màu đề xuất, tiêu chí quan sát, hướng dẫn, nhật ký và danh sách vấn đề.
  - [x] Chạy hồi quy, kiểm thử C0, kiểm tra ảnh, chạy Suite trên Chromium và kiểm tra gói thử.
- [ ] [C1](CINEMATIC_DEVELOPMENT_GUIDE.md#c1) · Kiến trúc, ID và phương án tương thích.
- [ ] [C2](CINEMATIC_DEVELOPMENT_GUIDE.md#c2) · Dáng, đầu, thân, eo và chân.
- [ ] [C3](CINEMATIC_DEVELOPMENT_GUIDE.md#c3) · Cánh, lông, đuôi và điểm gập.
- [ ] [C4](CINEMATIC_DEVELOPMENT_GUIDE.md#c4) · Liên kết cơ khí, tiếp xúc và khoảng hở.
- [ ] [C5](CINEMATIC_DEVELOPMENT_GUIDE.md#c5) · Khoang, lối vào và góc người lái.
- [ ] [C6](CINEMATIC_DEVELOPMENT_GUIDE.md#c6) · Vật liệu, UV và chi tiết bề mặt.
- [ ] [C7](CINEMATIC_DEVELOPMENT_GUIDE.md#c7) · Bối cảnh và ánh sáng.
- [ ] [C8](CINEMATIC_DEVELOPMENT_GUIDE.md#c8) · Hoạt ảnh, camera và hiệu ứng.
- [ ] [C9](CINEMATIC_DEVELOPMENT_GUIDE.md#c9) · LOD, tích hợp và hiệu năng thiết bị.
- [ ] [C10](CINEMATIC_DEVELOPMENT_GUIDE.md#c10) · Bộ ảnh, phim, gói trình diễn và bàn giao.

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
