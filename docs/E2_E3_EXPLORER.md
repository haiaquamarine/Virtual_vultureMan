# E2–E3 · Khám phá và đo mô hình Mk.II

[Chạy Explorer](EXPLORER_README.md#chạy-thử) · [Lộ trình](EXPLORER_DEVELOPMENT_GUIDE.md) · [Danh mục và giới hạn E1](E1_INVENTORY.md)

## Nguồn dữ liệu

[Viewer nền](../Vulture_MkII_Jet_Variant/viewers/vulture_mkii.html) giữ Git blob `d7737511f4de79d4369e6c03bb715ef47bdbc855`. Explorer tải HTML cùng nguồn, chuẩn hóa CRLF rồi đối chiếu SHA-256 trong [viewer.mjs](../apps/explorer/src/viewer.mjs). Sau khi khớp, ứng dụng giải nén Three.js r183, tạo module trong bộ nhớ và nối một hàm cập nhật trước khi vẽ. Các khớp, tư thế, camera, lớp và bộ sửa keyframe chạy mã gốc. Viewer độc lập không tải Explorer.

Bộ phận là nhóm mesh cùng nút rig và lớp theo E1. Khi mới mở có 251 nhóm, 882 mesh cấu tạo. Nhãn và mô tả chức năng theo lớp là diễn giải dùng cho giao diện. Hình học và số đo lấy từ rig đang chạy. [CSV E1](E1_NODES.csv) chỉ là ảnh chụp tọa độ ở tư thế `spread`. Các sai khác giữa rig và đặc tả vẫn được giữ trong báo cáo E1.

## E2 · Chọn và kiểm tra

1. Nhập `canh phai ngoai`, `WingElbow1` hoặc `wing.right.outer.l2`. Cây phân nhóm theo vùng và phía. Nhấn dòng trong cây hoặc chạm bề mặt. Khi bộ lọc che kết quả chọn trên mô hình, Explorer xóa bộ lọc để hiện dòng tương ứng.
2. Dùng **Cận cảnh** để đưa tâm hộp bao vào giữa khung. Kéo để xoay, cuộn hoặc chụm để thu phóng. Chọn góc nhìn hoặc nút căn lại để trở về camera định sẵn.
3. **Cô lập** chỉ hiện nhóm đã chọn. **Ẩn** loại nhóm khỏi hình và phép chọn. **Hiện lại các bộ phận** xóa ẩn và cô lập, giữ thiết lập từng lớp. **Đặt lại** còn bật cả bốn lớp ở 100%, xóa tìm kiếm, chọn, hộp bao, đo và cắt, trở về góc tổng thể và tư thế mở cánh. Các keyframe đã lưu được giữ lại.
4. Trong **Điều khiển mô hình** hoặc thẻ **Điều khiển** trên màn hình nhỏ, dùng bộ chỉnh khớp và mục **Tạo động tác** của viewer. Danh mục được lập lại nếu thay hoặc tháo cụm đang gắn.

[Selection](../apps/explorer/src/selection.mjs) cập nhật ma trận trước khi raycast và lọc theo nhánh cây, lớp, độ đục, hiệu ứng, mặt cắt và độ sâu camera. Lớp tô sáng dùng chung hình học với mesh gốc và có vật liệu riêng ngoài `BodyPivot`. Sàn, bóng, người tham chiếu và tia hiệu ứng không phải điểm chọn.

## E3 · Đo và mặt cắt

- Chọn **Đo 2 điểm** rồi nhấn A, B trên các bề mặt nhìn thấy. Hai dấu và đoạn nối hiển thị kèm ID, tọa độ, ΔXYZ = B − A và khoảng cách thẳng. Điểm thứ ba bắt đầu lượt mới. **Xóa đo** xóa cả hai điểm.
- [Thước đo](../apps/explorer/src/measurement.mjs) lưu điểm trong hệ cục bộ của từng mesh và chuyển lại sang tọa độ thế giới mỗi khung hình. Đổi tư thế sẽ làm số đo thay đổi nếu hai đầu di chuyển tương đối. Khi một điểm bị ẩn, bị cắt hoặc rời rig, phép đo được xóa.
- **Vẽ hộp** hiển thị hộp bao song song với trục thế giới (AABB). Mỗi chiều bằng hiệu lớn nhất và nhỏ nhất của tọa độ các đỉnh đã biến đổi. Hộp gồm toàn nhóm đã chọn trước khi cắt. Kích thước có thể thay đổi khi xoay khớp.
- Chọn **Mặt cắt**, chọn X, Y hoặc Z và kéo vị trí theo mét. Phía ban đầu giữ tọa độ ≤ ngưỡng. **Đảo phía** giữ ≥ ngưỡng. [Mặt cắt](../apps/explorer/src/section.mjs) dùng cùng một mặt phẳng cho vật liệu, tô sáng, raycast và điểm neo. Nút **Tắt** trả lại trạng thái vật liệu. Sau chuyển động của rig, khoảng trượt được tính lại và mặt cắt trở về giữa.
- Đọc số liệu cùng tư thế, số khung của phiên, trạng thái lớp, nhóm đang ẩn hoặc cô lập và phía cắt đang hiển thị. Tọa độ theo gốc thế giới của viewer, +X phải, +Y lên, +Z trước. Giao diện lấy mẫu tối đa 10 lần/giây và làm tròn tới 0,001 m. Độ chính xác hiển thị không phải dung sai chế tạo hay chứng nhận an toàn.

## Chạy lại kiểm thử

Từ thư mục gốc, chạy `node --test apps/explorer/tests/*.test.mjs`. Để kiểm thử giao diện, khởi động `python -m http.server 8000`. Trong terminal thứ hai có sẵn Playwright và Chromium, chạy lệnh sau.

```bash
node apps/explorer/tools/browser-smoke.cjs http://localhost:8000/apps/explorer/
```

Playwright chỉ dùng để kiểm thử. Máy chủ phải phục vụ cả thư mục viewer và ứng dụng.

## Kết quả ngày 21/12/2026

| Kiểm tra | Kết quả |
|---|---|
| Node.js 24.24.0 | 20/20 đạt, không bỏ qua. Kiểm tra cú pháp các module và công cụ đạt. |
| Kiểm kê lại `spread` | 251 nhóm, 882 mesh cấu tạo, 0 mesh chưa ánh xạ. Loại 82 mesh hiệu ứng khỏi phép chọn. |
| Hình chuẩn | Đường chéo 3 × 4 m cho 5 m. Hộp 3 × 4 × 1 m xoay 90° quanh Z cho 4 × 3 × 1 m. Cả hai phía X/Y/Z đúng, khôi phục vật liệu sau khi tắt. |
| Hồi quy rig | 8 tư thế, 11 góc nhìn trong Node.js, 4 lớp, 70 thanh khớp, keyframe, thay cụm, điểm đo theo tư thế. Hai chân chạm Y = 0 trong sai số 10⁻⁸ m ở spread, ground và boarding. Nắp mở khi boarding. |
| Chromium WebGL 2 qua Playwright | Đạt ở 1440×900 dùng chuột và 390×844 giả lập cảm ứng. Kiểm tra cây ↔ mô hình, tìm, ẩn/hiện, cô lập, cận cảnh, bật hộp, đo/xóa, cắt/đảo/tắt, reset lớp, 8 tư thế, đổi camera, resize, xuất rồi nạp lại keyframe. Cuộn zoom trên desktop. Không ghi nhận lỗi trang hoặc console trong hai lượt cuối. |
| Đối chiếu ảnh desktop | Kiểm tra toàn sải cánh, hai phía mặt cắt X, tư thế gập cánh, lên khoang và góc cận khoang lái. |

## Vấn đề còn mở

- Chưa thử trên điện thoại thật, Safari, Firefox hay nhiều GPU. Chromium chạy headless với WebGL phần mềm. Chưa đánh giá tốc độ khung hình trên thiết bị thật.
- Mỗi lần chỉ có một mặt cắt phẳng, chưa tạo mặt bịt kín. Sàn, bóng tham chiếu và hộp bao toàn nhóm có thể còn thấy ở phía bị cắt. Hai điểm được giữ khi bị bề mặt khác che khuất do đổi góc nhìn.
- Explorer phụ thuộc WebGL 2, Web Crypto, DecompressionStream và khả năng nạp module blob. Phiên bản HTML khác mã băm sẽ dừng nạp. Dùng localhost hoặc HTTPS, kể cả khi thử qua mạng LAN. Tệp viewer độc lập vẫn dùng được ngoại tuyến.
- Danh mục E1 gộp nhiều mesh theo khớp và lớp. Chưa có metadata riêng cho từng linh kiện hay xác minh kích thước vật lý. Chưa thực hiện E4–E6.
