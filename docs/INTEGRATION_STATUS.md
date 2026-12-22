# Sổ tiến độ Vulture Suite

Cập nhật ngày 22/12/2026 · Nhánh `integration/vulture-suite`. Xem [hướng dẫn và tiêu chí từng mốc](DEVELOPMENT_GUIDE.md), [kiến trúc đề xuất](ARCHITECTURE.md) và [hướng dẫn sử dụng](USER_GUIDE.md).

> Trên nhánh `feature/vulture-mkiii-cinematic`, xem [checklist C0–C10 và kết quả đối chiếu C0](CINEMATIC_STATUS.md). Mốc xuất phát là [c608090](https://github.com/haiaquamarine/Virtual_vultureMan/commit/c60809064721188fe801bb2c5e1b7f26e5f433f7). Checklist I bên dưới giữ nguyên trạng thái của nhánh nguồn.

## Checklist chính

- [x] I0 · Tập hợp ba bản nguồn trên nền chung và kiểm tra hồi quy độc lập.
- [x] I1 · Tạo khung ứng dụng, điều hướng, trạng thái tải và phục hồi khi lỗi.
- [x] I2 · Quản lý vòng đời, đầu vào, phiên tạm dừng và tài nguyên.
- [x] I3 · Xác minh nguồn, tạo rig riêng và ánh xạ chi tiết hai chiều.
- [x] I4 · Nối lựa chọn, áp dụng và đo lại giữa Explorer với Studio.
- [x] I5 · Dùng bản thiết kế đã chốt cho chuyến bay mới.
- [x] I6 · Lưu, mở dự án và tương thích định dạng cũ.
- [x] I7 · Hoàn thiện giao diện, bàn phím, cảm ứng và khả năng truy cập.
- [ ] I8 · Đã có bản thử và bộ đo. Chờ kiểm chứng trên GPU và thiết bị thật trước khi nghiệm thu.
  - [x] Đối chiếu SHA-256, 99 kiểm thử cũ, 10 kiểm thử Suite và danh mục M1.
  - [x] Chạy Playwright, theo dõi 30 lượt chuyển, thử tệp lớn và kiểm tra hai cần cảm ứng giả lập.
  - [x] Tạo, giải nén và chạy ZIP localhost khi chặn yêu cầu bên ngoài. Giữ các định dạng phân phối độc lập.
  - [ ] Đo và ghi cấu hình máy, GPU thật, trình duyệt, FPS, tải trang, chuyển chế độ, bộ nhớ và kết quả đối chiếu với bản độc lập.
  - [ ] Thử trên điện thoại và tay cầm thật, xử lý mọi điểm chưa đạt rồi mới chốt bản phát hành.

## Kiểm tra hướng dẫn sử dụng · 22/12/2026

- [x] Đối chiếu nút, tham số, phím, loại tệp và giới hạn lưu với mã trên nhánh tích hợp. Bổ sung [ba bài liên chế độ](USER_GUIDE.md#muc-luc) và sáu ảnh chụp từ giao diện Suite.
- [x] Chạy `node --test apps/*/tests/*.test.mjs` tại gốc repo, đạt 109/109. Chạy `sha256sum Vulture_MkII_Jet_Variant/viewers/vulture_mkii.html` trước và sau, trùng mốc I0.
- [x] Kết xuất bằng `pandoc -f gfm -t html --no-highlight docs/USER_GUIDE.md`. Kiểm tra 26 liên kết đến 14 vị trí trong bài, 6 ảnh và 5 đường dẫn localhost. Kiểm tra liên kết tương đối trong nhóm tài liệu gốc và `docs/`, 341 lượt đều có đích.
- [x] Mở `/apps/suite/` qua `python -m http.server 8000 --bind 127.0.0.1` (đổi cổng khi cần). Dùng Playwright trên Chromium với SwiftShader để đối chiếu các bước chính dưới đây.

| Bài | Kết quả quan sát trên Suite |
|---|---|
| [1 · Nắp khoang](USER_GUIDE.md#bai-1) | X là 1,200 → 1,440 → 1,200 m. Khi hoàn tác, chuyến bay giữ bản 1 trong dự án bản 2. Lưu và mở lại tệp, phát từ đầu và đọc lại ghi chú tiếng Việt thành công. Khi kiểm thử mở lại ngay trong Simulate, cần chờ khung cũ được thay và trạng thái phát lại xuất hiện trước khi đọc giao diện. |
| [2 · Nắp và bệ cửa](USER_GUIDE.md#bai-2) | Chọn bệ cửa từ nhóm eo, đo 17 mẫu mỗi lần và đổi riêng góc nắp từ 0 sang 0,1 rad. Khoảng cách ở 3 s đổi từ 0,9597846 thành 0,9535649 m. Khởi chạy Bay mẫu với bản 1. |
| [3 · Hai bên và bốn cổng](USER_GUIDE.md#bai-3) | Áp dụng hai màu giáp cẳng chân, trở về Explore rồi tạo chuyến với bản 1. Dùng ↑, W, D, S, A, L ở hướng 000°, giao diện báo hoàn tất và hạ cánh tại sân. |

Lần cập nhật này chỉ thay tài liệu và ảnh minh họa trên nhánh. Gói ZIP đã phát hành giữ nguyên. Chưa kiểm tra trên GPU, điện thoại hoặc tay cầm thật trong lượt này. Giữ nguyên trạng thái I8.

## Nhật ký tích hợp I1–I8 · 22/12/2026

Mốc xuất phát là [I0](https://github.com/haiaquamarine/Virtual_vultureMan/commit/324312eebf1c65e2776295fd6e302494ccbfcdbf). Chỉ thêm mã tại [apps/suite](../apps/suite/index.html) và [shared](../shared/rig.mjs) cùng tài liệu. Viewer, các tài nguyên nền và 90 tệp thuộc ba ứng dụng độc lập giữ nguyên. Xem [báo cáo thử và cách chạy lại](SUITE_RELEASE.md) cùng [bài tập thực hành](USER_GUIDE.md).

| Giai đoạn | Kết quả và bằng chứng |
|---|---|
| I1 | [Khung Suite](../apps/suite/src/app.mjs) mở ba chế độ trên cùng tab. Đã thử hash sai, hủy khi đo, mất tệp, quay lại, thử lại, WebGL 2 bị chặn, khóa lưu trữ và bấm nhanh. |
| I2 | [Bộ điều phối](../apps/suite/src/mode-manager.mjs) gỡ frame cũ, giữ camera và lựa chọn Explorer, lịch sử và bản nháp Studio, clock live và preview ở trạng thái tạm dừng. Đã thử rời khi giữ ↑, quay lại, kiểm tra tick không nhảy và tiếp tục. Đã chạy 30 lượt chuyển. |
| I3 | [Ánh xạ](../shared/parts.mjs) trên tám tư thế và rig mới. Đủ 882 mesh cấu trúc, 251 nhóm Explorer, 451 nhóm Studio, 107 nhóm một–nhiều, 7 vỏ được sửa. Có ca trùng, ID lạ, sai nguồn và CRLF. |
| I4 | Giữ đúng đích khi có ID mesh. Khi chọn nhóm cha, cho chọn chi tiết con và báo chỉ đọc. Thử hệ số 1.2 trên nắp khoang. Nháp giữ nguyên số đo. Áp dụng rồi hoàn tác cho kết quả X xấp xỉ 1,20 → 1,44 → 1,20 m. Làm lại thành công. |
| I5 | Gắn [phiên bay](../shared/session.mjs) với phiên bản gốc hoặc bản đã áp dụng theo lựa chọn khi bắt đầu chuyến mới. So cùng chuỗi lệnh trên hai bản qua mặt đất, treo, hành trình và hạ cánh. Không đổi tick, trạng thái, hướng, vị trí hay cổng ở các điểm đối chiếu. |
| I6 | [Dự án v1](../shared/workspace.mjs) lưu và mở lại ghi chú tiếng Việt, lựa chọn, A/B, tư thế, lớp, mặt cắt và replay. Thử nhập định dạng cũ, hủy thay thế, JSON sai, dữ liệu bị cấm, ID lạ và dung lượng vượt giới hạn. |
| I7 | Quy trình đầy đủ trên Chromium 1440×900 và 390×844 giả lập. Đã thử xoay ngang 844×390, zoom CSS 125%, thao tác phím, hai cần đồng thời và khôi phục sau lỗi. Phần cứng thật thuộc I8. |
| I8 | Đóng gói và kiểm tra cục bộ, đo thử WebGL phần mềm. Xem các tiêu chí chưa đạt ở trên. |

### Vấn đề cần theo dõi

- **Flight độc lập** tái hiện lỗi Space ngay sau khi đóng hộp đổi phím ở dòng 106. Lượt đầu 6/7 kịch bản độc lập đạt, chạy lại riêng kịch bản Flight với Playwright slowMo 120 ms thì đạt. Điểm nối trong Suite xử lý tình huống focus này, kiểm thử Suite đạt ở tốc độ thường. Mã Flight độc lập vẫn giữ nguyên. Không xem lượt chạy chậm là bằng chứng đã sửa lỗi trong ứng dụng gốc.
- **Thời gian chuyển** có thể dài do dựng lại cảnh WebGL. Thời gian tải và FPS trên SwiftShader chịu ảnh hưởng mạnh của tải CPU. Chưa có kết quả phần cứng để đóng I8. Mục E6 cũ vẫn mở.
- **Phạm vi lưu** gồm bản áp dụng và một bản ghi live tối đa 10 phút. Khi tải lại, bản nháp, undo, phiên trực tiếp và thời điểm phát lại không được phục hồi. Hãy lưu JSON trước khi đóng. Nếu đổi bộ phận lắp thay thế ngoài danh mục chuẩn, quay lại cấu hình gốc để đối chiếu.
- **Bảo trì** phụ thuộc mã băm và điểm nối của I0. Khi cập nhật ứng dụng gốc cần kiểm tra lại adapter. Chưa có HTML Suite tự chứa. Gói Suite dùng localhost. Hai bản HTML và ZIP Studio vẫn có cách mở riêng.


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

## Ghi nhận tại I0 · lịch sử trước khi tích hợp

1. **Flight, phím Space sau khi đóng Đổi phím.** Lần đầu chạy [browser-smoke.cjs](../apps/flight/tools/browser-smoke.cjs#L106) ở 1440×900, trạng thái là “Đang chờ” thay vì “Tạm dừng”. Cùng kịch bản đạt khi chạy lại với Playwright slowMo 80 ms và đạt thêm một lần ở tốc độ mặc định. Chưa xác định nguyên nhân. Khi làm I2, theo dõi thời điểm dialog đóng, focus trở về canvas, clock.suspended và phím Space. Chưa thay đổi mã hoặc nới điều kiện kiểm thử.
2. **Thiết bị thật.** Kích thước 390×844 mô phỏng cảm ứng. Chưa đo GPU, FPS hoặc kiểm tra cảm ứng, tay cầm trên thiết bị thật. Giữ mở [mục E6](EXPLORER_DEVELOPMENT_GUIDE.md#8-tiến-độ) và đánh giá lại ở I8.
3. **Giới hạn I0.** Ba trang không dùng chung trạng thái. Chưa thử chuyển chế độ, rò rỉ tài nguyên giữa chế độ, truyền bản thiết kế hoặc dự án tổng hợp. Xem I1–I6 trước khi triển khai. Tệp ZIP Studio lấy các tài liệu Markdown cùng cấp trong docs nhưng chỉ chứa ứng dụng Studio. Các liên kết sang mã Explorer và Flight cần repo đầy đủ.
4. **Dữ liệu cũ.** Bảo toàn các báo cáo và giới hạn gốc [Explorer](E4_E6_RELEASE.md), [Flight](F4_F6_RELEASE.md), [Studio](M4_M6_RELEASE.md). Tệp GLB và các phép đo hình học không xác nhận tính khả thi thực tế.

## Cách cập nhật ở mốc tiếp theo

Thêm mục ghi ngày, mốc, phiên bản xuất phát, tệp thay đổi, cách chạy lại, kết quả đạt hoặc lỗi, giới hạn và cách tái hiện. Chỉ đánh dấu mốc sau khi đối chiếu đủ tiêu chí. Giữ lịch sử lần lỗi kể cả khi chạy lại thành công.
