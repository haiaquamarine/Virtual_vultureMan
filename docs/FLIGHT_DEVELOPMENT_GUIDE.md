# Định hướng phát triển: Flight Simulator

## 1. Mục tiêu
Biến Vulture Mk.II từ viewer đổi pose tại chỗ thành trình mô phỏng bay giải trí, khám phá cảnh quan 3D, điều khiển cất cánh/thăng độ cao, bay hành trình và hạ cánh, đổi camera người lái hoặc bám đuôi. Thể hiện rig, chuyển đổi tư thế, hiệu ứng và trạng thái nhất quán. Tập trung bay thử phi tác chiến; không có vũ khí, mục tiêu tấn công, dự đoán hiệu năng thật hoặc tuyên bố chứng nhận thiết kế.

## 2. Đọc baseline
- [Đặc tả Mk.II](../Vulture_MkII_Jet_Variant/VULTURE_3D_SPEC_JET_VARIANT.md) chứa các giả định concept, không phải thông số được kiểm chứng.
- [Guide Three.js](../Vulture_MkII_Jet_Variant/AI_HTML_SIMULATION_GUIDE.md), [visual review](../Vulture_MkII_Jet_Variant/VULTURE_MKII_VISUAL_REVIEW.md).
- [Viewer](../Vulture_MkII_Jet_Variant/viewers/vulture_mkii.html) có `body`, `moving`, `configuredPose()`, `selectPose()`, `updateRig()`, `capture()`, camera, plumes, 8 tư thế, rig cơ khí. Biến elevation/travel/liftBlend hiện là animation, không phải trạng thái bay. Không cộng cả translation của cảnh và translation hoạt ảnh. Pose vtol/cruise chỉ là biểu diễn hình học.
- GUI hiện tại dành cho pose và slider; không dùng slider DOM làm nguồn sự thật của simulator. Giữ viewer cũ độc lập để hồi quy.

## 3. Trải nghiệm mục tiêu
- Giai đoạn đầu: khu bay tập luyện hư cấu, mặt đất/lưới, điều hướng tự do, giới hạn vùng chơi, reset/pause.
- Camera chase, orbit, cockpit POV; HUD gọn: tốc độ mô phỏng, cao độ so với nền, hướng, mode, trạng thái pause. Ghi rõ dữ liệu giả lập.
- Mô hình hiển thị chuyển đổi folded/hover/cruise theo mode (không nạp pose tùy mỗi frame), vẫn vận hành chuyển động chân/cánh.
- Trình điều khiển bàn phím + chỉnh mapping, touch/gamepad về sau. Khi tab mất focus xóa input; không giật sau resume.
- Bài tập: đứng yên, bay lên, đi theo checkpoint phi tác chiến, hạ cánh; preview/replay. Không triển khai chức năng chiến đấu.

## 4. Kiến trúc dự kiến
```
apps/flight/
  index.html             # trang thử 3D
  flight.css
  src/app.mjs            # khởi động, lịch cập nhật và vòng vẽ
  src/flight-state.mjs   # step thuần, trạng thái bất biến có version
  src/input.mjs          # bàn phím, nút giữ và vòng đời tab
  src/clock.mjs          # bước cố định và lấy mẫu nội suy
  src/viewer.mjs         # nạp phần dựng hình đã kiểm tra từ viewer nền
  src/rig-adapter.mjs    # worldRoot và tư thế cục bộ
  src/animation.mjs      # nội suy khớp, liên kết cổ chân, hiệu ứng
  src/scene.mjs          # cảnh 3D, lưới sàn và vòng vẽ
  src/cameras.mjs        # xoay tự do, bám đuôi và buồng lái
  src/hud.mjs            # thông số, thước hướng và trạng thái
  tests/
  tools/
  src/course.mjs         # biên sân, cổng và đích
  src/landscape.mjs      # cảnh quan minh họa
  src/controllers.mjs    # tay cầm và hai cần cảm ứng
  src/replay.mjs         # ghi, kiểm tra và phát theo tick
  src/journal.mjs        # thống kê và tương tác tệp
  src/batching.mjs       # gộp mesh tĩnh
  offline.html           # bản đóng gói từ tools/build-offline.mjs
```
Trạng thái có version gồm thời gian mô phỏng, XYZ, vận tốc, hướng, mode. Đơn vị m/s/rad, +Y lên +Z trước +X phải; các vector thế giới tách khỏi local rig. Seed nhận command ngang/dọc/đứng chuẩn hóa [-1,1] -> vận tốc arcade có giảm mượt, sàn y>=0; các hằng số chỉ là tuning hư cấu. Không sử dụng số liệu lực đẩy từ đặc tả để suy ra hiệu năng thực.

