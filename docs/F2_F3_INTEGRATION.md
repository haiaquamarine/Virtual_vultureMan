# Flight Simulator — Báo cáo F2 và F3

Đọc [hướng dẫn chạy thử](FLIGHT_README.md) trước khi kiểm tra. [Checklist](FLIGHT_DEVELOPMENT_GUIDE.md) theo dõi tiến độ toàn nhánh. [Báo cáo F1](F1_INTEGRATION.md) mô tả phiên bản trước khi có lái theo hướng và tư thế tự động.

## F2 — Lái theo hướng, đổi phím và góc nhìn

[Trạng thái phiên bản 2](../apps/flight/src/flight-state.mjs) giữ quy ước +X phải, +Y lên, +Z trước. Mỗi lệnh gồm dịch ngang, lên xuống, tiến lùi, xoay quanh Y và yêu cầu hạ cánh. Ba thành phần đầu được chuẩn hóa chung rồi xoay sang trục thế giới theo hướng thân. Vận tốc được làm mượt. Khi chưa cất cánh chỉ có thể xoay tại chỗ hoặc bắt đầu bay lên.

- Góc `yaw` dùng radian liên tục. [Đồng hồ](../apps/flight/src/clock.mjs) nội suy góc rồi tạo quaternion đơn vị cho khung hình. [HUD](../apps/flight/src/hud.mjs) hiển thị độ từ 000° đến 359°. Ví dụ, giữ xoay phải 1 giây mô phỏng từ hướng ban đầu sẽ cho 090°. Khi đó tiến làm tăng X, dịch phải làm giảm Z.
- [Bộ điều khiển](../apps/flight/src/input.mjs) nhận phím theo vị trí vật lý (`KeyboardEvent.code`) và nút giữ. Mở hộp đổi phím sẽ tạm ngưng đồng hồ. Đóng hộp giữ nguyên trạng thái tạm dừng trước đó. Phím trùng được hoán đổi để tránh mất thao tác.
- [Ba camera](../apps/flight/src/cameras.mjs) chỉ đọc gốc mô hình. Xoay tự do dùng OrbitControls. Bám đuôi lấy vị trí sau thân theo hướng bay. Buồng lái lấy điểm nhìn theo khớp `WaistPitch`, giữ đường chân trời ổn định và ẩn mô hình trong góc này để vỏ kín không chắn tầm nhìn.
- Khi camera nhìn dọc +Z, Three.js chiếu +X sang trái màn hình. Hai góc nhìn hướng trước lật ngang riêng ảnh 3D để thao tác phải tương ứng bên phải của người lái. Chữ HUD và dữ liệu thế giới giữ nguyên. Góc xoay tự do giữ phép chiếu của viewer.
- Lưới sàn vẽ theo tọa độ thế giới, ô nhỏ 1 m, đường chính cách nhau 10 m. Độ cao HUD là Y của gốc so với mặt phẳng mô phỏng. Tốc độ là độ lớn vận tốc ba chiều.

Vận tốc đích tối đa 5 m/s, tốc độ xoay π/2 rad/s và các ngưỡng bên dưới đều là lựa chọn arcade hư cấu. Không suy ra từ lực đẩy hoặc khối lượng trong đặc tả.

## F3 — Chuyển chế độ và chuyển động mô hình

| Chế độ | Điều kiện và phản hồi |
|---|---|
| `ground` • Trên mặt đất | Y = 0. Vận tốc về 0, cánh gập, hiệu ứng tắt. Giữ lên để cất cánh |
| `hover` • Bay treo | Đã rời sàn và chưa vào hành trình hay hạ cánh tự động. Có thể dịch ngang, lùi hoặc thay đổi độ cao |
| `cruise` • Hành trình | Cần lệnh tiến, Y ≥ 4 m và vận tốc dọc hướng trước ≥ 3,2 m/s. Thoát khi Y ≤ 3 m, tốc độ tiến ≤ 1,7 m/s hoặc nhận lệnh hạ cánh |
| `landing` • Đang hạ cánh | Nhấn hạ cánh một lần trên không. Giảm vận tốc ngang, tự giảm tốc độ hạ khi gần nền, ngừng xoay. Giữ lên để hủy. Chạm đất sẽ chuyển sang `ground` |

Phím xuống chỉ điều khiển độ cao thủ công. Hạ cánh tự động tiếp tục sau khi thả phím yêu cầu. Hai ngưỡng vào và ra hành trình tách biệt để tránh đổi chế độ liên tục khi tốc độ dao động. Khi hủy hạ cánh, quán tính còn lại không tự bật hành trình nếu người lái chưa yêu cầu tiến.

