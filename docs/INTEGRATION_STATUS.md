# Sổ tiến độ Vulture Suite

Cập nhật ngày 22/12/2026 · Nhánh `integration/vulture-suite`. Xem [hướng dẫn và tiêu chí từng mốc](DEVELOPMENT_GUIDE.md), [kiến trúc đề xuất](ARCHITECTURE.md) và [hướng dẫn sử dụng](USER_GUIDE.md).

## Checklist chính

- [x] I0 · Tập hợp ba bản nguồn trên nền chung và kiểm tra hồi quy độc lập.
- [ ] I1 · Tạo khung ứng dụng, điều hướng, trạng thái tải và phục hồi khi lỗi.
- [ ] I2 · Quản lý vòng đời, đầu vào, phiên tạm dừng và tài nguyên.
- [ ] I3 · Xác minh nguồn, tạo rig riêng và ánh xạ chi tiết hai chiều.
- [ ] I4 · Nối lựa chọn, áp dụng và đo lại giữa Explorer với Studio.
- [ ] I5 · Dùng bản thiết kế đã chốt cho chuyến bay mới.
- [ ] I6 · Lưu, mở dự án và tương thích định dạng cũ.
- [ ] I7 · Hoàn thiện giao diện, bàn phím, cảm ứng và khả năng truy cập.
- [ ] I8 · Đo trên thiết bị thật, kiểm thử hồi quy và phát hành.

## I0 · Mốc tham chiếu

Nhánh mới bắt đầu từ `d2be832b84ce49116abb52d54939fa2511ca02de` trên `codex/vulture-mkii-visual-review`. Nhập cây nguồn theo commit, giữ lịch sử các nhánh gốc độc lập. Không áp các thay đổi của một ứng dụng lên ứng dụng khác.

| Nguồn | Commit cố định | Thư mục và số tệp | Hướng dẫn gốc đã điều chỉnh liên kết |
|---|---|---|---|
| feature/3d-model-explorer | `79f32b84e8c5f4b287f2768a4725d9398545b397` | [explorer](../apps/explorer/index.html) · 25 | [E0–E6](EXPLORER_DEVELOPMENT_GUIDE.md) |
| feature/flight-simulator | `3c2d407e0959f4cdd47a7a3eaaeefd08ebb9eb0e` | [flight](../apps/flight/index.html) · 30 | [F0–F6](FLIGHT_DEVELOPMENT_GUIDE.md) |
| feature/mechanical-design-studio | `e3f116ee191c73aa0cc2efa2564babb785abc7ab` | [mechanical](../apps/mechanical/index.html) · 35 | [M0–M6](MECHANICAL_DEVELOPMENT_GUIDE.md) |

SHA-256 của [viewer nền](../Vulture_MkII_Jet_Variant/viewers/vulture_mkii.html) theo byte gốc trong Git là `4ee3e97e854eefbc8de4aa4104afbe208894b7319338a1deda33bdb0b803ac59`.

- [x] Giữ nguyên cây `Vulture_MkII_Jet_Variant/`, gồm viewer, ba tài liệu nền và ba ảnh tham khảo.
- [x] Đối chiếu 90 tệp và Git tree của từng ứng dụng với commit nguồn. Không thay đổi mã, kiểm thử hoặc tài nguyên phát hành trong `apps/`.
- [x] Giữ riêng ba bộ README, hướng dẫn sử dụng và phát triển trong `docs/`. Dùng tên có tiền tố để công cụ ZIP Studio vẫn lấy được các tệp Markdown ở cấp này.
- [x] Giữ nguyên [E1_NODES.csv](E1_NODES.csv) và [M1_INVENTORY.md](M1_INVENTORY.md) tại đường dẫn công cụ sử dụng.
- [x] Chạy kiểm thử từng ứng dụng, chạy chung, kiểm tra phát hành và mở các trang độc lập.
- [x] Tạo quy ước, README, kiến trúc, hướng dẫn triển khai và checklist. Chưa tạo `apps/suite/` hoặc thực hiện I1.

## Kiểm chứng I0

