# Hướng dẫn sử dụng Vulture Mk.II · 3D Model Explorer

Bạn có thể xoay mô hình, nhìn bên dưới lớp vỏ, đo khoảng cách và tự tạo một chuỗi chuyển động. Nếu mới mở lần đầu, hãy thử [xem riêng cánh phải](#thu-nhanh) trước. Bạn chỉ cần trình duyệt và một tệp HTML.

<a name="muc-luc"></a>

| Bạn muốn làm gì? | Đi tới |
|---|---|
| Tải về và mở trên máy tính hoặc điện thoại | [1. Mở ứng dụng](#mo) |
| Xem riêng một bộ phận trong vài phút | [2. Bài thử đầu tiên](#thu-nhanh) |
| Xoay, phóng to, đổi tư thế, tìm lại mô hình | [3. Điều khiển góc nhìn](#goc-nhin) |
| Nhìn xuyên vỏ, tìm khớp, đọc thông tin bộ phận | [4. Lớp và bộ phận](#bo-phan) |
| Đo chiều dài, chiều cao hoặc khoảng cách | [5. Đọc số đo](#do) |
| Cắt mô hình để nhìn bên trong và lưu mặt cắt | [6. Mặt cắt](#mat-cat) |
| Tách cánh hoặc xem các lớp lắp vào nhau | [7. Tháo lắp](#thao-lap) |
| Học theo chủ đề và ghi chú | [8. Học và ghi chú](#hoc) |
| Chỉnh khớp, tạo và phát động tác | [9. Điều khiển mô hình](#dong-tac) |
| Lưu kết quả, chọn đúng tệp JSON | [10. Lưu và mở lại](#luu) |
| Đo tốc độ hiển thị hoặc xử lý lỗi | [11. Đo FPS](#fps) · [12. Gỡ rối](#go-roi) |

<a name="mo"></a>

## 1. Mở ứng dụng

### Cách đơn giản nhất trên Windows

1. Mở [vulture-explorer.html trong repo](../apps/explorer/vulture-explorer.html). Nếu bạn đang xem repo trên GitHub, kiểm tra tên nhánh là `integration/vulture-suite`.
2. Trên trang của tệp, nhấn biểu tượng tải xuống **Download raw file**. Tìm tệp `vulture-explorer.html` trong thư mục tải xuống.
3. Nhấp đúp vào tệp. Nếu máy mở trình soạn thảo, nhấp chuột phải → **Open with** → chọn Chrome hoặc Edge.
4. Đợi đến khi thấy Vulture đứng mở cánh. Một phần cánh được tô vàng vì ứng dụng đã chọn sẵn nhóm đó.

Có thể ngắt mạng sau khi tải tệp. Bạn không cần cài Python, Node.js hay tải toàn bộ repo để dùng bản này.

> **Chọn đúng tệp.** `vulture-explorer.html` chứa đầy đủ công cụ khám phá. `vulture_mkii.html` là viewer gốc. `index.html` dành cho bản chạy qua máy chủ. Nếu thiếu hàng nút **Chọn · Đo 2 điểm · Mặt cắt · Tháo lắp**, hãy kiểm tra lại tên tệp.

### Trên điện thoại

Tải cùng tệp HTML và chọn mở bằng trình duyệt nếu thiết bị hỗ trợ. Trình xem trước trong ứng dụng quản lý tệp có thể không chạy mô hình 3D. Nếu gặp màn hình trống, thử bản trên máy tính hoặc mở ứng dụng qua HTTPS khi có máy chủ.

Khi màn hình hẹp, ba thẻ **Bộ phận**, **Chi tiết** và **Điều khiển** thay cho hai cột bên cạnh mô hình. Chạm vào thẻ rồi cuộn bên trong để thấy các mục phía dưới. Nút **Học & ghi chú** có thể rút gọn thành **Học**.

<details>
<summary>Nếu bạn đã tải toàn bộ mã nguồn và muốn chạy qua localhost</summary>

Mở terminal tại thư mục chứa `README.md` và thư mục `apps`. Trên Windows có Python, chạy lệnh sau.

```powershell
py -m http.server 8000 --bind 127.0.0.1
```

Nếu máy dùng lệnh `python` hoặc `python3`, thay `py` bằng lệnh tương ứng. Giữ cửa sổ terminal mở, truy cập [http://localhost:8000/apps/explorer/](http://localhost:8000/apps/explorer/) trên cùng máy. Nhấn **Ctrl+C** trong terminal để dừng máy chủ.

</details>

<a name="thu-nhanh"></a>

## 2. Bài thử đầu tiên — xem riêng cánh phải

**Mục tiêu** là tìm đúng lớp vỏ của cánh ngoài, xem cận cảnh rồi trở về toàn mô hình.

1. Nhấn **Đặt lại** ở góc trên bên phải. Đợi mô hình đứng yên.
2. Trong **Bộ phận**, nhập `canh phai ngoai vo` vào ô **Tìm tên hoặc ID…**. Có thể gõ không dấu và đổi thứ tự các từ.
3. Chọn dòng **L2 · Cánh ngoài · vỏ**. Ở **Chi tiết bộ phận**, kiểm tra mã `wing.right.outer.l2`. Mã này giúp phân biệt cánh trái với cánh phải dù bạn đã xoay góc nhìn.
4. Nhấn **Cô lập** rồi **Cận cảnh**. Kéo trên mô hình để quan sát mặt trên và mặt dưới. Bạn sẽ thấy riêng nhóm vỏ cánh vừa chọn.
5. Bật **Vẽ hộp**. Bạn sẽ thấy một khung bao quanh nhóm và ba kích thước X, Y, Z tính bằng mét.
6. Nhấn **Thoát cô lập** rồi nhấn **↺** cạnh danh sách góc nhìn để thấy lại toàn mô hình. Xóa từ khóa nếu muốn xem toàn bộ cây.

**Thử thêm.** Nhấn **Ẩn** khi nhóm vỏ vẫn được chọn. Quan sát phần khung và máy móc bên dưới. Nhấn **Hiện** để đưa vỏ trở lại.

<a name="goc-nhin"></a>

## 3. Điều khiển góc nhìn và tư thế

| Thao tác | Chuột | Cảm ứng |
|---|---|---|
| Xoay quanh mô hình | Giữ nút trái và kéo | Kéo một ngón |
| Phóng to, thu nhỏ | Cuộn con lăn | Tách hoặc chụm hai ngón |
| Dịch khung hình | Giữ nút phải và kéo, hoặc bật **Dịch khung** rồi kéo trái | Di chuyển hai ngón cùng hướng |
| Chọn một nhóm | Bật **Chọn** rồi nhấp vào bề mặt | Bật **Chọn** rồi chạm nhanh |
| Căn lại góc đang dùng | Nhấn **↺** cạnh ô góc nhìn | Chạm **↺** |

Nếu đã bật **Dịch khung**, nhấn lại nút này để kéo xoay như ban đầu. Trên bàn phím, dùng **Tab** hoặc **Shift+Tab** để chuyển giữa các điều khiển, **Enter** để bấm nút, **Space** để bật ô chọn và phím mũi tên để chỉnh thanh trượt. Để đặt điểm đo lên bề mặt, dùng chuột hoặc chạm.

- **Ô phía trên bên trái** thay đổi vị trí quan sát. Có 11 góc, từ **Góc tổng thể**, **Nhìn từ trên** đến **Khuỷu cánh** và **Khớp cổ chân**.
- **Ô phía trên bên phải** thay đổi cách mô hình đứng, gập cánh hoặc bay. Có 8 tư thế. Đợi chuyển động kết thúc trước khi đo hoặc lưu mốc.

### Ví dụ — nhìn vào khoang lái

1. Chọn tư thế **Quỳ · mở khoang lái** ở bên phải. Đợi nắp khoang mở và bậc bước ra.
2. Chọn góc **Khoang lái** ở bên trái. Bạn sẽ thấy cửa khoang, ghế và bảng điều khiển.
3. Muốn so sánh tỷ lệ, mở **Điều khiển mô hình** và bật **Hiện người cao 1,75 m**. Chuyển sang **Góc tổng thể** nếu cần thấy cả người. Tùy chọn này xuất hiện ở tư thế quỳ.

> **Khi bị lạc góc nhìn**, thử **↺** cạnh ô góc nhìn trước. **Đặt lại** ở đầu trang còn xóa phép đo hiện tại, tắt mặt cắt, bỏ chọn, bật lại bốn lớp ở 100% và đưa mô hình về tư thế mở cánh. Ghi chú, mặt cắt đã lưu và danh sách mốc vẫn được giữ.

<a name="bo-phan"></a>

## 4. Lớp và bộ phận

Bên trái là **Lớp cấu tạo** và cây **Bộ phận**. Mỗi lớp có ô bật/tắt và một thanh độ đục. Kéo xuống 30% để nhìn xuyên qua, về 0% để ẩn lớp.

| Lớp | Chứa gì? | Thử quan sát |
|---|---|---|
| **L0 · Khung xương** | Khung và thanh liên kết | Chỉ bật L0 để nhìn đường nối từ thân sang cánh |
| **L1 · Máy móc** | Các cụm cơ khí | Bật L0 và L1 rồi chọn góc **Khớp cổ chân** |
| **L2 · Vỏ giáp** | Các tấm che bên ngoài | Giảm độ đục để thấy hình dáng bên ngoài và phần bên trong cùng lúc |
| **L3 · Buồng lái** | Chi tiết nội thất khoang | Giữ L3, tắt L2 và chọn góc **Khoang lái** |

**Muốn chọn vật nằm sau lớp vỏ?** Tắt hẳn L2 hoặc tìm vật trong cây. Khi vỏ còn hơi trong suốt, con trỏ vẫn có thể chạm vỏ trước.

Tên nhóm có thể lặp ở hai bên hoặc các lớp. Hãy đọc thêm mã dưới tên. Ví dụ `wing.right.outer.l2` nghĩa là cánh → bên phải → đoạn ngoài → lớp vỏ. Bạn có thể dán cả mã này vào ô tìm kiếm.

| Mục hoặc nút | Ý nghĩa |
|---|---|
| **Nút rig** | Điểm hoặc nhóm cha điều khiển chuyển động của các chi tiết gắn vào nó |
| **Số mesh** | Số mảnh hình học tạo nên nhóm. Một nhóm có thể chứa nhiều mảnh |
| **Cận cảnh** | Đưa vùng đang chọn vào giữa khung hình |
| **Cô lập** / **Thoát cô lập** | Xem riêng nhóm rồi trở về các nhóm đang bật |
| **Ẩn** / **Hiện** | Tạm giấu hoặc hiện lại nhóm đang chọn |
| **Hiện lại các bộ phận** | Bỏ ẩn và cô lập, giữ nguyên các lớp đã tắt hoặc giảm độ đục |
| **×** cạnh **Chi tiết bộ phận** | Bỏ chọn và bỏ màu tô sáng |

Ở trạng thái ban đầu, ứng dụng gom 882 mảnh hình học thành 251 nhóm. Ví dụ, nhấp vào một chi tiết trong khoang có thể làm sáng nhiều chi tiết cùng nhóm.

<a name="do"></a>

## 5. Đọc số đo

**Chọn cách đo theo câu hỏi của bạn.** Muốn biết nhóm chiếm bao nhiêu không gian, dùng **Vẽ hộp**. Muốn biết khoảng cách thẳng giữa hai vị trí cụ thể, dùng **Đo 2 điểm**.

### Đọc hộp bao

Sau [bài thử cánh phải](#thu-nhanh), ở tư thế **Đứng · mở cánh** và độ tách 0%, nhóm `wing.right.outer.l2` có các số sau. Giao diện dùng dấu chấm thập phân.

| Trục | Kích thước hiển thị | Cách hiểu |
|---|---:|---|
| X | 2.689 m | Khoảng trải theo chiều trái–phải |
| Y | 0.853 m | Khoảng trải theo chiều thấp–cao |
| Z | 1.563 m | Khoảng trải theo chiều sau–trước |

Hãy hình dung một chiếc hộp vừa khít nhóm cánh, với các cạnh luôn song song với ba trục của cảnh. Khi bạn xoay camera, số đo giữ nguyên. Khi bạn gập cánh, kích thước hộp có thể đổi dù từng tấm vỏ vẫn giữ hình dáng. Nếu đang bật mặt cắt, hộp vẫn tính cả phần đã cắt khỏi tầm nhìn.

**Tọa độ khớp** cho biết vị trí điểm điều khiển của nhóm. Ba số này có thể âm. Chúng khác với ba kích thước hộp bao ở trên.

### Đo khoảng cách giữa hai điểm

1. Đưa phần cần đo vào **Cận cảnh**. Nếu đang tách các cụm, nhấn **Lắp lại** để đo ở trạng thái đã lắp.
2. Bật **Đo 2 điểm**. Khi thấy **Chọn điểm A**, nhấp lên một bề mặt. Đợi dòng hướng dẫn đổi sang **Chọn điểm B**.
3. Nhấp vào vị trí thứ hai. Hai dấu và một đoạn thẳng nối chúng sẽ xuất hiện. Đọc khoảng cách ở bảng **Đo 2 điểm**.
4. Nếu muốn giữ kết quả, mở **Học & ghi chú** rồi nhấn **Xuất báo cáo JSON** ngay khi hai điểm còn hiện. Tránh bấm **Xem** hoặc chuyển bài trước khi xuất.
5. Nhấn **Xóa đo** để bắt đầu lại hoặc **Chọn** để quay về chọn bộ phận. Chạm điểm thứ ba cũng bắt đầu một phép đo mới.

**Đọc ΔXYZ.** Ba số là độ thay đổi từ A đến B theo từng trục. Ví dụ minh họa, nếu B lệch sang phải 3 m, cao hơn 4 m và không đổi theo Z, bạn sẽ thấy ΔXYZ bằng `3 / 4 / 0` và khoảng cách thẳng là 5 m. Dấu âm chỉ hướng ngược lại. Thước không đo dọc theo đường cong của bề mặt.

Các điểm đi theo bộ phận khi bạn đổi tư thế. Nếu một điểm bị ẩn, bị mặt cắt loại đi hoặc bị tháo khỏi mô hình, ứng dụng xóa phép đo. Các số liệu mô tả hình học của mô hình hư cấu, không dùng để suy ra dung sai hay kích thước chế tạo.

<a name="mat-cat"></a>

## 6. Nhìn bên trong và lưu mặt cắt

1. Nhấn **Đặt lại**, đợi mô hình đứng yên rồi chọn **Mặt cắt**.
2. Chọn **X** để chia trái/phải, **Y** để chia trên/dưới hoặc **Z** để chia trước/sau.
3. Kéo thanh trượt và đọc dòng **Giữ…**. Ví dụ, `Giữ X ≤ 0.000 m` nghĩa là bạn đang thấy phía X âm đến mặt phẳng giữa. Nhấn **Đảo phía** để giữ phía X dương.
4. Để lưu, giữ mặt cắt đang bật, mở **Học & ghi chú** → **Mặt cắt đã lưu** → **Lưu mới**. Mục mới hiển thị trục, chiều và vị trí.
5. Nhấn **Tắt** trong bảng **Mặt cắt** để hiện lại toàn bộ phần đang bật. Khi muốn xem lại, vào **Học & ghi chú**, chọn mặt cắt trong danh sách và nhấn **Áp dụng**.

**Ví dụ.** Muốn so sánh hai nửa khoang lái, chọn tư thế quỳ và góc khoang lái trước. Đợi mô hình đứng yên rồi cắt theo X gần 0 m. Bấm **Đảo phía** để so sánh.

Ứng dụng chỉ dùng một mặt phẳng tại một thời điểm. Mép cắt để hở nên bạn có thể thấy khoảng trống. Mặt cắt đã lưu chỉ ghi vị trí và hướng cắt trong cảnh. Khi chuyển tư thế, ứng dụng có thể đưa thanh trượt về giữa. Hãy chọn lại tư thế cũ rồi **Áp dụng** mặt cắt đã lưu.

<a name="thao-lap"></a>

## 7. Tách cụm và xem lắp ráp

Mở **Tháo lắp** ở hàng nút dưới mô hình. Hai thanh trượt có chức năng khác nhau.

| Thanh trượt | Cách thử | Điều bạn sẽ thấy |
|---|---|---|
| **Độ tách** | Chọn **Cánh**, kéo từ 0% đến 50% rồi 100% | Vỏ và các chi tiết cánh tách dần khỏi khung. L0 đứng yên làm mốc |
| **Lắp ráp theo lớp** | Bấm **Phát** hoặc kéo thanh dưới đến khoảng 60% | Camera chuyển đến khoang lái. Nội thất đang trượt vào, vỏ ngoài chưa khép lại |

Một lượt phát kéo dài khoảng 12 giây. Bấm **Tạm dừng** để xem kỹ hoặc kéo thanh tiến độ để tua lại.

| Tiến độ | Phần xuất hiện |
|---|---|
| 0–22% | L0 · Khung xương |
| 22–48% | L1 · Máy móc |
| 48–72% | L3 · Buồng lái |
| 72–94% | L2 · Vỏ giáp |
| 94–100% | Mô hình đã lắp xong |

**Lắp lại** đưa độ tách về 0. Nếu bạn đã tách thủ công, việc đóng bảng có thể giữ nguyên độ tách. Khi đang phát, việc chỉnh lớp, đổi góc nhìn hay sửa khớp có thể dừng trình tự. Nhấn **Đặt lại** nếu cần trở về toàn bộ mô hình.

Các hướng tách giúp quan sát cấu tạo. Một số chi tiết có thể đi xuyên nhau. Trình tự này chỉ minh họa cách các nhóm hình học ghép lại.

<a name="hoc"></a>

## 8. Học theo chủ đề và ghi chú

Nhấn **Học & ghi chú** ở đầu trang. Chọn một chủ đề để ứng dụng đưa bạn đến đúng vị trí. Bấm **Xem** nếu muốn mở chủ đề đang chọn hoặc trở về góc nhìn ban đầu của bài. Dùng **← Trước** và **Tiếp →** để chuyển bài.

| Chủ đề | Bài quan sát ngắn |
|---|---|
| **Khung chịu lực** | Lần theo các thanh từ hông lên ngực. Tìm vị trí hai gốc cánh nối với thân |
| **Khớp cánh** | Nhìn điểm nối sáng ở khuỷu cánh phải. Chuyển sang tư thế gập cánh rồi nhấn **Xem** để so sánh |
| **Cơ cấu chân** | Quan sát các thanh ở cổ chân. Thử chỉnh góc cổ chân ở mục 9 |
| **Khoang lái** | Quan sát ghế và bảng điều khiển khi nắp mở. Tắt L2 để nhìn xuyên vỏ |

**Ghi chú cho đúng bộ phận**

1. Chọn một nhóm trên mô hình hoặc trong cây. Mở **Học & ghi chú**. Bạn có thể ghi chú ngay mà không cần mở bài học.
2. Kiểm tra mã bên dưới **Ghi chú bộ phận**. Nếu hiện `wing.right.outer.l2`, ghi chú sẽ gắn với vỏ cánh ngoài bên phải.
3. Gõ nội dung, chẳng hạn “So sánh vị trí tấm vỏ này khi gập cánh”. Ứng dụng tự lưu khi nhập, tối đa 2.000 ký tự cho mỗi mã.
4. Chọn nhóm khác rồi chọn lại đúng mã để đọc ghi chú. Nút **Xóa** cạnh tiêu đề ghi chú chỉ xóa ghi chú của nhóm đang chọn.

Mở lại hoặc đổi chủ đề sẽ đặt lại góc nhìn, tư thế, lớp và phần được chọn, đồng thời bỏ phép đo và mặt cắt đang dùng. Trước khi chuyển bài, lưu mặt cắt hoặc xuất báo cáo nếu muốn giữ kết quả.

<a name="dong-tac"></a>

## 9. Chỉnh khớp và tạo động tác

Trên máy tính, cuộn xuống cột phải và mở **Điều khiển mô hình**. Trên màn hình nhỏ, chọn thẻ **Điều khiển**.

### Thử gập một cổ chân

1. Chọn tư thế **Đứng · mở cánh**, đợi mô hình đứng yên rồi chọn góc **Khớp cổ chân**.
2. Mở **Chỉnh khớp**. Gõ `co chan` trong ô **Tìm khớp** ở bảng này. Ô tìm kiếm trong cây **Bộ phận** chỉ dùng để chọn chi tiết.
3. Đặt **Bên chỉnh** thành **Phải**. Kéo nhẹ thanh **Gập cổ chân** và quan sát phần bàn chân. Các góc trên thanh trượt hiển thị theo độ (°).
4. Bấm **Khôi phục các góc đang hiện** để trả các thanh đang lọc về mặc định của tư thế. Khi không tìm kiếm, nút mang tên **Khôi phục góc của bộ phận**.

Trong **Cánh và đuôi**, bạn có thể thay đổi độ xòe đuôi, góc thân–đuôi, góc vector cả cánh và độ xòe lông cánh. **Hiệu ứng phản lực** điều khiển phần hình ảnh. Những thanh này phục vụ quan sát chuyển động của mô hình.

### Tạo động tác đầu tiên — từ mở khoang đến đứng thẳng

Một **mốc** là trạng thái của mô hình bạn muốn giữ lại. Khi phát, ứng dụng tạo chuyển động nối các mốc. Nếu danh sách đã có mốc quan trọng, hãy nhấn **Xuất tệp** để sao lưu trước khi chỉnh sửa. Ví dụ dưới đây giả sử danh sách đang trống.

1. Mở **Tạo động tác**. Chọn tư thế **Quỳ · mở khoang lái** và đợi mô hình dừng hẳn.
2. Nhập **Tên mốc** là `Mở khoang` rồi nhấn **Thêm mốc**.
3. Chọn **Đứng · mở cánh**, đợi mô hình đứng yên. Đặt tên `Đứng`, nhập `2` ở **Thời gian (giây)** rồi nhấn **Thêm mốc**.
4. Nhấn **Phát động tác**. Mô hình bắt đầu ở mốc mở khoang và chuyển tới mốc đứng trong 2 giây. Bật **Lặp** nếu muốn phát liên tục. Nhấn **Dừng** để kết thúc.
5. Nhấn **Xuất tệp** để tải `vulture-dong-tac.json`. Sau này dùng **Nạp tệp** trong cùng bảng để mở lại.

Thời gian của mỗi mốc là thời gian chuyển **đến** mốc đó, từ 0,2 đến 20 giây. Nếu muốn sửa, chọn mốc trong danh sách, thay đổi tư thế hoặc góc khớp rồi bấm **Cập nhật mốc**. Dùng **↑ Mốc** và **↓ Mốc** để đổi thứ tự. **Xóa mốc** bỏ mốc đang chọn.

> **Trước khi nạp tệp**, hãy xuất danh sách hiện tại nếu cần giữ lại. Nạp thành công sẽ thay toàn bộ danh sách mốc đang có. Tệp động tác lưu các trạng thái chuyển động, không chứa video của màn hình.

<a name="luu"></a>

## 10. Lưu kết quả và mở lại đúng tệp

Hai nút xuất tạo ra hai loại tệp JSON. Hãy chọn theo việc bạn muốn làm sau đó.

| Mục đích | Đường dẫn thao tác | Tệp nhận được | Cách dùng lại |
|---|---|---|---|
| Giữ ghi chú, thông tin bộ phận, phép đo, mặt cắt và kết quả đo FPS gần nhất | **Học & ghi chú → Xuất báo cáo JSON** | `vulture-explorer.json` | Mở bằng trình soạn thảo văn bản để đọc, tìm kiếm và đối chiếu. Explorer chưa có chức năng nhập lại báo cáo |
| Phát lại chuyển động đã tạo | **Điều khiển mô hình → Tạo động tác → Xuất tệp** | `vulture-dong-tac.json` | Mở **Tạo động tác → Nạp tệp** và chọn đúng tệp này |

**Cách đọc nhanh báo cáo.** Mở `vulture-explorer.json` bằng Notepad hoặc trình soạn thảo bạn quen dùng. Nhấn **Ctrl+F** và tìm một trong các từ sau.

| Từ khóa | Nội dung |
|---|---|
| `notes` | Ghi chú theo từng mã bộ phận |
| `selection` | Nhóm đang chọn. `size` là ba kích thước X, Y, Z tính bằng mét |
| `measurement` | Hai điểm, mã nhóm tương ứng và `distance` nếu đã đo đủ A và B |
| `pose`, `layers`, `display` | Tư thế, lớp đang bật và trạng thái tách khi xuất |
| `section`, `sections` | Mặt cắt đang dùng và danh sách mặt cắt đã lưu |
| `lastBenchmark` | Lần đo FPS gần nhất trong phiên nếu đã chạy |

Báo cáo ghi lại trạng thái tại lúc xuất. **Muốn so sánh hai phép đo, hãy xuất sau mỗi lần đo** và đổi tên tệp, chẳng hạn `canh-mo.json` và `canh-gap.json`. Giá trị `null` ở mục đo thường có nghĩa là lúc xuất chưa có điểm đo hoặc phép đo đã được xóa.

Ghi chú, mặt cắt và các mốc tự lưu trong trình duyệt khi trình duyệt cho phép. Đổi máy, đổi trình duyệt, chuyển giữa tệp HTML và localhost, đổi đường dẫn hoặc xóa dữ liệu trình duyệt có thể khiến dữ liệu cũ không hiện. Trước khi chuyển máy, xuất cả hai loại tệp nếu cần. Xem lại ghi chú và thông tin trình duyệt trong báo cáo trước khi chia sẻ.

<a name="fps"></a>

## 11. Kiểm tra độ mượt trên máy của bạn

FPS là số khung hình hiển thị trong một giây. Khi so sánh hai lần đo, hãy giữ cùng tư thế, góc nhìn và kích thước cửa sổ.

1. Nhấn **Đặt lại** và đợi mô hình đứng yên. Giữ cửa sổ ứng dụng ở phía trước.
2. Cuộn xuống cuối cột phải, hoặc cuối thẻ **Chi tiết** trên điện thoại. Bấm **Đo FPS trong 5 giây**.
3. Đợi nút hoạt động lại. Đọc FPS, số lệnh vẽ và kích thước vùng vẽ phía dưới nút.
4. Muốn giữ số liệu, chọn **Học & ghi chú → Xuất báo cáo JSON** trước khi đóng trang. Nếu đo nhiều lần, xuất sau mỗi lượt.

Phép đo này yêu cầu ứng dụng vẽ liên tục. Khi bạn chỉ đọc thông tin và mô hình đứng yên, Explorer có thể chủ động giảm số lần vẽ. Kết quả trên máy của bạn có thể khác [kết quả kiểm thử trong môi trường phát triển](E4_E6_RELEASE.md).

<a name="go-roi"></a>

## 12. Gỡ rối nhanh

| Hiện tượng | Cách xử lý |
|---|---|
| GitHub chỉ hiện mã hoặc báo tệp lớn | Tải **Download raw file** của `vulture-explorer.html` rồi mở tệp đã tải bằng trình duyệt |
| Trang trắng hoặc báo không mở được Explorer | Kiểm tra đúng tệp HTML, thử Chrome hoặc Edge có WebGL 2. Nếu mở `index.html` trực tiếp, dùng [cách chạy qua localhost](#mo) |
| Mô hình biến mất hoặc chỉ còn một phần | Nhấn **↺** cạnh góc nhìn. Nếu vẫn thiếu, tắt **Mặt cắt**, thoát cô lập, bật lại các lớp hoặc nhấn **Đặt lại** |
| Một dòng trong cây bị mờ, không chọn được | Nhấn **Hiện lại các bộ phận**, bật lớp tương ứng và tăng độ đục lên trên 0% |
| Nhấp vào mô hình chỉ thấy chấm đo | Bạn đang ở **Đo 2 điểm**. Xuất kết quả nếu cần, rồi nhấn **Chọn** |
| Không lưu được mặt cắt | Bật **Mặt cắt** trước, sau đó mở **Học** và nhấn **Lưu mới** |
| Ghi chú trống | Kiểm tra đúng mã nhóm, đúng lớp, trình duyệt và tệp đã dùng. Nếu chưa chọn bộ phận, ô ghi chú sẽ bị khóa |
| **Phát động tác** bị mờ | Kiểm tra danh sách có ít nhất hai mốc và không có lượt phát đang chạy |
| **Nạp tệp** báo dữ liệu không hợp lệ | Chọn tệp động tác `vulture-dong-tac.json`. Báo cáo `vulture-explorer.json` chỉ dùng để đọc |
| Kéo mô hình bị giật | Thử tắt **Hiệu ứng phản lực**, ẩn bớt lớp, thu nhỏ cửa sổ và đo lại FPS |

[Quay về mục lục](#muc-luc) · [README của nhánh](EXPLORER_README.md) · [Chi tiết cách đo](E2_E3_EXPLORER.md) · [Giới hạn và kiểm thử](E4_E6_RELEASE.md)
