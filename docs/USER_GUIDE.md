# Vulture Suite · Hướng dẫn sử dụng và thực hành

Bạn muốn biết nắp khoang rộng bao nhiêu, thử làm nó rộng thêm 20% rồi xem nó trên mô hình đang bay? [Bài 1](#bai-1) dẫn bạn đi hết vòng này, từ lần chọn đầu tiên đến lúc mở lại dự án. Bạn chỉ cần biết dùng trình duyệt.

<a name="muc-luc"></a>

## Chọn việc bạn muốn làm

| Tôi muốn… | Đi đến |
|---|---|
| Mở Suite lần đầu, tìm các nút | [1. Khởi động](#mo) · [2. Thanh chung và cách chuyển chế độ](#thanh-chung) |
| Đo, đổi màu, chỉnh kích thước và bay thử | [3. Bài 1 · Nắp khoang màu xanh](#bai-1) |
| Tìm bộ phận, nhìn xuyên vỏ, đo, tháo lắp, ghi chú hoặc tạo động tác | [4. Explore · 3D Model Explorer](#explore) |
| Sửa chi tiết, kiểm tra lắp khít, quét chuyển động, so sánh A/B | [5. Design · Mechanical Design Studio](#design) |
| Tập lái, đổi camera, xem nhật ký và phát lại | [6. Simulate · Flight Simulator](#simulate) |
| Hiểu vì sao hai phép đo khác nhau | [7. Bài 2 · Nắp và bệ cửa](#bai-2) |
| Tự bay qua bốn cổng với mẫu của mình | [8. Bài 3 · Nhận biết hai bên và bay về sân](#bai-3) |
| Lưu để mai làm tiếp, mở tệp cũ hoặc xuất mô hình | [9. Dự án và các loại tệp](#du-an) |
| Gỡ lỗi, tìm hướng dẫn chuyên sâu | [10. Xử lý sự cố](#go-roi) · [Tài liệu liên quan](#doc-them) |

> **Ba thao tác đáng nhớ**
>
> Muốn đo thay đổi, nhấn **Áp dụng** trong Design. Muốn bay với thay đổi ấy, chọn **Chuyến mới** trong Simulate. Muốn giữ công việc sau khi đóng tab, chọn **Dự án → Lưu dự án** ở góc trên cùng của Suite.

<a name="mo"></a>

## 1. Khởi động trên máy tính

1. Mở [nhánh integration/vulture-suite](https://github.com/haiaquamarine/Virtual_vultureMan/tree/integration/vulture-suite). Chọn **Code → Download ZIP** rồi giải nén để có cả hướng dẫn và ảnh. Nếu đã có mã nguồn, kiểm tra đúng nhánh. Gói Suite đã đóng sẵn cũng chạy được, nhưng tài liệu trong gói theo thời điểm đóng gói.
2. Mở thư mục chứa cùng lúc `apps`, `shared` và `Vulture_MkII_Jet_Variant`. Trên Windows, bấm vào thanh địa chỉ của File Explorer, gõ `cmd` rồi nhấn Enter.
3. Chạy **một** trong các lệnh dưới đây. Máy cần có Python 3.

   **Windows**

   ```powershell
   py -m http.server 8000 --bind 127.0.0.1
   ```

   **macOS hoặc Linux**

   ```bash
   python3 -m http.server 8000 --bind 127.0.0.1
   ```

4. Giữ cửa sổ lệnh mở. Dùng trình duyệt hỗ trợ WebGL 2 để vào <http://127.0.0.1:8000/apps/suite/>. Chờ mô hình xuất hiện. Bạn sẽ thấy ba nút **Explore**, **Design**, **Simulate** trên cùng.
5. Làm việc trong **một tab** để ba chế độ dùng chung dự án. Khi xong, lưu dự án, đóng tab và nhấn **Ctrl+C** trong cửa sổ lệnh để dừng máy chủ.

Có thể dùng `python` thay `py` hoặc `python3` nếu lệnh đó chạy Python 3. Sau khi tải đủ tệp, bạn có thể ngắt Internet và giữ máy chủ cục bộ chạy. Mở trực tiếp `index.html` bằng cách nhấp đúp có thể khiến trình duyệt chặn các mô-đun.

**Trên màn hình nhỏ**, cuộn trong từng bảng để thấy những nút bên dưới. Explore có các thẻ **Bộ phận**, **Chi tiết**, **Điều khiển**. Simulate có **Cần lái**. Địa chỉ `127.0.0.1` chỉ tới chính máy đang mở trình duyệt. Điện thoại dùng địa chỉ này sẽ tìm máy chủ trên điện thoại.

<a name="thanh-chung"></a>

## 2. Thanh chung và cách chuyển chế độ

### 2.1. Hai hàng điều khiển ở đầu trang

Hàng trên cùng dùng để trở về một chế độ hoặc quản lý toàn bộ công việc. Các liên kết dưới đây mở thẳng chế độ khi máy chủ đã chạy. Trong lúc làm bài, hãy dùng nút trong tab hiện tại để giữ phiên.

| Nút | Phím | Khi nào dùng |
|---|---|---|
| [Explore](http://127.0.0.1:8000/apps/suite/#explore) | Alt + 1 | Trở lại mô hình để tìm nhóm, quan sát hoặc đọc số đo |
| [Design](http://127.0.0.1:8000/apps/suite/#design) | Alt + 2 | Trở về bàn chỉnh sửa, kể cả khi còn bản nháp hợp lệ |
| [Simulate](http://127.0.0.1:8000/apps/suite/#simulate) | Alt + 3 | Mở sân tập hoặc trở lại chuyến bay, bản phát lại đang tạm dừng |
| **Dự án** | Alt + P | Lưu, mở, tạo mới, phát bản ghi đã lưu hoặc xem **Phím tắt và cách dùng** |

Hàng kế tiếp cho biết phiên bản đang xem và có các nút thay đổi theo chế độ. **Khi muốn mang đúng chi tiết sang nơi khác, hãy dùng hàng này.**

| Đang ở | Bấm | Kết quả |
|---|---|---|
| Explore | **Mở trong Design** | Nếu bấm trực tiếp bề mặt, Suite ưu tiên chi tiết vừa chạm. Nếu chọn nhóm trong cây, có thể cần chọn một chi tiết trong danh sách |
| Design | **Đo trong Explore** | Chọn nhóm chứa chi tiết, mở thông tin, bỏ cô lập và ẩn, hiện đủ bốn lớp, tắt mặt cắt hiện hành. Kích thước phản ánh bản đã áp dụng |
| Simulate | **Về Design** | Tạm dừng phiên bay, quay lại thiết kế đang làm |
| Simulate | **Chuyến mới** | Chọn **Dùng bản gốc** hoặc **Dùng bản đã áp dụng** khi đã có phiên bản. Xác nhận sẽ thay phiên và bản ghi cũ |

**Bàn phím.** Dùng Tab hoặc Shift+Tab để di chuyển, Enter để bấm. Khi đang ở dãy chế độ, dùng ← / → rồi Enter. Esc đóng hộp thoại. Thoát ô nhập, danh sách hoặc hộp thoại trước khi dùng phím tắt. Nếu trình duyệt giữ tổ hợp phím, dùng nút tương ứng.

### 2.2. Nhìn nhãn để biết mình đang xem bản nào

| Bạn thấy | Ý nghĩa | Cách kiểm tra |
|---|---|---|
| **Bản gốc** | Dự án mới, chưa xác nhận thay đổi thiết kế | Dùng làm mốc đo ban đầu |
| **Có bản nháp** | Design đang thử giá trị mới | Chuyển sang Explore sẽ vẫn thấy số đo đã xác nhận trước đó |
| **Cần sửa** | Có giá trị chưa hợp lệ | Sửa ô được báo hoặc **Bỏ xem trước** trước khi chuyển |
| **Bản 1** | Lần thay đổi thiết kế đầu tiên đã được xác nhận | **Đo trong Explore** để kiểm tra |
| **Bay · Bản 1 / Mới 2** | Chuyến hiện tại dùng bản 1, Design đã tới bản 2 | **Tiếp tục** để giữ chuyến cũ, hoặc lưu rồi tạo **Chuyến mới** để chọn bản 2 |

Số bản theo thứ tự thay đổi. **Hoàn tác** và **Làm lại** cũng tạo số mới. Ví dụ, bản 2 có thể giống hệt hình dạng gốc. Ghim A trong Design chỉ đặt mốc so sánh. Lưu tệp tạo bản sao trên máy. Xem [mục 9](#du-an) để chọn loại tệp phù hợp.

<a name="bai-1"></a>

## 3. Bài 1 · Nắp khoang màu xanh

**Mục tiêu** là làm rộng nắp, nhìn thấy kết quả khi bay và chứng minh rằng chuyến cũ vẫn giữ mẫu đã chọn sau khi bạn hoàn tác. Bắt đầu từ dự án trống. Nếu đang làm dở, [lưu trước](#du-an) rồi chọn **Dự án → Tạo mới → Thay dự án**.

### A. Explore · Tìm và đo nắp gốc

1. Chọn **Đặt lại** trong Explore. Đợi tư thế **Đứng · mở cánh** đứng yên.
2. Dán `cockpit.hatch.l2` vào ô tìm trong **Bộ phận**. Bấm dòng **Nắp khoang · vỏ** rồi **Cận cảnh**.
3. Nhìn bảng **Chi tiết bộ phận → Hộp bao toàn nhóm** bên phải. Đọc ô **X (m)**. Bạn sẽ thấy `1.200`, tức 1 mét 20 cm.
4. Mở **Học & ghi chú**, kiểm tra đúng mã nhóm rồi gõ “Nắp gốc · X = 1,200 m”. Đóng bảng bằng **×**.

![Explore chọn nhóm nắp khoang, bên phải hiển thị X bằng 1.200 m](assets/suite/explore.jpg)

*Nhóm đang chọn sáng màu cam. Muốn biết kích thước, hãy đọc ô X ở bên phải. Đừng ước lượng theo kích thước trên màn hình vì Cận cảnh tự điều chỉnh độ phóng.*

### B. Design · Thử thay đổi và phân biệt bản nháp

1. Bấm **Mở trong Design** ở hàng thứ hai. Chọn **Nắp khoang lái** trong danh sách. Xác nhận mã `cockpit.hatch.l2.breastplate` dưới **Chi tiết đang chọn**.
2. Chọn **Cận cảnh**. Trong **Tham số**, nhập `1.2` ở **Tỉ lệ rộng X**. Giữ ba giá trị dịch và góc ở `0`. Bấm **Màu vỏ** và chọn xanh ngọc, chẳng hạn `#209fa1` (RGB 32, 159, 161).
3. Kiểm tra bảng **Thay đổi** có hai dòng. Nếu muốn thử cơ chế bản nháp, bấm **Explore** ở hàng trên cùng. X vẫn là `1.200`. Bấm **Design** để quay lại, ô tỉ lệ vẫn là `1.2`.
4. Cuộn xuống cuối bảng **Tham số** và bấm **Áp dụng** một lần. Nhãn trên thanh Suite đổi thành **Bản 1**.

![Design đang xem trước tỉ lệ 1.2 và màu xanh ngọc trên nắp khoang](assets/suite/preview.jpg)

*Ảnh chụp trước bước 4. Nhãn “Có bản nháp” ở góc trên trái cho biết thay đổi còn chờ xác nhận.*

### C. Explore · Đọc lại số đo

Bấm **Đo trong Explore**. Nếu cần, chọn **Cận cảnh**. Kiểm tra lại mã nhóm và ô X. Mở **Học & ghi chú** để đọc dòng đã ghi ở bước A rồi đóng bảng.

![Nhóm nắp khoang sau khi áp dụng, X tăng lên 1.440 m ở Bản 1](assets/suite/measure.jpg)

**Tự kiểm tra.** Với nhóm này ở tư thế trên, `1,200 m × 1,2 = 1,440 m`. Phần tăng là `0,240 m`, tức **24 cm**. Giá trị `1.2` bạn nhập là hệ số nhân. Lớp tô sáng khi chọn có thể che màu vỏ.

### D. Simulate · Bay với bản 1

1. Chọn **Simulate**. Đọc nhãn **Bay**. Chuyến đầu của dự án trống dùng bản gốc, kể cả khi bạn vừa chỉnh trong Design.
2. Chọn **Chuyến mới → Dùng bản đã áp dụng · 1**. Kiểm tra **Bay · Bản 1** và nhìn nắp xanh ở phía trước trong góc **Xoay tự do**.
3. Chuyển camera sang **Bám đuôi**, bấm vào cảnh, giữ **↑** đến khi Y tăng rồi thả. Nhấn **W** một lát để tiến. Bấm **Tạm dừng** và ghi lại **Tick**.

![Simulate dùng Bản 1 với nắp xanh, thanh trên có Về Design và Chuyến mới](assets/suite/simulate.jpg)

*Để xem màu ở phía trước, dùng Xoay tự do. Để lái theo hướng thân, dùng Bám đuôi.*

### E. Hoàn tác thiết kế khi chuyến bay vẫn đang dở

1. Bấm **Về Design → Hoàn tác**. Bấm **Đo trong Explore**. X trở về `1.200`, nhãn dự án là **Bản 2**.
2. Bấm **Simulate**. Đọc **Bay · Bản 1 / Mới 2**. Phiên bay đang tạm dừng ở Tick cũ. Nếu muốn xem lại nắp xanh, xoay camera về phía trước.
3. Bấm **Tiếp tục**, thả các phím di chuyển rồi bấm **L** để đáp. Chờ Y về 0.
4. Mở **Dự án** ở trên cùng → **Lưu dự án**. Giữ tệp `Vulture-2.vulture.json`. Thử **Mở / nhập JSON**, chọn tệp đó và xác nhận **Thay dự án**. Bản ghi mở ở trạng thái tạm dừng. Chọn **Dự án → Phát bản ghi đã lưu** để xem từ đầu.
5. Trở về Explore, chọn lại nhóm nắp nếu cần và mở **Học & ghi chú**. Dòng ghi chú vẫn còn. X của thiết kế hiện tại là `1.200`, trong khi bản ghi vẫn dùng nắp rộng.

> **Muốn giữ nắp rộng để sửa tiếp?** Trước khi nạp lại tệp ở bước 4, quay về Design và bấm **Làm lại**. Khi đó thiết kế sẽ là **Bản 3**. Lưu thêm một tệp riêng. Lịch sử hoàn tác chỉ còn trong phiên đang mở.

[↑ Mục lục](#muc-luc)

<a name="explore"></a>

## 4. Explore · Quan sát, đo và ghi chú

### 4.1. Chọn góc, tư thế và bộ phận

- **Xoay, phóng, dịch.** Kéo chuột trái hoặc một ngón để xoay. Lăn chuột hoặc chụm, mở hai ngón để thu phóng. Kéo chuột phải, kéo hai ngón cùng hướng hoặc bật **Dịch khung** rồi kéo trái để di chuyển khung hình. Bấm **Dịch khung** lần nữa để trở về xoay.
- **Góc nhìn** ở bên trái có 11 lựa chọn. Thử **Góc tổng thể**, **Khoang lái**, **Khuỷu cánh**. Nút **↺** căn lại góc hiện tại.
- **Tư thế** ở bên phải có 8 lựa chọn. Đợi mô hình đứng yên trước khi đo. Thử **Quỳ · mở khoang lái**, chọn góc **Khoang lái** rồi bật **Hiện người cao 1,75 m** trong **Điều khiển mô hình** để hình dung tỉ lệ.
- **Chọn** rồi nhấp nhanh một bề mặt, hoặc tìm theo tên hay mã trong **Bộ phận**. Ví dụ `wing.right.outer.l2` chỉ lớp vỏ đoạn ngoài cánh phải. Bấm **×** ở **Chi tiết bộ phận** để bỏ chọn.
- **Cận cảnh** đưa nhóm vào giữa hình. **Cô lập** chỉ giữ nhóm đang quan sát. **Thoát cô lập** trở về các nhóm đang bật. **Ẩn / Hiện** thay đổi riêng nhóm đã chọn. **Hiện lại các bộ phận** bỏ ẩn và cô lập, vẫn giữ thiết lập từng lớp.
- **Đặt lại** đưa mô hình về đứng mở cánh, hiện cả bốn lớp, bỏ chọn, bỏ phép đo và mặt cắt đang dùng. Ghi chú và mặt cắt đã lưu vẫn còn. Muốn khôi phục kích thước đã chỉnh, dùng Design.

**Vì sao chọn một tấm mà nhiều mảnh cùng sáng?** Một *mesh* là một mảnh hình học 3D. Explore gom 882 mảnh thành 251 nhóm để dễ tìm. Design chia cùng mô hình thành 451 nhóm chi tiết hơn. Chẳng hạn, nhóm nắp trong bài 1 có 8 mảnh, tấm có thể sửa trong Design chỉ là một trong số đó.

### 4.2. Bốn lớp cấu tạo

| Lớp | Nội dung | Thử ngay |
|---|---|---|
| **L0** | Khung xương | Chỉ bật L0 để theo dõi đường nối từ thân ra cánh |
| **L1** | Máy móc | Bật thêm L1 và chọn góc **Khớp cổ chân** |
| **L2** | Vỏ giáp | Giảm độ đục xuống 30% để nhìn các cụm bên dưới |
| **L3** | Buồng lái | Giữ L3, tắt L2, chọn góc **Khoang lái** để tìm ghế |

Mỗi lớp có ô bật và thanh độ đục. Ở 0%, lớp bị ẩn. Nếu bấm xuyên qua vỏ mờ vẫn chọn trúng vỏ, hãy tắt hẳn L2 hoặc chọn bằng cây.

### 4.3. Chọn phép đo phù hợp

| Câu hỏi | Công cụ | Cách đọc |
|---|---|---|
| Cả nhóm rộng, cao, sâu bao nhiêu? | **Chi tiết → Hộp bao toàn nhóm → Vẽ hộp** | X, Y, Z là ba cạnh hộp song song trục thế giới, tính cả phần bị mặt cắt che |
| Điểm điều khiển nhóm nằm ở đâu? | **Tọa độ khớp** | Vị trí X, Y, Z có thể âm. Đây là tọa độ của nút điều khiển chuyển động |
| Hai điểm cụ thể cách nhau bao xa? | **Đo 2 điểm** | Khoảng cách thẳng và độ lệch có dấu ΔX, ΔY, ΔZ từ A đến B |
| Ở thời điểm nào hai bề mặt gần nhau nhất trong một chuỗi tư thế? | [Design → Chuyển động](#chuyen-dong) | Khoảng cách nhỏ nhất giữa hai bề mặt tại từng thời điểm được lấy mẫu |

**Quy ước chung.** +X sang phải của mô hình, +Y lên trên, +Z ra trước. Khi nhìn đối diện, phải của mô hình thường ở trái màn hình. Xoay camera giữ nguyên số đo hộp. Gập cánh có thể làm số đo thay đổi vì hộp vẫn song song với trục thế giới.

**Thử đo cánh.** Chọn **Đặt lại**, tìm `wing.right.outer.l2` và đợi ổn định. Hộp bao có X, Y, Z khoảng `2.689 / 0.853 / 1.563 m`. Bấm **Cận cảnh → Đo 2 điểm**, chạm hai mép cánh theo nhắc nhở A rồi B. Độ dài đoạn xiên có thể khác X của hộp. Điểm thứ ba bắt đầu phép mới. **Xóa đo** xóa cả hai điểm, **Chọn** trở lại chọn nhóm.

Điểm đo đi theo bộ phận khi đổi tư thế. Ẩn hoặc cắt mất điểm có thể xóa phép đo. Muốn giữ số liệu, bấm **Học & ghi chú → Xuất báo cáo JSON** khi hai điểm còn hiện.

### 4.4. Nhìn vào bên trong và tách cụm

1. **Mặt cắt.** Chọn X để chia trái/phải, Y để chia trên/dưới hoặc Z để chia trước/sau. Kéo thanh đến vị trí mong muốn. Dòng `Giữ X ≤ 0.000 m` cho biết đang thấy nửa phía X âm. Bấm **Đảo phía** để xem nửa còn lại.
2. **Giữ lại một mặt cắt.** Khi mặt cắt đang bật, mở **Học & ghi chú → Mặt cắt đã lưu → Lưu mới**. Sau đó có thể **Tắt**, chọn mục đã lưu rồi **Áp dụng** hoặc **Xóa**. Mặt cắt lưu trục, vị trí và phía giữ. Hãy chọn lại tư thế trước khi mở để so cùng góc cắt.
3. **Tháo lắp.** Chọn toàn mô hình, thân, cánh, chân, tay, đầu, khoang lái hoặc đuôi. Kéo **Độ tách** từ 0% lên 50% để xem tương quan các lớp. L0 đứng yên làm mốc.
4. **Lắp ráp theo lớp.** Bấm **Phát**, **Tạm dừng** hoặc kéo tiến độ. Trong khoảng 12 giây, các lớp lần lượt xuất hiện theo thứ tự L0 → L1 → L3 → L2. Dừng gần 60% để xem nội thất trước khi đóng vỏ. Bấm **Lắp lại** trước khi đo ở trạng thái lắp hoàn chỉnh.

Mặt cắt chỉ che hình và có thể để hở mép. Tháo lắp minh họa vị trí tương đối, một số mảnh có thể đi xuyên nhau.

### 4.5. Học, ghi chú, chỉnh khớp và tạo động tác

- **Học & ghi chú** có bốn chủ đề **Khung chịu lực**, **Khớp cánh**, **Cơ cấu chân**, **Khoang lái**. **Trước / Tiếp** đổi chủ đề, **Xem** dựng lại cảnh minh họa. Lưu số đo trước vì đổi bài có thể thay tư thế, lớp, lựa chọn và xóa phép đo tạm.
- **Ghi chú bộ phận** gắn với mã nhóm, tối đa 2.000 ký tự mỗi mã. Chọn lại mã để đọc hoặc **Xóa** ghi chú đó. Trong Suite, nội dung đi theo dự án. Hãy lưu tệp Suite trước khi đóng tab.
- **Điều khiển mô hình → Chỉnh khớp** có ô tìm khớp riêng. Gõ `co chan`, đặt **Bên chỉnh → Phải** và thử **Gập cổ chân**. Thanh ở đây hiển thị độ (°). Dùng **Khôi phục các góc đang hiện** để trả các góc đang lọc về mặc định. **Cánh và đuôi** chỉnh độ xòe và góc. **Hiệu ứng phản lực** thay hình ảnh.
- **Tạo động tác** nối nhiều tư thế thành một đoạn chuyển động. Ở tư thế quỳ, đặt **Tên mốc** là `Mở khoang` rồi **Thêm mốc**. Đổi sang đứng mở cánh, đợi dừng, thêm mốc `Đứng` với thời gian `2` giây. Nhấn **Phát động tác**, tùy chọn **Lặp** rồi **Dừng**. Thời gian chuyển đến mỗi mốc từ 0,2 đến 20 giây.
- Chọn mốc để **Cập nhật mốc**, đổi thứ tự bằng **↑ Mốc / ↓ Mốc** hoặc **Xóa mốc**. **Xuất tệp** trước khi **Nạp tệp** vì danh sách sẽ bị thay thế. Tệp động tác dùng riêng trong Explore. Simulate điều khiển tư thế theo chuyến bay.
- **Đo FPS trong 5 giây** ở cuối bảng Chi tiết đo số khung hình vẽ mỗi giây. Giữ tab ở trước, cùng góc nhìn, tư thế và kích thước cửa sổ để so các lần đo. Báo cáo Explore có kết quả gần nhất.

[↑ Mục lục](#muc-luc)

<a name="design"></a>

## 5. Design · Chỉnh và kiểm tra mô hình

### 5.1. Tìm đúng chi tiết

Kéo trái để xoay, kéo phải để dịch, cuộn để thu phóng. Chạm nhanh một bề mặt hoặc dùng **Chi tiết đang chọn** khi vật bị che. **Cận cảnh** tập trung vào chi tiết hoặc cặp đang kiểm tra. **Toàn cảnh** lấy lại cả mô hình. Bật, tắt L0–L3 ở góc phải. Thử **Đứng mở cánh**, **Đứng gập cánh** và **Quỳ mở khoang** để xem cùng thiết kế ở ba tư thế.

Bảy chi tiết L2 dưới đây có thể sửa. Những chi tiết **Chỉ đọc** vẫn dùng được để kiểm tra lắp khít và đo chuyển động. Nếu hiện lời nhắc, chọn **Xem trong Design** để quan sát hoặc **Hủy** để chọn lại.

| Tìm trong cây Explore | Chọn trong Design | Mã chi tiết Design |
|---|---|---|
| `cockpit.hatch.l2` | Nắp khoang lái | `cockpit.hatch.l2.breastplate` |
| `body.waist.l2` | Nóc khoang lái | `body.waist.l2.cabin-roof` |
| `body.waist.l2` | Bệ cửa | `body.waist.l2.door-sill` |
| `leg.left.knee.l2` | Giáp cẳng chân trái | `leg.left.knee.l2.shin-armor` |
| `leg.right.knee.l2` | Giáp cẳng chân phải | `leg.right.knee.l2.shin-armor` |
| `leg.left.foot.l2` | Vỏ bàn chân trái | `leg.left.foot.l2.foot-shell` |
| `leg.right.foot.l2` | Vỏ bàn chân phải | `leg.right.foot.l2.foot-shell` |

### 5.2. Tham số và lịch sử

| Tham số | Miền nhập | Ví dụ |
|---|---|---|
| **Tỉ lệ rộng X** | `0.8` đến `1.2` | `1.1` tăng 10% theo trục X của chi tiết |
| **Dịch vỏ theo Z** | `-0.1` đến `0.1` m | `0.02` dịch vỏ 2 cm theo +Z của bộ phận cha |
| **Màu vỏ** | Bảng màu, lưu dưới dạng `#RRGGBB` | Chọn hai màu để nhận diện hai bên chân |
| **Dịch bản lề Y** | `-0.06` đến `0.06` m | `0.03` nâng bản lề nắp 3 cm theo +Y của khớp cha |
| **Bù góc mở X** | `-0.3` đến `0.3` rad | `0.1` cộng khoảng 5,73° vào góc khớp nắp |

Hai hàng cuối chỉ có ở nắp khoang. Khi khớp xoay, trục cục bộ của chi tiết cũng xoay. Dấu dương của góc chưa cho biết khoảng cách tới bệ cửa tăng hay giảm. Dùng [bài 2](#bai-2) để kiểm tra. Nếu máy dùng dấu phẩy thập phân, có thể kéo thanh và đối chiếu giá trị bên cạnh.

- **Thay đổi** liệt kê giá trị trước và sau. Có thể thử nhiều chi tiết rồi **Áp dụng** chung một lần. **Bỏ xem trước** bỏ toàn bộ thay đổi đang thử trên các chi tiết.
- **Hoàn tác** (Ctrl+Z) lùi một bước đã áp dụng. **Làm lại** (Ctrl+Shift+Z hoặc Ctrl+Y) tiến một bước. Dùng ngoài ô nhập, trên macOS có thể thay Ctrl bằng Cmd. Trong phiên có tối đa 50 bước. Áp dụng thay đổi mới sau khi lùi sẽ bỏ các bước làm lại cũ.
- **Khôi phục toàn bộ mặc định** đưa cả bảy chi tiết về tham số gốc. Có thể hoàn tác. Mốc A, tư thế, lớp ẩn có điều khiển riêng.
- **Nạp JSON** cho xem trước cấu hình B. **Lưu JSON** chỉ tải tham số đã áp dụng. Nếu còn nháp, hãy áp dụng hoặc bỏ xem trước để mở khóa các nút tệp của Studio.

### 5.3. Lắp khít · Tìm cặp cần xem kỹ

Studio đặt một hộp song song với các trục thế giới quanh từng mảnh. Hộp này gọi là **AABB**. Khi một thanh nằm chéo, hộp chứa cả khoảng trống. Hai hộp có thể chồng nhau dù hai thanh vẫn cách nhau.

1. Chọn một chi tiết rồi mở **Lắp khít**. Chọn **Đang chọn** để thu hẹp danh sách hoặc **Toàn mô hình** để xem mọi cặp.
2. Lọc theo tên, mã hoặc loại. **Ứng viên** là các hộp chồng nhau, **Chạm hộp** là sát biên trong ngưỡng tính toán, **Ngoại lệ** là các cặp đã biết có cấu trúc lồng nhau. Đọc lý do ở dòng tương ứng.
3. Dùng **Trước / Sau** để đổi trang. Bấm một dòng để xem cặp đại diện được đánh dấu xanh ngọc và cam. Mỗi dòng có thể gộp nhiều cặp mảnh giữa hai nhóm.
4. Thử ẩn L2. Bình thường việc ẩn chỉ thay khung nhìn. Đánh dấu **Chỉ kiểm tra lớp đang hiển thị** mới loại lớp ẩn khỏi phép kiểm tra này. Bỏ dấu và bật lại L2 khi xong.

**Thử với hai khối.** Mở [Demo AABB](http://127.0.0.1:8000/apps/mechanical/sandbox.html) ở **tab mới** để giữ phiên Suite. Giữ kích thước B là `2,2,2`, lần lượt đặt **Tâm B** tại `2.5,0,0`, `2,0,0` và `1,0,0`. Hai hộp cách nhau 0,5 m, sau đó vừa chạm rồi chồng lên nhau. Hai trường hợp cuối đều có khoảng cách 0 m, vì vậy cần đọc cả nhãn phân loại.

<a name="chuyen-dong"></a>

### 5.4. Chuyển động · Đo khoảng cách bề mặt

Chọn hai chi tiết khác nhau, một **Chuỗi tư thế** và **Số khoảng mỗi chặng** từ 2 đến 30. Có thể xem hai chặng mở cánh → gập cánh → quỳ, chiều ngược lại, từng chặng riêng hoặc chuyển thẳng từ mở cánh đến quỳ.

Nhấn **Đo khoảng cách bề mặt**. Trên đồ thị, mỗi chấm là một mẫu. Kéo thanh để xem tư thế tại chấm đó. **Δt** là thời gian giữa hai mẫu. **Đến cực tiểu** chọn lần đầu có khoảng cách nhỏ nhất. **Về tư thế đã chọn** trở lại cảnh tĩnh. **Tải số đo** trước khi thay tham số, cặp, tư thế, lớp, chuỗi hay số khoảng vì kết quả có thể bị xóa.

Phép đo xét cả hai nhóm kể cả khi ẩn. Giá trị gần 0 có thể là chạm hoặc giao nhau, không cho biết độ xuyên. Tăng số khoảng giúp xem thêm thời điểm, song vẫn có thể bỏ sót tiếp xúc giữa hai mẫu.

### 5.5. Dự án của Studio · A/B, mặt cắt và xuất kết quả

**B** là cấu hình đang xem, kể cả khi bạn đang thử. **Ghim B làm A** giữ cấu hình ấy làm mốc **A** để bảng so sánh chỉ ra tham số nào đã đổi. **A về bản gốc** thay mốc đối chiếu. Để bay với B, vẫn cần **Áp dụng** rồi chọn **Chuyến mới**.

Trong **Mặt cắt theo trục thế giới**, chọn **Dọc X**, **Ngang Y** hoặc **Dọc Z**, rồi kéo thanh. Ví dụ, chọn **Quỳ mở khoang → Ngang Y** và đặt `Y ≤ 2.25 m` để che phần cao hơn 2,25 m. Mặt cắt này chỉ hiện trong thẻ **Dự án** của Design. Dùng **Tắt mặt cắt** để trở lại bình thường. Dòng L0–L3 cho biết số mảnh và lớp nào đang ẩn. Báo cáo vẫn xét cả lớp ẩn.

**Lưu dự án / Mở dự án** ở đây quản lý A, B và cảnh Studio. Lưu trước khi mở tệp khác vì Studio thay A, B và tùy chọn hiển thị ngay khi tệp hợp lệ. Hoàn tác chỉ theo dõi tham số B. **Báo cáo JSON** ghi so sánh, lắp ráp và lần đo còn hiệu lực. **Xuất GLB** tạo mô hình 3D tĩnh. [Bảng loại tệp](#tep) giải thích cách mở lại từng loại.

[↑ Mục lục](#muc-luc)

<a name="simulate"></a>

## 6. Simulate · Tập lái và phát lại

### 6.1. Đọc màn hình

![Góc Bám đuôi khi tạm dừng, mục tiêu cổng 1 ở trên, hướng và độ cao ở dưới, tọa độ cùng Tick ở bên phải](assets/suite/chase.jpg)

*Trong ảnh, thân quay về 000°, Y là 2,79 m. Cổng 1 cách 22 m theo phương ngang và tâm cổng cao 6 m. Muốn đi qua tâm, hãy bấm Tiếp tục, tăng độ cao rồi mới bay tiến.*

- **Dòng dẫn đường** cho biết cổng kế tiếp, hướng tương đối với thân, khoảng cách ngang và độ cao mục tiêu. Mũi tên ↑ ở dòng này nghĩa là mục tiêu ở phía trước. Phím ↑ trên bàn phím lại dùng để bay lên.
- **Bảng dưới cảnh 3D (HUD)** hiển thị tốc độ tổng theo m/s, góc hướng, trạng thái và độ cao của điểm gốc mô hình so với sân. Khi bay thẳng lên, tốc độ vẫn tăng dù chưa tiến về cổng.
- **X, Y, Z** là vị trí trên sân theo mét. X ngang, Y cao, Z dọc. Ở hướng 000°, tiến làm Z tăng, dịch phải làm X tăng. Ở hướng 090°, tiến làm X tăng.
- **Tick** đếm bước mô phỏng. 60 bước bằng một giây mô phỏng. **FPS** cho biết số khung hình được vẽ mỗi giây. Máy vẽ chậm có thể cần nhiều thời gian thực hơn để hoàn thành một lượt.
- **Đang chạy** nghĩa là đồng hồ tiến kể cả khi đứng yên. **Đang chờ** có thể xuất hiện khi mở hộp thoại hoặc rời cửa sổ. Thả phím và nhấn lại khi quay về. Ở **Tạm dừng**, nhấn **Tiếp tục** khi sẵn sàng.

### 6.2. Bàn phím, nút bấm và trạng thái bay

| Phím mặc định | Tác dụng | Thử quan sát |
|---|---|---|
| ↑ / ↓ | Bay lên / xuống | Giữ ↑ để rời sân. Nhả sớm vì mô hình còn trôi một đoạn |
| W / S | Tiến / lùi theo thân | Cất cánh trước khi di chuyển ngang sân |
| A / D | Dịch trái / phải | Góc hướng giữ nguyên |
| Q / E | Xoay trái / phải | Có thể đổi hướng ngay trên mặt đất |
| L | Hạ cánh tự động | Nhấn một lần trên không. Giữ ↑ để hủy khi chưa chạm đất |
| Phím cách | Tạm dừng / tiếp tục | Bấm vào cảnh trước, hoặc dùng nút trên màn hình |

Bạn có thể nhấn giữ các nút hướng bằng chuột hoặc cảm ứng. Khi Y = 0, mô hình ở **Trên mặt đất**. Khi rời sân, bạn thường thấy **Bay treo**. Giữ tiến ở độ cao ít nhất 4 m và tốc độ theo hướng trước từ 3,2 m/s để thấy **Hành trình**. Nhấn L để thấy **Đang hạ cánh**. Lệnh này hạ tại vùng hiện tại, hãy tự bay về sân trước.

**Đặt lại** khi tự lái đưa vị trí về (0, 0, 0), hướng 000°, góc Xoay tự do, xóa tiến độ và bắt đầu ghi lại. Muốn đổi cả thiết kế dùng cho chuyến bay, chọn **Chuyến mới** ở thanh Suite. Lưu chuyến cũ trước cả hai thao tác.

### 6.3. Camera và thiết bị điều khiển

| Camera | Cách dùng |
|---|---|
| **Xoay tự do** | Kéo để xoay, cuộn hoặc chụm ngón để thu phóng. **Căn góc nhìn** lấy lại góc mặc định và giữ nguyên chuyến bay |
| **Bám đuôi** | Nhìn từ phía sau, camera quay theo thân. Dễ học đường bay bốn cổng |
| **Buồng lái** | Nhìn ra trước, ẩn thân để tránh che cảnh. Dùng thước hướng phía trên, các vạch cách nhau 15° |
| **Điện ảnh** | Camera tự quay theo thời gian mô phỏng. Phù hợp để xem lại, dừng quay khi tạm dừng |

- **Đổi phím** cho phép chọn một trong chín thao tác rồi nhấn chữ A–Z, số hàng trên 0–9 hoặc phím mũi tên. Gán một phím đã dùng sẽ hoán đổi hai thao tác. Chọn **Mặc định** để trả về bảng trên. Cấu hình lưu trong trình duyệt khi được phép.
- **Cần lái** hiện hai vòng điều khiển. Cần trái điều khiển tiến, lùi và dịch ngang. Cần phải điều khiển lên, xuống và xoay thân. Đẩy xa tâm để tăng lệnh, thả để trở về giữa. Chọn **Bàn phím** để thấy các nút giữ.
- **Tay cầm** dùng bố trí hai cần tương tự. Bấm một nút để trình duyệt nhận tay cầm chuẩn `standard` có ít nhất bốn trục. Thả về giữa rồi kiểm tra **Nhật ký bay → Tay cầm**. Nút đầu tiên, thường là A, yêu cầu hạ. Sau khi tạm dừng hoặc đổi tab, thả cả hai cần và các nút trước khi lái tiếp.

### 6.4. Nhật ký bay

Mở **Nhật ký bay** để xem thời gian, quãng đường 3D, độ cao lớn nhất, tốc độ cao nhất, số cổng và thiết bị. Khi xem mẫu, các thống kê mô tả chuyến đang xem. Dòng **Bản ghi chuyến bay của bạn** vẫn nói về chuyến tự lái.

| Nút | Điều xảy ra |
|---|---|
| **Bay mẫu** | Xem sẵn một vòng bốn cổng. Thử trước khi tự lái |
| **Phát lại** trong nhật ký | Phát từ đầu chuyến bạn tự lái |
| **Lưu JSON** | Tải lệnh đã ghi của chuyến tự lái. Khi đang xem mẫu, nút này vẫn dành cho chuyến của bạn |
| **Mở JSON** trong nhật ký | Xem bản ghi rời, giữ phiên tự lái trong bộ nhớ |
| **Đóng** | Đóng hộp thoại, giữ chế độ đang xem |
| **Tạm dừng / Tiếp tục** | Dừng ở một thời điểm để đổi góc rồi xem tiếp |
| **Xem từ đầu** | Quay về đầu bản đang xem. Khi đã phát hết có thể bấm **Phát lại** trên bảng điều khiển |
| **Về chuyến bay đang dở** | Trở về phiên tự lái ở góc Bám đuôi, chờ **Tiếp tục** |

Trong khi phát lại, bạn có thể đổi camera nhưng lệnh lái bị khóa. Muốn xem bản ghi từ tệp Suite vừa mở, dùng **Dự án → Phát bản ghi đã lưu** ở trên cùng. Tệp Suite lưu lệnh và thiết kế bay. Bạn có thể xem lại từ đầu, nhưng không thể tiếp quản giữa chừng.

[↑ Mục lục](#muc-luc)

<a name="bai-2"></a>

## 7. Bài 2 · Nắp và bệ cửa thay đổi khoảng cách thế nào?

**Câu hỏi.** Nếu chỉ bù thêm 0,1 rad vào góc nắp, khoảng cách đến bệ cửa ở tư thế quỳ tăng hay giảm? Hãy dự đoán trước khi đo. Lưu bài 1 và tạo dự án mới để các tham số trở về mặc định.

### A. Explore · Xác định cặp cần đo

1. Chọn **Quỳ · mở khoang lái** và góc **Khoang lái**. Tìm `body.waist.l2` bằng cây bộ phận.
2. Bật **Mặt cắt → X**, kéo về gần 0 m rồi thử **Đảo phía**. Mở **Học & ghi chú → Mặt cắt đã lưu → Lưu mới**. Ghi “Đo từ nắp đến bệ cửa khi quỳ” vào nhóm này.
3. Đóng bảng học. Nhấn **Mở trong Design** và chọn **Bệ cửa** trong danh sách. Cùng nhóm còn có **Nóc khoang lái**. Kiểm tra mã kết thúc bằng `door-sill`.

### B. Design · Chỉ thay một tham số

1. Đổi **Chi tiết đang chọn** sang **Nắp khoang lái**. Mở **Chuyển động**, chọn **Đo với chi tiết thứ hai → Bệ cửa**, chuỗi **Mở cánh → Gập cánh → Quỳ** và `8` khoảng mỗi chặng.
2. Bấm **Đo khoảng cách bề mặt**. Kéo thanh tới mẫu cuối, ghi giá trị rồi **Tải số đo** và đổi tên tệp thành `nap-A.json`.
3. Trong thẻ **Dự án** của Design, bấm **Ghim B làm A** khi tham số còn mặc định. Về **Tham số**, chỉ đổi **Bù góc mở X** thành `0.1` rồi bấm **Áp dụng**.
4. Kiểm tra phần A/B có một thay đổi. Lặp lại chính xác bước 1–2 với cùng cặp, cùng chuỗi và số khoảng. Lưu thành `nap-B.json`. Muốn lưu cả so sánh và lần đo B, chuyển thẳng qua **Dự án → Báo cáo JSON** trong Design.

![Design đo nắp và bệ cửa ở mẫu 17 sau khi bù góc, chấm cuối trên đồ thị ứng với tư thế quỳ](assets/suite/motion.jpg)

| Cần đối chiếu | A gốc | B bù 0,1 rad |
|---|---:|---:|
| Tổng số mẫu | 17 | 17 |
| Thời gian giữa hai mẫu | 0,1875 s | 0,1875 s |
| Nhỏ nhất tại 0 s | 0 m | 0 m |
| Mẫu cuối tại 3 s | 0,9597846 m | 0,9535649 m |

Hai chặng dùng chung một điểm nối nên có `2 × 8 + 1 = 17` mẫu. **Ở mẫu cuối, B gần bệ cửa hơn khoảng 6,2 mm.** Nếu chỉ đọc dòng **Nhỏ nhất**, cả hai cùng bằng 0 và bạn sẽ bỏ qua thay đổi ở cuối hành trình.

### C. Simulate · Xem thiết kế trong chuyển động

Chọn **Simulate → Chuyến mới → Dùng bản đã áp dụng · 1**. Chọn **Nhật ký bay → Bay mẫu**. Dùng **Điện ảnh** để xem toàn thân, **Tạm dừng** rồi chuyển sang **Xoay tự do** để nhìn gần nắp. Trở về Explore, tìm lại `body.waist.l2`, chọn tư thế quỳ và áp dụng mặt cắt đã lưu. Ghi thêm kết quả A và B rồi lưu dự án Suite. Muốn giữ số đo từng mẫu, giữ cả hai tệp vừa tải. **Bay mẫu** là lượt minh họa có sẵn, bản ghi lưu trong dự án dành cho chuyến bạn tự lái.

**Điều cần nhớ.** Quá trình quét tư thế trong Design và chuyến bay mẫu dùng hai chuỗi chuyển động riêng. Số 6,2 mm chỉ mô tả mẫu cuối của phép đo trên. Các thay đổi hình học dùng để quan sát trong Simulate, không làm đổi quy luật bay.

<a name="bai-3"></a>

## 8. Bài 3 · Nhận biết hai bên và bay về sân

**Mục tiêu** là tạo hai dấu màu để phân biệt trái, phải khi đổi camera, bay qua bốn cổng rồi lưu bản ghi cùng mẫu vừa tạo. Lưu bài trước, tạo dự án mới và dùng bảng phím mặc định.

1. **Explore** — Tìm `leg.right.knee.l2`. Bấm **Cận cảnh** và ghi chú “Phải của mô hình · cam”. Chọn **Mở trong Design → Giáp cẳng chân phải**.
2. **Design** — Đổi màu giáp phải thành cam `#e68026`. Trong **Chi tiết đang chọn**, chọn **Giáp cẳng chân trái**, đặt màu xanh `#209fa1`. Giữ kích thước mặc định. Nhấn **Áp dụng** một lần cho cả hai.
3. **Explore** — Bấm **Đo trong Explore**. Kiểm tra nhóm bên trái đang được chọn vì đó là chi tiết cuối cùng đã sửa. Bỏ chọn bằng **×** để xem màu thật, xoay từ trước ra sau. Màu cam đi theo chân phải dù đổi bên trên màn hình.
4. **Simulate** — Chọn **Chuyến mới → Dùng bản đã áp dụng · 1**, xem hai bên ở **Xoay tự do**, rồi chọn **Bám đuôi**. Bấm vào cảnh 3D để nhận phím. Giữ hướng **000°** suốt bài, tránh Q và E. Giữ ↑, thả trước khi đến 6 m, chờ ổn định và chỉnh nhẹ bằng ↑ / ↓.
5. Đi theo bảng. Thả phím sớm để chừa quãng trôi, chờ chỉ dẫn đổi cổng rồi mới bắt đầu cạnh tiếp theo.

| Đích | Phím | Mốc nhả phím gợi ý | Tâm đích (X, Y, Z) theo m |
|---|---|---|---|
| Cổng 1 | W | Z tăng gần 21 | (0, 6, 22) |
| Cổng 2 | D | X tăng gần 21 | (22, 6, 22) |
| Cổng 3 | S | Z giảm gần 1 | (22, 6, 0) |
| Cổng 4 | A | X giảm gần 1 | (0, 6, 0) |
| Sân | L một lần | Khi thấy **Đã qua 4 cổng · Hạ cánh tại đây** | (0, 0, 0) |

**Tự kiểm tra.** Khi thấy **Hoàn tất · Đã hạ cánh tại sân**, mở **Nhật ký bay**. Xem quãng đường, độ cao lớn nhất và trạng thái hoàn tất. Chọn **Lưu JSON** để có bản lệnh riêng. Sau đó đóng nhật ký và chọn **Dự án → Lưu dự án** trên thanh Suite để giữ cả hai màu cùng bản ghi. Trong hộp **Dự án** của Suite, thử **Phát bản ghi đã lưu** và đổi camera để kiểm tra hai chân.

**Nếu chưa qua cổng**, kiểm tra đúng thứ tự và độ cao. Điểm gốc mô hình phải vào vùng bán kính 4,5 m quanh tâm cổng trong không gian ba chiều. Ví dụ ở (0, 11, 22), khoảng cách ngang tới cổng 1 là 0 m nhưng bạn vẫn cao hơn tâm 5 m. Hạ nhẹ bằng ↓. Sau bốn cổng, cần chạm đất cách tâm sân tối đa 3,5 m. Biên sân theo X, Z là ±60 m, trần cao 40 m.

[↑ Mục lục](#muc-luc)

<a name="du-an"></a>

## 9. Lưu, mở và trao đổi dữ liệu

### 9.1. Muốn ngày mai tiếp tục làm việc

**Dùng nút Dự án ở góc trên cùng, ngang hàng với ba chế độ.** Thẻ cùng tên bên trong Design chỉ quản lý Studio.

1. Xem lại bảng **Thay đổi** trong Design. Nếu muốn giữ giá trị đang thử cho thiết kế chính, bấm **Áp dụng**. Xuất riêng số đo hoặc động tác cần giữ.
2. Mở **Dự án** trên thanh Suite. Đọc số phiên bản, số ghi chú và số bước đã ghi. Nhấn **Lưu dự án**. Trong thư mục tải xuống, tìm `Vulture-<số bản>.vulture.json`. Ví dụ `Vulture-2.vulture.json`. Có thể đổi tên thành `nap-xanh-lan-2.vulture.json`.
3. Muốn thử lại từ đầu, chọn **Tạo mới**. Muốn mở tệp đã lưu, chọn **Mở / nhập JSON** rồi chọn tệp. Cả hai thao tác đều có bước **Thay dự án**. Nếu còn dữ liệu cần giữ, bấm **Hủy** và lưu trước.
4. Sau khi mở, kiểm tra mã nhóm, ghi chú, tham số đã áp dụng, A/B và nhãn **Bay**. Nếu có bản ghi, vào Simulate để xem ở trạng thái tạm dừng hoặc chọn **Phát bản ghi đã lưu** để chạy từ đầu. Nút này bị mờ khi dự án chưa có bản ghi.

### 9.2. Khi chuyển chế độ và khi đóng tab

| Dữ liệu | Chuyển bằng nút chế độ trong cùng tab | Mở lại tệp Suite đã lưu |
|---|---|---|
| Chế độ và phiên bản thiết kế | Giữ trong phiên | Mở chế độ tại lúc lưu và thiết kế đã áp dụng |
| Nhóm Explore, ghi chú, danh sách mặt cắt đã lưu | Giữ | Có |
| Camera, tư thế, lớp, độ đục và mặt cắt đang xem của Explore | Khôi phục khi trở lại bằng thanh chế độ. **Đo trong Explore** chủ động hiện lại các lớp và tắt mặt cắt | Chọn lại tư thế, góc và áp dụng mặt cắt đã lưu nếu cần |
| Hai điểm đo, độ tách, chuyển động đang chạy | Có thể hiện cảnh báo **Rời Explore?**. Bấm **Hủy** để xuất trước hoặc **Tiếp tục chuyển** để đặt lại trạng thái tạm | Dùng báo cáo để đọc số liệu, tệp động tác để nạp mốc |
| A, B đã áp dụng, chi tiết Design, tư thế, lớp ẩn và mặt cắt Studio | Giữ | Có |
| Bản nháp hợp lệ, lịch sử hoàn tác và làm lại | Giữ | Mất khi thay dự án hoặc đóng tab |
| Phiên tự lái hoặc bản đang xem | Tạm dừng khi rời Simulate. Trở lại rồi nhấn **Tiếp tục** | Giữ một bản ghi kèm thiết kế bay và số phiên bản. Vị trí trực tiếp, thời điểm đang xem và camera không được ghi vào tệp |

Ghi chú trong Suite đi theo dự án riêng. Trang Explorer độc lập có vùng lưu trình duyệt riêng. Thay đổi trong một tab khác không tự chuyển sang tab này.

<a name="tep"></a>

### 9.3. Chọn đúng tệp và đúng nút mở

| Tệp | Tạo ở đâu | Mở lại và dữ liệu nhận được |
|---|---|---|
| `Vulture-2.vulture.json`, ví dụ dự án Suite v1 | Thanh Suite → **Dự án → Lưu dự án** | **Mở / nhập JSON** ở thanh Suite để lấy lại công việc ở cả ba chế độ theo bảng trên |
| `vulture-explorer.json`, báo cáo Explorer v1 | Explore → **Học & ghi chú → Xuất báo cáo JSON** | Thanh Suite nhập lựa chọn, ghi chú và mặt cắt đã lưu cùng nguồn. Mở bằng trình soạn thảo để đọc thêm kích thước, phép đo và FPS |
| `vulture-dong-tac.json` | Explore → **Tạo động tác → Xuất tệp** | **Tạo động tác → Nạp tệp** để phát lại các mốc trong Explore |
| `vulture-design-v2.json` | Design → **Lưu JSON** | **Nạp JSON** trong Design để xem trước rồi áp dụng. Thanh Suite cũng nhập được thành dự án mới chỉ có cấu hình B |
| `vulture-project.json`, dự án Studio v1 | Design → thẻ **Dự án → Lưu dự án** | **Mở dự án** trong Studio để lấy A/B, tư thế, lớp ẩn và mặt cắt. Qua thanh Suite sẽ mở thành dự án mới ở Design |
| `vulture-motion.json` | Design → **Chuyển động → Tải số đo** | Đọc từng mẫu, thời gian `time` và khoảng cách `gap` bằng trình soạn thảo |
| `vulture-assembly.json` | Design → **Dự án → Báo cáo JSON** | Đọc dữ liệu lắp ráp, so sánh A/B và số đo còn hiệu lực khi xuất |
| `vulture-model.glb` | Design → **Dự án → Xuất GLB** | Dùng trình xem GLB. Mô hình B ở tư thế tĩnh gồm cả 882 mảnh, kể cả phần ẩn và phần che bởi mặt cắt. Không có hoạt ảnh |
| `vulture-flight.json`, bản ghi Flight v3 | Simulate → **Nhật ký bay → Lưu JSON** | **Mở JSON** trong nhật ký để xem mà vẫn giữ chuyến đang dở. Nhập từ thanh Suite tạo dự án mới trên **bản gốc** vì tệp lệnh rời thiếu hình học |

**Nhập từ thanh Suite sẽ thay toàn bộ dự án sau khi bạn xác nhận.** Ví dụ, muốn thử một cấu hình v2 mà vẫn giữ ghi chú trong dự án hiện tại, dùng **Nạp JSON trong Design**. Muốn chỉ xem chuyến do người khác gửi, dùng **Mở JSON trong Nhật ký bay**. Chọn **Hủy** nếu thấy yêu cầu thay dự án ngoài dự định.

**Giới hạn tệp.** Dự án Suite tối đa 8 MiB. Bộ đọc cấu hình và dự án Studio có giới hạn 1 MiB. Bản ghi Flight rời tối đa 4 MB và 36.000 bước. Ở 60 bước mỗi giây, hệ thống chỉ ghi **10 phút đầu**, tính cả thời gian đứng yên khi đồng hồ chạy. Lưu từng chuyến trước khi bắt đầu chuyến khác.

**Mẹo đặt tên.** Giữ `nap-xanh.vulture.json` để làm việc tiếp, `nap-A.json` và `nap-B.json` để đối chiếu hai lần đo. Nếu định gửi cho người khác, hãy xem lại ghi chú cá nhân trong dự án và thông tin trình duyệt trong báo cáo Explore.

[↑ Mục lục](#muc-luc)

<a name="go-roi"></a>

## 10. Xử lý sự cố

| Hiện tượng | Cách xử lý |
|---|---|
| Trang trống, lỗi mô-đun hoặc 404 | Kiểm tra mở bằng địa chỉ HTTP ở mục 1, chạy máy chủ ở thư mục chứa đủ `apps`, `shared` và thư mục mô hình. Nếu cổng 8000 bận, thay bằng 8001 ở cả lệnh và địa chỉ |
| Báo mã ứng dụng khác I0 hoặc sai viewer | Dùng lại bộ tệp đồng nhất từ đúng nhánh. Tránh chép đè riêng một ứng dụng từ nhánh khác. Xem [cách kiểm tra nguồn](ARCHITECTURE.md) |
| Lỗi WebGL 2 hoặc kẹt khi chuyển | Chọn **Quay lại** nếu có để giữ công việc, lưu tệp khi có thể. Đóng bớt tab 3D, kiểm tra hỗ trợ đồ họa rồi **Thử lại**. Tránh tải lại toàn trang khi còn dữ liệu chưa lưu |
| Vỏ biến mất hoặc chỉ thấy một nhóm | Kiểm tra L2 và độ đục, tắt mặt cắt, bấm **Hiện lại các bộ phận**, **Lắp lại** rồi căn góc |
| **Mở trong Design** chỉ cho xem | Có thể vừa bấm vào một mảnh phụ. Hủy, chọn nhóm bằng cây rồi chọn chi tiết theo [bảng bảy chi tiết](#design) |
| X chưa thành 1,440 m ở bài 1 | Kiểm tra đúng nhóm nắp, **Đứng · mở cánh**, độ tách 0%, tỉ lệ `1.2` và đã **Áp dụng**. Đọc X của hộp, tránh dùng hai điểm đặt bằng mắt |
| **Áp dụng**, **Hoàn tác** hoặc nút xuất bị mờ | Xem nhãn **Cần sửa**, giá trị ngoài miền, bản nháp chưa xử lý hoặc chưa có thay đổi. Kiểm tra đang dùng thẻ Studio hay thanh Suite |
| Vẫn thấy màu cũ khi bay | Đối chiếu số **Bay** và **Mới**. Lưu chuyến cũ, chọn **Chuyến mới → Dùng bản đã áp dụng**, xem lại bằng **Xoay tự do** |
| Phím không phản hồi | Đóng hộp thoại, thoát phát lại bằng **Về chuyến bay đang dở** nếu có, bấm **Tiếp tục** rồi bấm vào cảnh. Kiểm tra **Đổi phím**. Dùng nút trên màn hình nếu phím cách đang kích hoạt nút khác |
| Không thấy ghi chú | Chọn đúng mã nhóm Explore và mở đúng tệp Suite. Kiểm tra có đang ở Explorer độc lập hoặc tab khác hay không |
| Tệp bị từ chối | Kiểm tra [loại tệp](#tep), dung lượng, phiên bản, nguồn viewer và miền tham số. Tệp sai bị từ chối trước khi thay dự án. GLB, báo cáo lắp ráp, tệp số đo và động tác có công cụ đọc riêng |
| Mở tệp nhưng không lái tiếp được từ giữa chuyến | Dự án khôi phục bản ghi để xem. Muốn tiếp tục ở đúng vị trí, giữ tab cũ và chuyển chế độ trong tab đó. Muốn tự lái lại, lưu bản ghi rồi tạo chuyến mới |

<a name="doc-them"></a>

## Tài liệu liên quan

- [3D Model Explorer](EXPLORER_USER_GUIDE.md) có bài riêng về [đo](EXPLORER_USER_GUIDE.md#do), [tháo lắp](EXPLORER_USER_GUIDE.md#thao-lap) và [tạo động tác](EXPLORER_USER_GUIDE.md#dong-tac).
- [Mechanical Design Studio](MECHANICAL_USER_GUIDE.md) có ví dụ đọc cảnh báo hộp bao, so sánh nhiều tham số và kiểm tra dữ liệu GLB.
- [Flight Simulator](FLIGHT_USER_GUIDE.md) có bài đổi hướng, bay bốn cổng, đọc thống kê và thử tệp phát lại.
- [README](../README.md) có đường dẫn mở từng ứng dụng độc lập. **Viewer gốc** mở trang mô hình nền để đối chiếu. Các trang riêng không đồng bộ trực tiếp với Suite.
- [Sổ tiến độ](INTEGRATION_STATUS.md) và [kết quả kiểm thử](SUITE_RELEASE.md) ghi rõ phần đã thử và giới hạn thiết bị. Nếu thiếu ảnh trong gói rút gọn, xem [bản hướng dẫn có ảnh trên GitHub](https://github.com/haiaquamarine/Virtual_vultureMan/blob/integration/vulture-suite/docs/USER_GUIDE.md).

Các số đo trong bài là quan sát trên mô hình 3D hư cấu. Miền chỉnh tham số dùng để thử hình dạng, sân tập dùng quy tắc bay giả lập. Những kết quả này không xác nhận dung sai chế tạo, độ an toàn cơ khí hay hiệu năng bay thực.

[↑ Mục lục](#muc-luc)
