# Vulture Suite · Hướng dẫn thực hành

## 1. Mở ứng dụng

Giải nén repo hoặc gói Suite. Mở terminal trong thư mục chứa cả `apps`, `shared` và `Vulture_MkII_Jet_Variant`. Chạy Python 3 bằng lệnh dưới đây. Trên Windows có thể thay `python` bằng `py`.

```bash
python -m http.server 8000 --bind 127.0.0.1
```

Mở [Vulture Suite](http://127.0.0.1:8000/apps/suite/) bằng trình duyệt hỗ trợ WebGL 2. Giữ terminal mở. Các tệp được đọc từ máy của bạn. Sau khi tải gói, có thể ngắt Internet, nhưng vẫn cần máy chủ cục bộ. Nhấn Ctrl+C để dừng.

| Chế độ | Phím tắt | Tác vụ | Hướng dẫn công cụ gốc |
|---|---|---|---|
| [Explore](http://127.0.0.1:8000/apps/suite/#explore) | Alt + 1 | Chọn, quan sát, tách cụm, cắt, đo và ghi chú | [Explorer](EXPLORER_USER_GUIDE.md) |
| [Design](http://127.0.0.1:8000/apps/suite/#design) | Alt + 2 | Xem trước, chỉnh vỏ, kiểm tra khoảng hở, so sánh A/B | [Studio](MECHANICAL_USER_GUIDE.md) |
| [Simulate](http://127.0.0.1:8000/apps/suite/#simulate) | Alt + 3 | Điều khiển, đổi camera, bay mẫu và phát lại | [Flight](FLIGHT_USER_GUIDE.md) |
| Dự án | Alt + P | Lưu, nhập JSON, mở bản ghi hoặc tạo dự án mới | Mục 5 bên dưới |

Sử dụng Tab và Enter để thao tác với nút. Khi focus ở thanh chế độ, dùng mũi tên trái hoặc phải để đổi nút, Enter để mở. Thoát ô nhập hoặc hộp thoại trước khi dùng phím tắt. Dùng Esc để đóng hộp thoại. Nếu trình duyệt giữ tổ hợp phím, chọn nút trên thanh đầu.

**Lưu ý khi chuyển.** Suite dựng lại cảnh từ cùng nguồn cho từng chế độ. Bạn có thể hủy khi có cảnh báo. Số đo tạm hai điểm, độ tách, hoạt ảnh và thao tác minh họa chưa được lưu vào dự án. Nếu cần số liệu, hãy xuất báo cáo trong Học trước khi chuyển. Khi muốn giữ công việc sau khi tải lại trang, dùng **Dự án → Lưu dự án** ở thanh trên cùng.

## 2. Bài tập đầu tiên · Chỉnh nắp khoang và đo lại

1. Tại Explore, chọn Đặt lại, để mô hình đứng mở cánh và lắp nguyên cụm. Trên điện thoại, mở thẻ **Bộ phận**. Tìm `cockpit.hatch.l2`, chọn dòng tương ứng. Trong **Chi tiết**, đọc kích thước hộp bao X, khoảng **1,200 m**.
2. Mở **Học**, ghi “Nắp khoang trước khi chỉnh”. Đóng bảng Học. Ghi chú gắn với ID của cả nhóm.
3. Chọn **Mở trong Design**. Nếu danh sách xuất hiện, chọn **Nắp khoang lái**. Khi chọn trực tiếp một bề mặt, Suite ưu tiên đúng chi tiết đã bấm. Một số chi tiết chỉ cho phép quan sát và đo. Có thể hủy để chọn lại.
4. Tại **Tham số**, đổi **Tỉ lệ rộng X** thành `1.2`. Đây là hệ số tăng 20%. Thử chuyển bằng nút Explore trên thanh chính. Số đo vẫn là 1,200 m vì dữ liệu mới chỉ là bản nháp. Quay lại Design để thấy giá trị 1.2 vẫn còn.
5. Nhấn **Áp dụng**. Nhãn trên thanh chung tăng số phiên bản. Bấm **Đo trong Explore**. X của nhóm bây giờ khoảng **1,440 m**. Mở Học để đối chiếu ghi chú cũ.
6. Quay lại Design, chọn **Hoàn tác**, sau đó **Đo trong Explore**. X trở về 1,200 m. **Làm lại** khôi phục phiên bản rộng hơn. Mỗi thay đổi đã xác nhận, kể cả hoàn tác, được đánh số mới để phân biệt với bản dùng khi bay.

Nếu kết quả khác, kiểm tra tư thế, chi tiết đã chọn và độ tách. Hộp bao được đo theo trục thế giới trước khi cắt. Đây là số đo trên mô hình minh họa.

## 3. Bài tập nhóm có nhiều chi tiết

Tìm `body.waist.l2` trong cây Explore. **Mở trong Design** cho phép chọn **Nóc khoang lái**, **Bệ cửa** và các chi tiết chỉ đọc. Chọn nóc khoang, thử đổi màu, nhấn Áp dụng. Trong bảng **Dự án của Studio**, ghim cấu hình A. Thay đổi thêm tham số, áp dụng, quay lại bảng này để đối chiếu A/B. Thử ẩn một lớp và chọn mặt cắt.

Chỉ có bảy vỏ chỉnh được gồm nắp khoang, nóc khoang, bệ cửa, hai giáp cẳng chân và hai vỏ bàn chân. Khi một tham số ngoài phạm vi, sửa lại hoặc chọn **Bỏ xem trước** rồi mới chuyển. Phân tích hộp bao hay khoảng cách ở các mẫu chuyển động không xác nhận độ an toàn thực tế.

## 4. Bay với hình học đã chỉnh

1. Đổi màu nắp khoang để dễ nhận ra, rồi **Áp dụng** trong Design.
2. Vào Simulate. Xem nhãn **Bay** để biết bản đang dùng. Lần đầu vào chế độ này với dự án trống, chuyến bay sử dụng bản gốc. Chọn **Chuyến mới** và **Dùng bản đã áp dụng** để đổi. Lưu dự án trước nếu muốn giữ bản ghi cũ.
3. Chọn **Bám đuôi**, giữ ↑ để cất cánh. Thử W để tiến và L để hạ. Nếu đang gõ phím trong ô nhập, bấm vào cảnh trước. Trên màn hình nhỏ mở **Cần lái** để dùng hai cần cảm ứng.
4. Trong khi bay, chuyển sang Design và sửa màu lần nữa. Quay về Simulate, phiên cũ vẫn giữ màu và trạng thái đã chốt. Nhấn **Tiếp tục** để bay tiếp. Muốn thử bản mới, chọn **Chuyến mới**.
5. Thử **Nhật ký bay → Bay mẫu**. Rời trang khi đang phát, quay lại và nhấn **Tiếp tục** hoặc **Nhật ký bay → Về chuyến bay đang dở**.

Thay đổi hình học và màu dùng để quan sát. Điều khiển và đường bay vẫn tuân theo mô phỏng arcade gốc. Các thông số này không dự báo hiệu năng bay thực.

## 5. Lưu và mở lại

Có hai nút cùng gọi là Dự án. **Dự án ở đầu Suite** lưu công việc giữa ba chế độ. **Dự án trong bảng Design** chỉ quản lý thiết kế Studio, A/B và xuất dữ liệu chuyên biệt.

1. Sau khi áp dụng tham số, chọn Dự án ở thanh chung → **Lưu dự án**. Trình duyệt tải `Vulture-<số phiên bản>.vulture.json`. Lưu bản mới trước khi đóng tab hoặc đổi máy.
2. Thử **Tạo mới** rồi chọn **Hủy** để kiểm tra công việc còn nguyên. Khi đã lưu, xác nhận tạo mới.
3. Chọn **Mở / nhập JSON**, chọn tệp vừa lưu, xác nhận thay dự án. Kiểm tra ghi chú, lựa chọn, tỉ lệ rộng, A/B và nhãn phiên bản bay. Bản ghi được phục hồi dưới dạng phát lại tạm dừng. Chọn **Phát bản ghi đã lưu** để xem từ đầu.
4. Nếu không muốn thay thế công việc, bấm Hủy. Dữ liệu sai phiên bản, sai viewer, tham số ngoài miền hoặc vượt giới hạn bị từ chối trước khi thay dự án.

| Tệp | Kết quả nhập từ thanh Suite |
|---|---|
| Dự án Suite v1 | Chế độ, thiết kế, A/B, tư thế và lớp ẩn Studio, mặt cắt Studio, lựa chọn, ghi chú, mặt cắt đã lưu Explore và bản ghi kèm thiết kế bay |
| Cấu hình v2 hoặc dự án Studio v1 | Dự án mới mở trong Design. Cấu hình đơn chỉ có tham số |
| Báo cáo Explorer v1 cùng nguồn | Chỉ nhập lựa chọn, ghi chú và mặt cắt đã lưu. Không dựng lại phép đo hay thời điểm chuyển động |
| Replay Flight v3 | Mở trong Simulate trên bản gốc vì tệp rời không lưu hình học |
| GLB, báo cáo lắp ráp và báo cáo quét | Tệp kết quả chuyên biệt. Không thể dùng làm dự án Suite |

Giới hạn tệp Suite là 8 MiB. Bộ đọc Studio giữ giới hạn 1 MiB. Replay độc lập tối đa 4 MB và 36.000 bước, tương đương 10 phút. Nếu chuyến bay dài hơn, chỉ phần đầu được ghi. Suite lưu một bản ghi chuyến bay của bạn. Bản nháp, ngăn hoàn tác, camera, vị trí phát lại và phiên bay trực tiếp không được ghi vào JSON. Ghi chú Suite nằm trong dự án, tách khỏi ghi chú trình duyệt ở trang Explorer độc lập.

## 6. Khắc phục sự cố

- **Không nạp được module** — mở đúng thư mục gốc qua localhost, kiểm tra đủ `shared/` và ba ứng dụng. Nếu thay đổi tệp nguồn I0, đối chiếu lại mã băm theo [kiến trúc](ARCHITECTURE.md).
- **Mất WebGL 2** — đóng các tab 3D không cần thiết, kiểm tra hỗ trợ đồ họa của trình duyệt rồi chọn Thử lại hoặc Quay lại. Không tải lại toàn bộ tab nếu còn dữ liệu chỉ giữ trong phiên.
- **Không nhận phím điều khiển** — đóng hộp thoại, bấm vào cảnh, kiểm tra nhãn Tạm dừng. Dùng nút Tiếp tục khi trở về từ chế độ khác.
- **Thay đổi chưa xuất hiện** — kiểm tra đã Áp dụng và đang xem đúng phiên bản hay chưa. Phiên bay cũ cố ý giữ bản đã chọn ban đầu.
- **Cần dùng một công cụ riêng** — mở các [đường dẫn độc lập](../README.md). Dùng xuất và nhập JSON theo đúng loại nếu cần chuyển dữ liệu giữa các trang.
