# Vulture Mk.III Cinematic · Hướng dẫn sử dụng và thực hành

**Dành cho người dùng lần đầu và người đã quen Vulture Suite** · Nhánh `feature/vulture-mkiii-cinematic` · Bản C10 ngày 22/12/2026

![Mô hình Mk.III trong nhà chứa với hình người cạnh chân máy để so tỉ lệ](c10/stills/hangar.jpg)

Bạn có thể xem phim, tự xoay mô hình, thử vật liệu, chỉnh một chi tiết rồi mang phiên bản đó vào chuyến bay. Nếu mới bắt đầu, hãy làm [bài mở khoang](#mo-khoang) trước. Khi đã quen các nút, thử [bài liên kết ba chế độ](#lien-ket). Mỗi bài đều có dấu hiệu để bạn tự kiểm tra.

> **Vì sao có dòng “Mk.III · Đo trên II”?** Mk.III thêm vỏ, khớp, thang, ánh sáng và hiệu ứng lên mô hình có sẵn. Khi chạm một chi tiết mới, ứng dụng có thể chọn cả nhóm gốc chứa nó. Số đo, kiểm tra chuyển động và tệp GLB sử dụng hình học Mk.II với các chỉnh sửa thiết kế tương ứng. Ví dụ, nhìn thấy bảy bậc mới trong ảnh không có nghĩa là bạn có thể chọn và đo riêng từng bậc đó.

<a name="muc-luc"></a>

## Tra nhanh theo việc muốn làm

| Bạn muốn… | Mở mục |
|---|---|
| Tải đúng bản, chạy trên Windows, macOS hoặc Linux | [1. Mở ứng dụng](#khoi-dong) |
| Xem khoang, thang và người đứng cạnh máy trong vài phút | [2. Bài đầu tiên](#mo-khoang) |
| Hiểu thanh trên cùng, chuyển chế độ, đọc số phiên bản | [3. Điều hướng](#dieu-huong) |
| Đổi sơn, ánh sáng, môi trường, độ chi tiết và hiệu ứng | [4. Diện mạo Mk.III](#dien-mao) |
| Hiểu từng tư thế, nhìn bên trong, đo, tháo lắp và tạo động tác | [5. Explore](#explore) |
| Chọn đúng chi tiết, thay thông số, so A/B, đo khe hở | [6. Design](#design) |
| Tập lái, dùng camera, HUD, tay cầm, nhật ký và phát lại | [7. Simulate](#simulate) |
| Tự làm một thiết kế và đưa nó vào chuyến bay | [8. Bài thực hành liên chế độ](#lien-ket) |
| So hai góc mở nắp hoặc tự hoàn thành đường bay bốn cổng | [9. Hai bài có số liệu đối chiếu](#bai-tap) |
| Lưu dự án, chọn đúng loại JSON, xuất mô hình | [10. Lưu và mở lại](#luu) |
| Xem phim, so hai thế hệ, xem ảnh hoặc dựng lại một khung | [11. Phòng chiếu C10](#phong-chieu) |
| Giảm giật, tìm lại lớp chi tiết, khắc phục lỗi | [12. Xử lý sự cố](#go-roi) |

<a name="khoi-dong"></a>

## 1. Mở ứng dụng

### Chọn bản tải

| Mục đích | Tải gì? | Mở ở đâu? |
|---|---|---|
| Chỉ xem phim 30 giây | [Vulture-MkIII.mp4](../delivery/film/Vulture-MkIII.mp4) | Dùng nút tải tệp gốc trên GitHub rồi mở bằng trình phát H.264/AAC. Không cần Python |
| Chỉ muốn điều khiển mô hình | [Vulture-MkIII-local.zip](../delivery/interactive/Vulture-MkIII-local.zip) | Giải nén. Đi vào thư mục `Vulture-MkIII` có `START.txt` |
| Muốn làm đủ mọi bài, kể cả phòng chiếu và dựng lại ảnh | [Toàn bộ nhánh Mk.III](https://github.com/haiaquamarine/Virtual_vultureMan/tree/feature/vulture-mkiii-cinematic) | Kiểm tra đúng tên nhánh, bấm **Code → Download ZIP**, giải nén. Tìm thư mục có cả `apps`, `cinematic`, `delivery` và `docs` |

**Nên tải cả nhánh cho lần đầu.** ZIP tương tác chỉ chứa phần chạy mô hình. ZIP `Vulture-Suite.zip` trong `dist` là bản Suite Mk.II cũ. Trang GitHub hiển thị mã nguồn khi bạn bấm vào một tệp HTML.

### Chạy trên máy của bạn

1. Kiểm tra máy có Python 3 và trình duyệt hỗ trợ WebGL 2. Trên Windows, mở thư mục vừa xác định trong File Explorer, bấm thanh địa chỉ, gõ `cmd` và nhấn Enter. Trên macOS hoặc Linux, mở Terminal tại thư mục đó.
2. Chạy **một** lệnh phù hợp bên dưới. Giữ cửa sổ này mở trong suốt buổi làm việc.
3. Vào [Mk.III · Explore](http://127.0.0.1:8000/cinematic/#explore). Chờ mô hình xuất hiện và tìm nút **Mk.III · Đo trên II** ở hàng thứ hai.
4. Nếu đã tải cả nhánh, bạn có thể mở thêm [phòng chiếu](http://127.0.0.1:8000/delivery/) trong tab khác. Để kết thúc, lưu dự án rồi quay lại cửa sổ lệnh và nhấn **Ctrl+C**.

**Windows**

```bat
py -m http.server 8000 --bind 127.0.0.1
```

**macOS và Linux**

```bash
python3 -m http.server 8000 --bind 127.0.0.1
```

Nếu máy dùng lệnh `python` cho Python 3, thay `py` hoặc `python3` bằng `python`. Địa chỉ `127.0.0.1` chỉ dùng trên máy đang chạy lệnh. Nếu cổng 8000 bận, đổi thành 8001 trong cả lệnh và địa chỉ. Mở bằng đường dẫn HTTP để trình duyệt nạp đủ các mô-đun.

<a name="mo-khoang"></a>

## 2. Bài đầu tiên · Đặt người cạnh máy rồi mở khoang

**Mục tiêu trong khoảng 3 phút** là nhìn rõ đường đi từ sàn tới ghế, sau đó tự đổi giữa hai phương án lên khoang.

1. Trong **Explore**, bấm **Đặt lại**. Nếu có vùng màu cam, bấm **×** cạnh **Chi tiết bộ phận** để bỏ chọn.
2. Bấm **Mk.III · Đo trên II**. Đặt **Hiển thị → Mk.III · Sơn**, **Bối cảnh → Nhà chứa**, **Chi tiết → Cao**. Bật **Người 1,75 m**, bỏ chọn **Thử sàn thay bậc**. Bấm **Xong**.
3. Chọn **Góc tổng thể**, sau đó chọn **Đứng · gập cánh**. Đợi máy đứng yên. Đổi sang **Quỳ · mở khoang lái**. Quan sát lần lượt đầu gối, nắp trước ngực và cụm thang.
4. Đếm bảy bậc bổ sung từ dưới lên. Mở lại bảng diện mạo, bật **Thử sàn thay bậc** rồi đóng bảng. Giữ nguyên góc máy để so mối nối giữa sàn và cửa.
5. Tắt tùy chọn sàn. Bật lớp **L3**, đổi góc sang **Khoang lái**. Tìm đệm ghế, khóa đai và bảng điều khiển. Nếu vỏ che mắt, tạm tắt L2.
6. Bật lại L2, về **Góc tổng thể**, chọn **Đứng · gập cánh**. Xem bậc thu vào và cửa khép lại.

| Khi dùng thang | Khi bật sàn thay bậc |
|---|---|
| ![Hình người bên phải thang ở tư thế quỳ](mkiii/views/c5-entry.jpg) | ![Cùng tư thế với sàn thay cho phần thang bổ sung](mkiii/views/c5-platform.jpg) |

**Tự kiểm tra.** Bạn đổi được lối vào mà không phải chỉnh thông số trong Design. Hình người dùng để ước lượng tỉ lệ. Sàn và thang chỉ là phương án hiển thị. Muốn xem đúng như trước khi thử, bỏ chọn cả hai ô trong bảng diện mạo.

<a name="dieu-huong"></a>

## 3. Thanh điều hướng và cách đọc phiên bản

Dùng các nút trên cùng **trong cùng một tab** cho cả buổi. Mỗi tab mới có phiên làm việc riêng. Các liên kết trực tiếp ở bảng dưới thuận tiện khi bắt đầu phiên mới.

| Chế độ | Phím tắt | Công việc | Nút ở hàng thứ hai |
|---|---|---|---|
| [Explore](http://127.0.0.1:8000/cinematic/#explore) | Alt+1 | Quan sát một nhóm, đo, ghi chú | **Mở trong Design** chuyển đúng nhóm đang chọn. Nếu nhóm có nhiều chi tiết, chọn tiếp một dòng |
| [Design](http://127.0.0.1:8000/cinematic/#design) | Alt+2 | Thử và áp dụng thay đổi | **Đo trong Explore** mở nhóm chứa chi tiết, hiện lại các lớp, bỏ cô lập và tắt mặt cắt đang dùng |
| [Simulate](http://127.0.0.1:8000/cinematic/#simulate) | Alt+3 | Bay hoặc xem bản ghi | **Về Design** tạm dừng chuyến. **Chuyến mới** cho chọn thiết kế bay |
| **Dự án** trên thanh chung | Alt+P | Lưu, nhập, tạo mới, phát bản ghi | Mở **Phím tắt và cách dùng** nếu cần xem lại cách chuyển |

**Bàn phím.** Tab và Shift+Tab chuyển tiêu điểm. Trong dãy chế độ, dùng ← hoặc → rồi Enter. Esc đóng hộp thoại. Thoát ô nhập trước khi dùng phím tắt. Trên màn hình hẹp, dùng các thẻ **Bộ phận**, **Chi tiết**, **Điều khiển** trong Explore thay cho hai cột bên cạnh.

### Có ba việc khác nhau cần nhớ

| Việc bạn vừa làm | Tác dụng | Điều tiếp theo nếu muốn giữ kết quả |
|---|---|---|
| Chọn diện mạo và bấm **Xong** | Đổi cách vẽ trong tab hiện tại | Ghi lại các tùy chọn đẹp để chọn lại sau |
| Chỉnh tham số rồi bấm **Áp dụng** | Xác nhận hình học hoặc màu trong phiên, tạo số bản mới | Bấm **Đo trong Explore** hoặc tạo **Chuyến mới** dùng bản đã áp dụng |
| Bấm **Dự án → Lưu dự án** trên cùng | Tải một tệp để mở lại trên máy | Kiểm tra thư mục tải xuống và đặt tên dễ nhớ |

**Đọc nhãn.** **Bản gốc** là thiết kế ban đầu. **Có bản nháp** nghĩa là bạn đang xem thử trong Design. **Cần sửa** báo có ô chưa hợp lệ. **Bản 1** là lần thay đổi đầu tiên được xác nhận. Hoàn tác và làm lại cũng tăng số bản. Nếu thấy **Bay · Bản 1 / Mới 2**, chuyến hiện tại đang dùng bản 1 trong khi thiết kế mới nhất là bản 2. Bạn có thể tiếp tục chuyến cũ hoặc lưu nó rồi tạo chuyến mới.

[↑ Tra nhanh](#muc-luc)

<a name="dien-mao"></a>

## 4. Bảng Diện mạo Mk.III

Bấm **Mk.III · Đo trên II** trong bất kỳ chế độ nào. Các lựa chọn có hiệu lực khi thay đổi. **Xong**, **×** hay Esc đóng bảng. Các nút này không hoàn tác lựa chọn. Khi chọn **Mk.II gốc**, nút mở bảng đổi thành **Mk.II · Diện mạo**. Dùng chính nút đó để quay về **Mk.III · Sơn**.

### 4.1. Chọn cách nhìn mô hình

| Hiển thị | Quan sát gì? | Bài thử tại chỗ |
|---|---|---|
| **Mk.III · Sơn** | Vật liệu, mảng sơn, kính, đèn và dấu mòn | Chọn góc **Gốc cánh**, xoay chậm để xem ánh sáng chạy trên viền kim loại |
| **Đất sét** | Khối nổi, cạnh vát, độ dày của tấm | Chọn **Nhìn ngang** để nhìn rõ cổ, ngực và gót |
| **Đường bao** | Dáng tổng thể tối trên nền sáng | Đổi giữa đứng mở cánh và gập cánh để xem dáng thu lại. Cảnh nền và người mẫu tạm ẩn |
| **Mk.II gốc** | Hình học nền của phiên hiện tại | So cùng khớp cổ chân. Thiết kế bạn đã áp dụng vẫn được giữ |

| Đất sét | Đường bao |
|---|---|
| ![Dáng đứng với bề mặt đơn sắc](mkiii/views/c2-clay.jpg) | ![Đường bao toàn thân](mkiii/views/c2-ink.jpg) |

**Mở Suite gốc ↗** mở ứng dụng Mk.II riêng ở tab khác. Nếu muốn mang công việc sang đó, hãy lưu tệp dự án trước. Chọn **Mk.II gốc** ngay trong bảng thuận tiện hơn khi chỉ cần so hình.

### 4.2. Chọn bối cảnh và độ chi tiết

| Bối cảnh | Cách dùng |
|---|---|
| **Tự động** | Explore và Design dùng Studio. Simulate dùng cảnh núi ban ngày |
| **Studio** | Ánh sáng tương đối đều, phù hợp khi so màu hoặc kiểm tra đường ghép |
| **Nhà chứa** | Dùng khung nhà và người mẫu để hình dung kích thước. Tường không tham gia tính va chạm |
| **Núi ban ngày** | Xem cánh nổi trên nền sáng khi bay |
| **Đường băng đêm** | Xem đèn, vùng tối và viền cam. Hữu ích khi thử quầng sáng |

**Chi tiết** còn gọi là LOD, tức lượng hình học được vẽ. Chọn **Nhẹ** để ưu tiên độ mượt, **Trung bình** để bay, **Cao** để xem các cụm cơ khí, **Rất cao** khi soi các hàng đinh tán. So cùng góc qua ảnh [Nhẹ](mkiii/views/c9-lod0.jpg), [Trung bình](mkiii/views/c9-lod1.jpg), [Cao](mkiii/views/c9-lod2.jpg) và [Rất cao](mkiii/views/c9-lod3.jpg). Với **Theo chế độ**, vùng vẽ rộng dưới 550 px dùng Nhẹ. Từ 550 px, Simulate dùng Trung bình, hai chế độ còn lại dùng Cao.

> **LOD và L0–L3 khác nhau.** LOD quyết định chi tiết nhỏ nào được vẽ. L0–L3 là bốn lớp cấu tạo bạn có thể bật hoặc ẩn. Chọn Rất cao vẫn không hiện một lớp bạn đã tắt.

### 4.3. Sáu tùy chọn bề mặt và ánh sáng

| Tùy chọn | Thay đổi nhìn thấy | Cách thử để phân biệt |
|---|---|---|
| **Dấu mòn** | Thêm vết sử dụng ở khóa và vệt trên ty | So [khóa sạch](mkiii/views/c6-lock-clean.jpg) với [khóa có mòn](mkiii/views/c6-lock.jpg) ở cự ly gần |
| **Bóng** | Tạo cảm giác chân chạm sàn và chi tiết che sáng lẫn nhau | Nhìn dưới cánh và chân. Bóng đổ giữa các mảnh cần từ Trung bình |
| **Phản xạ** | Điều chỉnh ánh môi trường phản chiếu trên bề mặt | Xoay vùng kim loại và kính dưới đèn Studio. Phản xạ lấy từ môi trường dựng sẵn |
| **Sương** | Làm vật ở xa nhạt dần | Dùng góc rộng trong nhà chứa. Khi nhìn sát khóa, thay đổi thường rất nhỏ |
| **Quầng sáng** | Tạo vùng sáng mềm quanh nguồn sáng mạnh | Chọn Đường băng đêm rồi nhìn đèn cảm biến |
| **Mờ hậu cảnh** | Giảm độ nét ở khoảng cách xa điểm lấy nét | Chọn một cụm, bấm **Cận cảnh** rồi so mép cụm với nền phía sau |

Quầng sáng và mờ hậu cảnh cần **Mk.III · Sơn**, mức **Trung bình** trở lên và trình duyệt hỗ trợ bộ đệm màu số thực (`EXT_color_buffer_float`). Tắt hai hiệu ứng khi đọc khe nhỏ. Khi so sánh, chỉ đổi một ô mỗi lần.

### 4.4. Năm tùy chọn chuyển động và tỉ lệ

| Tùy chọn | Lúc nào thấy tác dụng? |
|---|---|
| **Hiệu ứng bay** | Khi đã rời sân trong Simulate, quan sát dao động lông cánh, ánh động cơ và bụi ở độ cao dưới 4 m. Luồng nhiệt bổ sung cần từ Trung bình. Tắt ô này vẫn có thể thấy hiệu ứng gốc của Flight |
| **Giảm chuyển động** | Giữ hướng camera Điện ảnh cố định tương đối với máy và tắt các hiệu ứng động bổ sung. Mặc định có thể theo cài đặt giảm chuyển động của hệ điều hành. Chuyến bay vẫn chạy |
| **Người 1,75 m** | Đặt hình người cạnh mô hình trong Explore hoặc Design ở chế độ Sơn hay Đất sét. Tránh bật đồng thời hình người gốc trong Điều khiển mô hình khi quỳ |
| **Thử sàn thay bậc** | Đổi phần thang phụ sang sàn khi cụm lối vào triển khai. Chọn tư thế quỳ để thấy rõ |
| **HUD buồng lái** | Bật hoặc ẩn lớp thông tin trên kính khi chọn **Simulate → Buồng lái**. Bảng điều khiển bên ngoài vùng nhìn vẫn có thể hiện |

**Hai thiết lập để thử.** Khi soi chi tiết, chọn Sơn, Studio, Cao, bật Phản xạ, tắt Sương và Mờ hậu cảnh. Khi xem lại chuyến bay, chọn Sơn, Đường băng đêm, Trung bình, bật Quầng sáng và Hiệu ứng bay. Nếu thấy chóng mặt, bật Giảm chuyển động hoặc đổi sang Bám đuôi.

[↑ Tra nhanh](#muc-luc)

<a name="explore"></a>

## 5. Explore · Quan sát và đo

### 5.1. Đưa chi tiết vào tầm nhìn

| Thao tác | Máy tính | Màn hình cảm ứng |
|---|---|---|
| Xoay quanh mô hình | Kéo chuột trái | Kéo một ngón |
| Phóng to, thu nhỏ | Lăn bánh xe | Mở hoặc chụm hai ngón |
| Dịch cả khung | Kéo chuột phải, hoặc bật **Dịch khung** rồi kéo trái | Kéo hai ngón cùng hướng |
| Chọn một nhóm | Bấm **Chọn**, nhấp nhanh bề mặt | Chạm nhanh bề mặt hoặc chọn trong **Bộ phận** |
| Căn lại | Nút **↺** cạnh danh sách góc | Chạm **↺** |

**Góc nhìn** đổi vị trí quan sát. **Tư thế** đổi hình dạng máy. Chẳng hạn, giữ tư thế đứng mở cánh và nhìn từ trên để xem bề rộng. Giữ góc trên đó rồi đổi sang đứng gập cánh để thấy khoảng không hai bên thay đổi.

| 11 góc nhìn, chia theo vùng | Nên tìm gì? |
|---|---|
| **Góc tổng thể**, **Nhìn ngang**, **Nhìn từ trên** | Đầu, ngực, các đốt eo, chiều dài thân và đường bao cánh |
| **Gốc cánh**, **Khuỷu cánh**, **Khớp đầu cánh** | Ba vị trí gập trên một cánh. So vòng ổ trục, nẹp mép và đường nối giữa các tấm |
| **Cánh và đuôi**, **Giáp lông đuôi** | Cách các tấm chồng lên nhau và xòe ra từ giữa |
| **Khoang lái**, **Khớp cổ chân**, **Hộp bắp tay** | Đệm ghế, chốt cuối ty và vị trí cụm vỏ trên cánh tay |

**Tám tư thế.** Hai tư thế **Đứng · mở cánh** và **Đứng · gập cánh** giúp so độ trải. **Quỳ · mở khoang lái** đưa bậc và cửa ra. **Bay thẳng đứng** và **Bay hành trình** cho thấy thân đổi hướng. **Bổ nhào tăng tốc**, **Lao ngang · chim cắt** và **Bay nhanh · cánh gập dọc lưng** cho thấy ba cách thu gọn khác nhau. Đây là các dáng để quan sát. Muốn điều khiển độ cao và vận tốc, chuyển sang Simulate.

![Nhìn từ trên, các dãy lông cơ khí xếp dọc hai cánh](mkiii/views/c3-top.jpg)

### 5.2. Từ một mảnh vỏ đến cả cụm

Gõ tên hoặc mã như `wing.right.outer.l2` trong **Bộ phận**. Mỗi *mesh* là một mảnh hình học. Explore gom 882 mảnh nền thành 251 nhóm. Các mảnh Mk.III cùng gắn vào một nhóm có thể được chọn cùng nhau. **Chi tiết bộ phận** cho biết mã, lớp, số mảnh và nút điều khiển chuyển động của nhóm.

- **Cận cảnh** đưa vùng chọn vào giữa hình. **Cô lập** giấu phần còn lại. Bấm **Thoát cô lập** để trở về.
- **Ẩn** giấu nhóm hiện tại. Chọn lại trong cây rồi bấm **Hiện** để gọi lại. **Hiện lại các bộ phận** bỏ ẩn riêng và cô lập, vẫn tôn trọng các lớp đang tắt.
- **×** ở đầu bảng chi tiết bỏ vùng chọn màu cam. Dùng trước khi so màu sơn.
- **Đặt lại** trở về tư thế đứng mở cánh, hiện đủ lớp, bỏ lựa chọn, phép đo, mặt cắt đang dùng và độ tách. Ghi chú và mặt cắt đã lưu vẫn còn. Dùng Design nếu cần hoàn tác kích thước.

| Lớp | Nội dung | Cách thử |
|---|---|---|
| L0 | Khung xương | Chỉ bật L0 rồi nhìn từ trên để lần theo dầm từ thân ra cánh |
| L1 | Máy móc | Bật cùng L0, chọn **Khớp cổ chân** để thấy chốt và tai đỡ |
| L2 | Vỏ giáp | Bật lại để xem phần nào bị vỏ che. Kéo độ đục về 30% để nhìn xuyên |
| L3 | Buồng lái | Quỳ, bật L3, tắt L2 để quan sát ghế và màn hình phụ |

Mỗi lớp có công tắc và độ đục. Ở 0% lớp bị ẩn. Khi lớp trong Explore có độ đục dưới 95%, chi tiết Mk.III gắn vào phần đó có thể tạm biến mất. Trả về 100% để so bản hoàn chỉnh. Nếu vỏ mờ vẫn chặn thao tác chọn, tắt hẳn L2 hoặc dùng cây.

| Khớp cổ chân ở Mk.II | Khớp cổ chân ở Mk.III |
|---|---|
| ![Đầu ty và chốt gốc](cinematic/reference/spread-ankle.jpg) | ![Hai tai đỡ bổ sung quanh chốt](c10/comparison/spread-ankle.jpg) |

### 5.3. Đọc số đo và chọn công cụ

Quy ước tính theo máy. **+X** sang phải, **+Y** lên trên, **+Z** ra trước. Khi nhìn đối diện, bên phải của máy thường nằm bên trái màn hình. Độ dài dùng mét. Ví dụ, `0.025 m` bằng 25 mm.

| Cần biết | Chọn | Đọc kết quả |
|---|---|---|
| Cả nhóm chiếm bao nhiêu chỗ? | **Hộp bao toàn nhóm → Vẽ hộp** | Ba kích thước X, Y, Z của hộp song song với trục thế giới. Phần bị mặt cắt che vẫn được tính |
| Khớp chủ nằm đâu? | **Tọa độ khớp** | Vị trí X, Y, Z của nút điều khiển. Một giá trị âm là tọa độ, không phải chiều dài âm |
| Hai điểm cách nhau thế nào? | **Đo 2 điểm** | Khoảng cách thẳng và chênh lệch có dấu ΔX, ΔY, ΔZ từ A đến B |
| Khi chuyển tư thế, lúc nào hai bề mặt gần nhau nhất? | **Design → Chuyển động** | Khoảng cách nhỏ nhất trong các mẫu của mỗi lần đo |

**Thử với cánh ngoài bên phải.** Đặt lại, tìm `wing.right.outer.l2` rồi bấm **Cận cảnh**. Ở tư thế đứng mở cánh mặc định, hộp nhóm có X, Y, Z xấp xỉ `2.689`, `0.853` và `1.563` m. Xoay camera, ba số vẫn giữ nguyên. Gập cánh thì hộp có thể đổi kích thước do các trục của hộp vẫn cố định theo thế giới.

Bấm **Đo 2 điểm**, chọn A và B trên hai mép. Một đoạn chéo có thể dài hơn chiều rộng X. Điểm thứ ba bắt đầu phép mới. Các điểm đi theo bộ phận, nhưng ẩn hoặc cắt mất chúng có thể xóa phép đo. Dùng **Học & ghi chú → Xuất báo cáo JSON** trước khi thay cảnh. **Xóa đo** xóa điểm, **Chọn** đưa bạn về thao tác chọn nhóm.

### 5.4. Cắt, tách và lắp lại

1. **Mặt cắt** cho nhìn qua một phần mô hình. Chọn X để chia trái và phải, Y để chia trên và dưới, Z để chia trước và sau. Kéo thanh, đọc dòng chỉ phía được giữ. Ví dụ `X ≤ 0.000 m` giữ phía có X không dương. Dùng **Đảo phía** để nhìn nửa kia.
2. Khi đang cắt, mở **Học & ghi chú → Mặt cắt đã lưu → Lưu mới**. Sau đó thử **Tắt**, chọn lại mặt cắt và bấm **Áp dụng**. **Xóa** bỏ mục đã lưu. Nhớ tự chọn lại tư thế và góc máy để so đúng cảnh.
3. **Tháo lắp → Độ tách** cho phép chọn toàn mô hình, thân, cánh, chân, tay, đầu, khoang lái hoặc đuôi. Thử **Cánh** ở 50%. L0 giữ vị trí để làm mốc.
4. **Lắp ráp theo lớp → Phát** chạy khoảng 12 giây theo thứ tự L0 → L1 → L3 → L2. Kéo thanh tiến độ tới khoảng 60% rồi **Tạm dừng** để xem nội thất khi vỏ chưa khép.
5. Bấm **Lắp lại**, tắt mặt cắt và trở về **Chọn**. Đóng bảng Tháo lắp có thể vẫn để lại độ tách cũ.

> Khi bật thước đo hai điểm, mặt cắt hoặc tách cụm, ứng dụng tạm vẽ mô hình nền để khớp dữ liệu đo. Nếu bỗng thấy máy ít chi tiết hơn, hãy thực hiện bước 5. Vết cắt hở và các mảnh đi xuyên nhau trong minh họa tháo lắp không làm hỏng tệp dự án.

### 5.5. Học, ghi chú và thử chuyển động

**Học & ghi chú** có bốn chủ đề. **Khung chịu lực** chỉ đường từ hông lên ngực. **Khớp cánh** đưa bạn tới khuỷu. **Cơ cấu chân** giúp tìm các thanh quanh cổ chân. **Khoang lái** đưa bạn tới ghế. Dùng **Trước**, **Tiếp** và **Xem** để chuyển hoặc dựng lại cảnh bài học. Xuất số đo trước vì đổi bài có thể đặt lại màn hình.

**Ghi chú bộ phận** tự nhận nội dung khi gõ, tối đa 2.000 ký tự cho mỗi mã. Kiểm tra mã ngay cạnh ô ghi, thử nhập “Nhìn từ sau, gân ngoài nằm sát nẹp sáng”, chọn nhóm khác rồi quay lại. Nút **Xóa** cạnh ô chỉ xóa ghi chú đó. Lưu dự án để giữ sau khi đóng tab.

**Điều khiển mô hình** chứa các thao tác chi tiết hơn.

- **Lên khoang** có nút quỳ và tùy chọn người tham chiếu gốc khi quỳ. Muốn so các tư thế bằng một hình người duy nhất, dùng tùy chọn trong bảng Diện mạo.
- **Chỉnh khớp** có ô **Tìm khớp** riêng. Thử `co chan`, chọn **Bên chỉnh → Phải** và kéo nhẹ **Gập cổ chân**. Thanh này dùng độ (°). Đổi sang **Hai bên** để thử đối xứng. **Khôi phục các góc đang hiện** đặt lại phần đang lọc. Khi bỏ lọc, dùng **Khôi phục góc của bộ phận**.
- **Cánh và đuôi** cho chỉnh **Độ xòe đuôi** và **Độ xòe lông cánh** từ 0 đến 100%. **Góc thân–đuôi** thay độ gập đuôi từ 35° đến 180°. **Góc vector cả cánh** đổi hướng cụm lông từ −90° đến 25°. Thử đổi một thanh trong góc **Cánh và đuôi**, sau đó chọn lại tư thế để so.
- **Tia ngang đầu cánh** xoay hướng phần đầu cánh. **Hiệu ứng phản lực** bật hình luồng phụt. Các thanh **Luồng cánh**, **Luồng đuôi** và **Luồng đầu cánh** chỉnh riêng kích thước hiệu ứng từ 0 đến 200%. Thử 50% rồi trả lại 100%. Những giá trị trong Explore không đặt lực đẩy cho Simulate.
- Ở cụm bắp tay, chọn **Bên tay** rồi dùng **Tháo hộp** và **Thay hộp** để xem hoạt ảnh tách và lắp vỏ. Mở **Giả định dựng hình** để đọc cơ sở của các chi tiết minh họa.
- **Tạo động tác** lưu lần lượt các tư thế và góc khớp vào danh sách mốc. Đây là cách xem chuyển động ngay trong Explore.

**Bài thử ba mốc.** Chọn tư thế đứng gập cánh. Nhập `Đứng` trong **Tên mốc** rồi bấm **Thêm mốc**. Chuyển sang quỳ, đợi dừng, nhập tên `Mở khoang` và thời gian `2` giây rồi **Thêm mốc**. Tạo tiếp `Mở cánh` ở tư thế đứng mở với thời gian `3` giây. Mỗi khoảng từ 0,2 đến 20 giây là thời gian đi **tới** mốc đó.

Bấm **Phát động tác**, thử **Lặp** rồi **Dừng**. Để sửa, chọn mốc, chỉnh góc và bấm **Cập nhật mốc**. **↑ Mốc**, **↓ Mốc** đổi thứ tự. **Xóa mốc** bỏ mục đang chọn. Bấm **Xuất tệp** trước khi **Nạp tệp** vì danh sách hiện tại sẽ bị thay. Tệp này chỉ phát trong Explore.

[↑ Tra nhanh](#muc-luc)

<a name="design"></a>

## 6. Design · Thay đổi thiết kế và kiểm tra

### 6.1. Tìm đúng chi tiết

**Mở trong Design** chuyển từ nhóm Explore sang chi tiết cụ thể hơn. Nếu chạm trực tiếp bề mặt, ứng dụng ưu tiên mảnh vừa chạm. Chọn từ cây có thể hiện danh sách. Trong Design, dùng **Chi tiết đang chọn** khi mảnh bị khuất. **Cận cảnh** lấy khung quanh chi tiết hoặc cặp đang xét, **Toàn cảnh** lấy lại cả máy. Có thể chọn đứng mở, đứng gập hoặc quỳ và bật tắt L0–L3.

Design có 451 nhóm chi tiết trên mô hình nền. Bảy chi tiết L2 dưới đây cho phép sửa tham số. Các mục **Chỉ đọc** vẫn có thể dùng để xem, đo và so lắp khít.

| Mã để tìm trong Explore | Chọn trong Design | Dấu hiệu nhận biết ở cuối mã |
|---|---|---|
| `cockpit.hatch.l2` | Nắp khoang lái | `breastplate` |
| `body.waist.l2` | Nóc khoang lái | `cabin-roof` |
| `body.waist.l2` | Bệ cửa | `door-sill` |
| `leg.left.knee.l2` | Giáp cẳng chân trái | `shin-armor` |
| `leg.right.knee.l2` | Giáp cẳng chân phải | `shin-armor` |
| `leg.left.foot.l2` | Vỏ bàn chân trái | `foot-shell` |
| `leg.right.foot.l2` | Vỏ bàn chân phải | `foot-shell` |

### 6.2. Thẻ Tham số

| Trường | Miền nhập | Cách hiểu |
|---|---|---|
| **Tỉ lệ rộng X** | `0.8` đến `1.2` | `1` giữ nguyên, `1.1` rộng thêm 10% theo X cục bộ |
| **Dịch vỏ theo Z** | `-0.1` đến `0.1` m | `0.02` dịch 2 cm dọc +Z của bộ phận cha |
| **Màu vỏ** | Bộ chọn màu | Thử `#209fa1`, tức RGB 32, 159, 161. Dùng Sơn và bỏ vùng chọn để nhìn màu |
| **Dịch bản lề Y** | `-0.06` đến `0.06` m | Riêng nắp khoang. `0.03` dời điểm xoay lên 3 cm theo Y của khớp cha |
| **Bù góc mở X** | `-0.3` đến `0.3` rad | Riêng nắp khoang. `0.1` rad xấp xỉ 5,73°. Kiểm tra ảnh hưởng bằng đồ thị |

Bạn có thể thử nhiều chi tiết cùng lúc. Xem danh sách **Thay đổi** trước khi bấm **Áp dụng**. **Bỏ xem trước** bỏ toàn bộ thay đổi còn nháp, kể cả ở chi tiết khác. Nút **Khôi phục toàn bộ mặc định** trả cả bảy chi tiết về tham số ban đầu.

**Hoàn tác** dùng Ctrl+Z. **Làm lại** dùng Ctrl+Shift+Z hoặc Ctrl+Y. Trên macOS có thể dùng Cmd. Bấm ngoài ô nhập trước. Lịch sử giữ tối đa 50 bước trong phiên. Sau khi lùi, nếu áp dụng thay đổi khác, các bước làm lại cũ sẽ mất. Thao tác này chỉ theo dõi các thay đổi thiết kế B.

### 6.3. Thẻ Lắp khít

Ứng dụng dựng hộp bao song song trục thế giới quanh từng mảnh, gọi tắt là AABB. Ví dụ, hộp bao một thanh đặt chéo có các góc chứa khoảng trống. Hai hộp chồng nhau là lý do để nhìn gần hơn.

1. Chọn nắp, vào **Lắp khít**. Lọc **Đang chọn** trước. Chuyển sang **Toàn mô hình** nếu muốn mở rộng phạm vi.
2. Tìm theo tên hoặc mã. **Ứng viên** là cặp hộp chồng nhau. **Chạm hộp** là sát biên trong ngưỡng tính. **Ngoại lệ** là các trường hợp lồng ghép đã được ghi nhận, có lý do đi kèm.
3. Dùng **Trước / Sau** để chuyển trang. Bấm một dòng rồi **Cận cảnh**. Hai màu giúp nhận ra cặp đại diện. Một dòng có thể gom nhiều cặp giữa hai nhóm.
4. Ẩn một lớp chỉ thay hình đang thấy. Tích **Chỉ kiểm tra lớp đang hiển thị** để giới hạn riêng lần lọc này. Muốn kiểm tra chuyển động của đúng hai bề mặt, dùng thẻ tiếp theo.

### 6.4. Thẻ Chuyển động

Chọn **Chi tiết đang chọn**, chọn một chi tiết khác trong **Đo với chi tiết thứ hai**, rồi chọn **Chuỗi tư thế**. Có thể đi từ mở cánh qua gập đến quỳ, đi ngược, xem từng chặng hoặc chuyển thẳng từ mở sang quỳ. Đặt từ 2 đến 30 **Số khoảng mỗi chặng** rồi bấm **Đo khoảng cách bề mặt**.

- Mỗi chấm trên đồ thị là một thời điểm. **Δt** là thời gian giữa hai chấm. Kéo thanh để xem đúng tư thế ở chấm đó.
- **Đến cực tiểu** đưa tới mẫu đầu tiên có khoảng cách nhỏ nhất. **Về tư thế đã chọn** kết thúc việc xem mẫu.
- **Tải số đo** trước khi đổi chi tiết, chuỗi, lớp hoặc tham số. Phép đo xét cả hai nhóm kể cả khi một nhóm bị ẩn.
- Khoảng cách bằng 0 có thể là chạm hoặc xuyên. Tăng số khoảng giúp quan sát thêm thời điểm, vẫn có thể bỏ sót giữa hai mẫu. Xem [bài đo nắp và bệ](#do-khe).

### 6.5. Thẻ Dự án bên trong Design

**A** là mốc so sánh. **B** là thiết kế đang xem, kể cả bản nháp. **Ghim B làm A** chụp lại mốc hiện tại. Sau đó đổi một tham số của B để đọc bảng chênh lệch. **A về bản gốc** chỉ đổi mốc A. Muốn dùng B cho chuyến mới, nhớ áp dụng.

**Mặt cắt theo trục thế giới** có Dọc X, Ngang Y và Dọc Z. Thử **Quỳ mở khoang → Ngang Y** rồi kéo tới `Y ≤ 2.25 m` để nhìn bệ và phần thấp. Mặt cắt Design hiển thị trong thẻ này. Dùng **Tắt mặt cắt** để phục hồi. Bảng lớp cho biết số mảnh và lớp đang ẩn.

**Lưu dự án**, **Mở dự án**, **Báo cáo JSON** và **Xuất GLB** ở đây chỉ phục vụ Studio. Nút **Dự án** ở thanh trên cùng quản lý cả ba chế độ. Xem [bảng chọn tệp](#luu) trước khi mở tài liệu khác.

[↑ Tra nhanh](#muc-luc)

<a name="simulate"></a>

## 7. Simulate · Tự lái, xem camera và phát lại

### 7.1. Xem trước một vòng bay

Chọn **Simulate → Nhật ký bay → Bay mẫu**. Đổi camera sang **Bám đuôi**. Khi máy qua cổng đầu, bấm **Tạm dừng**, chuyển sang **Điện ảnh**, chọn bối cảnh **Đường băng đêm** rồi **Tiếp tục**. Mở lại nhật ký và chọn **Về chuyến bay đang dở** để tự lái. Bấm **Tiếp tục** khi đã sẵn sàng.

**Chọn thiết kế bay.** Lần đầu vào Simulate ở dự án mới, bạn có thể vẫn thấy **Bay · Bản gốc** dù Design đã có bản 1. Muốn bay với nắp hoặc màu mới, chọn **Chuyến mới → Dùng bản đã áp dụng** và kiểm tra số bản. **Dùng bản gốc** lấy hình dạng ban đầu. Lưu chuyến cũ trước khi xác nhận thay thế.

### 7.2. Đọc màn hình khi bay

| Thông tin | Cách hiểu |
|---|---|
| Dòng chỉ cổng | Hướng tương đối so với thân, khoảng cách ngang đến cổng và độ cao tâm cổng. Mũi tên ↑ ở đây nghĩa là cổng ở phía trước |
| HUD | Lớp thông tin ngay trên hình. Đọc tốc độ tổng theo m/s, hướng, trạng thái và độ cao. Bay lên tại chỗ cũng làm tốc độ tăng |
| X, Y, Z | Vị trí điểm gốc của máy so với sân, đơn vị mét. Y là độ cao, không đo từ đầu hoặc cánh |
| Hướng | 000° nhìn về +Z, 090° nhìn về +X. Xoay camera không đổi hướng thân |
| Tick | Số bước mô phỏng. 60 bước bằng một giây mô phỏng. Khi tạm dừng, số này giữ nguyên |
| FPS | Số khung vẽ trong một giây thực. Máy có thể vẽ chậm hơn nhịp mô phỏng |

**Phân biệt hai dấu ↑.** Khi dòng dẫn đường hiện ↑, bấm **W** để tiến về cổng sau khi đã rời mặt đất. Phím **↑** trên bàn phím dùng để tăng độ cao.

### 7.3. Bàn phím và trạng thái bay

Nhấp vào vùng 3D để nhận phím. Nhấn giữ để tạo lệnh, nhả sớm và chờ máy giảm trôi trước khi bù tiếp.

| Phím mặc định | Tác dụng | Dấu hiệu |
|---|---|---|
| ↑ / ↓ | Lên / xuống | Y tăng hoặc giảm |
| W / S | Tiến / lùi theo thân | Ở hướng 000°, Z tăng hoặc giảm |
| A / D | Dịch trái / phải | Đổi vị trí ngang, giữ hướng thân |
| Q / E | Xoay trái / phải | Hướng thay đổi, kể cả khi còn trên sân |
| L | Yêu cầu hạ cánh tự động | Máy hạ tại khu vực hiện tại. Giữ ↑ trước khi chạm đất để hủy |
| Phím cách | Tạm dừng hoặc tiếp tục | Kiểm tra trạng thái và Tick |

Ở **Trên mặt đất**, cất cánh trước khi thử di chuyển ngang sân. Khi vừa lên, bạn thường thấy **Bay treo**. Giữ W ở độ cao ít nhất 4 m đến khi tốc độ tiến đạt 3,2 m/s để quan sát **Hành trình**. Khi thấy **Đang hạ cánh**, chờ máy chạm sân. Lệnh L không tự đưa bạn về vạch xuất phát.

**Đang chờ** có thể xuất hiện khi mở hộp thoại hoặc chuyển cửa sổ. Khi trở lại, thả rồi nhấn lại phím. **Tạm dừng** cần bấm **Tiếp tục**. Khi tự lái, **Đặt lại** đưa máy về gốc sân, hướng 000°, xóa tiến độ và bắt đầu bản ghi mới. Muốn chỉ căn camera, dùng **Căn góc nhìn**.

### 7.4. Bốn camera và thiết bị điều khiển

| Camera | Khi nào chọn? |
|---|---|
| **Xoay tự do** | Kiểm tra màu và nắp ở phía trước. Kéo để xoay, cuộn hoặc chụm để thu phóng. Bấm **↺ Căn góc nhìn** nếu mất máy |
| **Bám đuôi** | Lái qua cổng. Hướng nhìn đi theo thân nên dễ hiểu trái và phải |
| **Buồng lái** | Nhìn về phía trước với thước hướng chia vạch 15°. Thân được ẩn để không chắn tầm nhìn. Muốn soi ghế và khóa, dùng góc Khoang lái của Explore |
| **Điện ảnh** | Camera tự di chuyển khi đồng hồ chạy. Tạm dừng để giữ góc hoặc bật Giảm chuyển động để giữ hướng tương đối |

| Bật HUD buồng lái | Tắt HUD trong bảng diện mạo |
|---|---|
| ![Buồng lái có thước và số liệu](mkiii/views/c5-pilot-true.jpg) | ![Cùng góc nhìn khi ẩn lớp thông tin](mkiii/views/c5-pilot-false.jpg) |

- **Đổi phím** cho phép gán lại chín lệnh lái bằng chữ A–Z, số hàng trên 0–9 hay phím mũi tên. Nếu phím đã có lệnh khác, hai lệnh đổi chỗ. Bấm **Mặc định** để trả về bảng trên. Trình duyệt có thể lưu bố trí này khi được phép.
- **Nút trực tiếp** có thể nhấn giữ bằng chuột hoặc cảm ứng. **Cần lái** mở hai vòng điều khiển. Bên trái để tiến, lùi, dịch ngang. Bên phải để lên, xuống, xoay. Kéo xa tâm để tăng lệnh. Chọn **Bàn phím** để quay về bảng nút.
- **Tay cầm** cần bố trí chuẩn `standard` và ít nhất bốn trục. Bấm một nút để nhận diện, thả hai cần về tâm rồi kiểm tra dòng **Tay cầm** trong nhật ký. Bố trí cần tương tự hai vòng trên màn hình. Nút đầu tiên, thường là A, yêu cầu hạ cánh. Sau khi đổi tab, thả các nút trước khi tiếp tục. Phần cứng thật vẫn cần kiểm chứng.

### 7.5. Nhật ký bay và bản ghi

Nhật ký hiển thị thời gian, quãng đường trong không gian, độ cao lớn nhất, tốc độ cao nhất và tiến độ cổng. Khi xem mẫu, các số này nói về lượt mẫu. Dòng **Bản ghi chuyến bay của bạn** vẫn theo phiên tự lái.

| Nút | Lúc dùng |
|---|---|
| **Bay mẫu** | Học đường qua bốn cổng mà vẫn giữ chuyến đang dở |
| **Phát lại** trong nhật ký | Xem lại từ đầu lệnh tự lái đã ghi |
| **Lưu JSON** | Lưu lệnh tự lái. Khi đang xem mẫu, thao tác này vẫn lưu chuyến của bạn |
| **Mở JSON** | Xem một tệp lệnh rời, giữ phiên tự lái hiện tại trong bộ nhớ |
| **Đóng** | Đóng nhật ký, giữ loại phiên đang xem |
| **Xem từ đầu** hoặc **Phát lại** khi hết đoạn | Quay lại đầu bản đang xem |
| **Về chuyến bay đang dở** | Rời lượt xem, trở về phiên tự lái đang tạm dừng ở góc Bám đuôi |

Khi phát lại, bạn đổi được camera nhưng không điều khiển được đường bay. Lệnh được ghi tự động trong **10 phút đầu tiên**, gồm cả thời gian đứng yên khi đồng hồ chạy. Mỗi lượt có tối đa 36.000 bước. Cần lưu trước khi **Đặt lại**, tạo chuyến khác hoặc đóng tab.

[↑ Tra nhanh](#muc-luc)

<a name="lien-ket"></a>

## 8. Bài liên kết · Từ cánh cửa trong phim đến một chuyến bay riêng

**Mục tiêu trong 10–15 phút.** Chọn nắp khoang, làm rộng thêm 24 cm, sơn xanh ngọc, bay với nắp mới, rồi giữ được cả chuyến bay lẫn ghi chú sau khi mở lại tệp.

**Chuẩn bị.** Nếu đang làm dở, lưu dự án trước. Chọn **Dự án → Tạo mới → Thay dự án**. Dùng **Mk.III · Sơn**, **Studio**, mức Cao hoặc Trung bình. Nếu có cả nhánh, thử xem cảnh **Gối và cửa** trong [phòng chiếu](http://127.0.0.1:8000/delivery/) ở tab khác.

![Cửa khoang mở ở khung 268 trong phim](c10/stills/entry.jpg)

### A. Explore · Xác lập mốc đo

1. Bấm **Đặt lại**. Đợi tư thế **Đứng · mở cánh** ổn định. Ta đo ở tư thế này để có mốc dễ đối chiếu, sau đó mới quỳ xem cửa.
2. Dán `cockpit.hatch.l2` vào ô tìm **Bộ phận**. Bấm **Nắp khoang · vỏ** rồi **Cận cảnh**.
3. Trong **Hộp bao toàn nhóm**, tìm **X (m)**. Giá trị ban đầu là `1.200`, tức 1 m 20 cm.
4. Mở **Học & ghi chú**, kiểm tra mã rồi nhập “Nắp gốc rộng 1,200 m khi đứng mở cánh”. Đóng bảng ghi chú.

### B. Design · Xem thử trước khi chốt

1. Nhấn **Mở trong Design**. Chọn **Nắp khoang lái** nếu có danh sách. Kiểm tra mã đầy đủ `cockpit.hatch.l2.breastplate`.
2. Trong thẻ **Dự án** của Design, chọn **Ghim B làm A**. Trở lại **Tham số**, nhập `1.2` ở **Tỉ lệ rộng X**, chọn màu `#209fa1`. Giữ các trường dịch và góc ở 0.
3. Khi nhãn hiện **Có bản nháp**, dùng nút **Explore** ở trên cùng. Ô X vẫn là `1.200`. Trở lại **Design**, hệ số `1.2` vẫn nằm trong ô. Đây là cách xem thử mà không thay kết quả đã đo.
4. Kiểm tra bảng **Thay đổi** có chiều rộng và màu. Bấm **Áp dụng** một lần. Nhãn đổi thành **Bản 1**.

| Nơi nhập tham số | Nơi kiểm tra số đo |
|---|---|
| ![Thẻ Tham số với hệ số 1.2 và màu xanh ngọc](assets/suite/preview.jpg) | ![Hộp bao nắp sau khi áp dụng, X bằng 1.440 m](assets/suite/measure.jpg) |

*Hai ảnh giao diện lấy từ Suite gốc để chỉ vị trí các ô dùng chung. Trong Mk.III, hàng thứ hai còn có nút Diện mạo và mô hình có thêm chi tiết.*

### C. Explore · Kiểm tra lại bằng số và bằng mắt

Bấm **Đo trong Explore**. Đối chiếu cùng mã, cùng tư thế. Kết quả dự kiến là **1,200 × 1,2 = 1,440 m**. Hiệu số **0,240 m = 24 cm**. Nếu chỉ thấy màu cam, bỏ chọn bằng **×**. Chọn tư thế quỳ, bật hình người và xem nắp mới ở góc **Khoang lái**. Trở lại **Đứng · mở cánh** trước khi so số liệu lần sau.

### D. Simulate · Bay đúng phiên bản

1. Vào **Simulate → Chuyến mới → Dùng bản đã áp dụng · 1**. Kiểm tra dòng **Bay · Bản 1**. Chọn **Xoay tự do** để nhìn nắp xanh từ phía trước.
2. Chọn **Bám đuôi**, bấm vào cảnh, giữ ↑ cho tới khi Y tăng rồi nhả. Bấm W một lúc, nhả, **Tạm dừng** và ghi số Tick.
3. Bấm **Về Design → Hoàn tác → Đo trong Explore**. X trở về `1.200` và dự án lên **Bản 2**.
4. Bấm **Simulate**, giữ nguyên chuyến cũ. Bạn sẽ thấy **Bay · Bản 1 / Mới 2** và Tick vẫn giữ ở điểm tạm dừng. Phiên bay giữ hình dáng khi khởi tạo.
5. Chọn **Tiếp tục**, thả phím di chuyển rồi nhấn L để hạ. Nếu muốn giữ nắp rộng cho cả thiết kế, vào Design bấm **Làm lại**. Khi đó thiết kế là **Bản 3**.

### E. Lưu và kiểm tra sau khi mở lại

Chọn **Dự án → Lưu dự án** trên thanh chung. Đổi tên tệp vừa tải thành `nap-xanh.vulture.json`. Mở lại bằng **Dự án → Mở / nhập JSON → Thay dự án**. Chờ nạp xong, sau đó chọn **Dự án → Phát bản ghi đã lưu**. Thử đổi camera sang Điện ảnh và chọn cảnh đêm.

**Tự kiểm tra sau bài học**

- [ ] Tìm lại được ghi chú ở `cockpit.hatch.l2`.
- [ ] Thiết kế hiện tại rộng 1,200 m nếu dừng ở bản 2, hoặc 1,440 m nếu đã làm lại thành bản 3.
- [ ] Bản ghi chuyến bay vẫn dùng nắp xanh của bản 1.
- [ ] Biết đổi lại diện mạo thủ công và tìm được tệp đã lưu trong thư mục tải xuống.

<a name="bai-tap"></a>

## 9. Hai bài thực hành có số liệu đối chiếu

Trước **mỗi** bài, lưu công việc cần giữ rồi tạo dự án trống. Các số liệu dưới đây dùng mô hình và thiết lập mặc định, trừ thay đổi được chỉ rõ.

<a name="do-khe"></a>

### Bài 1 · Nắp có xa bệ hơn khi tăng góc mở?

1. Trong Explore, chọn quỳ, nhìn vào khoang. Tìm `body.waist.l2`, thử cắt theo X ở gần 0 để thấy bệ. Lưu mặt cắt trong **Học & ghi chú** nếu muốn xem lại.
2. Sang Design, chọn **Nắp khoang lái** làm chi tiết thứ nhất và **Bệ cửa** làm chi tiết thứ hai trong thẻ **Chuyển động**. Chọn **Mở cánh → Gập cánh → Quỳ**, nhập `8` khoảng cho mỗi chặng.
3. Bấm **Đo khoảng cách bề mặt**, kéo tới chấm cuối và ghi kết quả. **Tải số đo** rồi đặt tên `nap-A.json`.
4. Sang thẻ **Dự án → Ghim B làm A**. Trong **Tham số**, chỉ đổi **Bù góc mở X** của nắp thành `0.1` rad rồi **Áp dụng**. Giữ hệ số rộng ở `1`.
5. Đo lại cùng cặp, cùng chuỗi và số khoảng. Lưu `nap-B.json`. So **chấm cuối**, sau đó mới so **Đến cực tiểu**.

| Kết quả trên hình học nền | A mặc định | B bù thêm 0,1 rad |
|---|---:|---:|
| Số mẫu | 17 | 17 |
| Δt giữa hai mẫu | 0,1875 s | 0,1875 s |
| Khoảng nhỏ nhất tại 0 s | 0 m | 0 m |
| Khoảng ở mẫu cuối tại 3 s | ≈ 0,959785 m | ≈ 0,953565 m |

**Kết luận cho cặp này.** Ở cuối động tác, nắp gần bệ hơn khoảng **6,2 mm**. Hai chặng dùng chung một điểm nối nên có 2 × 8 + 1 = 17 mẫu. Nếu chỉ so giá trị cực tiểu, bạn sẽ bỏ qua thay đổi này. Phép thử không cho biết độ hở của mọi chi tiết trang trí.

### Bài 2 · Sơn hai chân rồi bay qua bốn cổng

1. Trong Explore, tìm `leg.right.knee.l2`. Mở trong Design, chọn **Giáp cẳng chân phải**, đổi sang cam `#e68026`. Chuyển sang **Giáp cẳng chân trái**, đổi sang xanh `#209fa1`. **Áp dụng** chung một lần.
2. Sang Simulate, tạo **Chuyến mới** dùng bản vừa áp dụng. Thử xoay từ trước ra sau để xem chân cam đổi bên trên màn hình. Chọn **Bám đuôi**, dùng phím mặc định và giữ hướng thân **000°** suốt bài.
3. Giữ ↑, nhả trước khi Y đạt 6 m, chờ ổn định rồi điều chỉnh nhẹ. Bay theo bảng. Chờ chỉ dẫn đổi cổng trước khi rẽ. Nhả phím sớm một chút để bù quán tính.

| Đích | Phím | Tâm cần hướng tới (X, Y, Z) theo m |
|---|---|---|
| Cổng 1 | W | (0, 6, 22) |
| Cổng 2 | D | (22, 6, 22) |
| Cổng 3 | S | (22, 6, 0) |
| Cổng 4 | A | (0, 6, 0) |
| Sân xuất phát | L khi đã đủ bốn cổng và gần tâm sân | (0, 0, 0) |

**Nếu qua gần mà cổng chưa tính**, kiểm tra cả độ cao. Vùng nhận cổng có bán kính 4,5 m trong không gian. Ở (0, 11, 22), máy ngay trên cổng 1 nhưng cao hơn tâm 5 m. Giảm Y bằng ↓. Sau cổng 4, chạm đất trong bán kính 3,5 m tính từ tâm sân. Giới hạn sân theo X và Z là ±60 m, trần cao 40 m.

Khi thấy **Hoàn tất · Đã hạ cánh tại sân**, kiểm tra **Nhật ký bay**, lưu lệnh nếu cần rồi lưu cả dự án để giữ hai màu. Thử xem lại cùng một đoạn bằng Bám đuôi và Điện ảnh. Màu chân là dấu nhận biết, các chỉnh sửa ngoại hình không thay đổi quy luật bay.

[↑ Tra nhanh](#muc-luc)

<a name="luu"></a>

## 10. Lưu, mở lại và trao đổi dữ liệu

### 10.1. Lưu để ngày mai tiếp tục

1. Trong Design, kiểm tra có còn nháp hay ô báo lỗi. Chọn **Áp dụng** cho thay đổi muốn giữ. Xuất riêng các điểm đo, đồ thị hay động tác cần bảo quản.
2. Bấm **Dự án** trên hàng có Explore, Design, Simulate. Kiểm tra số bản, số ghi chú và bước bay. Chọn **Lưu dự án**. Tìm tệp dạng `Vulture-2.vulture.json` trong thư mục tải xuống.
3. Muốn mở lại, bấm **Dự án → Mở / nhập JSON**, chọn tệp và đọc nội dung xác nhận trước khi bấm **Thay dự án**. **Tạo mới** cũng thay phiên hiện tại. Nếu chưa lưu việc đang làm, bấm **Hủy**.
4. Kiểm tra lại số bản, ghi chú, A/B và bản ghi bay. Bấm **Phát bản ghi đã lưu** để xem từ đầu. Chọn lại bối cảnh và ánh sáng theo ý thích.

| Loại dữ liệu | Đổi chế độ trong cùng tab | Sau khi mở tệp dự án Suite |
|---|---|---|
| Nhóm Explore, ghi chú và danh sách mặt cắt đã lưu | Giữ | Có |
| Góc nhìn, tư thế, lớp và độ đục Explore | Thường được giữ. **Đo trong Explore** chủ động đưa các lớp về trạng thái dễ đo | Chọn lại khi cần |
| Đo hai điểm, tách cụm, động tác đang phát | Nếu thấy **Rời Explore?**, bấm **Hủy** để xuất trước hoặc **Tiếp tục chuyển** để bỏ trạng thái tạm | Đọc báo cáo hoặc nạp tệp động tác riêng |
| A, B đã áp dụng, chi tiết, tư thế, lớp ẩn và mặt cắt Design | Giữ | Có |
| Nháp hợp lệ và lịch sử hoàn tác | Giữ trong phiên hiện tại | Không được khôi phục |
| Diện mạo Mk.III | Dùng chung trong tab | Tệp không lưu các tùy chọn này |
| Phiên bay | Tạm dừng khi rời Simulate | Có lệnh đã ghi và thiết kế dùng khi bay. Không lưu camera, vị trí phát hay quyền lái tiếp giữa bản ghi |

### 10.2. Chọn đúng loại tệp

JSON là tệp văn bản có cấu trúc. Nhiều chức năng cùng xuất đuôi `.json` nhưng chỉ đọc được đúng loại dữ liệu. Dùng **tên nút và vị trí** để chọn cách mở.

| Tệp thường gặp | Tạo bằng | Dùng lại thế nào? |
|---|---|---|
| `Vulture-2.vulture.json` · Suite v1 | **Dự án → Lưu dự án** trên cùng | **Dự án → Mở / nhập JSON**. Chọn loại này để làm tiếp ở cả ba chế độ |
| `vulture-explorer.json` | Explore → **Học & ghi chú → Xuất báo cáo JSON** | Xem số đo, kích thước và FPS bằng trình soạn thảo. Nhập qua thanh chung lấy nhóm, ghi chú và các mặt cắt đã lưu |
| `vulture-dong-tac.json` | Explore → **Tạo động tác → Xuất tệp** | Dùng **Nạp tệp** ngay trong Tạo động tác |
| `vulture-design-v2.json` | Design → **Lưu JSON** | **Nạp JSON** tại Design để thử cấu hình B trong dự án đang làm rồi áp dụng |
| `vulture-project.json` | Design → thẻ **Dự án → Lưu dự án** | **Mở dự án** cùng thẻ để lấy lại A/B và cảnh Studio. Tệp hợp lệ có thể thay các giá trị hiện tại ngay |
| `vulture-motion.json` | Design → **Chuyển động → Tải số đo** | Đọc các mẫu thời gian `time` và khoảng cách `gap` |
| `vulture-assembly.json` | Design → **Dự án → Báo cáo JSON** | Đọc so sánh A/B, dữ liệu lắp ráp và lần đo còn hiệu lực |
| `vulture-model.glb` | Design → **Dự án → Xuất GLB** | Mở bằng trình xem GLB. Mô hình tĩnh có 882 mảnh nền, gồm cả phần bị ẩn hay cắt. Giữ màu thiết kế, không kèm lớp trang trí Mk.III, hoạt ảnh, đèn hay bối cảnh |
| `vulture-flight.json` · Flight v3 | Simulate → **Nhật ký bay → Lưu JSON** | **Mở JSON** trong nhật ký để xem mà vẫn giữ chuyến dở. Tệp lệnh riêng thiếu thiết kế bay |

**Hai ví dụ dễ nhầm.** Muốn thử nắp do bạn khác gửi mà vẫn giữ ghi chú, dùng **Nạp JSON** trong Design với tệp cấu hình v2. Muốn xem chuyến có đúng màu chân và nắp đã sửa, dùng tệp **Suite**. Nhập một tệp Flight rời bằng nút trên cùng sẽ tạo dự án với hình học gốc.

Khi còn nháp, một số nút tệp trong Design bị khóa. Áp dụng hoặc bỏ xem trước sau khi kiểm tra bảng thay đổi. Giới hạn đọc là 8 MiB cho dự án Suite, 1 MiB cho cấu hình hoặc dự án Studio và 4 MB cho bản ghi Flight rời. Trước khi gửi tệp cho người khác, xem lại ghi chú và thông tin trình duyệt trong báo cáo.

[↑ Tra nhanh](#muc-luc)

<a name="phong-chieu"></a>

## 11. Phòng chiếu C10 · Phim, ảnh và đối chiếu

Mở [phòng chiếu trên máy](http://127.0.0.1:8000/delivery/) từ bản đầy đủ. Có thể xem phim và ảnh trên trang này mà không phải khởi động chuyến bay. Bản phim là kết quả dựng sẵn. Những chỉnh sửa đang làm trong Design không làm thay đổi phim.

### 11.1. Xem theo năm mốc

Dùng thanh điều khiển video để phát, tạm dừng, tua, chỉnh tiếng hoặc xem toàn màn hình nếu trình duyệt hỗ trợ. Bấm tên một cảnh để chuyển đến đầu cảnh đó. Nếu cần xem ngoại tuyến, chọn **Tải phim MP4**.

| Nút chọn cảnh | Đoạn phim | Chi tiết nên xem |
|---|---|---|
| **Nhà chứa** | 0–6 giây | So chiều cao người với thân máy. Xem [khung 67](c10/stills/hangar.jpg) |
| **Gối và cửa** | 6–12 giây | [Gối hạ](c10/stills/knee.jpg) trước khi camera sang [khoang mở](c10/stills/entry.jpg) |
| **Mở cánh** | 12–18 giây | [Đứng lên](c10/stills/rise.jpg), sau đó [trải hết cánh](c10/stills/spread.jpg) |
| **Hành trình** | 18–25 giây | So [góc trước](c10/stills/cruise.jpg) và [góc đuổi sau](c10/stills/valley.jpg) |
| **Tiếp đất** | 25–30 giây | Máy [hạ xuống](c10/stills/touchdown.jpg) rồi [thu cánh](c10/stills/fold.jpg) |

![Cảnh theo sau khi Mk.III bay trên thung lũng](c10/stills/valley.jpg)

Phim dài 30 giây, có 720 khung 1280 × 540 ở 24 khung/giây. Âm thanh nổi gồm tiếng động cơ, servo và gió được tổng hợp. Cảnh bay sử dụng mô hình 3D với camera, địa hình và chuyển động được dàn dựng. **Điện ảnh** trong Simulate là góc camera của phiên bay đang chạy. **Bay mẫu** là lượt hướng dẫn bốn cổng. Cả hai có đường đi riêng so với phim.

### 11.2. Đối chiếu và phóng ảnh

1. Vào **Hai thế hệ**, chọn **Góc nhìn**. Đọc tên phiên bản ở mỗi ảnh. Trên màn hình rộng, Mk.II ở trái, Mk.III ở phải. Trên màn hình hẹp, hai ảnh có thể xếp dọc.
2. Thử **Toàn thân** để nhìn đốt eo, **Nhìn từ trên** để xem đường ghép, **Gốc cánh** để so ổ trục, **Cổ chân** để tìm tai đỡ, **Khoang lái** để tìm khóa ghế và **Hành trình** để so dáng cánh. Mỗi cặp dùng cùng tư thế, camera, nền và ánh sáng C0.
3. Sang **Ảnh tĩnh**. Bấm ảnh rồi dùng **Trước / Sau**, phím ← / →, **×** hoặc Esc. Chín ảnh từ phim được lấy trước khi chèn chữ và hậu kỳ. Bốn ảnh bổ sung cho thấy [toàn bộ cánh từ trên](c10/stills/plan.jpg), [đầu và ngực](c10/stills/sensor.jpg), [lối lên khoang](c10/stills/access.jpg) và [cổ chân](c10/stills/ankle.jpg).
4. Mục **Chạy thử** cho tải ZIP tương tác. Nếu đã chạy cả nhánh, chỉ cần mở đường dẫn Mk.III ở [mục 1](#khoi-dong).

**Bài soi chi tiết.** Trong **Hai thế hệ**, chọn Gốc cánh. Tìm vòng chỉ thị trên Mk.III. Sang Explore, chọn cùng góc, thử Đất sét rồi Sơn. Nếu chi tiết còn nổi trên bề mặt Đất sét, bạn đang nhìn thấy một phần hình khối. Nếu chỉ độ bóng thay đổi, thử tắt Phản xạ để kiểm tra vai trò của ánh sáng.

### 11.3. Tùy chọn nâng cao · Dựng riêng một khung

Nếu chỉ cần ảnh để xem, dùng thư viện ở trên. Để tự dựng, cần bản đầy đủ, Node.js 20 trở lên, Playwright cho Node và Chromium có WebGL 2. Giữ máy chủ cổng 8000 chạy từ gốc repo, mở terminal thứ hai tại cùng thư mục, chọn một tên thư mục đầu ra chưa tồn tại rồi chạy lệnh sau.

```bash
node cinematic/delivery/render.cjs http://127.0.0.1:8000 anh-thu-67 67
```

Mở `anh-thu-67/0067.jpg`. Bạn sẽ thấy cảnh nhà chứa ở khoảng giây 2,79, trước khi thêm tiêu đề. Nếu đổi số cuối thành `430` để lấy cảnh mở cánh, nhớ đổi cả thư mục thành `anh-thu-430`. Chế độ `proof` tạo 25 ảnh xem nhanh, `stills` tạo chín ảnh chọn sẵn và `all` tạo đủ 720 khung.

Xem [hồ sơ C10](c10/README.md) để cài công cụ, dựng bốn ảnh cận, chụp cặp C0, ghép âm thanh, mã hóa bằng FFmpeg và đối chiếu [mã SHA-256](c10/SHA256SUMS). Bộ dựng dùng kịch bản riêng trong repo. Thao tác lưu tệp Suite không tự chuyển dự án của bạn thành phim.

[↑ Tra nhanh](#muc-luc)

<a name="go-roi"></a>

## 12. Xử lý sự cố

### 12.1. Khi máy chạy chậm

1. Trong Explore, chọn tư thế đứng mở, **Góc tổng thể**. Cuộn xuống cuối **Chi tiết** và bấm **Đo FPS trong 5 giây**. Giữ cửa sổ ở phía trước. Đọc FPS, số lệnh vẽ và kích thước vùng vẽ. Xuất báo cáo nếu muốn so về sau.
2. Mở **Diện mạo**, hạ xuống **Nhẹ**, tắt Bóng, Quầng sáng và Mờ hậu cảnh. Đo lại ở đúng kích thước cửa sổ, tư thế và góc cũ.
3. Nếu đủ mượt, thử **Trung bình** và bật lại từng hiệu ứng. Nếu mục tiêu là xem phim, dùng MP4 đã dựng. Số FPS trên máy ảo hoặc giả lập màn hình nhỏ không dự đoán được hiệu năng điện thoại của bạn.

### 12.2. Tra theo dấu hiệu

| Bạn gặp gì? | Thử theo thứ tự |
|---|---|
| Trình duyệt báo không kết nối | Kiểm tra terminal còn chạy, địa chỉ và cổng có trùng lệnh. Đừng mở bằng cách nhấp đúp HTML |
| Có danh sách tệp hoặc báo 404 | Kiểm tra thư mục gốc máy chủ. Tìm `cinematic` ngay bên trong. Nếu chỉ thiếu `delivery`, kiểm tra có đang dùng ZIP tương tác |
| Chỉ thấy Mk.II | Kiểm tra đường dẫn `/cinematic/`. Nếu nút ghi **Mk.II · Diện mạo**, chọn lại **Mk.III · Sơn**. Đường dẫn `/apps/suite/` luôn mở Suite gốc |
| Hiện **Mk.II · Lỗi hình ảnh** | Mở bảng đọc cảnh báo, lưu việc đang làm, kiểm tra bản tải đủ và cùng nhánh rồi tải lại. Có thể mở [Suite gốc](http://127.0.0.1:8000/apps/suite/) và nhập tệp đã lưu |
| WebGL 2 không khả dụng hoặc màn hình trống | Kiểm tra tăng tốc đồ họa và hỗ trợ WebGL 2, thử trình duyệt khác. Khi mất ngữ cảnh đồ họa, dùng **Thử lại** hoặc **Quay lại** nếu hiện. Phim và ảnh vẫn có thể xem riêng |
| Mất chi tiết sau khi đo | Bấm **Chọn**, tắt mặt cắt, **Lắp lại**, thoát cô lập, hiện lại nhóm, bật đúng lớp và đưa độ đục về 100% |
| Không thấy thang hoặc hình người | Chọn quỳ, đợi cửa mở, dùng Góc tổng thể. Thử Sơn, bật các lớp, tắt sàn thay bậc. Hình người Mk.III chỉ dùng khi xem hoặc chỉnh |
| Màu mới không hiện | Chọn Sơn, bỏ chọn vùng cam. Kiểm tra đã Áp dụng. Nếu đang bay, đối chiếu số bản rồi tạo chuyến mới đúng bản |
| Không thấy HUD hay hiệu ứng | Chọn đúng Buồng lái trong Simulate, bật HUD. Với hiệu ứng bay, thử rời sân và kiểm tra Giảm chuyển động. Xem điều kiện hiển thị ở [mục 4](#dien-mao) |
| Không lái được | Đóng hộp thoại, kiểm tra phiên phát lại, trở về chuyến đang dở, bấm Tiếp tục, bấm vào cảnh rồi thử lại. Kiểm tra Đổi phím |
| Vừa mở dự án mà nhãn bay còn cũ | Chờ hết **Đang nạp Simulate…**. Đọc lại số bản rồi chọn **Dự án → Phát bản ghi đã lưu** nếu cần |
| Không tìm thấy ghi chú hay các bước hoàn tác | Mở đúng tệp Suite, đúng mã nhóm. Lịch sử hoàn tác và nháp chỉ giữ trong phiên. Báo cáo và tệp GLB không khôi phục lịch sử |
| Phim không phát trong trình duyệt | Tải MP4 gốc và mở bằng trình phát hỗ trợ H.264 và AAC. Nếu thiếu ảnh, giữ nguyên vị trí tương đối giữa `docs` và `delivery` |

### Đọc thêm khi cần

- [Ảnh, vật liệu và kích thước Mk.III](mkiii/README.md) giải thích các thay đổi C1–C9. [Hồ sơ C0](cinematic/C0_BASELINE.md) ghi cách đo mô hình ban đầu.
- [Hướng dẫn Suite](USER_GUIDE.md) giải thích thêm cách trao đổi dữ liệu. Các hướng dẫn [Explorer](EXPLORER_USER_GUIDE.md), [Studio](MECHANICAL_USER_GUIDE.md) và [Flight](FLIGHT_USER_GUIDE.md) mô tả bản độc lập. Các trang độc lập không tự đồng bộ với tab Mk.III.
- [Checklist và vấn đề còn mở](CINEMATIC_STATUS.md) ghi phạm vi kiểm thử. Hiệu năng GPU, điện thoại, cảm ứng và tay cầm thật vẫn cần đánh giá. Các số đo và chuyển động trong tài liệu phục vụ mô hình 3D hư cấu, không xác nhận độ an toàn cơ khí hay khả năng bay thực tế.

[↑ Tra nhanh](#muc-luc) · [Về README](../README.md)
