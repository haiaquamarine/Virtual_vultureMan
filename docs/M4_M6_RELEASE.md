# Mechanical Design Studio · Hướng dẫn M4–M6

Bản ngày 22/12/2026 trên nhánh `feature/mechanical-design-studio`. [README](MECHANICAL_README.md) hướng dẫn mở Studio qua localhost. [M2–M3](M2_M3_INTEGRATION.md) giải thích các tham số, lịch sử và cảnh báo hộp bao.

## M4 · Kiểm tra một cặp khi chuyển tư thế

1. Để tái lập ví dụ, mở trang mới. Trong **Chuyển động**, chọn **Nắp khoang lái** ở ô đầu và **Bệ cửa** ở ô thứ hai. Có thể thay bằng hai nhóm bất kỳ trong 451 nhóm M1. Bấm vào mesh trên mô hình để đổi nhóm đầu.
2. Chọn **Mở cánh → Gập cánh → Quỳ** và nhập **8** khoảng mỗi chặng. Bấm **Đo khoảng cách bề mặt**. Studio đo cả lớp ẩn và dùng các tham số đang xem trước. Quy tắc bỏ qua của M3 không lọc cặp do bạn chỉ định.
3. Mỗi chặng trong ví dụ dài 1,5 s theo viewer. Có 17 mẫu từ 0 tới 3 s, cách nhau 0,1875 s. Mốc chung giữa hai chặng chỉ tính một lần. Có thể chọn 2–30 khoảng mỗi chặng. Tăng số khoảng giúp quan sát thêm thời điểm nhưng làm phép đo lâu hơn.
4. Kéo thanh thời gian. Chấm màu cam là mẫu đang xem. Khung xanh và cam đánh dấu hai nhóm. Bật lại lớp bị ẩn để thấy phần tô màu. **Đến cực tiểu** chọn mẫu đầu tiên đạt khoảng cách nhỏ nhất. **Về tư thế đã chọn** kết thúc xem mẫu và trở lại tư thế tĩnh của Studio.
5. Với cấu hình mặc định, khoảng cách nhỏ nhất quan sát được là 0 m tại 0 s. Mẫu cuối khi quỳ ở 3 s cho khoảng 0,9597846 m. Đây là khoảng cách gần nhất giữa hai bề mặt đã chọn, không phải chiều cao lối vào khoang.
6. Bấm **Tải số đo** trước khi đổi chi tiết, tham số, tư thế, lớp hoặc chuỗi đo. Những thay đổi này xóa kết quả cũ để tránh gán nhầm số đo cho thiết kế khác. Chuyển sang **Dự án** giữ kết quả và đưa mô hình về tư thế tĩnh.

### Phương pháp và cách đọc số đo

[Adapter viewer](../apps/mechanical/src/viewer.mjs) chạy bộ tính tư thế và liên kết cổ chân trên bản riêng của viewer đã xác minh. [Bộ lấy mẫu](../apps/mechanical/src/sweep.mjs) dùng thời gian của chuyển động gốc. Mỗi bước trong chặng dùng lại chuyển động đang chạy. Khi tua riêng, Studio dựng lại chặng từ tư thế đầu rồi tính mốc yêu cầu. Sau đó mới áp các thay đổi cục bộ M2.

[Bộ đo](../apps/mechanical/src/surface.mjs) biến đổi các đỉnh về hệ thế giới, lập cây hộp bao cho mỗi nhóm và loại nhánh có cận dưới lớn hơn hoặc bằng kết quả tốt nhất. Các phép thử gồm cạnh cắt mặt, đỉnh tới mặt và cạnh tới cạnh. Bỏ tam giác có diện tích không quá 10⁻¹⁶ m². Mỗi mẫu ghi hai kết quả riêng.

- `relation` mô tả AABB gộp của từng nhóm. M3 xét theo từng cặp mesh nên số cảnh báo có thể khác.
- `gap` là khoảng cách bề mặt không dấu tính bằng mét. `within-tolerance` nghĩa là khoảng cách không quá 10⁻⁷ m. Đây là ngưỡng số học. `separated` nghĩa là hai bề mặt cách xa hơn ngưỡng đó tại mẫu đang xét.

Ví dụ hai thanh hộp dài, mảnh và song song đặt chéo có thể có hộp bao chồng nhau dù các mặt vẫn cách nhau. Ngược lại, hai bề mặt giao nhau cũng có thể cho 0 m như khi vừa chạm. Một vật nằm trọn trong một khối khác có thể có khoảng cách bề mặt dương. Phép đo không phân loại thể tích bên trong.

