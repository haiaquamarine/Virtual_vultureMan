# Vulture Mk.III · Checklist C0–C10

**22/12/2026 · C0 hoàn thành. C1–C8 đã triển khai bản thử. C9 chờ nghiệm thu phần cứng. C10 chưa bắt đầu.** Nhánh `feature/vulture-mkiii-cinematic` tách từ `integration/vulture-suite` tại [c60809064721188fe801bb2c5e1b7f26e5f433f7](https://github.com/haiaquamarine/Virtual_vultureMan/commit/c60809064721188fe801bb2c5e1b7f26e5f433f7).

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

**Bảo toàn.** SHA-256 viewer trước và sau vẫn là `4ee3e97e854eefbc8de4aa4104afbe208894b7319338a1deda33bdb0b803ac59`. 20 ảnh C0 đúng mã băm. Các cây bảo vệ giữ mã như bảng C0. Không thay đổi I8. C10 chưa thực hiện.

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
