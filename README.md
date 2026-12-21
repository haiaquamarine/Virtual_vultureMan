# Vulture Mk.II — Flight Simulator

Nhánh `feature/flight-simulator` đã hoàn thành **F2 và F3**. Bạn có thể cất cánh, xoay thân, bay theo hướng đã chọn, đổi góc nhìn và hạ cánh tự động. Cánh, chân và hiệu ứng phản lực thay đổi theo chuyến bay. Đây là mô phỏng arcade hư cấu, phi tác chiến. Số liệu trên màn hình chỉ dùng trong ứng dụng.

## Mở ứng dụng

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

## Bảng điều khiển mặc định

| Phím | Thao tác |
|---|---|
| `↑` / `↓` | Lên / xuống thủ công. Thả phím để giảm tốc dần |
| `W` / `S` | Tiến / lùi theo hướng thân sau khi cất cánh |
| `A` / `D` | Dịch ngang trái / phải, giữ nguyên hướng thân |
| `Q` / `E` | Xoay thân trái / phải. Có thể xoay tại chỗ trên mặt đất |
| `L` | Yêu cầu hạ cánh tự động khi đang bay |
| Phím cách | Tạm dừng / tiếp tục khi con trỏ đang ở vùng 3D |

Có thể giữ các nút trên màn hình, kể cả nhiều hướng cùng lúc. Chọn **Đổi phím**, chọn thao tác, nhấn phím chữ, số hoặc mũi tên rồi chọn **Đóng**. Nếu trùng phím, hai thao tác sẽ đổi chỗ. **Mặc định** khôi phục bảng trên. Thiết lập được giữ khi đặt lại chuyến bay và mất khi tải lại trang.

> Nếu đã dùng F1, hãy dùng `W` / `S` thay cho `→` / `←` để tiến / lùi. Ứng dụng tự chọn tư thế. Để xem riêng các tư thế như quỳ mở khoang, mở [viewer gốc](Vulture_MkII_Jet_Variant/viewers/vulture_mkii.html).

## Đọc màn hình

- **HUD** hiển thị tốc độ tổng theo m/s, độ cao gốc mô hình trên mặt lưới theo m, hướng thân, chế độ bay và trạng thái tạm dừng. Hướng 000° là +Z, 090° là +X, 180° là −Z và 270° là −X.
- **Hành trình** cần lệnh tiến, độ cao ít nhất 4 m và tốc độ theo hướng trước ít nhất 3,2 m/s. Đi ngang nhanh hoặc lùi sẽ không tự kích hoạt chế độ này.
- **Xoay tự do** cho phép kéo để xoay và cuộn hoặc chụm để thu phóng. **Căn góc nhìn** khôi phục khung hình. Trong **Bám đuôi** và **Buồng lái**, camera tự đi theo thân. Đổi camera không làm đổi hướng bay.
- **Tick** là số bước mô phỏng đã hoàn tất. Khi chuyển tab hoặc mở hộp đổi phím, mô phỏng tạm ngưng và xóa lệnh đang giữ. Khi quay lại, hãy nhấn phím lại.

Nếu cảnh 3D không tải, kiểm tra bạn đã chạy máy chủ từ gốc repo, dùng địa chỉ localhost và trình duyệt có WebGL 2. Mở trực tiếp `apps/flight/index.html` từ ổ đĩa sẽ không nạp được module. Bản HTML viewer gốc vẫn dùng được độc lập.

## Kiểm thử và tài liệu

Dùng Node.js 20 trở lên để chạy kiểm thử từ gốc repo.

```bash
node --test apps/flight/tests/*.test.mjs
```

- [Báo cáo F2–F3, kiểm thử trình duyệt và vấn đề còn lại](docs/F2_F3_INTEGRATION.md)
- [Lộ trình và checklist](docs/DEVELOPMENT_GUIDE.md)
- [Báo cáo tích hợp F1](docs/F1_INTEGRATION.md)
- [Quy ước cho Codex](AGENTS.md)
