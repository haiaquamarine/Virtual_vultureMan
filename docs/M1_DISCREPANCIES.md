# M1 — Sổ sai khác và các điểm cần duyệt

**Tất cả mục M1-01 đến M1-09 đang chờ duyệt.** M1 ghi lại hành vi quan sát được của viewer tại phiên bản đã kiểm kê. Không có quyết định chọn bộ số liệu chuẩn, sửa đặc tả hoặc đổi hình học.

## Cách đọc

- [Đặc tả Mk.II](../Vulture_MkII_Jet_Variant/VULTURE_3D_SPEC_JET_VARIANT.md) mô tả ý tưởng thiết kế. Mục 2 gọi các tọa độ thế giới ở tư thế `spread` là neo chuẩn. Mục 5.2 liệt kê năm tư thế.
- [Viewer nền](../Vulture_MkII_Jet_Variant/viewers/vulture_mkii.html) là nguồn quan sát của [báo cáo M1](M1_INVENTORY.md). Số dòng dưới đây ứng với viewer có SHA-256 `4ee3e97e854eefbc8de4aa4104afbe208894b7319338a1deda33bdb0b803ac59`.
- **Neo khai báo** lấy từ `userData.anchor`. **Vị trí lắp ban đầu** được tính từ các ma trận sau khi dựng cây và trước lần áp tư thế đầu tiên. **Vị trí khi chạy** được đo sau khi viewer tính tư thế, hiệu chỉnh đuôi và căn chân xuống nền. Ba giá trị này có thể khác nhau ngay trên cùng một nút.
- Tọa độ XYZ theo m, góc theo rad. Dấu ± dùng cho hai bên, trái âm và phải dương trên trục X. Các phép đo làm tròn đến 6 chữ số thập phân khi trình bày.

## Sai khác giữa đặc tả và mô hình

| Mã | Đặc tả | Quan sát từ viewer | Cần duyệt |
|---|---|---|---|
| M1-01 | Mục 2 ghi 5 `WingJetFeatherPivots` mỗi cánh. | Dòng 511–530 tạo **16** `WingJet` và **12** `WingCovert` mỗi bên. Bốn vị trí 9.2, 9.4, 9.6, 9.8 chỉ có `WingJet`. | Xác định cách đánh số và phạm vi mỗi loại lông. Không gộp lông phủ vào số lông chính. |
| M1-02 | Mục 2 ghi bàn chân tại [±0.50, 0.12, 0.12] và 4 ngón mỗi bên. | Dòng 531–536, 604–626 có một `FootGimbal` [±0.50, 0.29, 0.075], một `ToeHinge` [±0.50, 0.12, 0.19] và một `ToeWedge` mỗi bên theo neo khai báo. | Xác định phần nào tương ứng với đế và ngón. Không suy ra bốn khớp từ một mũi nêm. |
| M1-03 | Mục 2 đặt gốc đuôi tại [0, 4.22, −0.32], các lan có chung gốc cục bộ. | Dòng 125–126, 442–458 tạo `TailSweep` rồi `TailRoot` tại [0, 4.22, −0.62]. Chín lan có neo riêng. Dòng 1087–1091 còn thay đổi độ vươn khi chạy. | Phân biệt tâm khớp quét, gốc quay và vị trí sau hiệu chỉnh. |
| M1-04 | Mục 2 và 5.2 mô tả mở nắp khoang khoảng −1.18 rad. | Dòng 827–835 đặt `CanopyHatch` khi `boarding` ở **−2.16 rad**. Núm `hatch` trong `angleDial` vẫn chỉ cho từ −68° đến 0° (xấp xỉ −1.186824 đến 0 rad). | Duyệt riêng giới hạn chỉnh tay và tư thế đặt sẵn. Không ép góc về miền thanh trượt. |
| M1-05 | Mục 5.2 ghi hông, gối, cổ chân khi quỳ lần lượt −1.12, 2.68, −1.56 rad trên X. | Dòng 805–807, 855–860 và `updateRig` cho −0.82, 2.284558, −1.464558 rad. Vị trí thân [0, −3.298918, 0.582155] khác ví dụ [0, −3.35, 0.30]. Đặc tả cho phép căn nền bằng động học thuận. | Duyệt theo tư thế và điểm tiếp xúc mong muốn. Sai khác với ví dụ chưa đủ kết luận có lỗi. |
| M1-06 | Mục 5.2 có 5 tư thế. | Dòng 798–804 có 8 tư thế, thêm `dive`, `falcon` và `mantle`. | Ba tư thế bổ sung chưa có bảng đối chiếu tương đương trong đặc tả. |

