# F1 — Ghép mô hình Mk.II vào cảnh bay 3D

Xem [hướng dẫn chạy và điều khiển](FLIGHT_README.md) hoặc [checklist phát triển](FLIGHT_DEVELOPMENT_GUIDE.md). F1 thay trang thử 2D bằng cảnh 3D, giữ quy tắc chuyển động F0 và giữ nguyên [viewer nền](../Vulture_MkII_Jet_Variant/viewers/vulture_mkii.html).

## Cách kiểm tra nhanh

Giữ `↑` vài giây rồi **Tạm dừng**. Ghi lại X, Y, Z và Tick. Lần lượt chọn cả năm tư thế, xoay camera rồi căn lại góc nhìn. Các số vừa ghi phải giữ nguyên. Khi chọn **Đặt lại**, mô hình trở về tư thế đứng mở cánh, tọa độ và vận tốc về 0, đồng hồ chạy lại. Đây là cách phân biệt thay đổi tư thế với thay đổi vị trí bay.

## Vị trí và tư thế

[Adapter](../apps/flight/src/rig-adapter.mjs) đặt thân mô hình (`body`) dưới một nhóm Three.js tên `FlightWorldRoot`. Mỗi đơn vị thế giới bằng 1 m. Trục +X sang phải, +Y lên trên, +Z về trước. Vị trí hiển thị là tọa độ gốc của nhóm, không đo từ mũi cánh hay lòng bàn chân. Các góc khi tính toán dùng radian.

- `apply({position, orientation})` đặt giá trị tuyệt đối của nhóm sau khi kiểm tra tọa độ và quaternion đơn vị theo thứ tự X, Y, Z, W. Gọi lại cùng dữ liệu sẽ cho cùng vị trí.
- `setPose(name)` chỉ tính lại các khớp khi đổi tư thế. Mô hình tạm nằm dưới gốc trung tính của viewer để giải tư thế và các liên kết cổ chân. Sau đó thân trở lại dưới nhóm mô phỏng. Bộ căn chân của viewer không chạy theo từng khung hình.
- `reset()` đưa nhóm về gốc, hướng mặc định và `spread`. Nút **Đặt lại** đồng thời xóa lệnh đang giữ, khởi tạo lại đồng hồ và căn camera.

| Tư thế | Xử lý sau khi tính các khớp |
|---|---|
| `spread`, `ground` | Giữ tư thế đứng và độ căn chân tại chỗ |
| `vtol` | Bỏ phần nâng minh họa 2,5 m theo Y |
| `cruise` | Bỏ phần nâng 5 m theo Y và lùi 4,5 m theo Z |
| `boarding` | Giữ độ hạ thân cục bộ khi quỳ và tư thế mở khoang |

Các độ dịch trên được đo từ mã viewer khi tư thế đã ổn định. Chẳng hạn nếu Y của mô phỏng là 3 m, đổi sang `cruise` vẫn cho Y = 3 m. Thông số trong đặc tả concept không được dùng để dự đoán hiệu năng bay.

## Đồng hồ và điều khiển

1. [Input](../apps/flight/src/input.mjs) theo dõi riêng từng phím và từng điểm chạm. Tạm dừng, mất focus, ẩn tab hoặc đặt lại đều xóa lệnh đang giữ. Khi tiếp tục, vận tốc còn lại giảm dần theo quy tắc F0.
2. [Clock](../apps/flight/src/clock.mjs) tích lũy thời gian từ `performance.now()`. Mỗi bước dài 1/60 giây, tối đa 6 bước mỗi lần cập nhật. Phần vượt quá giới hạn bước bị bỏ để tránh chạy bù kéo dài. Khi dừng hoặc đổi tab, đồng hồ bỏ cả thời gian dư và lấy lại mốc khi chạy tiếp.
3. [Trạng thái](../apps/flight/src/flight-state.mjs) phiên bản 1 là bản ghi bất biến gồm tick, thời gian, vị trí, vận tốc, hướng cố định và mode `sandbox`. Vận tốc đích tối đa 5 m/s và hệ số đáp ứng 5 s⁻¹ là giả định arcade kế thừa từ F0. Sàn giới hạn Y ≥ 0 cho gốc mô phỏng.
4. [Vòng vẽ](../apps/flight/src/app.mjs) chỉ đọc mẫu nội suy để [cập nhật cảnh](../apps/flight/src/scene.mjs). Tọa độ trên bảng lấy từ bước hoàn tất gần nhất. Hình ảnh có thể chậm hơn tối đa một bước. Camera xoay quanh mô hình và đi theo gốc, không điều khiển trạng thái bay.

