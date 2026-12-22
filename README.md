# Vulture Mk.II — Flight Simulator

Nhánh `feature/flight-simulator` đã triển khai **F0–F6**. Bay qua bốn cổng trên cao nguyên, hạ cánh ở sân xuất phát, xem lại hành trình và lưu bản ghi. Số liệu và cảnh quan đều là giả định cho trò chơi arcade phi tác chiến.

**[Hướng dẫn sử dụng Flight Simulator](docs/USER_GUIDE.md)** gồm 8 bài thực hành có kết quả đối chiếu, từ cất cánh, đổi camera, bay qua bốn cổng đến lưu và phát lại chuyến bay. Xem thêm bảng điều khiển cảm ứng, tay cầm và cách xử lý lỗi thường gặp trong hướng dẫn.

## Chạy ngay bằng một tệp

Tải [offline.html](apps/flight/offline.html) bằng **Download raw file** trên GitHub, sau đó mở tệp bằng trình duyệt hiện đại có WebGL 2. Không cần mạng hay máy chủ. Để xem trước, chọn **Nhật ký bay → Bay mẫu**. Sau khi xem, chọn **Nhật ký bay → Về chuyến bay đang dở** rồi nhấn **Tiếp tục**.

## Chạy từ mã nguồn

Nếu đã có repo, chuyển sang nhánh mô phỏng và cập nhật mã. Chạy các lệnh sau từ thư mục gốc của repo.

```bash
git switch feature/flight-simulator
git pull --ff-only
python -m http.server 8000 --bind 127.0.0.1
```