## M5 · So sánh hai thiết kế

1. Nạp cấu hình thứ nhất bằng **Nạp JSON** trên thanh đầu trang và **Áp dụng** nếu có thay đổi. Mở **Dự án** rồi bấm **Ghim B làm A**. Mốc A lưu một bản tham số độc lập trong phiên.
2. Chuyển sang **Tham số**, thay kích thước hoặc nạp cấu hình thứ hai. Quay lại **Dự án** để xem từng giá trị A → B. B là tham số đang xem, gồm cả bản xem trước. **A về bản gốc** đặt mốc so sánh về tham số mặc định.
3. Áp dụng hoặc bỏ bản xem trước để mở khóa lưu và xuất. Đặt tư thế và chọn các lớp muốn hiển thị. Chọn trục cắt rồi kéo thanh vị trí. Ví dụ chọn Y và 2,25 m để giữ phần có Y ≤ 2,25 m.
4. **Lưu dự án** và dùng **Mở dự án** để khôi phục cả A, B, tư thế, lớp ẩn và mặt cắt. Mở dự án thay các lựa chọn đang dùng. Lịch sử hoàn tác chỉ theo dõi tham số B. Hãy lưu trước nếu cần giữ cả A và trạng thái xem của phiên cũ.

### Mặt cắt và lắp ráp

Trục thế giới +X sang phải, +Y lên, +Z ra trước. Các miền X từ −8 đến 8 m, Y từ 0 đến 9 m, Z từ −2,8 đến 2,5 m lấy từ [đặc tả mục 6.2](../Vulture_MkII_Jet_Variant/VULTURE_3D_SPEC_JET_VARIANT.md). Bước 0,01 m là lựa chọn giao diện. Khi bật cắt, chỉ phần có tọa độ không vượt quá giá trị đã chọn hiện trong thẻ **Dự án**.

Báo cáo liệt kê ID và nút cha của từng nhóm, lớp, ma trận thế giới theo thứ tự cột, vật liệu và số tam giác có đỉnh ở cả hai phía mặt phẳng. `crossingMeshes` đếm số mesh có ít nhất một tam giác như vậy. `null` nghĩa là chưa bật mặt cắt. Mặt đồng phẳng và tiếp xúc đúng biên không được tính. Không tạo nắp bịt, đường bao kín hoặc diện tích thiết diện.

| Tệp | Nội dung và cách dùng |
|---|---|
| `vulture-design-v2.json` | Chỉ tham số đã áp dụng. Mở bằng **Nạp JSON**. |
| `vulture-project.json` | `projectVersion = 1` bọc hai cấu hình v2 và trạng thái xem. Mở bằng **Mở dự án**. Cả hai cấu hình phải khớp SHA-256 của viewer và đúng đơn vị. Giới hạn 1 MiB. |
| `vulture-motion.json` | Cặp ID, cấu hình đo, chặng, khoảng lấy mẫu, thời điểm, vị trí trong chặng, khoảng cách và mẫu cực tiểu. |
| `vulture-assembly.json` | Dự án, nguồn, giới hạn, chênh lệch A/B, thống kê L0–L3 và 451 nhóm. Trường `motion` chứa lần đo còn hiệu lực hoặc `null`. |
| `vulture-model.glb` | glTF 2.0 nhị phân ở tư thế tĩnh, 882 mesh, cây biến đổi, màu, độ nhám, độ kim loại, độ trong, phát sáng và ảnh nhúng. Dùng công cụ đọc GLB để xem. |

GLB dùng mét, giữ cả các lớp ẩn. Các trường `node.extras` lưu ID, lớp và trạng thái hiển thị. `asset.extras.project` giữ cấu hình dự án. Trình đọc khác có thể hiện tất cả các lớp và bỏ qua mặt cắt. Màn hình khoang là ảnh tĩnh. Không xuất hiệu ứng, lưới nền, lớp đánh dấu, mesh dự phòng rời hoặc hoạt ảnh.

## M6 · Kiểm thử và đóng gói

Chạy từ thư mục gốc với Node.js 20 trở lên và Python 3.8 trở lên.

```bash
node --test apps/mechanical/tests/*.test.mjs
node apps/mechanical/tools/inventory.mjs --check
node apps/mechanical/tools/benchmark.mjs
python apps/mechanical/tools/package.py
```