Dùng Node.js 24.24.0, Python 3, Playwright và Chromium 143.0.7499.0 chạy WebGL phần mềm SwiftShader. Dùng máy chủ cục bộ và các kịch bản gốc trong từng thư mục tools. Môi trường kiểm thử truyền đường dẫn Chromium trực tiếp cho Playwright. [Lệnh chạy lại](DEVELOPMENT_GUIDE.md#kiem-thu) dùng trình duyệt đã cài cho Playwright.

| Phép thử | Kết quả |
|---|---|
| Node.js từng ứng dụng | Explorer 30/30, Flight 33/33, Studio 36/36 |
| Node.js chạy chung từ gốc repo | 99/99 đạt, 0 bỏ qua. Đây là cùng 99 phép thử ở dòng trên. |
| Explorer | Dựng HTML trong bộ nhớ khớp tệp đã lưu. Trang localhost và HTML khi ngắt mạng qua kiểm tra chọn, đo, mặt cắt, tháo lắp, ghi chú và JSON. |
| Flight | Kiểm tra dựng lại offline.html đạt. Bản ngắt mạng qua điều khiển cảm ứng, nhập, xuất, phát lại, bay mẫu và trở về phiên cũ. |
| Studio | Kiểm kê M1 khớp viewer và báo cáo đã lưu. |
| Viewer HTML gốc | Mở trực tiếp khi ngắt mạng. Khởi tạo WebGL 2, có tám lựa chọn tư thế, chọn được boarding, không có lỗi JavaScript hoặc yêu cầu HTTP. |
| Flight qua localhost | Kịch bản trình duyệt đạt ở cả 390×844 và 1440×900 khi chạy lại. Kiểm tra thêm cảnh báo thiếu WebGL 2. Xem ghi chú về lần lỗi đầu bên dưới. |
| ZIP Studio | Tạo ZIP, kiểm tra cấu trúc, giải nén vào thư mục trống, xác nhận có hướng dẫn Studio và chạy đạt 36/36 kiểm thử trong bản giải nén. |
| Studio qua localhost | Cả ba kịch bản ở hai kích thước đạt. Đã thử demo hộp bao, tư thế, camera, xem trước, lịch sử, JSON v1/v2, đo theo chuyển động, A/B, dự án, báo cáo, mặt cắt và xuất GLB. |

Tổng cộng bảy kịch bản trình duyệt gốc. Lượt đầu đạt sáu, kịch bản Flight còn lại đạt khi chạy lại. Hai kích thước sử dụng là 1440×900 và 390×844. Kịch bản ngoại tuyến Flight dùng riêng 390×844. Kiểm tra viewer nền được thực hiện riêng ở 1024×768.

## Vấn đề còn mở và giới hạn

1. **Flight, phím Space sau khi đóng Đổi phím.** Lần đầu chạy [browser-smoke.cjs](../apps/flight/tools/browser-smoke.cjs#L106) ở 1440×900, trạng thái là “Đang chờ” thay vì “Tạm dừng”. Cùng kịch bản đạt khi chạy lại với Playwright slowMo 80 ms và đạt thêm một lần ở tốc độ mặc định. Chưa xác định nguyên nhân. Khi làm I2, theo dõi thời điểm dialog đóng, focus trở về canvas, clock.suspended và phím Space. Chưa thay đổi mã hoặc nới điều kiện kiểm thử.
2. **Thiết bị thật.** Kích thước 390×844 mô phỏng cảm ứng. Chưa đo GPU, FPS hoặc kiểm tra cảm ứng, tay cầm trên thiết bị thật. Giữ mở [mục E6](EXPLORER_DEVELOPMENT_GUIDE.md#8-tiến-độ) và đánh giá lại ở I8.
3. **Giới hạn I0.** Ba trang không dùng chung trạng thái. Chưa thử chuyển chế độ, rò rỉ tài nguyên giữa chế độ, truyền bản thiết kế hoặc dự án tổng hợp. Xem I1–I6 trước khi triển khai. Tệp ZIP Studio lấy các tài liệu Markdown cùng cấp trong docs nhưng chỉ chứa ứng dụng Studio. Các liên kết sang mã Explorer và Flight cần repo đầy đủ.
4. **Dữ liệu cũ.** Bảo toàn các báo cáo và giới hạn gốc [Explorer](E4_E6_RELEASE.md), [Flight](F4_F6_RELEASE.md), [Studio](M4_M6_RELEASE.md). Tệp GLB và các phép đo hình học không xác nhận tính khả thi thực tế.

## Cách cập nhật ở mốc tiếp theo

Thêm mục ghi ngày, mốc, phiên bản xuất phát, tệp thay đổi, cách chạy lại, kết quả đạt hoặc lỗi, giới hạn và cách tái hiện. Chỉ đánh dấu mốc sau khi đối chiếu đủ tiêu chí. Giữ lịch sử lần lỗi kể cả khi chạy lại thành công.