## Neo khai báo và vị trí lắp ban đầu

| Mã | Neo theo đặc tả mục 2 và khai báo viewer | Vị trí sau khi dựng cây | Cần duyệt |
|---|---|---|---|
| M1-07 | `HeadTilt` có Y = 7.45. | Dòng 415–418 cộng 0.103 m, Y = 7.553. | Xác định mốc đo là trục quay hay đường bao đầu. |
| M1-08 | `Hip` có X = ±0.58. | Dòng 536 dịch mỗi bên ra 0.072 m. Hông ở ±0.652, gối ±0.622, cổ chân và bàn chân ±0.572. | Phân biệt độ dịch cả chuỗi với thay đổi cục bộ từng khớp. |
| M1-09 | `ArmShoulder` có X = ±0.92. | Dòng 629–645 dịch mỗi bên ra 0.124 m. Vai ở ±1.044, khuỷu ±1.464. Các nhóm con thừa hưởng độ dịch. | Giữ đủ các hệ trục trung gian và xem xét riêng độ dịch gắn thêm tại nhóm vỏ. |

Ba mục cuối giải thích độ lệch ở **17 khớp và 6 nhóm phụ**. Ngưỡng 10⁻⁹ m dùng để loại nhiễu số học khi so sánh tọa độ. Đây không phải dung sai chế tạo hay tiêu chuẩn khoảng hở.

## Giới hạn và cách xác minh lại

- [Bộ đọc](../apps/mechanical/tools/baseline.mjs) kiểm tra SHA-256 sau khi chuẩn hóa CRLF. Nó chạy hàm dựng hình với Three.js nhúng trong viewer, DOM tối thiểu và bộ vẽ giả lập trong Node. Hai điểm quan sát chỉ được thêm vào bản mã trong bộ nhớ. Nếu nguồn thay đổi, cần kiểm tra lại các điểm quan sát, ID và bảng sai khác trước khi cập nhật mã băm.
- [Kiểm thử](../apps/mechanical/tests/inventory.test.mjs) đọc các đỉnh của mô hình ở cuối tư thế `boarding`. Điểm thấp nhất của hai `KneePad` và hai `ToeWedge` có Y xấp xỉ 0 m. Mép dưới `DoorSill` có Y xấp xỉ 2.101807 m. Phép đo này chỉ xác nhận các điểm đã lấy ở tư thế cuối.
- Các giới hạn `visualLimits` chỉ bao gồm núm do `angleDial` tạo. `angle` là góc trực tiếp, `trim` là phần bù thêm. Bộ đọc đổi sang rad và áp dấu phản chiếu cho từng bên. Các thanh điều khiển tổng hợp như `rootTail`, chuyển động phụ thuộc tư thế và giới hạn động cần được xem xét riêng. Mảng rỗng không có nghĩa là khớp quay tự do.
- Hai ống liên kết cổ chân được dựng ở vị trí ban đầu trước khi vòng vẽ cập nhật chiều dài. Không dùng ma trận lắp ban đầu của chúng để kết luận vị trí ở từng tư thế. M1 chưa kiểm tra va chạm, khoảng hở toàn thân hay độ bền.
- ID ổn định đến cấp nhóm chi tiết. Các mesh vô danh cùng loại dưới cùng một nút và lớp được nhóm chung. Chưa đủ căn cứ để gán tên cơ khí riêng từng mesh. Hiệu ứng và các bản dự phòng rời được kiểm đếm riêng, không đưa vào danh sách chi tiết đang lắp.
- Đã kiểm tra giao diện bằng Chromium headless với WebGL 2 phần mềm ở 1440×900 và 390×844 giả lập cảm ứng. Chưa thử trên điện thoại thật hoặc trình duyệt khác. M1 không thay đổi giao diện, không cho sửa tham số hay nạp cấu hình thiết kế.

Khi có quyết định duyệt, cần ghi mã mục, người duyệt, căn cứ, giá trị được chọn và phiên bản áp dụng. Trong lúc chờ, giữ nguyên cả hai nguồn.