Luồng: input -> fixed timestep -> immutable sim state -> render interpolation -> rig pose/animation -> camera/HUD. Dùng accumulator với max steps/frame; khi pause/background bỏ thời gian dư; render không mutate sim state. Adapter cần tạo worldRoot riêng bao quanh model; ngắt logic elevation/travel/ground-snap nội bộ khi airborne, giữ pose local. Kiểm tra quaternion chuẩn hóa trước tích hợp 3D. Camera theo worldRoot; tránh clip mặt đất, resize đúng aspect. Replay ghi input theo tick + seed/version, không dựa vào Date.now.

## 5. Lộ trình triển khai
| Mốc | Công việc | Tiêu chí |
|---|---|---|
| F0 | Lõi mô phỏng arcade độc lập, seed test, trang thử | Deterministic tick, clamp input, ground/reset; demo chưa ghép rig |
| F1 | Tách input/clock + API worldRoot, adapter viewer; dựng scene 3D | Translation duy nhất, pose local giữ nguyên, fps khác nhau cho kết quả nhất quán; reset an toàn |
| F2 | Bay arcade 3D + HUD + camera, mapping controls | Điều khiển trực quan; đổi view không đổi state; không NaN/ xuyên nền; reset/pause hoạt động |
| F3 | Trạng thái ground/hover/cruise/landing, đồng bộ rig & hiệu ứng | Chuyển trạng thái mượt và dễ dự đoán, không nhảy transform giữa animation và sim |
| F4 | Môi trường phi tác chiến: địa hình minh họa, checkpoint, giới hạn khu vực, camera cinematic | Có đường bay tập luyện; không rơi vô hạn, địa hình giả định ghi rõ |
| F5 | Replay, lưu cấu hình input, gamepad/touch, HUD analytics | Cùng version/input/tick => replay nhất quán; dữ liệu import kiểm tra schema |
| F6 | Tối ưu, đóng gói offline và ghi hạn chế | Kiểm thử 30/60/120 fps, mất focus và tab resume, console sạch, report benchmark thực |

## 6. Phạm vi mô phỏng
Arcade trước: trơn tru, tương tác, deterministic, không cần mô hình khí động học. Không gọi kết quả là aerodynamic/CFD/flight validation. Nếu về sau mở rộng giáo dục vật lý, dùng demo craft trừu tượng phi tác chiến riêng với giả định công khai; không suy diễn tính khả thi của robot. Không đưa thông số vận hành được xem là có thể dùng ngoài mô phỏng hư cấu.

## 7. Checklist kiểm thử
- Unit: reset, clamp [-1,1], NaN, cùng chuỗi input, nền và velocity, giới hạn dt. Chạy `node --test apps/flight/tests/*.test.mjs`.
- Integration: fixed step ở các framerate; tab ẩn 5 giây không nhảy; pause input; input release; requestAnimationFrame chỉ render.
- Rig: spread/ground/vtol/cruise/boarding baseline giữ nguyên; transform thế giới không bị ground snap/transition ghi đè; scale m.
- Browser 1440×900, 390×844, WebGL console; điều khiển camera không chặn input ứng dụng; cảnh báo khi WebGL không khởi tạo.
- Replay ghi version + tick + input, benchmark ghi thiết bị, không bịa fps.

## 8. Prompt cho Codex đã dùng cho F1
"Đọc AGENTS.md và docs/DEVELOPMENT_GUIDE.md nhánh feature/flight-simulator. Thực hiện riêng F1: thiết kế input/clock fixed-step, tạo adapter gắn worldRoot vào rig hiện có, không sửa viewer baseline. Kiểm thử state, transform và báo cáo các vấn đề F2 còn lại. Đây là sandbox bay arcade phi tác chiến, không phải mô phỏng vật lý thật."