[Chuyển động cục bộ](../apps/flight/src/animation.mjs) dùng ba tư thế `ground`, `vtol` và `cruise` từ [viewer nền](../Vulture_MkII_Jet_Variant/viewers/vulture_mkii.html). Mỗi tư thế chỉ giải một lần khi chuẩn bị bộ nội suy. Các dịch chuyển minh họa của viewer đã được adapter F1 loại bỏ. Chỉ `worldRoot` nhận vị trí và hướng của mô phỏng.

- Từ 0 đến 1,6 m, cánh và chân chuyển dần giữa tư thế đứng và bay treo. Ở độ cao thấp, mô hình có thể mới mở cánh một phần.
- Khi vào hoặc thoát hành trình, biến `sweep` thay đổi trong khoảng một giây mô phỏng. Độ nghiêng được giới hạn theo độ cao trong khoảng 1,6–4 m để chân về tư thế thích hợp trước khi chạm đất. Nội suy quaternion dùng đường quay ngắn và tính lại liên kết cổ chân.
- Cường độ hiệu ứng phụ thuộc độ cao và tiến độ nghiêng thân. Nhịp sáng dùng thời gian mô phỏng nên đứng yên khi tạm dừng. Bóng chân được xoay theo thân và mờ dần sau khi rời đất.

## Kiểm thử đã thực hiện

Từ thư mục gốc, chạy kiểm thử Node.js 20 trở lên. Để kiểm tra giao diện, mở máy chủ theo README và dùng môi trường có Playwright cùng Chromium. Bài kiểm thử trình duyệt dùng sự kiện chạm Chromium qua CDP.

```bash
node --test apps/flight/tests/*.test.mjs
node apps/flight/tools/browser-smoke.cjs http://localhost:8000/apps/flight/
```

| Phạm vi | Kết quả |
|---|---|
| Node.js 24.24.0 | 23/23 đạt. Tất cả module, công cụ và tệp kiểm thử qua `node --check` |
| Tính nhất quán | Cùng chuỗi 600 bước qua đủ 4 chế độ ở nhịp 30/60/120 Hz giả lập. Trạng thái trùng tại các thời điểm chung |
| Hình học | So tư thế đầu và cuối với rig gốc. Lấy 81 mẫu lên xuống từ 0 đến 4 m, kiểm tra đỉnh hình học hiển thị với sai số 10⁻⁶ m. Không phát hiện xuyên sàn trong các mẫu |
| Chuyển động | Theo dõi 100 khớp trong 440 bước bay. Không có bước xoay khớp ≥ 0,3 rad trong chuỗi thử. Tọa độ gốc giữ đúng giá trị mô phỏng |
| Chromium với WebGL 2 bằng phần mềm | 1440×900 và 390×844 giả lập cảm ứng. Kiểm tra cả 3 camera, 4 chế độ, đổi phím, tạm dừng, lấy lại focus, đặt lại và resize. Không ghi nhận lỗi console hoặc JavaScript trong hai lượt |
| Xử lý gián đoạn | Giả lập tab ẩn 5 giây khi giữ phím. Đồng hồ ngừng, không chạy bù 5 giây. Khi chặn WebGL 2, ứng dụng hiển thị cảnh báo và khóa điều khiển |
| Hồi quy viewer | SHA-256 giữ nguyên `4ee3e97e854eefbc8de4aa4104afbe208894b7319338a1deda33bdb0b803ac59`. Năm tư thế kiểm thử F1 vẫn đạt |

## Vấn đề chưa giải quyết

- Góc buồng lái là góc nhìn ổn định có khung và thước hướng. Chưa có nội thất tương tác. Ảnh 3D ở hai camera hướng trước bị lật ngang theo quy ước trục, cần lưu ý nếu bổ sung chữ trên thân.
- Giới hạn nền áp dụng cho mặt phẳng Y = 0. Kiểm tra hình học theo mẫu chưa bao phủ mọi tình huống, chưa có bộ giải va chạm giữa từng chi tiết. Chưa có địa hình hay ranh giới bay. Ở độ cao rất lớn, lưới có thể ngoài tầm camera. Môi trường và phạm vi bay thuộc F4.
- Cấu hình phím chỉ có trong phiên. Chưa có lưu cấu hình, replay, gamepad hoặc cần điều khiển cảm ứng chuyên dụng. Đây là phạm vi F5.
- Chưa đo FPS trên GPU thật, chưa kiểm tra điện thoại thật, Firefox hay Safari. Các nhịp giả lập kiểm tra tính nhất quán của mô phỏng. Đo hiệu năng và đóng gói offline thuộc F6.
- Mô-đun nạp rig còn phụ thuộc cấu trúc và mã băm HTML nền. Nếu cập nhật viewer sau này, cần kiểm tra lại phần trích mã, liên kết cổ chân, khớp khoang lái và hiệu ứng trước khi thay mã băm.