Công cụ đóng gói kiểm tra mã băm viewer, tạo ZIP mới, sắp xếp đường dẫn, cố định dấu thời gian và kiểm tra CRC. Nếu tệp đích đã có, truyền tên ZIP mới làm đối số. Giải nén rồi vào thư mục `Mechanical-Design-Studio`. Chạy `python -m http.server 8000 --bind 127.0.0.1` và mở [Studio](http://127.0.0.1:8000/apps/mechanical/). Gói có mã nguồn, viewer, kiểm thử và tài liệu. Ba ảnh tham khảo trong repo không cần để chạy ứng dụng.

- 36/36 bài Node.js đạt. Đã kiểm tra hồi quy căn chân, áp tư thế, tua mẫu và vị trí đỉnh trong khung hình của 8 tư thế × 3 camera × 2 tỉ lệ màn hình.
- [Ba bộ kiểm thử Playwright](MECHANICAL_DEVELOPMENT_GUIDE.md) chạy qua máy chủ cục bộ với Chromium 143.0.7499.0, WebGL phần mềm, 1440×900 và 390×844 giả lập cảm ứng. Đã thử đổi lớp, camera, chuyển tư thế, mốc động tác, chỉnh sửa, nạp lại tệp và xuất báo cáo. Không ghi nhận lỗi console.
- Kiểm thử Node đọc lại cây GLB và đối chiếu 882 biến đổi thế giới, vật liệu PBR, lớp và cấu hình. Kiểm tra bổ sung bằng `gltf-validator` 2.0.0-dev.3.10 trên tệp xuất từ Chromium cho 0 lỗi, 0 cảnh báo. Có một thông tin về ảnh độ nhám 48×48 gốc có kích thước không phải lũy thừa của 2. Bộ xác thực chỉ dùng khi kiểm thử.
- Viewer nền giữ SHA-256 `4ee3e97e854eefbc8de4aa4104afbe208894b7319338a1deda33bdb0b803ac59`. Báo cáo M1 vẫn khớp.

### Số đo hiệu năng

Đo bằng Node.js 24.24.0 trên Linux x64, AMD EPYC 9V74. Mỗi tác vụ chạy khởi động một lần rồi đo tuần tự bằng đồng hồ hiệu năng. Dùng cấu hình mặc định, tư thế mở cánh và ví dụ M4 phía trên. Không tính thời gian nạp, vẽ WebGL hoặc tải tệp. Đây là một lượt đo trong môi trường thử nghiệm.

| Tác vụ | Số lần | Trung vị (ms) | Lớn nhất (ms) |
|---|---:|---:|---:|
| Tính 882 hộp thế giới | 21 | 1,28 | 4,74 |
| M3 gồm tính hộp và phân loại 5.949 cặp | 11 | 20,99 | 28,38 |
| M4 đo 17 mẫu của một cặp | 5 | 456,18 | 489,14 |
| M5 tạo dữ liệu báo cáo 451 nhóm tại X = 0 m | 11 | 10,54 | 12,20 |

Trung vị riêng bước tính hộp trước khi tối ưu là 2,90 ms. Phiên bản này tính trực tiếp tọa độ từ ma trận affine, tránh lặp tra từng thành phần vector. M4 tái sử dụng chuyển động trong mỗi chặng. GLB dùng chung vùng đệm hình học, vật liệu và ảnh khi có thể.

## Vấn đề chưa giải quyết

- M4 đo từng cặp theo mẫu ở các chặng nối ba tư thế của Studio. Có thể bỏ sót giao cắt giữa hai mẫu. Chưa có phép đo xuyên thể tích hay kết luận liên tục trên toàn rig. Tám tư thế nêu ở kiểm thử thuộc viewer nền.
- Chưa tính lại căn chân theo lớp vỏ sau chỉnh sửa. [Chín sai khác M1](M1_DISCREPANCIES.md) vẫn chờ duyệt. Các miền chỉnh sửa M2 là giả định thử nghiệm.
- Phép đo và xuất tệp chạy trên luồng giao diện. Cặp nhiều tam giác hoặc số mẫu cao có thể khiến thao tác tạm chậm. Chưa đo trên điện thoại thật, GPU đích hoặc trình duyệt ngoài Chromium.
- Dự án JSON không lưu lịch sử, camera hay kết quả đo. Cần giữ báo cáo riêng để lưu số đo. Studio chưa nhập ngược GLB. Màu và độ sáng thực tế phụ thuộc trình đọc, ánh sáng và hỗ trợ vật liệu phát sáng.
- Báo cáo chỉ phục vụ xem xét mô hình ảo, không xác nhận độ bền, an toàn hay khả năng chế tạo.