## 9. Tiến độ
- [x] F0: core kinematics arcade + tests + demo 2D.
- [x] F1 hoàn thành phần input, đồng hồ bước cố định, adapter và cảnh 3D. Xem [báo cáo F1 và việc còn lại](F1_INTEGRATION.md).
- [x] F2 hoàn thành lái theo hướng thân, HUD, ba camera và đổi phím trong phiên.
- [x] F3 hoàn thành bốn chế độ bay, hạ cánh tự động, nội suy khớp và hiệu ứng.
- [x] F4 hoàn thành sân tập, địa hình minh họa, bốn cổng, vùng bay hữu hạn và camera Điện ảnh.
- [x] F5 hoàn thành replay theo tick, nhập và xuất JSON, lưu phím, tay cầm, cần cảm ứng và nhật ký thống kê.
- [x] F6 hoàn thành tối ưu, đóng gói một tệp HTML, đo hiệu năng và [ghi giới hạn](F4_F6_RELEASE.md).

### Xác minh F4–F6

- [x] 33/33 kiểm thử Node.js đạt. Bản mẫu kết thúc đúng bước 1.569 ở 30/60/120 Hz giả lập.
- [x] Thử trường hợp vượt biên, trần, hạ cánh tại sân, sai thứ tự cổng, dữ liệu nhập lỗi và giới hạn 10 phút.
- [x] Chromium 1440×900 và 390×844 giả lập cảm ứng qua kiểm thử giao diện. Kiểm tra đổi tab, thả lệnh, xem lại và trở về phiên lái.
- [x] [Bản HTML offline](../apps/flight/offline.html) chạy khi ngắt mạng, không tải tài nguyên HTTP(S). Viewer nền vẫn giữ nguyên mã băm.
- [x] Đã đo hiệu năng trực tiếp bằng SwiftShader. Chưa đạt 30 FPS thực trong môi trường CPU. Xem [số liệu và việc còn lại](F4_F6_RELEASE.md).

Tất cả mốc F0–F6 đã triển khai. Cần xác minh thêm trên phần cứng thật, trình duyệt khác và tay cầm vật lý.

### Xác minh F2 và F3

- [x] 23/23 kiểm thử Node.js đạt, gồm kiểm tra chuỗi bay 600 bước ở 30/60/120 Hz giả lập.
- [x] Kiểm tra đổi camera khi đang tạm dừng, ánh xạ phím, hủy hạ cánh và đặt lại.
- [x] Kiểm tra 81 mẫu hình học sát nền và 100 khớp trong 440 bước bay. Vị trí thế giới chỉ áp dụng một lần.
- [x] Chromium 1440×900 và 390×844 giả lập cảm ứng đạt, gồm kiểm tra gián đoạn và cảnh báo WebGL 2.
- [x] Đối chiếu viewer nền và ghi [kết quả, giả định cùng các vấn đề chưa giải quyết](F2_F3_INTEGRATION.md).

Giai đoạn chưa hoàn thành tiếp theo là F4. Xem [README](FLIGHT_README.md) để chạy thử bản hiện tại.

### Xác minh F1

- [x] 14/14 kiểm thử Node.js đạt, gồm 4 kiểm thử F0. Trạng thái và quỹ đạo nhất quán ở 30/60/120 Hz giả lập.
- [x] Đối chiếu năm tư thế với viewer, kiểm tra 100 khớp, dịch chuyển duy nhất qua `worldRoot`, hướng và đặt lại.
- [x] Chromium 1440×900 và 390×844 giả lập cảm ứng đạt. Đã thử mất focus, tạm dừng, giả lập tab ẩn 5 giây, thay đổi kích thước và thiếu WebGL 2.
- [x] Giữ nguyên viewer nền. Ghi nhận giới hạn F1 và đầu việc F2 trong [báo cáo tích hợp](F1_INTEGRATION.md).

Chưa đo hiệu năng trên thiết bị thật. Replay và benchmark thuộc các mốc sau.