## Xác minh

Chạy từ thư mục gốc repo. Lệnh đầu chỉ cần Node.js 20 trở lên. Lệnh thứ hai là kiểm thử giao diện tùy chọn, cần Playwright với Chromium và máy chủ đã chạy theo README.

```bash
node --test apps/flight/tests/*.test.mjs
node apps/flight/tools/browser-smoke.cjs http://localhost:8000/apps/flight/
```

| Kiểm tra | Kết quả F1 |
|---|---|
| Node.js 24.24.0 | 14/14 đạt, gồm 4 kiểm thử gốc F0. Các module và công cụ qua `node --check` |
| Bước thời gian | Cùng chuỗi lệnh theo tick cho trạng thái giống nhau sau 600 bước ở 30, 60 và 120 Hz giả lập. Thử riêng nhịp vẽ độc lập cũng cho cùng quỹ đạo tại các thời điểm chung |
| Mô hình thật trong repo | So ma trận cục bộ của toàn bộ cây mô hình ở 5 tư thế với viewer, chỉ loại phần dịch minh họa nêu trên. Kiểm tra 100 khớp sau 50 lần áp cùng vị trí, đổi tư thế, quaternion lỗi và đặt lại liên tiếp |
| Chromium, WebGL 2 dựng bằng phần mềm | Đạt ở 1440×900 và 390×844 giả lập cảm ứng. Đã thử điều khiển, đổi tư thế, camera, co giãn cửa sổ, tạm dừng, mất focus và đặt lại. Không ghi nhận lỗi JavaScript hoặc lỗi console trong hai lượt |
| Gián đoạn | Giả lập tab ẩn 5 giây khi giữ phím trên desktop. Tick đứng yên, lệnh được xóa, khi quay lại không chạy bù 5 giây. Khi giả lập thiếu WebGL 2, trang báo lỗi và vô hiệu hóa điều khiển |

## Giới hạn và việc còn lại

- **F2** còn điều khiển hướng bay, cấu hình phím, camera bám đuôi và buồng lái, HUD và kiểm tra khoảng hở với nền theo hướng thân. Sàn hiện chỉ ràng buộc gốc mô phỏng, chưa xét va chạm từng bộ phận.
- **F3** còn chuyển trạng thái tự động, nội suy giữa các tư thế và hiệu ứng theo chế độ. F1 đổi tư thế ngay cả khi tạm dừng để kiểm tra hình học.
- Chưa đo FPS trên phần cứng thật, chưa kiểm tra điện thoại thật hay trình duyệt ngoài Chromium. Các thử nghiệm nhịp vẽ ở trên chỉ đo tính nhất quán.
- [Mã nạp viewer](../apps/flight/src/viewer.mjs) kiểm tra SHA-256 sau chuẩn hóa CRLF rồi lấy đúng phần dựng hình và tính tư thế từ HTML. Nếu viewer thay đổi, cần rà lại các đoạn mã được trích và chạy hồi quy trước khi cập nhật mã băm. Ứng dụng cần localhost hoặc HTTPS, hỗ trợ WebGL 2, giải nén gzip và nạp module từ `blob:`. Bản HTML gốc vẫn chạy độc lập. Đóng gói ứng dụng bay offline thuộc F6.
