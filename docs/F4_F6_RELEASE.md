# Flight Simulator — Báo cáo F4–F6

[Hướng dẫn người lái](FLIGHT_README.md) · [Bản HTML offline](../apps/flight/offline.html) · [Checklist](FLIGHT_DEVELOPMENT_GUIDE.md)

Bản phát hành trên nhánh `feature/flight-simulator` tiếp nối F3 tại `5cfbe07`. Các giả định dưới đây chỉ dùng trong mô phỏng arcade hư cấu. Không dùng để dự đoán khả năng bay thật.

## F4 — Khu tập luyện

[Quy tắc sân tập](../apps/flight/src/course.mjs) áp dụng cho gốc mô phỏng, theo mét. X và Z từ −60 đến +60, Y từ 0 đến 40. Khi chạm biên, thành phần vận tốc hướng ra ngoài về 0. Mô hình vẫn có thể quay vào trong. Chạm sàn dừng chuyển động tịnh tiến. HUD cảnh báo khi đến biên hoặc trần.

[Địa hình](../apps/flight/src/landscape.mjs) gồm ba dải núi tạo từ hạt giống cố định `43127`, bao quanh sân bằng phẳng. Núi nằm ngoài vùng điều khiển và chỉ có tác dụng minh họa. Các cổng là mốc dẫn đường. Một bước mô phỏng được tính qua cổng khi gốc mô hình cách tâm cổng hiện tại tối đa 4,5 m trong không gian ba chiều. Không kiểm tra việc luồn cả sải cánh qua vòng. Sau cổng cuối, hạ cánh trong bán kính 3,5 m từ tâm sân để hoàn tất.

Camera Điện ảnh lấy thời gian mô phỏng làm tham số quay quanh mô hình. Khi tạm dừng, camera dừng theo. Camera, HUD và đồ họa không ghi ngược vào trạng thái. Mũi tên hướng tới cổng lấy hướng thân làm chuẩn, kể cả khi xem từ phía trước.

## F5 — Điều khiển và bản ghi

- [Tay cầm và cần cảm ứng](../apps/flight/src/controllers.mjs) đóng góp vào cùng lệnh với bàn phím. Tay cầm chuẩn dùng các trục 0, 1, 2, 3 và nút 0 để hạ cánh. Vùng chết 15%, làm tròn đến 0,001. Sau mất focus hoặc đổi thiết bị, cần về trung tính trước khi nhận lệnh. Hai cần ảo theo dõi từng pointer và nhả khi bị hủy.
- [Ánh xạ phím](../apps/flight/src/input.mjs) lưu theo khóa `vulture.flight.keys.v1` trong localStorage. Cấu hình thiếu, trùng hoặc sai mã phím được bỏ qua. Ứng dụng vẫn chạy khi trình duyệt chặn lưu trữ.
- [Nhật ký](../apps/flight/src/journal.mjs) hiển thị thống kê tính theo bước mô phỏng gồm quãng đường 3D, tốc độ lớn nhất, độ cao lớn nhất, thời gian và số cổng. Bản ghi tự động chỉ giữ 36.000 bước đầu, tương đương 10 phút ở 60 bước/giây. Khi đầy, chuyến bay vẫn tiếp tục.
- [Replay](../apps/flight/src/replay.mjs) lưu lệnh đã kết hợp sau bước đọc thiết bị. Phát lại trên đồng hồ riêng, chặn điều khiển lái, dừng đúng bước cuối và cho phép quay về chuyến gốc đang tạm dừng. Tải lại trang hoặc đặt lại chuyến gốc làm mất bản ghi trong bộ nhớ. Hãy lưu JSON trước.

### Định dạng nhập

Giới hạn 4.000.000 byte. Chỉ chấp nhận đúng bốn trường. Ví dụ dưới đây ra lệnh lên trong 60 bước và thả trong 60 bước.

```json
{
  "version": 3,
  "seed": 43127,
  "ticks": 120,
  "events": [[0, 0, 1, 0, 0, 0], [60, 0, 0, 0, 0, 0]]
}
```

Mỗi hàng gồm tick bắt đầu, dịch phải, lên, tiến, xoay phải và lệnh hạ cánh. Lệnh giữ đến hàng kế tiếp. Tick đầu là 0, tăng nghiêm ngặt và nhỏ hơn `ticks`. Bốn trục là số hữu hạn trong [−1, 1]. Hạ cánh là 0 hoặc 1. Số bước từ 1 đến 36.000. Tệp sai phiên bản, sai hạt giống, thừa trường hoặc chứa dữ liệu lỗi bị từ chối trước khi thay phiên phát. Bản mẫu chạy 1.569 bước, khoảng 99,91 m, đạt 6 m, qua đủ bốn cổng và dừng tại sân.

## F6 — Đóng gói và hiệu năng

[Trình đóng gói](../apps/flight/tools/build-offline.mjs) tạo một HTML chứa CSS, module JavaScript và viewer nền nén gzip. Tệp dùng import map, không cần CDN. Khi khởi chạy vẫn kiểm tra SHA-256 của viewer trước khi lấy rig. Không sửa HTML nền hay ghi lại cấu trúc khớp vào viewer.

