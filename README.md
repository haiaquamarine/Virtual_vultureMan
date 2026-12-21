# Vulture Mk.II — Flight Simulator

Nhánh `feature/flight-simulator` phát triển độc lập từ `d2be832`. **F1 đã có cảnh 3D điều khiển được theo ba trục.** Bạn có thể nâng Mk.II khỏi mặt lưới, di chuyển, dừng mô phỏng và xem năm tư thế. Đây là chuyển động arcade hư cấu, phi tác chiến. Các giá trị hiển thị chỉ phục vụ thử nghiệm.

## Chạy thử

Từ thư mục gốc của repo trên nhánh này, mở terminal và chạy máy chủ với Python 3.

```bash
python -m http.server 8000 --bind 127.0.0.1
```

Mở [Flight Simulator](http://localhost:8000/apps/flight/) trong trình duyệt có WebGL 2. Trên Windows có thể thay `python` bằng `py`. Giữ terminal mở trong khi dùng và nhấn `Ctrl+C` để dừng máy chủ. Ứng dụng dùng Three.js có sẵn trong repo, không cần cài gói npm.

## Thử chuyến bay đầu tiên

1. Chờ trạng thái **Đang chạy**, giữ `↑` đến khi Y đạt khoảng 3 m rồi thả. Mô hình giảm tốc dần.
2. Chọn **Bay hành trình**. Cánh và chân đổi tư thế. Tọa độ không bị cộng thêm độ cao hay quãng đường từ hoạt ảnh của viewer.
3. Giữ `→` để tăng Z. Kéo trên cảnh để quan sát từ bên cạnh. Chọn **Căn góc nhìn** nếu mô hình ra ngoài khung.
4. Chọn **Tạm dừng** để xem vị trí hiện tại. Chọn **Đặt lại** để trở về gốc tọa độ, mở cánh và chạy lại từ trạng thái đứng yên.

| Thao tác | Kết quả |
|---|---|
| `A` / `D` | Trái / phải theo trục X |
| `↑` / `↓` | Lên / xuống theo trục Y, dừng tại Y = 0 khi hạ |
| `←` / `→` | Lùi / tiến theo trục Z |
| Giữ các nút trên màn hình | Tương đương giữ phím, có thể kết hợp nhiều hướng |
| Kéo, cuộn hoặc chụm trên cảnh | Xoay góc nhìn, thu phóng |
| Phím cách khi đang ở vùng 3D | Tạm dừng / tiếp tục |

Hướng điều khiển theo trục thế giới, giữ nguyên khi xoay góc nhìn. Khi quay lại từ tab khác, hãy nhấn lại phím để điều khiển. Tư thế ở F1 được chọn thủ công, hướng thân cố định. Chế độ bay tự động và các góc nhìn của người lái thuộc giai đoạn sau.

## Kiểm thử và tài liệu

Dùng Node.js 20 trở lên để chạy kiểm thử từ gốc repo.

```bash
node --test apps/flight/tests/*.test.mjs
```

- [Kết quả F1, kiểm thử trình duyệt và giới hạn](docs/F1_INTEGRATION.md)
- [Lộ trình và checklist](docs/DEVELOPMENT_GUIDE.md)
- [Quy ước cho Codex](AGENTS.md)
- [Viewer nền độc lập, có thể mở offline](Vulture_MkII_Jet_Variant/viewers/vulture_mkii.html)
