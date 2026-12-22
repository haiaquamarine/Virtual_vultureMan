# Hướng dẫn sử dụng Mechanical Design Studio

**Vulture Mk.II · Phiên bản M6 · Nhánh `feature/mechanical-design-studio`**

Khi nắp khoang lái mở ra, nó cách bệ cửa bao nhiêu? Nếu đổi vị trí bản lề, khoảng cách có tăng suốt quá trình mở không? Bạn sẽ tự trả lời hai câu hỏi này bằng cách chỉnh mô hình, đo từng thời điểm và so sánh hai phương án.

Nếu mới dùng Studio, hãy làm lần lượt từ mục 1 đến mục 7. Mỗi bài có phần **Tự kiểm tra** để bạn biết mình đang ở đúng bước. Các số đối chiếu lấy từ mô hình M6 với đúng thiết lập trong bài.

> **Trước khi đóng trang**, hãy chọn **Áp dụng** rồi vào **Dự án → Lưu dự án**. Nếu cần giữ kết quả đo, chọn thêm **Chuyển động → Tải số đo** trước khi thay đổi thiết lập. Studio làm việc trong bộ nhớ của trang. Bấm **Áp dụng** chưa tạo tệp trên máy.

## Tra nhanh theo việc cần làm

| Bạn muốn làm gì? | Mở mục |
|---|---|
| Tải đúng nhánh, mở Studio trên máy tính | [1. Khởi động](#1-khởi-động) |
| Xoay, phóng to, chọn chi tiết, nhìn bên trong | [2. Làm quen với mô hình](#2-làm-quen-với-mô-hình) |
| Đổi kích thước, màu, vị trí và góc mở | [3. Tham số](#3-tham-số) |
| Tìm những chi tiết có thể vướng nhau | [4. Lắp khít](#4-lắp-khít) |
| Đo một cặp khi mô hình gập cánh và quỳ | [5. Chuyển động](#5-chuyển-động) |
| So sánh thiết kế ban đầu với phương án mới | [6. So sánh hai phiên bản](#6-so-sánh-hai-phiên-bản) |
| Cắt lớp, xuất báo cáo, mở lại dự án, xuất mô hình 3D | [7. Mặt cắt và xuất kết quả](#7-mặt-cắt-và-xuất-kết-quả) |
| Phân biệt các tệp JSON và GLB, chuyển sang máy khác | [8. Lưu và mở tệp](#8-lưu-và-mở-tệp) |
| Hiểu hộp bao qua ví dụ hai khối và tra mã chi tiết | [9. Công cụ bổ trợ](#9-công-cụ-bổ-trợ) |
| Xử lý trang trống, nút bị khóa, kết quả khác ví dụ | [10. Khắc phục sự cố](#10-khắc-phục-sự-cố) |

## 1. Khởi động

### Lấy mã nguồn

1. Mở [nhánh Mechanical Design Studio trên GitHub](https://github.com/haiaquamarine/Virtual_vultureMan/tree/feature/mechanical-design-studio). Kiểm tra tên nhánh phía trên danh sách tệp.
2. Chọn **Code → Download ZIP** rồi giải nén. Nếu đã có đúng nhánh trên máy, có thể dùng luôn thư mục đó.
3. Mở thư mục chứa đồng thời `README.md`, `apps`, `docs` và `Vulture_MkII_Jet_Variant`. Trong hướng dẫn này, đó là **thư mục gốc**. Giữ nguyên cấu trúc thư mục vì Studio đọc mô hình từ viewer đi kèm.

### Mở trên Windows

Bạn cần Python 3 và trình duyệt có WebGL 2. Trên Windows, vào thư mục gốc bằng File Explorer, bấm thanh địa chỉ, gõ `powershell` rồi nhấn **Enter**. Trong cửa sổ vừa mở, chạy lệnh sau.

```powershell
py -3 -m http.server 8000 --bind 127.0.0.1
```

Nếu máy nhận lệnh `python` thay cho `py`, dùng `python -m http.server 8000 --bind 127.0.0.1`. Trên macOS hoặc Linux, mở Terminal ở thư mục gốc và chạy `python3 -m http.server 8000 --bind 127.0.0.1`.

Giữ cửa sổ lệnh mở và truy cập **[http://127.0.0.1:8000/apps/mechanical/](http://127.0.0.1:8000/apps/mechanical/)** trên chính máy đó. Địa chỉ này chỉ hoạt động khi máy chủ đang chạy. Mở trực tiếp `index.html` bằng cách bấm đúp có thể khiến trình duyệt chặn việc nạp mô hình.

**Tự kiểm tra.** Bạn thấy mô hình đứng mở cánh, mục **Nắp khoang lái** được chọn và bốn thẻ **Tham số**, **Lắp khít**, **Chuyển động**, **Dự án**. Bạn có thể dùng Studio mà không cần cài Node.js hoặc npm.

Khi dùng xong, lưu các tệp cần giữ rồi nhấn **Ctrl + C** trong cửa sổ lệnh để dừng máy chủ.

## 2. Làm quen với mô hình

### Điều khiển khung nhìn

| Thao tác | Kết quả |
|---|---|
| Kéo chuột trái trên nền 3D hoặc kéo một ngón | Xoay quanh điểm đang quan sát |
| Lăn bánh xe hoặc chụm, mở hai ngón | Thu nhỏ hoặc phóng to |
| Giữ chuột phải và kéo | Dịch khung nhìn |
| Bấm nhanh vào một bề mặt | Chọn nhóm chi tiết chứa bề mặt đó |
| Chọn từ **Chi tiết đang chọn** | Tìm đúng nhóm khi chi tiết nhỏ, bị che hoặc đang ẩn |
| **Cận cảnh** | Đưa camera đến chi tiết hoặc cặp đang được đánh dấu |
| **Toàn cảnh** | Đưa toàn mô hình trở lại khung hình |

Trên màn hình hẹp, phần điều khiển nằm dưới mô hình. Cuộn trang để tìm các nút cuối bảng. Hai nút **Hoàn tác** và **Làm lại** ở đầu trang có thể chỉ hiện biểu tượng ↶ và ↷.

### Tư thế và lớp hiển thị

Ô ở góc trên trái chọn **tư thế tĩnh**. Dùng **Đứng mở cánh** để xem tổng thể, **Đứng gập cánh** để quan sát các phần nằm sát thân và **Quỳ mở khoang** để nhìn vào khoang lái. Khi đổi tư thế, camera tự lấy lại toàn cảnh. Các tham số bạn đã chỉnh vẫn được giữ.

Một **mesh** là một bề mặt 3D tạo từ các tam giác. Một nhóm chi tiết có thể chứa nhiều mesh. Studio chia 882 mesh đang lắp thành 451 nhóm. Bốn nút phía trên bên phải cho phép ẩn hoặc hiện từng lớp độc lập.

| Nút | Nội dung | Số mesh | Khi nào nên ẩn thử? |
|---|---|---:|---|
| **L0** | Khung | 150 | Muốn xem các cụm cơ khí mà bớt các thanh khung |
| **L1** | Cơ khí | 175 | Muốn nhìn rõ hình dáng khung và vỏ |
| **L2** | Vỏ | 541 | Muốn nhìn xuyên qua vỏ để tìm khoang và các khớp |
| **L3** | Nội thất | 16 | Muốn phân biệt nội thất với kết cấu bao quanh |

### Bài 1 · Tìm khoang lái dưới lớp vỏ

1. Chọn **Quỳ mở khoang**, chọn **Nắp khoang lái** trong danh sách rồi bấm **Cận cảnh**.
2. Tắt **L2**. Xoay nhẹ để quan sát phần bên trong. Tắt rồi bật **L3** để nhận ra những phần thuộc nội thất.
3. Bật lại **L2**, chọn **Đứng mở cánh** và bấm **Toàn cảnh**.

**Tự kiểm tra.** Cả bốn lớp đều đang bật. Nếu chỉ thấy một khung màu ở vị trí chi tiết, kiểm tra xem lớp chứa chi tiết đó có đang ẩn không.

## 3. Tham số

### Chọn đúng chi tiết

Mở **Tham số**. Đầu danh sách là nhóm **Có thể chỉnh sửa**, gồm bảy chi tiết lớp L2. Các nhóm còn lại dùng để quan sát, kiểm tra lắp khít và đo chuyển động. Dòng chữ nhỏ dưới danh sách là mã nhận diện ổn định, gọi tắt là ID.

| Chi tiết | ID để tra cứu hoặc tìm trong báo cáo |
|---|---|
| Nắp khoang lái | `cockpit.hatch.l2.breastplate` |
| Nóc khoang lái | `body.waist.l2.cabin-roof` |
| Bệ cửa | `body.waist.l2.door-sill` |
| Giáp cẳng chân trái | `leg.left.knee.l2.shin-armor` |
| Giáp cẳng chân phải | `leg.right.knee.l2.shin-armor` |
| Vỏ bàn chân trái | `leg.left.foot.l2.foot-shell` |
| Vỏ bàn chân phải | `leg.right.foot.l2.foot-shell` |

### Đọc các thanh chỉnh

Trục **+X** hướng sang phải của mô hình, **+Y** lên trên và **+Z** ra trước. Khi nhìn đối diện, bên phải mô hình có thể nằm bên trái màn hình. Thanh chỉnh dùng trục của chi tiết hoặc của bộ phận chứa nó. Khi khớp xoay, hướng dịch trên màn hình cũng có thể đổi.

Các ví dụ nhập liệu dùng dấu chấm thập phân. Nếu trình duyệt dùng dấu phẩy theo thiết lập vùng, bạn có thể kéo thanh trượt và đối chiếu giá trị hiện ra. Tệp JSON luôn dùng dấu chấm cho số thập phân.

| Điều khiển | Miền thử nghiệm | Ví dụ dễ quan sát |
|---|---|---|
| **Tỉ lệ rộng X** | `0.8` đến `1.2`, mặc định `1` | `1.1` làm chi tiết rộng thêm 10% theo X cục bộ. Đây là hệ số nhân. |
| **Dịch vỏ theo Z** | `-0.1` đến `0.1` m, mặc định `0` | `0.02` dịch vỏ 2 cm theo chiều +Z của bộ phận cha. |
| **Màu vỏ** | Chọn màu trong bảng màu | Chọn màu dễ nhận ra để kiểm tra xem đúng bên chân chưa. Màu không thay đổi khoảng cách hình học. |
| **Dịch bản lề Y** | `-0.06` đến `0.06` m, mặc định `0` | `0.03` dịch bản lề và các phần gắn với nó 3 cm theo +Y của khớp cha. |
| **Bù góc mở X** | `-0.3` đến `0.3` rad, mặc định `0` | `0.1` cộng khoảng 5,73° vào góc X hiện tại của khớp. Dấu dương không bảo đảm nắp sẽ mở rộng hơn. |

Hai thanh cuối chỉ xuất hiện với **Nắp khoang lái**. Các miền trên dùng để thử hình dạng trong Studio. Chúng chưa được xác nhận là giới hạn cơ khí thực tế.

### Bài 2 · Thử tăng chiều rộng, hoàn tác và nạp lại

1. Chọn **Nắp khoang lái → Cận cảnh**. Nhập `1.1` ở **Tỉ lệ rộng X**. Dòng **Thay đổi** hiện `1 → 1.1`, trạng thái **Đang xem trước**.
2. Bấm **Bỏ xem trước**. Giá trị trở về `1`. Nhập lại `1.1` rồi bấm **Áp dụng**.
3. Bấm **Hoàn tác** để trở về `1`, rồi **Làm lại** để thấy `1.1`. Chọn **Lưu JSON** và giữ tệp `vulture-design-v2.json`.
4. Bấm **Khôi phục toàn bộ mặc định**. Bây giờ bấm **Nạp JSON**, chọn tệp vừa lưu. Bạn sẽ thấy lại `1.1` ở trạng thái xem trước.
5. Bấm **Bỏ xem trước** để bắt đầu bài kế tiếp với thông số gốc.

**Tự kiểm tra.** Tỉ lệ rộng là `1`, trạng thái **Bản gốc**. Tệp đã tải vẫn còn trên máy.

### Hiểu những gì sẽ được giữ lại

- **Đang xem trước** cho biết bảng **Thay đổi** đang so bản thử với lần áp dụng gần nhất. Bạn có thể chỉnh nhiều nhóm rồi áp dụng chung một lần. **Bỏ xem trước** bỏ tất cả thay đổi đang thử trên các nhóm.
- **Đã áp dụng** cho biết bảng đang so thiết kế hiện hành với mặc định. Để lưu qua lần mở trang sau, cần tải tệp.
- **Cần sửa** xuất hiện khi dữ liệu sai. Ví dụ nhập `1.3` cho tỉ lệ rộng. Studio giữ hình hợp lệ gần nhất và khóa các thao tác liên quan. Sửa về miền hợp lệ hoặc chọn **Bỏ xem trước**.
- **Khôi phục toàn bộ mặc định** đặt lại tham số của cả bảy chi tiết. Có thể hoàn tác lần khôi phục. Tư thế, lớp ẩn và mốc so sánh A có điều khiển riêng.

Studio giữ tối đa 50 bước đã áp dụng trong phiên. Khi con trỏ ở ngoài ô nhập và danh sách chọn, dùng **Ctrl + Z** để hoàn tác, **Ctrl + Shift + Z** hoặc **Ctrl + Y** để làm lại. Trên macOS có thể thay Ctrl bằng Cmd. Nếu áp dụng một thay đổi mới sau khi hoàn tác, các bước làm lại trước đó sẽ bị xóa.

## 4. Lắp khít

### Vì sao có hàng nghìn cặp?

Hãy hình dung mỗi mesh nằm trong một chiếc hộp chữ nhật nhỏ nhất có các cạnh song song với ba trục cố định của mô hình. Studio gọi hộp này là **AABB**. Khi một thanh dài nằm nghiêng, nhiều khoảng trống vẫn nằm trong hộp. Hai hộp có thể chồng lên nhau dù hai thanh cách nhau. Thẻ **Lắp khít** giúp tìm nhanh các cặp đáng xem kỹ.

Studio kiểm tra từng cặp mesh thuộc **hai nhóm khác nhau** tại tư thế đang chọn. Một dòng kết quả gộp các cặp mesh giữa cùng hai nhóm. Màu xanh ngọc A và cam B đánh dấu một cặp mesh đại diện. Nếu vừa có cặp chạm vừa có cặp chồng, Studio ưu tiên hiển thị ví dụ chồng.

| Nhãn | Cách hiểu | Bạn nên làm gì? |
|---|---|---|
| **Ứng viên** | Hai hộp chồng nhau trên cả ba trục vượt ngưỡng số học | Nhấn vào dòng để nhìn gần, ghi lại hai ID và đo tiếp ở **Chuyển động**. |
| **Chạm hộp** | Hai hộp sát biên trong ngưỡng 0,000001 m | Kiểm tra hình dạng thật và tư thế. Ngưỡng này phục vụ tính toán. |
| **Ngoại lệ** | Cặp đã biết có cấu trúc lồng nhau theo thiết kế viewer | Đọc lý do ngay dưới hai ID. Hiện có hai cặp trục và ống bọc cổ chân, mỗi bên một cặp. |

Các cặp hộp tách rời vượt ngưỡng không hiện trong danh sách. Bạn có thể dùng [Demo AABB](#9-công-cụ-bổ-trợ) để thử từng trường hợp với hai khối đơn giản.

### Bài 3 · Đọc một dòng cảnh báo của nắp khoang

1. Dùng thông số mặc định, **Đứng mở cánh**, **Nắp khoang lái**. Mở **Lắp khít**, chọn **Đang chọn** và **Tất cả loại**. Bỏ chọn **Chỉ kiểm tra lớp đang hiển thị**, xóa nội dung ô tìm kiếm.
2. Đọc dòng `882 mesh · 7 / 5949 cặp`. Có 7 cặp nhóm liên quan đến nắp trong tổng số 5.949 cặp được liệt kê trên toàn mô hình. Đây không phải số lỗi cơ khí.
3. Gõ `door-sill` vào ô tìm kiếm. Chọn dòng **Bệ cửa ↔ Nắp khoang lái**. Camera đưa hai chi tiết vào khung hình. Xoay để nhìn từ cạnh bên.
4. Quan sát dòng `ΔXYZ (m) 0.71000 / 0.06600 / 0.12500`. Hai hộp có đoạn chung dài 0,71 m trên X, 0,066 m trên Y và 0,125 m trên Z. **Không thể suy ra nắp xuyên vào bệ cửa 6,6 cm** từ số ở trục Y.
5. Xóa từ khóa. Chọn **Toàn mô hình → Ngoại lệ**. Gõ `leg.right` để chỉ xem cặp bên phải. Đọc lý do rồi xóa từ khóa, trở về **Tất cả loại**. Dùng **Trước** và **Sau** để chuyển trang, mỗi trang tối đa 8 dòng.

Một giá trị ΔXYZ âm rất nhỏ biểu thị khe hở theo trục tương ứng trước khi làm tròn. Số **cặp mesh** đếm các cặp con trong dòng đó. Với nhóm có nhiều mesh, ba số hiển thị chỉ thuộc về cặp đại diện.

### Bài 4 · Tách việc ẩn lớp khỏi việc loại lớp khi tính

1. Giữ **Toàn mô hình**, tắt **L2** trên khung 3D. Khi ô **Chỉ kiểm tra lớp đang hiển thị** chưa được đánh dấu, Studio vẫn kiểm tra 882 mesh.
2. Đánh dấu ô đó. Số mesh còn 341 vì đã loại 541 mesh lớp vỏ.
3. Bỏ dấu chọn, bật lại **L2**, chọn phạm vi **Đang chọn** và giữ ô tìm kiếm trống.

**Tự kiểm tra.** Bạn trở về `7 / 5949 cặp`. Nếu đổi tư thế để thử thêm, dùng bảng dưới đây đối chiếu tổng khi tham số còn mặc định. Sau đó trở về **Đứng mở cánh**.

| Tư thế | Ứng viên | Chạm hộp | Ngoại lệ | Tổng cặp nhóm |
|---|---:|---:|---:|---:|
| Đứng mở cánh | 5.944 | 3 | 2 | 5.949 |
| Đứng gập cánh | 7.544 | 1 | 2 | 7.547 |
| Quỳ mở khoang | 7.546 | 0 | 2 | 7.548 |

## 5. Chuyển động

**Lắp khít** tìm nhiều cặp bằng hộp bao ở một tư thế. **Chuyển động** đo khoảng cách ngắn nhất giữa các bề mặt tam giác của hai nhóm do bạn chọn, tại nhiều thời điểm. Hãy chọn lại cả hai tên trong thẻ này sau khi đọc cảnh báo, vì bấm vào một dòng ở **Lắp khít** chỉ thay đổi cặp đang được đánh dấu tại đó.

### Bài 5 · Đo khoảng cách từ nắp đến bệ cửa

1. Giữ nguyên thiết kế gốc. Mở **Chuyển động**. Đặt **Chi tiết đang chọn** là **Nắp khoang lái**, **Đo với chi tiết thứ hai** là **Bệ cửa**.
2. Chọn **Mở cánh → Gập cánh → Quỳ**. Nhập `8` ở **Số khoảng mỗi chặng** và bấm **Đo khoảng cách bề mặt**. Chờ bảng kết quả hiện ra.
3. Đọc dòng **Nhỏ nhất** và **Δt**. Hai chặng đều dài 1,5 giây. Mỗi chặng chia 8 khoảng nên mỗi lần đo cách nhau `1.5 / 8 = 0.1875` giây. Hai chặng dùng chung điểm nối, tổng cộng `2 × 8 + 1 = 17` mẫu.
4. Kéo thanh ngay dưới biểu đồ sang phải. Mỗi chấm là một lần đo. Trục ngang là thời gian, chấm càng cao thì khoảng cách càng lớn. Chấm cam ứng với mẫu đang xem. Dùng phím mũi tên trái hoặc phải khi thanh trượt đang được chọn để đi từng mẫu.
5. Tại mẫu cuối, đọc thời điểm và khoảng cách. Nhấn **Đến cực tiểu** để tới lần đầu có giá trị nhỏ nhất. Nhấn **Về tư thế đã chọn** để xem lại tư thế tĩnh ở góc trên trái. Kéo thanh để xem mẫu trở lại.
6. Chọn **Tải số đo**. Đổi tên tệp vừa tải thành `nap-A-motion.json` để dễ phân biệt với lần đo sau.

**Tự kiểm tra.** Ở thiết kế gốc, mẫu đầu tại 0 giây cho 0 m. Mẫu thứ 17 tại 3 giây cho khoảng **0,9597846 m**. Giá trị này đo từ bề mặt nắp đến bề mặt bệ cửa. Muốn biết chiều cao của nắp so với sàn, bạn sẽ cần một phép đo khác.

### Chọn đúng chuỗi và đọc đúng kết quả

| Chuỗi trong danh sách | Khi nào dùng? |
|---|---|
| Mở cánh → Gập cánh → Quỳ | Theo dõi cả hai chặng như bài 5 |
| Quỳ → Gập cánh → Mở cánh | Kiểm tra hành trình trở về |
| Mở cánh → Gập cánh | Chỉ quan sát quá trình thu cánh |
| Gập cánh → Quỳ | Tập trung vào chặng mở khoang |
| Mở cánh → Quỳ | Thử chuyển thẳng giữa hai tư thế, không qua mốc gập cánh riêng |

Bạn có thể chọn từ **2 đến 30 khoảng mỗi chặng**, bằng số nguyên. Muốn kiểm tra kỹ hơn, lưu kết quả cũ rồi tăng từ 8 lên 16. Hai chặng lúc này có 33 mẫu. Khoảng lấy mẫu nhỏ hơn giúp quan sát thêm thời điểm, nhưng vẫn có thể bỏ sót tiếp xúc giữa hai mẫu.

- **Tách bề mặt** nghĩa là hai bề mặt cách nhau hơn ngưỡng 10⁻⁷ m tại mẫu đó. Một vật nằm trọn trong một vật khác vẫn có thể có khoảng cách bề mặt dương.
- **Trong ngưỡng 10⁻⁷ m** nghĩa là hai bề mặt rất gần, chạm hoặc giao nhau. Khoảng cách không dấu không cho biết độ xuyên.
- Phép đo dùng cả hai nhóm dù lớp đang ẩn và kể cả khi M3 xếp cặp đó vào ngoại lệ. Bộ lọc **Chỉ kiểm tra lớp đang hiển thị** chỉ áp dụng cho **Lắp khít**.

> **Giữ số đo trước khi chỉnh tiếp.** Đổi chi tiết, tham số, tư thế, lớp, chuỗi hoặc số khoảng sẽ xóa kết quả đang xem. Nếu đo trong lúc xem trước, hãy tải số đo trước khi bấm **Áp dụng** hoặc **Bỏ xem trước**. Chuyển thẳng sang **Dự án** vẫn giữ số đo và đưa mô hình về tư thế tĩnh.

## 6. So sánh hai phiên bản

Trong thẻ **Dự án**, A là mốc tham chiếu và B là các tham số đang xem, kể cả phần đang thử. Bảng so sánh liệt kê giá trị **A → B** của từng tham số khác nhau. Chữ A và B ở đây chỉ hai thiết kế, còn trong **Lắp khít** chúng chỉ hai chi tiết.

### Bài 6 · Đổi bản lề và kiểm tra lại cùng một cặp

1. Sau bài 5, vào **Dự án**, bấm **Ghim B làm A** khi thiết kế vẫn là bản gốc. Thông báo **A và B có cùng tham số** xác nhận đã ghim.
2. Vào **Tham số**, chọn **Nắp khoang lái** và nhập bốn giá trị trong cột B. Để màu vỏ như cũ.

   | Tham số | A | B |
   |---|---:|---:|
   | Tỉ lệ rộng X | `1` | `1.2` |
   | Dịch vỏ theo Z | `0` | `0.1` m |
   | Dịch bản lề Y | `0` | `0.06` m |
   | Bù góc mở X | `0` | `0.3` rad |

3. Mở **Dự án** để xem bốn dòng chênh lệch. Quay lại **Tham số → Áp dụng** để giữ B. Nếu bạn muốn so một thiết kế khác, có thể ghim A rồi dùng **Nạp JSON** để đưa cấu hình mới vào B.
4. Ở **Đứng mở cánh**, mở **Lắp khít** với đúng bộ lọc của bài 3. Lúc này bạn sẽ thấy `8 / 5951 cặp`. Số cặp tăng là lý do để xem kỹ hơn.
5. Lặp lại bài 5 với **Nắp khoang lái**, **Bệ cửa**, cùng chuỗi hai chặng và 8 khoảng. Tải số đo, đặt tên `nap-B-motion.json`.
6. Chuyển thẳng sang **Dự án → Báo cáo JSON** để giữ cả phần so sánh và lần đo B. Đổi tên tệp thành `nap-B-co-so-do.json` trước khi thử mặt cắt.

**Tự kiểm tra.** Kéo thanh tới ba chấm cuối hoặc mở hai tệp số đo và tìm các giá trị `time` dưới đây. Trường `gap` chứa khoảng cách tính theo mét.

| Thời điểm | A gốc | B đã chỉnh | Điều quan sát được |
|---|---:|---:|---|
| 2,6250 s | 0 m | 0 m | Cả hai đều trong ngưỡng |
| 2,8125 s | 0,8250473 m | 0,7390517 m | B gần bệ cửa hơn khoảng 8,6 cm |
| 3,0000 s | 0,9597846 m | 1,0965678 m | B xa bệ cửa hơn khoảng 13,7 cm |

**Kết luận của bài.** Khoảng cách cuối hành trình tăng, nhưng ngay mẫu trước đó lại giảm. Nếu chỉ xem tư thế quỳ cuối cùng, bạn sẽ bỏ qua khác biệt này. Vì đã đổi bốn thông số cùng lúc, chưa thể quy kết kết quả cho riêng bản lề.

**Bài tự thử.** Sau khi lưu dự án ở mục 7, mở một thẻ Studio mới. Chỉ đổi **Bù góc mở X** thành `0.1` rad. Đo lại cùng cặp và cùng chuỗi. Kết quả cuối khoảng **0,9535649 m**. Để biết riêng tác động của từng thanh, mỗi lần hãy bắt đầu lại từ mặc định và chỉ đổi một giá trị.

Nút **A về bản gốc** đưa mốc tham chiếu về mặc định và giữ B. Muốn đặt lại B, dùng **Tham số → Khôi phục toàn bộ mặc định**. Việc ghim lại sẽ thay mốc A cũ, nên hãy lưu dự án nếu cần giữ mốc đó.

## 7. Mặt cắt và xuất kết quả

### Bài 7 · Nhìn vào mô hình ở độ cao 2,25 m

Tiếp tục với B đã áp dụng ở bài 6. Nếu cần giữ lần đo B, hãy hoàn tất bước tải báo cáo của bài 6 trước khi đổi tư thế.

1. Chọn tư thế **Quỳ mở khoang**. Bấm **L0** để ẩn khung, giữ L1, L2, L3 hiện.
2. Vào **Dự án → Mặt cắt theo trục thế giới**. Chọn **Ngang Y**. Kéo thanh đến khi dòng bên cạnh ghi `Y ≤ 2.25 m`. Dùng phím mũi tên để tinh chỉnh từng 0,01 m.
3. Xoay mô hình để xem bên trong. Phần cao hơn 2,25 m bị che. Bấm **Cận cảnh** nếu muốn tập trung vào nhóm đang chọn.
4. Chọn **Lưu dự án** để lấy `vulture-project.json`, sau đó **Báo cáo JSON** để lấy `vulture-assembly.json`. Chọn **Xuất GLB** nếu cần mô hình 3D.
5. Mở một thẻ Studio mới, chọn **Dự án → Mở dự án** và chọn `vulture-project.json`. Không dùng nút **Nạp JSON** ở đầu trang cho tệp này.

**Tự kiểm tra.** Sau khi mở lại, bạn thấy **Quỳ mở khoang**, dòng `L0 · 150 (ẩn)`, mặt cắt `Y ≤ 2.25 m` và bốn chênh lệch A → B. Camera và lịch sử hoàn tác của phiên cũ không được lưu.

| Chế độ | Phạm vi thanh trượt | Ví dụ |
|---|---|---|
| **Dọc X** | −8 đến 8 m | Đặt X = 0 để giữ phần bên X ≤ 0, nhìn dọc theo mặt phẳng giữa hai bên. |
| **Ngang Y** | 0 đến 9 m | Đặt Y = 2,25 để giữ phần từ dưới lên đến độ cao đó. |
| **Dọc Z** | −2,8 đến 2,5 m | Đặt Z = 0 để bỏ phần phía trước có Z dương. |
| **Tắt mặt cắt** | Không dùng thanh trượt | Trở lại toàn khối với những lớp đang bật. |

Mặt phẳng gắn với trục thế giới. Xoay camera chỉ thay đổi hướng nhìn. Mặt cắt hiện trong thẻ **Dự án** và không xóa hình học. Khi đổi thẻ, bạn sẽ thấy lại mô hình không cắt. Quay lại **Dự án** để tiếp tục quan sát mặt cắt.

### Đọc báo cáo lắp ráp

Mở `vulture-assembly.json` bằng trình soạn thảo văn bản. Dùng **Ctrl + F** tìm `"counts"`. Mỗi dòng dưới đây tương ứng một lớp trong ví dụ vừa làm.

| Lớp | Nhóm (`groups`) | Tổng mesh (`meshes`) | Mesh bật hiển thị (`visible`) | Mesh bị mặt phẳng cắt qua (`crossingMeshes`) |
|---|---:|---:|---:|---:|
| L0 | 95 | 150 | 0 | 43 |
| L1 | 79 | 175 | 175 | 19 |
| L2 | 274 | 541 | 541 | 95 |
| L3 | 3 | 16 | 16 | 0 |

**Vì sao L0 có 0 mesh hiển thị nhưng 43 mesh bị cắt?** Bạn đã ẩn khung khi quan sát. Báo cáo vẫn kiểm tra hình học của mọi lớp. Trường `visible` đếm mesh đang bật theo lớp, kể cả phần nằm ngoài vùng mặt cắt đang xem.

| Trường cần tìm | Câu hỏi có thể trả lời |
|---|---|
| `source`, `coordinateSystem` | Viewer nào cung cấp dữ liệu? Các trục và ma trận được quy ước ra sao? |
| `project` | Hai cấu hình A/B, tư thế, lớp ẩn và mặt cắt nào đã được dùng? |
| `comparison` | Chi tiết nào đổi, tham số nào đổi và giá trị trước, sau là bao nhiêu? |
| `parts` | ID, bộ phận cha, lớp, màu, độ trong, độ nhám và vị trí của từng nhóm là gì? |
| `motion` | Còn lần đo hợp lệ nào lúc xuất báo cáo không? |
| `limits` | Khi diễn giải số liệu, cần lưu ý những giới hạn nào? |

Trong `parts`, mỗi mesh có `crossings` là số tam giác có đỉnh ở cả hai phía mặt phẳng. Một mesh có thể có nhiều tam giác như vậy nhưng chỉ được tính một lần trong `crossingMeshes`. Mặt đồng phẳng và tam giác chỉ chạm biên không được tính. Khi tắt mặt cắt, các trường số giao này là `null`. Không dùng số tam giác để suy ra diện tích mặt cắt.

Hãy so hai báo cáo của bài 6 và bài 7. Báo cáo xuất ngay sau khi đo có `motion.samples` gồm 17 mẫu. Báo cáo xuất sau khi đổi tư thế và ẩn L0 có `motion` bằng `null`. Đây là lý do nên lưu số đo trước khi đổi thiết lập.

### Xuất mô hình 3D

**Xuất GLB** tạo tệp glTF nhị phân có cây bộ phận, hình học và vật liệu của **thiết kế B ở tư thế tĩnh đang chọn**. Mở bằng trình xem 3D có hỗ trợ GLB. Kiểm tra tư thế và màu vỏ để nhận biết đúng phiên bản.

GLB chứa đủ 882 mesh, kể cả lớp ẩn và phần bị che bởi mặt cắt. Trình xem ngoài có thể hiện lại tất cả các lớp. Tệp không kèm hoạt ảnh, biểu đồ, khung đánh dấu hoặc hiệu ứng. Màn hình trong khoang là ảnh tĩnh. Màu trên phần mềm khác có thể thay đổi theo ánh sáng và cách hiển thị vật liệu.

## 8. Lưu và mở tệp

### Chọn tệp theo mục đích

| Muốn giữ gì? | Nút tạo tệp | Tệp mặc định | Cách mở lại |
|---|---|---|---|
| Tham số B đã áp dụng | **Lưu JSON** ở đầu trang | `vulture-design-v2.json` | **Nạp JSON** → xem trước → **Áp dụng** |
| Cả A và B, tư thế, lớp ẩn, mặt cắt | **Dự án → Lưu dự án** | `vulture-project.json` | **Dự án → Mở dự án** |
| Thời gian, khoảng cách, cặp ID và cấu hình đo | **Chuyển động → Tải số đo** | `vulture-motion.json` | Đọc dưới dạng văn bản hoặc dữ liệu JSON |
| So sánh, lắp ráp, mặt cắt, số đo còn hiệu lực | **Dự án → Báo cáo JSON** | `vulture-assembly.json` | Đọc dưới dạng văn bản hoặc dữ liệu JSON |
| Mô hình 3D tĩnh để xem ở phần mềm khác | **Dự án → Xuất GLB** | `vulture-model.glb` | Trình xem hỗ trợ GLB |

**Nếu chỉ muốn tiếp tục công việc hôm sau**, hãy lưu dự án. Nếu còn cần số đo, hãy giữ thêm tệp chuyển động hoặc báo cáo có số đo. Studio không nhập ngược GLB, báo cáo hay tệp số đo.

**Nạp JSON** cho xem trước cấu hình trước khi áp dụng. **Mở dự án** thay ngay A, B và tùy chọn hiển thị sau khi tệp được kiểm tra. Hoàn tác chỉ theo dõi tham số B. Hãy lưu dự án hiện tại trước khi mở dự án khác.

### Đọc tệp cấu hình mà không cần biết lập trình

JSON là tệp văn bản gồm các tên trường và giá trị. Hãy mở bản sao của `vulture-design-v2.json` đã lưu ở bài 2. Tìm `"changes"`. Phần này sẽ có dạng sau.

```json
{
  "cockpit.hatch.l2.breastplate": {
    "width": 1.1
  }
}
```

Đọc từ ngoài vào trong, bạn sẽ thấy chi tiết là nắp khoang lái, tham số là tỉ lệ rộng X và giá trị là 1,1 lần. Các khóa khác gồm `offsetZ`, `pivotY`, `angle` và `color`. Tham số vắng mặt dùng mặc định. Đoạn trên chỉ minh họa nội dung bên trong `changes`. Hãy giữ nguyên tệp đầy đủ khi nạp lại.

- Tệp tham số dùng `designVersion = 2`. Tệp dự án dùng `projectVersion = 1` và chứa hai cấu hình v2. Đây là hai loại phiên bản khác nhau.
- Tệp kiểm kê M1 dùng `designVersion = 1`. **Nạp JSON** chỉ chấp nhận bản kiểm kê trùng với viewer hiện hành. Vì M1 chưa có tham số chỉnh sửa, kết quả là bản xem trước với các giá trị mặc định.
- Tệp nhập tối đa 1 MiB. Studio kiểm tra nguồn viewer, đơn vị, phiên bản, chi tiết và miền giá trị. Nếu tệp bị từ chối, hãy kiểm tra lại nguồn thay vì sửa mã băm để ép nạp.

### Chuyển Studio sang máy khác

Bạn có thể sao chép cả thư mục repo hoặc tự tạo gói gọn hơn. Trong thư mục gốc, dùng Python 3.8 trở lên để chạy lệnh sau.

```powershell
py -3 apps/mechanical/tools/package.py
```

Trên máy dùng `python3`, thay `py -3` bằng `python3`. Gói `Mechanical-Design-Studio-M6.zip` chứa ứng dụng, viewer, tài liệu và kiểm thử. Công cụ giữ nguyên tệp ZIP cũ nếu đã tồn tại. Để tạo bản mới, thêm tên đích vào cuối lệnh, ví dụ `py -3 apps/mechanical/tools/package.py Studio-ban-2.zip`.

Sao chép **cả gói ZIP lẫn những tệp dự án và số đo bạn đã tải**. Gói ứng dụng không tự lấy tệp trong thư mục Downloads. Trên máy mới, giải nén, vào thư mục `Mechanical-Design-Studio`, làm lại [bước khởi động](#1-khởi-động) rồi dùng **Mở dự án**.

## 9. Công cụ bổ trợ

### Bài 8 · Học cách đọc AABB bằng hai khối

Mở [Demo AABB](http://127.0.0.1:8000/apps/mechanical/sandbox.html) trong thẻ trình duyệt mới để giữ phiên Studio. Bạn cũng có thể tìm liên kết **Demo AABB** ở cuối bảng công cụ. Khối A có tâm `0,0,0` và kích thước `2,2,2` m. Giữ **Kích thước B** bằng `2,2,2` và lần lượt thay **Tâm B**. Dấu phẩy ở đây ngăn cách X, Y, Z. Dùng dấu chấm cho phần thập phân.

| Tâm B | Kết quả | Điều cần quan sát |
|---|---|---|
| `2.5,0,0` | Tách rời, 0,5000 m | Hai hộp cách nhau nửa mét trên X. |
| `2,0,0` | Chạm trong dung sai, 0 m | Hai mặt vừa gặp nhau. |
| `1,0,0` | Ứng viên giao cắt, 0 m | Hai hộp chồng lên nhau nhưng khoảng cách vẫn bằng 0. |
| `0,0,3` | Tách rời, 1,0000 m | Trên hình hai khối trùng nhau vì bạn đang nhìn hình chiếu XY. Chúng vẫn tách theo Z. |
| `1,,0` | Dữ liệu không hợp lệ | Thiếu thành phần Y. Nhập đủ ba số để khôi phục. |

**Tự kiểm tra.** Thử giải thích vì sao hai dòng `2,0,0` và `1,0,0` đều báo 0 m. Số này là khoảng cách ngắn nhất giữa hai hộp. Bạn cần đọc thêm nhãn phân loại để biết chúng vừa chạm hay đã chồng nhau.

### Viewer gốc và bảng kiểm kê

- **Viewer gốc ↗** mở trang quan sát độc lập có tám tư thế. Dùng trang này để đối chiếu hình dáng và chuyển động gốc. Ba tư thế trong Studio phục vụ các phép kiểm tra đã mô tả. Thay đổi trong Studio không ghi lên viewer.
- Trong [bảng kiểm kê M1](M1_INVENTORY.md), tìm `cockpit.hatch`. Bạn sẽ thấy khớp `CanopyHatch` có cha `body.waist`. Ở phần liệt kê theo lớp, tìm `breastplate` để nhận ra mesh vỏ nắp. Đây là cách lần theo ID `cockpit.hatch.l2.breastplate` trong báo cáo.
- **Neo** là điểm khai báo ban đầu. **Cục bộ** cho biết vị trí so với bộ phận cha. **Thế giới** cho biết vị trí sau khi tính cả chuỗi bộ phận cha. Bảng kiểm kê mô tả lúc lắp ban đầu, trước khi áp tư thế. Muốn biết vị trí khi quỳ, hãy xuất báo cáo ở đúng tư thế đó.

## 10. Khắc phục sự cố

| Hiện tượng | Cách xử lý |
|---|---|
| Địa chỉ `127.0.0.1` không mở được | Kiểm tra cửa sổ máy chủ còn chạy. Nếu cổng 8000 đang bận, đổi thành 8001 trong cả lệnh lẫn địa chỉ. |
| Báo 404 hoặc không tìm thấy viewer | Dừng máy chủ, mở lại ở thư mục có cả `apps` và `Vulture_MkII_Jet_Variant`. Đừng chạy từ riêng thư mục `apps/mechanical`. |
| Trang chỉ có hai khối chữ nhật | Bạn đang ở Demo AABB. Quay lại [Studio](http://127.0.0.1:8000/apps/mechanical/). |
| Trang trống hoặc báo cần WebGL 2 | Dùng localhost thay cho mở trực tiếp tệp HTML. Kiểm tra WebGL 2 và tăng tốc đồ họa trong trình duyệt. Thử trình duyệt Chromium trên máy tính. |
| Báo viewer đã thay đổi | Lấy lại ứng dụng và viewer từ cùng phiên bản nhánh. Giữ riêng tệp dự án cũ để đối chiếu. |
| Không thấy chi tiết, chỉ thấy khung màu | Bật lại lớp tương ứng, chọn **Tắt mặt cắt** trong **Dự án** rồi bấm **Toàn cảnh**. |
| Chọn chi tiết nhưng không có thanh chỉnh | Chọn một trong bảy mục đầu dưới **Có thể chỉnh sửa**. Chỉ nắp khoang lái có hai thanh bản lề và góc. |
| Nút lưu, mở hoặc hoàn tác bị mờ | Quay lại **Tham số**, sửa giá trị ngoài miền rồi **Áp dụng** hoặc **Bỏ xem trước**. Khi chưa có bước trong lịch sử, nút hoàn tác vẫn mờ. |
| Danh sách lắp khít trống hoặc tổng khác ví dụ | Kiểm tra tư thế, tham số, phạm vi, loại, ô tìm kiếm và ô chỉ kiểm tra lớp đang hiển thị. |
| Không đo được hoặc kết quả đo biến mất | Chọn hai nhóm khác nhau, dùng số khoảng nguyên 2–30 và đo lại sau khi đổi thiết lập. Nếu máy chậm, thử 4 khoảng trước. |
| Báo cáo thiếu số đo | Đo lại, chuyển thẳng sang **Dự án → Báo cáo JSON** mà chưa đổi tư thế hay lớp. Nếu còn bản thử, tải số đo riêng hoặc áp dụng rồi đo lại. |
| Nạp tệp thất bại hoặc mở lại mất tư thế | Đối chiếu tên tệp và nút mở ở mục 8. Tệp thiết kế v2 chỉ lưu tham số B. |
| GLB hiện lại phần đã cắt hoặc lớp đã ẩn | GLB chứa toàn bộ mô hình. Dùng tệp dự án nếu cần khôi phục đúng góc cắt và lớp hiển thị trong Studio. |

## Đọc thêm

- [Tham số và quy tắc lắp khít M2–M3](M2_M3_INTEGRATION.md)
- [Phương pháp đo, xuất GLB, kiểm thử và giới hạn M4–M6](M4_M6_RELEASE.md)
- [Chín sai khác giữa đặc tả và viewer đang chờ duyệt](M1_DISCREPANCIES.md)
- [Lộ trình và các lệnh kiểm thử dành cho người phát triển](DEVELOPMENT_GUIDE.md)

Các ví dụ dùng hình học thực tế do viewer dựng và các thay đổi thử nghiệm của Studio. Khi chỉnh lớp vỏ, Studio chưa tính lại cách bàn chân tiếp đất theo vỏ mới. Kết quả chỉ giúp so sánh mô hình ảo, không xác nhận độ bền, an toàn hay khả năng chế tạo.