| Thành phần | SHA-256 |
|---|---|
| Viewer nền | `4ee3e97e854eefbc8de4aa4104afbe208894b7319338a1deda33bdb0b803ac59` |
| `apps/flight/offline.html` (382.993 byte) | `90aa07598bac74ec6ccec33ca14913d042781c9feea70d39575acc0ee21ef706` |

[Gộp hình học](../apps/flight/src/batching.mjs) chỉ áp dụng cho các mesh đặc, tĩnh, chung cha và vật liệu. Giảm 365 mesh hiển thị riêng trên rig kiểm thử. So sánh trước và sau cho cùng số tam giác và kích thước bao trong sai số 10⁻⁵ m ở năm mức chuyển tư thế. Giới hạn canvas khoảng 580.000 pixel và tỉ lệ điểm ảnh tối đa 1,5. Giới hạn này có thể giảm độ nét trên màn hình lớn.

### Đo trực tiếp trong trình duyệt

Linux, CPU AMD EPYC 9V74, 9 bộ xử lý logic mà môi trường báo cáo. Chromium headless 143.0.7499.0, ANGLE Vulkan SwiftShader bằng CPU, deviceScaleFactor = 1. [Công cụ đo](../apps/flight/tools/benchmark.cjs) chọn Bám đuôi, bay lên ít nhất 5 m, xoay phải, chờ 1,5 giây rồi đếm nhịp requestAnimationFrame trong ít nhất 10 giây khi cảnh đang chuyển động. P95 là phân vị 95 của khoảng thời gian giữa hai nhịp. Dưới đây là các lượt chạy riêng, không chạy song song với phiên trình duyệt khác.

| Bản | Cửa sổ | Canvas | Khung / thời gian | FPS trung bình | P95 | Bước mô phỏng |
|---|---|---|---|---:|---:|---:|
| F3 | 1440×900 | 1066×832 | 43 / 10,082 s | 4,26 | 468 ms | 610 |
| F6 | 1440×900 | 862×672 | 51 / 10,093 s | 5,05 | 355 ms | 610 |
| F3 | 390×844 | 390×312 | 92 / 10,065 s | 9,14 | 200 ms | 609 |
| F6 | 390×844 | 390×312 | 95 / 10,054 s | 9,45 | 205 ms | 608 |

**Môi trường này chưa đạt 30 FPS thực.** Kích thước canvas desktop thay đổi giữa F3 và F6. Một lượt đo mỗi cấu hình không đủ để kết luận mức cải thiện chung. Một lượt F6 khác ghi nhận 5,17 và 5,77 FPS, trong đó lượt màn hình nhỏ trùng thời gian chạy thử offline. Các kiểm thử 30/60/120 Hz dùng nhịp thời gian giả lập để xác nhận tính nhất quán, độc lập với số FPS đo ở đây.

### Cách kiểm tra lại

Từ thư mục gốc, dùng Node.js 20 trở lên. Chạy lệnh đầu để tạo lại bản HTML khi đổi mã nguồn. Khi chỉ kiểm tra bản đã commit, bắt đầu ở lệnh thứ hai.

```bash
node apps/flight/tools/build-offline.mjs
node apps/flight/tools/build-offline.mjs --check
node --test apps/flight/tests/*.test.mjs
python -m http.server 8000
```

Trong terminal khác, dùng môi trường có Playwright và Chromium. Bài offline tự mở đường dẫn file và tắt mạng. Hai công cụ còn lại dùng localhost.

```bash
node apps/flight/tools/browser-smoke.cjs
node apps/flight/tools/release-smoke.cjs
node apps/flight/tools/benchmark.cjs
```

### Kết quả và vấn đề chưa giải quyết

- Node.js 24.24.0 đạt 33/33, qua kiểm tra cú pháp. Kết quả cuối của bản mẫu trùng ở 30, 60 và 120 Hz giả lập. Đã thử giới hạn khu vực, thứ tự cổng, tệp lỗi, giới hạn thời lượng, gián đoạn phát lại và trở về chuyến gốc.
- Chromium qua kiểm thử ở 1440×900 và 390×844 giả lập cảm ứng, gồm đổi phím, tải lại trang giữ phím, mất focus, tab ẩn giả lập 5 giây, thay đổi kích thước và cảnh báo thiếu WebGL 2. Không ghi nhận lỗi JavaScript hay console trong các lượt kiểm thử giao diện.
- Tệp offline qua thử nghiệm ngắt mạng, không yêu cầu HTTP(S). Kiểm tra hai điểm chạm, xuất và nhập lại JSON, từ chối tệp sai, phát hết bản ghi, camera Điện ảnh, bay mẫu và khôi phục phiên.
- Còn cần đo trên GPU, điện thoại và tay cầm vật lý. Tay cầm được kiểm tra bằng dữ liệu giả lập. Chưa xác minh Firefox, Safari hoặc chế độ bảo mật chặn module nhúng. Trình duyệt cần WebGL 2, Web Crypto, import map, giải nén gzip và cho phép module data/blob.
- Chưa mô phỏng va chạm từng bộ phận với địa hình, chưa có nội thất tương tác. Bản ghi phiên bản 3 không mang theo góc camera và chưa hỗ trợ chuyển đổi định dạng giữa các thế hệ mô phỏng.