Trên Windows có thể dùng `py` thay `python`. Mở [Flight Simulator](http://localhost:8000/apps/flight/) trong trình duyệt có WebGL 2. Giữ terminal mở trong khi dùng, nhấn `Ctrl+C` để dừng máy chủ. Ứng dụng dùng Three.js có sẵn trong repo, không cần cài gói npm.

## Thử chuyến bay đầu tiên

1. Chọn **Bám đuôi** ở góc trên trái. Giữ `↑` đến khi độ cao khoảng 5 m rồi thả. Mk.II mở cánh, thu chân và chuyển sang **Bay treo**.
2. Giữ `W` để tiến. Khi đủ độ cao và tốc độ tiến, HUD hiện **Hành trình** và thân nghiêng dần về trước.
3. Vẫn giữ `W`, nhấn `E` để rẽ phải. Thả `E` khi hướng đạt khoảng 090°. Bạn đang tiến về phía +X. Thả `W` để giảm tốc về bay treo.
4. Chọn **Buồng lái** để xem thước hướng. Nhấn **Tạm dừng**, rồi thử chuyển qua **Xoay tự do** để quan sát cánh và chân. Các số liệu bay sẽ giữ nguyên.
5. Chọn **Tiếp tục** rồi nhấn `L` một lần. Mk.II tự giảm tốc và hạ xuống mặt lưới. Để hủy khi còn trên không, giữ `↑`. **Đặt lại** đưa mô hình về gốc, gập cánh, hướng 000° và trả camera về Xoay tự do.

## Hoàn thành đường bay bốn cổng

Chọn **Đặt lại** rồi **Bám đuôi**. Nếu muốn giữ bản ghi trước, hãy chọn **Nhật ký bay → Lưu JSON** trước khi đặt lại. Giữ hướng 000° và bay lên độ cao khoảng 6 m. Mũi tên trên màn hình tính theo hướng thân. Khoảng cách bên cạnh mũi tên là khoảng cách ngang tới tâm cổng.

| Chặng | Thao tác ở hướng 000° | Tâm cổng theo X, Y, Z (m) |
|---|---|---|
| 1 | Giữ `W` để tiến | 0, 6, 22 |
| 2 | Thả `W`, giữ `D` để dịch phải | 22, 6, 22 |
| 3 | Thả `D`, giữ `S` để lùi | 22, 6, 0 |
| 4 | Thả `S`, giữ `A` để về sân | 0, 6, 0 |
| Đích | Khi gần tâm sân, thả các phím và nhấn `L` | 0, 0, 0 |

Cổng vàng là cổng cần qua. Khi tới trong phạm vi 4,5 m tính từ tâm cổng, bộ đếm sẽ tăng. Hãy tiếp tục tới gần tâm rồi mới đổi hướng để tránh đi chéo lệch cổng kế tiếp. Nếu bay ngang đúng vị trí mà chưa được tính, kiểm tra độ cao. Để hoàn tất, hạ cánh trong bán kính 3,5 m từ gốc sau cổng 4. Biên ngang ở ±60 m trên mỗi trục, trần 40 m.

## Bảng điều khiển mặc định

| Phím | Thao tác |
|---|---|
| `↑` / `↓` | Lên / xuống thủ công. Thả phím để giảm tốc dần |
| `W` / `S` | Tiến / lùi theo hướng thân sau khi cất cánh |
| `A` / `D` | Dịch ngang trái / phải, giữ nguyên hướng thân |
| `Q` / `E` | Xoay thân trái / phải. Có thể xoay tại chỗ trên mặt đất |
| `L` | Yêu cầu hạ cánh tự động khi đang bay |
| Phím cách | Tạm dừng / tiếp tục khi con trỏ đang ở vùng 3D |

Có thể giữ các nút trên màn hình, kể cả nhiều hướng cùng lúc. Chọn **Đổi phím**, chọn thao tác, nhấn phím chữ, số hoặc mũi tên rồi chọn **Đóng**. Nếu trùng phím, hai thao tác sẽ đổi chỗ. **Mặc định** khôi phục bảng trên. Ứng dụng lưu phím trong trình duyệt nếu được phép. Với cửa sổ riêng tư hoặc tệp offline, cấu hình có thể chỉ tồn tại trong phiên hiện tại.

- **Cần lái cảm ứng** dùng cần trái để tiến, lùi và dịch ngang. Cần phải dùng để xoay và thay đổi độ cao. Có thể dùng hai cần cùng lúc. Nút **Bàn phím** đưa giao diện về các nút giữ.
- **Tay cầm chuẩn** dùng hai cần giống giao diện cảm ứng. Nhấn một nút để trình duyệt nhận thiết bị, thả cả hai cần về giữa, sau đó bắt đầu lái. Nút đầu tiên, thường là A, yêu cầu hạ cánh. Sau khi đổi tab hoặc tạm dừng, thả cần và nút trước khi tiếp tục.
- **Camera Điện ảnh** tự quay quanh mô hình theo thời gian mô phỏng. Khi phát lại, có thể đổi tự do giữa cả bốn camera mà không thay đổi hành trình.

> Nếu đã dùng F1, hãy dùng `W` / `S` thay cho `→` / `←` để tiến / lùi. Ứng dụng tự chọn tư thế. Để xem riêng các tư thế như quỳ mở khoang, mở [viewer gốc](Vulture_MkII_Jet_Variant/viewers/vulture_mkii.html).

## Đọc màn hình

- **HUD** hiển thị tốc độ tổng theo m/s, độ cao gốc mô hình trên mặt lưới theo m, hướng thân, chế độ bay và trạng thái tạm dừng. Hướng 000° là +Z, 090° là +X, 180° là −Z và 270° là −X.
- **Hành trình** cần lệnh tiến, độ cao ít nhất 4 m và tốc độ theo hướng trước ít nhất 3,2 m/s. Đi ngang nhanh hoặc lùi sẽ không tự kích hoạt chế độ này.
- **Xoay tự do** cho phép kéo để xoay và cuộn hoặc chụm để thu phóng. **Căn góc nhìn** khôi phục khung hình. Trong **Bám đuôi** và **Buồng lái**, camera tự đi theo thân. Đổi camera không làm đổi hướng bay.
- **Tick** là số bước mô phỏng đã hoàn tất. Khi chuyển tab hoặc mở hộp đổi phím, mô phỏng tạm ngưng và xóa lệnh đang giữ. Khi quay lại, hãy nhấn phím lại.

Nếu cảnh 3D không tải, kiểm tra bạn đã chạy máy chủ từ gốc repo, dùng địa chỉ localhost và trình duyệt có WebGL 2. Mở trực tiếp `apps/flight/index.html` từ ổ đĩa sẽ không nạp được module. Bản HTML viewer gốc vẫn dùng được độc lập.

## Nhật ký bay và phát lại

Mở **Nhật ký bay** để xem thời gian mô phỏng, quãng đường, độ cao và tốc độ lớn nhất, tiến độ qua cổng và trạng thái tay cầm.

- **Phát lại** xem bản ghi của bạn. **Bay mẫu** chạy hành trình có sẵn trong 26,15 giây mô phỏng. **Mở JSON** kiểm tra tệp rồi phát. Các chế độ này khóa lệnh lái và giữ nguyên chuyến bay đang dở.
- **Về chuyến bay đang dở** khôi phục phiên lái ở trạng thái tạm dừng. **Xem từ đầu** chỉ khởi động lại bản đang phát.
- **Lưu JSON** luôn xuất chuyến bay do bạn điều khiển, kể cả khi đang xem mẫu. Tệp chứa lệnh điều khiển theo bước thời gian, không chứa video hay góc camera.
- Ứng dụng tự ghi **10 phút mô phỏng đầu tiên** từ lúc khởi tạo hoặc đặt lại, kể cả lúc đứng yên. Tạm dừng không tốn thời lượng ghi. Chọn **Đặt lại** để bắt đầu một bản mới. Lưu JSON trước khi đặt lại hoặc đóng trang để tránh mất bản ghi.

## Kiểm thử và tài liệu

Dùng Node.js 20 trở lên để chạy kiểm thử từ gốc repo.

```bash
node --test apps/flight/tests/*.test.mjs
node apps/flight/tools/build-offline.mjs --check
```

Sau khi thay đổi giao diện hoặc mã ứng dụng, chạy `node apps/flight/tools/build-offline.mjs` để tạo lại bản offline.

- [Báo cáo F4–F6, benchmark và giới hạn đã biết](docs/F4_F6_RELEASE.md)
- [Báo cáo F2–F3, kiểm thử trình duyệt và vấn đề còn lại](docs/F2_F3_INTEGRATION.md)
- [Lộ trình và checklist](docs/DEVELOPMENT_GUIDE.md)
- [Báo cáo tích hợp F1](docs/F1_INTEGRATION.md)
- [Quy ước cho Codex](AGENTS.md)
