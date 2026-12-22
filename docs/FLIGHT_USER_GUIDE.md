# Hướng dẫn sử dụng Flight Simulator

**Vulture Mk.II · Phiên bản F6 · Nhánh `integration/vulture-suite`**

Chuyến bay đầu tiên của bạn có một mục tiêu đơn giản. Đưa Mk.II lên cao khoảng 6 m, bay qua bốn cổng rồi đáp xuống vòng tròn xuất phát. Bạn có thể hoàn thành đường bay này bằng các phím **↑, W, D, S, A và L** mà không cần xoay thân.

Nếu mới bắt đầu, hãy xem **Bay mẫu** ở mục 1 rồi làm lần lượt các bài thực hành. Nếu đã biết lái, bạn có thể đi thẳng tới [lộ trình bốn cổng](#6-đường-bay-bốn-cổng) hoặc [cách lưu và phát lại](#8-nhật-ký-bay-và-phát-lại).

> **Muốn giữ chuyến bay vừa lái?** Chọn **Nhật ký bay → Lưu JSON** trước khi bấm **Đặt lại**, tải lại trang hoặc đóng trình duyệt. Ứng dụng tự ghi 10 phút mô phỏng đầu tiên vào bộ nhớ của trang. Bạn cần bấm lưu để có tệp trên máy.

## Tra nhanh theo việc cần làm

| Bạn muốn làm gì? | Mở mục |
|---|---|
| Mở ứng dụng không cần mạng, xem chuyến bay mẫu | [1. Khởi động](#1-khởi-động) |
| Hiểu các con số, hướng thân, mũi tên và cổng vàng | [2. Đọc màn hình](#2-đọc-màn-hình) |
| Tra phím, cất cánh và giữ độ cao | [3. Điều khiển cơ bản](#3-điều-khiển-cơ-bản) |
| Chuyển sang hành trình, hạ cánh, hủy hạ cánh | [4. Các chế độ bay](#4-các-chế-độ-bay) |
| Đổi camera, xoay thân và bay đúng hướng | [5. Camera và hướng di chuyển](#5-camera-và-hướng-di-chuyển) |
| Tự lái qua bốn cổng, quay lại khi lỡ cổng | [6. Đường bay bốn cổng](#6-đường-bay-bốn-cổng) |
| Đổi phím, dùng điện thoại hoặc tay cầm | [7. Tùy chỉnh điều khiển](#7-tùy-chỉnh-điều-khiển) |
| Đọc thống kê, lưu, mở và xem lại chuyến bay | [8. Nhật ký bay và phát lại](#8-nhật-ký-bay-và-phát-lại) |
| Tự tạo một chuyến bay 8 giây để thử | [9. Thực hành với tệp JSON](#9-thực-hành-với-tệp-json) |
| Xử lý màn hình trống, phím không nhận hoặc cổng không được tính | [10. Khắc phục sự cố](#10-khắc-phục-sự-cố) |

## 1. Khởi động

### Cách nhanh nhất với một tệp HTML

1. Mở [offline.html trên nhánh tích hợp](https://github.com/haiaquamarine/Virtual_vultureMan/blob/integration/vulture-suite/apps/flight/offline.html). Chọn **Download raw file** để tải đúng tệp. Nếu GitHub hiện mã nguồn, dùng nút tải của GitHub thay vì lưu trang web đang xem.
2. Tìm `offline.html` trong thư mục tải xuống. Mở tệp bằng trình duyệt hỗ trợ WebGL 2. Nếu tên kết thúc bằng `.html.txt`, hãy kiểm tra lại phần mở rộng.
3. Chờ thông báo **Đang tải mô hình Mk.II…** biến mất. Bạn sẽ thấy Mk.II đứng trên sân, cánh gập, trạng thái **Trên mặt đất** và hướng **000°**.

Tệp này đã chứa ứng dụng, mô hình và thư viện dựng hình. Sau khi tải xong, bạn có thể mở lại khi không có mạng. Không cần Python, Node.js hoặc npm để sử dụng bản này.

### Cách chạy từ thư mục mã nguồn

Dùng cách này nếu bạn đã có repo hoặc muốn làm việc cùng mã nguồn.

1. Mở [nhánh integration/vulture-suite](https://github.com/haiaquamarine/Virtual_vultureMan/tree/integration/vulture-suite). Chọn **Code → Download ZIP** rồi giải nén, hoặc dùng thư mục đã có sẵn trên đúng nhánh.
2. Tìm thư mục chứa đồng thời `README.md`, `apps`, `docs` và `Vulture_MkII_Jet_Variant`. Đó là **thư mục gốc**.
3. Trên Windows có Python 3, mở thư mục gốc bằng File Explorer. Bấm thanh địa chỉ, gõ `powershell` rồi nhấn **Enter**. Chạy lệnh sau.

```powershell
py -3 -m http.server 8000 --bind 127.0.0.1
```

Nếu máy nhận lệnh `python`, dùng `python -m http.server 8000 --bind 127.0.0.1`. Trên macOS hoặc Linux, mở Terminal ở thư mục gốc và dùng `python3 -m http.server 8000 --bind 127.0.0.1`.

Giữ cửa sổ lệnh mở. Truy cập **[http://127.0.0.1:8000/apps/flight/](http://127.0.0.1:8000/apps/flight/)** trên chính máy đó. Khi dùng xong, lưu bản ghi rồi nhấn **Ctrl + C** trong cửa sổ lệnh để dừng máy chủ.

**Chọn đúng tệp.** Bạn có thể bấm đúp `offline.html`. Với `index.html`, hãy vào bằng địa chỉ máy chủ ở trên để trình duyệt nạp được các mô-đun và viewer đi kèm.

### Bài 1 · Xem một lượt hoàn chỉnh trước khi tự lái

1. Bấm **Nhật ký bay** ở đầu trang, chọn **Bay mẫu**. Camera chuyển sang **Điện ảnh**. Bạn đang xem một bản ghi có sẵn.
2. Đổi camera sang **Bám đuôi**. Quan sát mô hình bay lên, tiến, dịch ngang, lùi và quay về sân. Để ý số cổng thay đổi ngay cả khi hướng thân vẫn là 000°.
3. Chờ đến khi thấy **Hoàn tất · Đã hạ cánh tại sân** và sau đó **Đã phát hết**. Mở **Nhật ký bay** để xem thống kê.
4. Chọn **Về chuyến bay đang dở**. Camera chuyển sang **Bám đuôi**, chuyến bay của bạn đang **Tạm dừng**. Bấm **Tiếp tục** khi muốn tự lái.

**Tự kiểm tra.** Bản mẫu kết thúc ở tick **1569**, tương đương 26,15 giây mô phỏng. Quãng đường khoảng **99,9 m**, cao nhất **6,0 m**, nhanh nhất **5,00 m/s**, đường bay **Hoàn tất**. Nhật ký chỉ hiện một chữ số thập phân, nên bạn có thể thấy `26.1 s`. Trên máy chạy chậm, thời gian bạn phải chờ có thể dài hơn.

Nếu các nút lái còn bị khóa và nút bên dưới ghi **Xem từ đầu**, bạn vẫn đang ở màn hình phát lại. Mở **Nhật ký bay** và chọn **Về chuyến bay đang dở**. Bấm **Đóng** chỉ đóng hộp thoại.

## 2. Đọc màn hình

Trên máy tính, cảnh 3D nằm bên trái và bảng **Điều khiển** nằm bên phải. Trên điện thoại để dọc, bảng điều khiển nằm dưới cảnh 3D. Nếu chưa thấy nút hạ cánh, hãy cuộn phần điều khiển.

### Chỉ dẫn đường bay

Khi vừa bắt đầu, bạn có thể thấy dòng **Cổng 1/4 ↑ 22 m · Cao 6 m**. Hãy đọc thành bốn phần.

| Thành phần | Ý nghĩa |
|---|---|
| **Cổng 1/4** | Mục tiêu hiện tại là cổng thứ nhất. Bạn chưa qua cổng này. Nhật ký lúc đó ghi **0/4 cổng**. |
| **↑** | Cổng ở phía trước so với hướng thân. Khi đã cất cánh, dùng **W** để tiến. |
| **22 m** | Khoảng cách ngang tới tâm cổng, tính trên mặt phẳng X–Z và làm tròn đến mét. |
| **Cao 6 m** | Độ cao của tâm cổng. Muốn biết mình đang cao bao nhiêu, đọc **Độ cao** trên HUD. |

**Điểm dễ nhầm nhất là hai dấu ↑.** Mũi tên trên dòng dẫn đường chỉ hướng đi ngang. Phím **↑** trên bàn phím làm mô hình bay lên. Tương tự, mũi tên **↓** trên dòng dẫn đường nghĩa là mục tiêu ở phía sau, có thể dùng **S** để lùi.

| Mũi tên trên màn hình | Phím mặc định khi đang bay |
|---|---|
| ↑ / ↓ | **W** tiến / **S** lùi |
| ← / → | **A** dịch trái / **D** dịch phải |
| ↖ / ↗ | **W + A** / **W + D** |
| ↙ / ↘ | **S + A** / **S + D** |

Cổng đang cần qua có màu vàng. Đôi khi bạn thấy thêm một vòng xanh nhạt báo cổng kế tiếp. Vòng có thể mờ hoặc ra ngoài khung hình khi ở quá gần hay sau camera. Luôn ưu tiên số cổng và chỉ dẫn trên màn hình. Vòng tròn xanh có vạch trên mặt đất đánh dấu sân xuất phát.

### HUD và bảng tọa độ

HUD là cụm thông số nổi trên cảnh 3D. Các giá trị dưới đây thuộc trò chơi mô phỏng.

| Thông số | Cách đọc |
|---|---|
| **Tốc độ** | Độ lớn vận tốc tổng hợp theo m/s. Khi chỉ bay lên, tốc độ vẫn tăng dù chưa tiến về cổng. |
| **Hướng** | Góc quay của thân từ 000° đến 359°. Quay thêm qua 359° sẽ trở về 000°. |
| **Chế độ** | Trên mặt đất, Bay treo, Hành trình hoặc Đang hạ cánh. |
| **Độ cao** | Độ cao của điểm gốc mô hình so với sân, tính bằng mét. Đó không phải khoảng cách từ đầu cánh hay bàn chân đến sân. |
| **X · Ngang** | Vị trí trên trục trái–phải cố định của sân. X dương ở bên phải khi hướng thân là 000°. |
| **Y · Cao** | Cùng độ cao với HUD, hiển thị thêm một chữ số thập phân để dễ căn. |
| **Z · Dọc** | Vị trí trên trục trước–sau cố định của sân. Bay tiến ở hướng 000° làm Z tăng. |
| **Tick** | Số bước mô phỏng đã chạy. 60 tick tương ứng 1 giây mô phỏng. Đây là đơn vị tính thời gian của trò chơi, độc lập với số khung hình vẽ được mỗi giây. |
| **Giả lập · … m · Đỉnh … m** | Tổng quãng đường đã bay và độ cao lớn nhất của phiên. Khi xem lại, dòng này chuyển sang thời gian phát và tổng thời lượng. |

**Ví dụ.** Nếu X = 0, Y = 11 và Z = 22 khi đang tìm cổng 1, bạn ở ngay phía trên tâm cổng. Dòng dẫn đường ghi 0 m vì khoảng cách ngang bằng 0. Chênh lệch độ cao vẫn là 5 m. Xem [quy tắc tính cổng](#6-đường-bay-bốn-cổng) để biết khi nào được tính.

### Trạng thái phiên

- **Đang chạy** cho biết đồng hồ đang tiến, kể cả khi Mk.II đứng yên.
- **Tạm dừng** giữ nguyên vị trí, vận tốc và thời gian. Bạn vẫn có thể đổi camera. Nhấn **Tiếp tục** để bay tiếp.
- **Đang chờ** có thể xuất hiện khi bạn mở hộp thoại, chuyển thẻ hoặc rời cửa sổ. Ứng dụng ngưng tính và xóa lệnh đang giữ. Khi quay lại, thả phím rồi nhấn lại. Nếu đã chủ động tạm dừng trước đó, hãy nhấn **Tiếp tục**.
- **Phát lại** cho biết bạn đang xem bản ghi. **Đã phát hết** cho biết đã tới bước cuối cùng. Xem mục 8 để trở lại phiên tự lái.

## 3. Điều khiển cơ bản

### Bảng phím mặc định

| Phím | Nút trên màn hình | Cách sử dụng |
|---|---|---|
| **↑** | Lên | Giữ để cất cánh hoặc tăng độ cao. Cũng dùng để hủy hạ cánh tự động khi còn trên không. |
| **↓** | Xuống | Giữ để giảm độ cao thủ công. Thả để giảm dần tốc độ đi xuống. |
| **W** / **S** | Tiến / Lùi | Di chuyển dọc theo hướng thân hoặc ngược lại sau khi cất cánh. |
| **A** / **D** | Trái / Phải | Dịch ngang và giữ nguyên hướng thân. |
| **Q** / **E** | Xoay trái / Xoay phải | Đổi hướng thân. Có thể xoay ngay khi đang đứng trên sân. |
| **L** | Hạ cánh tự động | Nhấn một lần khi đang bay để bắt đầu giảm tốc và hạ xuống. |
| **Phím cách** | Tạm dừng / Tiếp tục | Bấm khi vùng 3D đang nhận bàn phím. Nếu đang chọn nút hoặc danh sách, dùng nút tạm dừng trên màn hình. |

Có thể nhấn giữ các nút trên màn hình bằng chuột hoặc cảm ứng. Bạn cũng có thể kết hợp hướng, chẳng hạn **W + D** để tiến chéo sang phải hoặc **W + E** để vừa tiến vừa rẽ phải. Trò chơi chia tốc độ cho các hướng đang dùng, nên đi chéo không làm tốc độ tối đa tăng gấp đôi.

**Đặt lại** đưa Mk.II về X = Y = Z = 0, hướng 000°, cánh gập và camera **Xoay tự do**. Đồng hồ, tiến độ cổng và bản ghi trong bộ nhớ bắt đầu lại. Bảng phím đã đổi vẫn được giữ. Muốn trả phím về cấu hình ban đầu, dùng **Đổi phím → Mặc định**.

### Bài 2 · Cất cánh và dừng ở khoảng 6 m

1. Nếu có chuyến bay cần giữ, hãy **Lưu JSON**. Bấm **Đặt lại** rồi chọn **Bám đuôi**.
2. Thử giữ **W** một lát khi còn trên mặt đất. X và Z vẫn bằng 0. Thả **W**.
3. Giữ **↑**. Quan sát cánh mở và chân thu lên. Khi Y gần **5 m**, thả phím rồi chờ mô hình giảm tốc.
4. Nếu dừng thấp hơn mong muốn, nhấn ngắn **↑**. Nếu quá cao, nhấn ngắn **↓**. Sau mỗi lần chỉnh, chờ vận tốc giảm rồi mới chỉnh tiếp.
5. Khi ổn định, nhấn **Tạm dừng**. Ghi lại Y và Tick, đợi vài giây rồi kiểm tra lại. Nhấn **Tiếp tục**.

**Tự kiểm tra.** Hướng vẫn 000°, X và Z gần 0, Y gần 6 m, trạng thái **Bay treo**, tốc độ dần về 0. Hai số Y và Tick không đổi khi tạm dừng.

**Vì sao nhả ở 5 m?** Ứng dụng làm mượt vận tốc. Trong bản mẫu, lệnh lên kéo dài 1,2 giây. Khi nhả, Y khoảng 5,04 m. Sau 0,8 giây không ra lệnh, Y đã lên khoảng 5,98 m. Khi tự lái, hãy nhìn Y và điều chỉnh từng nhịp.

## 4. Các chế độ bay

Bạn điều khiển chuyển động. Ứng dụng tự chọn tư thế thân, cánh và chân theo độ cao, tốc độ và lệnh đang nhận. Hiệu ứng luồng sáng thay đổi theo chuyển động. Không cần chọn tư thế riêng trước khi cất cánh.

| Chế độ trên HUD | Khi nào xuất hiện? | Bạn có thể thử gì? |
|---|---|---|
| **Trên mặt đất** | Y bằng 0 | Dùng Q hoặc E xoay tại chỗ, rồi giữ ↑ để rời sân. |
| **Bay treo** | Đã rời sân, chưa vào hành trình và chưa hạ cánh tự động | Thả phím để ổn định hoặc dùng A, D, S để dịch ngang, lùi. Chữ “Bay treo” vẫn có thể hiện khi bạn đang di chuyển. |
| **Hành trình** | Có lệnh tiến, Y ít nhất 4 m và tốc độ theo hướng trước đạt ít nhất 3,2 m/s | Giữ W để quan sát thân nghiêng dần về trước. Nhả W để giảm tốc. |
| **Đang hạ cánh** | Nhấn L khi đang trên không, không giữ lệnh lên | Đợi mô hình chạm sân hoặc giữ ↑ để hủy trước khi chạm đất. |

### Bài 3 · Vào hành trình, hủy hạ cánh và đáp lại

1. Từ trạng thái cuối bài 2, giữ **W** khoảng 2 giây. Để ý chữ **Hành trình** và hướng 000°.
2. Thả **W**, chờ tốc độ giảm. Chữ **Bay treo** sẽ trở lại. Giữ **D** khoảng 1 giây rồi thả. Bạn có thể thấy tốc độ gần 5 m/s mà vẫn ở **Bay treo** vì chuyển động chủ yếu là sang ngang.
3. Khi còn đủ cao, nhấn **L** một lần. Đợi HUD hiện **Đang hạ cánh** và Y bắt đầu giảm. Giữ **↑** khi vẫn ở trên không để hủy rồi thả khi đã lên lại.
4. Thả các phím, đợi tốc độ gần 0 rồi bấm **Hạ cánh tự động**. Lần này chờ tới khi chạm đất.

**Tự kiểm tra.** Cuối bài, Y bằng 0, tốc độ bằng 0, HUD hiện **Trên mặt đất**. X và Z có thể khác 0 vì bạn đã bay khỏi tâm sân.

**Hạ cánh tự động không đưa bạn về sân.** Mk.II giảm tốc ngang rồi hạ xuống gần vị trí hiện tại. Trong lúc hạ tự động, các lệnh tiến, lùi, dịch ngang và xoay bị bỏ qua. Nếu đang lệch điểm đáp, hãy dùng **↑** để hủy, chỉnh vị trí rồi nhấn **L** lại. Muốn chủ động điều chỉnh hướng trong lúc hạ, giữ **↓** để xuống thủ công.

**Vì sao thả W mà vẫn thấy Hành trình một lúc?** Khi đã vào hành trình, mô hình duy trì chế độ này trong lúc Y còn trên 3 m và tốc độ tiến còn trên 1,7 m/s. Ngưỡng rời chế độ thấp hơn ngưỡng vào để tránh thay đổi liên tục khi tốc độ dao động.

## 5. Camera và hướng di chuyển

Ô chọn camera ở góc trên trái khung 3D. Đổi camera chỉ thay đổi cách quan sát. Hướng thân và lệnh điều khiển vẫn giữ quy ước cũ.

| Camera | Đặc điểm | Phù hợp khi |
|---|---|---|
| **Xoay tự do** | Kéo để xoay quanh mô hình, lăn chuột hoặc chụm hai ngón để thu phóng. **Căn góc nhìn** đưa camera về góc mặc định của chế độ này. | Xem cánh, chân, tư thế và vị trí so với sân. |
| **Bám đuôi** | Camera đi theo sau và hơi cao hơn thân. Khi xoay thân, góc nhìn xoay theo. | Tập lái và đi qua cổng. |
| **Buồng lái** | Góc nhìn từ vùng ngực hướng ra trước. Ứng dụng ẩn thân mô hình trong góc này để tránh che cảnh. Thước hướng hiện phía trên, các vạch cách nhau 15°. | Căn hướng 000°, 090°, 180° hoặc 270°. |
| **Điện ảnh** | Camera tự quay quanh Mk.II theo thời gian mô phỏng. Khi tạm dừng, góc quay cũng dừng. | Xem lại chuyển động từ bên ngoài hoặc theo dõi bản mẫu. |

**Căn góc nhìn** chỉ hiện ở **Xoay tự do**. Nếu chỉ muốn nhìn lại toàn thân, hãy dùng nút này để giữ nguyên hành trình. **Đặt lại** sẽ bắt đầu chuyến mới.

### Phân biệt xoay thân và dịch ngang

Hãy tưởng tượng bạn đứng tại tâm sân và nhìn dọc trục +Z. **D** giống bước sang phải trong khi mắt vẫn nhìn thẳng. **E** giống đứng tại chỗ và quay mặt sang phải. Sau khi quay, hướng tiến của **W** cũng đổi theo.

| Hướng thân | Giữ W | Giữ D | Giữ S | Giữ A |
|---|---|---|---|---|
| 000° | Z tăng | X tăng | Z giảm | X giảm |
| 090° | X tăng | Z giảm | X giảm | Z tăng |
| 180° | Z giảm | X giảm | Z tăng | X tăng |
| 270° | X giảm | Z tăng | X tăng | Z giảm |

Bảng áp dụng khi bạn đã cất cánh và giữ nguyên hướng. Khi vừa đổi lệnh, vận tốc cũ cần một khoảng ngắn để giảm. Góc 000° là hướng +Z của sân mô phỏng, không phải hướng Bắc địa lý.

### Bài 4 · Quay phải 90° và kiểm tra bằng tọa độ

1. Lưu chuyến cũ nếu cần rồi bấm **Đặt lại**. Chọn **Buồng lái**.
2. Khi còn đứng trên sân, giữ **E** khoảng 1 giây mô phỏng. Nhả ở khoảng **090°**. Nhấn ngắn **Q** hoặc **E** để chỉnh. Lệnh xoay tối đa tương ứng 90° mỗi giây mô phỏng.
3. Quan sát ba tọa độ. X, Y, Z vẫn bằng 0. Thước hướng gần **+X**, mũi tên tới cổng 1 chỉ bên trái vì cổng nằm ở +Z.
4. Bay lên khoảng 5–6 m. Giữ **W** khoảng 1 giây rồi thả. X tăng, còn Z gần 0 nếu hướng sát 090°.
5. Bấm **Tạm dừng**. Đổi lần lượt qua bốn camera và so sánh X, Y, Z, hướng và Tick. Cuối cùng bấm **Tiếp tục**.

**Tự kiểm tra.** Các số giữ nguyên khi tạm dừng dù hình ảnh đã thay đổi. Nếu xoay camera ra phía trước và thấy Mk.II dịch sang phía trái màn hình khi bấm D, hãy kiểm tra hướng thân hoặc trở về **Bám đuôi**.

Nút **Viewer gốc ↗** mở trang xem mô hình riêng trong thẻ mới. Dùng trang này nếu bạn muốn xem các tư thế đặt sẵn như quỳ mở khoang. Chuyến bay và bản ghi thuộc thẻ Flight Simulator. Khi quay lại, hãy kiểm tra trạng thái và nhấn lại các phím cần dùng.

## 6. Đường bay bốn cổng

### Bài 5 · Bay một vòng vuông và hạ đúng sân

**Chuẩn bị.** Lưu chuyến cũ, bấm **Đặt lại**, chọn **Bám đuôi**. Giữ nguyên hướng **000°** trong suốt bài. Không dùng Q hoặc E. Bay lên Y gần 6 m rồi đợi ổn định.

Đường bay nhìn từ trên xuống là hình vuông cạnh 22 m. Cổng 1 ở trước, cổng 2 bên phải cổng 1, cổng 3 ở phía sau cổng 2 và cổng 4 ngay trên sân xuất phát. Hãy nhớ thứ tự **W → D → S → A → L**.

**Bản đồ nhìn từ trên xuống.** Hãy đọc bảng theo chiều kim đồng hồ, xuất phát từ ô dưới bên trái. Cả bốn tâm cổng đều ở Y = 6 m.

| Vị trí trên sân | Bên trái · X = 0 | Bên phải · X = 22 |
|---|---|---|
| Phía trước · Z = 22 | **Cổng 1** · Đi sang phải bằng D | **Cổng 2** · Lùi bằng S |
| Phía sân nhà · Z = 0 | **Xuất phát** · Tiến bằng W. Khi quay lại qua **cổng 4**, đáp bằng L. | **Cổng 3** · Đi sang trái bằng A |

**Các mốc nhả phím**

| Chặng | Phím giữ | Theo dõi ô nào? | Khi nào nên nhả phím? | Tâm cần tới (X, Y, Z) tính bằng m |
|---|---|---|---|---|
| Cổng 1 | **W** | Z tăng | Z gần 21 | (0, 6, 22) |
| Cổng 2 | **D** | X tăng | X gần 21 | (22, 6, 22) |
| Cổng 3 | **S** | Z giảm | Z gần 1 | (22, 6, 0) |
| Cổng 4 | **A** | X giảm | X gần 1 | (0, 6, 0) |
| Đáp xuống sân | Nhấn **L** một lần | Y giảm | Đợi chạm đất | (0, 0, 0) |

Các mốc 21 và 1 m trong bảng là **gợi ý nhả phím khi đang bay gần 5 m/s**. Sau khi nhả, chờ khoảng 0,8 giây mô phỏng cho Mk.II đi thêm gần 1 m rồi ổn định. Nếu bạn bay chậm hoặc đang chỉnh chéo, hãy căn theo tọa độ thực tế.

1. Giữ **W**. Khi dòng chỉ dẫn chuyển từ **Cổng 1/4** sang **Cổng 2/4**, tiếp tục thêm một đoạn ngắn để Z gần 21 rồi nhả. Chờ Z gần 22 trước khi đổi hướng.
2. Giữ **D** sang phải, giữ Z gần 22. Nhả khi X gần 21. Đợi X gần 22.
3. Giữ **S** để lùi. Lúc này cổng có thể ở sau camera. Hãy nhìn Z, mũi tên và số cổng. Thả khi Z gần 1 rồi chờ Z về gần 0.
4. Giữ **A** để về sân. Khi thấy **Về sân**, tiếp tục căn cho X và Z gần 0. Đợi dòng **Đã qua 4 cổng · Hạ cánh tại đây** và tốc độ gần 0.
5. Thả các phím, nhấn **L** rồi chờ. Khi HUD hiện **Hoàn tất · Đã hạ cánh tại sân**, mở **Nhật ký bay → Lưu JSON**. Đặt tên dễ nhớ, chẳng hạn `vong-vuong-lan-1.json`.

**Tự kiểm tra.** Nhật ký phải ghi **Đường bay · Hoàn tất**. Nếu chỉ thấy **4/4 cổng**, bạn đã qua hết các cổng nhưng chưa đáp đúng khu vực. Bạn có thể cất cánh lại và chỉnh về sân mà vẫn giữ tiến độ, miễn là chưa bấm **Đặt lại**.

### Vì sao đã tới gần cổng mà chưa được tính?

Ứng dụng tính cổng theo **điểm gốc của mô hình** và chỉ tính cổng hiện tại. Khoảng cách đến tâm cổng phải không quá **4,5 m trong không gian ba chiều**. Ứng dụng không kiểm tra toàn bộ sải cánh có lọt qua vòng hay không.

| Vị trí so với tâm cổng | Khoảng cách thực | Kết quả khi đúng thứ tự |
|---|---:|---|
| Lệch ngang 4 m, đúng độ cao | 4 m | Được tính |
| Lệch ngang 4 m, cao hơn 3 m | 5 m | Chưa được tính |
| Ngay trên tâm, Y = 11 m trong khi tâm ở Y = 6 m | 5 m | Chưa được tính dù chỉ dẫn ngang ghi 0 m |

Trong ví dụ thứ hai, khoảng cách được tính bằng căn bậc hai của `4² + 3²`. Muốn sửa, hãy đưa Y về gần 6 m rồi căn lại X và Z. Nếu đã bay quá cổng ở hướng 000°, nhấn ngắn **S** để lùi hoặc dùng phím ngược với hướng vừa đi.

Sau cổng 4, điều kiện hoàn thành là **Y = 0 và khoảng cách ngang từ tâm sân không quá 3,5 m**. Do bán kính đáp nhỏ hơn bán kính tính cổng, bạn có thể đã qua cổng 4 nhưng vẫn cần bay thêm về giữa sân.

### Đối chiếu với chuyến mẫu

Đây là số liệu từ bản **Bay mẫu** tích hợp trong F6. Thời gian tính từ lúc bắt đầu bản mẫu. Bạn không cần bấm phím chính xác đến từng phần giây để hoàn thành bài.

| Thời gian mô phỏng | Điều xảy ra |
|---|---|
| 0 đến 1,2 s | Bay lên, nhả lệnh ở Y khoảng 5,04 m |
| 2,0 s | Y khoảng 5,98 m, bắt đầu tiến |
| 5,7 s | Cổng 1 được tính khi Z khoảng 17,54 m |
| 6,4 s | Nhả lệnh tiến ở Z khoảng 21,04 m |
| 7,2 s | Bắt đầu dịch phải khi Z khoảng 21,98 m |
| 12,4 s | Bắt đầu lùi |
| 17,6 s | Bắt đầu dịch trái về sân |
| 22,8 s | Yêu cầu hạ cánh |
| Khoảng 24,88 s | Đáp xong, đường bay được tính hoàn tất |
| 26,15 s | Hết bản ghi mẫu |

Điểm đáng chú ý là **cổng 1 đã được tính trước khi bản mẫu nhả lệnh tiến khoảng 0,7 giây**. Đổi ngay sang D lúc vừa thấy cổng 2 có thể làm quỹ đạo cắt góc quá sớm.

### Khi bay tới biên

Sân giới hạn X và Z từ −60 đến +60 m, Y từ 0 đến 40 m. Các dãy núi xung quanh là cảnh minh họa nằm ngoài khu tập.

- **Biên sân tập · Quay về giữa sân** xuất hiện gần mép. Chuyển động đi xa hơn theo trục chạm biên sẽ dừng. Ví dụ ở X = 60 và hướng 000°, giữ **A** để quay vào.
- **Chạm trần 40 m · Hạ độ cao** xuất hiện gần trần. Thả **↑** rồi giữ **↓** để xuống.
- Cảnh báo biên hoặc trần có thể tạm thay dòng chỉ hướng cổng. Đi lại vào bên trong để thấy chỉ dẫn.

## 7. Tùy chỉnh điều khiển

### Bài 6 · Đổi phím và thử hai cần lái

**Phần A — Đổi phím trên bàn phím**

1. Chọn **Đổi phím**. Ứng dụng tạm ngưng mô phỏng và hiển thị chín thao tác có thể gán lại.
2. Chọn **Lên · ↑**, nhấn chữ **I**. Kiểm tra nhãn đổi thành **Lên · I**.
3. Chọn **Đóng**. Chờ **Đang chạy** hoặc bấm **Tiếp tục** nếu đã tạm dừng trước đó. Bấm vào vùng 3D rồi giữ **I**. Y sẽ tăng.
4. Mở lại **Đổi phím**, chọn **Mặc định** rồi **Đóng** để dùng lại phím ↑ cho các bài sau.

Bạn có thể gán chữ cái A–Z, phím số 0–9 ở hàng số hoặc bốn phím mũi tên. Nếu phím đã thuộc thao tác khác, **hai thao tác sẽ đổi phím cho nhau**. Ví dụ, từ cấu hình mặc định, nếu gán **W** cho **Lên**, phím **↑** sẽ chuyển sang **Tiến**. Kiểm tra nhãn cả hai nút trước khi cất cánh.

Cấu hình được lưu trong trình duyệt khi được phép. Cửa sổ riêng tư, địa chỉ localhost khác hoặc tệp offline có thể dùng vùng lưu riêng. Nếu thấy thông báo **Phím chỉ có hiệu lực trong phiên này**, hãy kiểm tra lại sau khi mở trang lần sau. **Đặt lại** chuyến bay không xóa cấu hình phím.

**Phần B — Dùng cảm ứng hoặc chuột**

Chọn **Cần lái** ở bảng điều khiển. Hai vòng tròn xuất hiện thay cho tám nút giữ. Chạm gần tâm rồi kéo dần ra ngoài. Kéo càng xa tâm thì lệnh càng mạnh. Vùng nhỏ khoảng 15% quanh tâm giúp tránh nhận thao tác chạm nhẹ ngoài ý muốn.

| Cần | Đẩy lên / kéo xuống | Kéo trái / phải |
|---|---|---|
| Trái · **Di chuyển** | Tiến / lùi | Dịch trái / phải |
| Phải · **Xoay · Lên xuống** | Tăng / giảm độ cao | Xoay thân trái / phải |

1. Khi ở trên sân, đẩy cần **phải** lên để cất cánh. Thả khi gần độ cao mong muốn.
2. Đẩy cần **trái** lên để tiến. Thử kết hợp hai cần bằng hai ngón để vừa tiến vừa tăng độ cao.
3. Thả cả hai, chờ ổn định rồi chạm **Hạ cánh tự động**.
4. Chọn **Bàn phím** để hiện lại các nút giữ.

**Tự kiểm tra.** Khi thả tay, chấm trên cần trở về giữa. Nếu Mk.II chỉ xoay tại chỗ, bạn đang kéo cần phải sang ngang. Muốn dịch ngang mà giữ góc hướng, dùng cần trái khi đã rời sân.

### Dùng tay cầm vật lý

1. Kết nối tay cầm với thiết bị rồi mở ứng dụng. Bấm một nút để trình duyệt nhận thiết bị, sau đó thả các nút và đưa cả hai cần về giữa.
2. Khi chuyến bay đang chạy, mở **Nhật ký bay** và đọc mục **Tay cầm**. Nếu thấy **Thả cần về giữa**, đóng nhật ký, thả cả hai cần và nút hạ cánh, chờ một nhịp rồi thử lại.
3. Dùng cần trái và phải như bảng cảm ứng. Nút đầu tiên theo ánh xạ chuẩn, thường là **A**, yêu cầu hạ cánh. Hãy nhấn rồi thả.
4. Sau khi tạm dừng, chuyển thẻ trình duyệt hoặc đổi thiết bị, đưa các cần về giữa và thả nút trước khi lái tiếp.

Ứng dụng dùng tay cầm đầu tiên mà trình duyệt nhận theo chuẩn `standard`, có ít nhất bốn trục. Lệnh từ tay cầm, cần cảm ứng và bàn phím có thể cộng hoặc triệt tiêu nhau. Nếu mô hình tự trôi, hãy thả toàn bộ thiết bị rồi thử từng thiết bị riêng. **Đổi phím** chỉ đổi bàn phím. Khả năng nhận tay cầm thật còn phụ thuộc thiết bị và trình duyệt.

## 8. Nhật ký bay và phát lại

### Đọc thống kê

Mở **Nhật ký bay** ở đầu trang. Mô phỏng tạm ngưng trong khi hộp thoại mở.

| Dòng trong nhật ký | Ý nghĩa |
|---|---|
| **Thời gian** | Số giây mô phỏng đã trôi qua trong chuyến đang xem, kể cả thời gian đứng yên khi đồng hồ chạy |
| **Quãng đường** | Tổng đoạn đường đã di chuyển trong không gian ba chiều, gồm cả lên và xuống |
| **Cao nhất** | Độ cao lớn nhất đã đạt kể từ đầu chuyến đang xem |
| **Nhanh nhất** | Tốc độ tổng lớn nhất đã đạt |
| **Đường bay** | Số cổng đã qua, từ 0/4 đến 4/4, hoặc **Hoàn tất** sau khi đáp đúng sân |
| **Tay cầm** | Trạng thái nhận thiết bị của phiên hiện tại |
| **Bản ghi chuyến bay của bạn** | Thời lượng đã ghi của phiên bạn tự lái, kể cả khi các số phía trên đang mô tả bản mẫu hoặc tệp vừa mở |

**Ví dụ.** Bạn bay lên 6 m, đi đủ bốn cạnh dài 22 m rồi hạ xuống 6 m. Quãng đường ước tính là `6 + 4 × 22 + 6 = 100` m. Bản mẫu ghi khoảng 99,9 m dù vị trí cuối gần trùng vị trí đầu. Quãng đường cộng cả hành trình, còn X, Y, Z chỉ cho biết vị trí tại thời điểm đang xem.

### Các nút trong khi lái và xem lại

| Nút | Điều xảy ra |
|---|---|
| **Nhật ký bay → Phát lại** | Xem từ đầu bản ghi do bạn tự lái. |
| **Bay mẫu** | Mở chuyến bốn cổng có sẵn. |
| **Mở JSON** | Kiểm tra tệp rồi phát từ đầu nếu hợp lệ. Chuyến tự lái vẫn được giữ. |
| **Lưu JSON** | Tải bản ghi **do bạn tự lái** với tên `vulture-flight.json`. Nút này không sao chép bản mẫu hoặc tệp đang xem. |
| **Đóng** | Đóng nhật ký, trở về chế độ bạn đang dùng trước khi mở hộp thoại. |
| **Tạm dừng / Tiếp tục** | Dừng hoặc tiếp tục bản đang xem. Khi đã hết, nút **Phát lại** ở bảng điều khiển sẽ phát lại chính bản vừa hết. |
| **Xem từ đầu** | Khi đang xem lại, nút này thay **Đặt lại**. Nó khởi động lại bản đang phát, giữ chuyến tự lái. |
| **Về chuyến bay đang dở** | Thoát bản đang xem, khôi phục vị trí và tiến độ tự lái, chuyển sang **Bám đuôi** rồi chờ bạn bấm **Tiếp tục**. |

Khi bắt đầu xem lại, camera mặc định là **Điện ảnh**. Bạn có thể đổi camera và tạm dừng để quan sát. Lệnh điều khiển bay bị khóa trong lúc phát. Bạn không thể tiếp quản mô hình giữa một bản ghi nhập từ tệp.

### Bài 7 · Lưu chuyến bay, xem lại và quay về đúng vị trí

1. Sau khi đã lưu chuyến bốn cổng, hãy bắt đầu một chuyến mới bằng **Đặt lại**. Cất cánh và bay tiến vài mét. Bấm **Tạm dừng**, ghi lại X, Y, Z, hướng và Tick.
2. Chọn **Nhật ký bay → Lưu JSON**. Đổi tên tệp vừa tải thành `chuyen-ngan.json`. Giữ tệp này để thử lại ở bước 4.
3. Chọn **Phát lại**. Đổi từ **Điện ảnh** sang **Buồng lái**, chờ đến **Đã phát hết**. So sánh X, Y, Z và Tick với bước 1.
4. Mở **Nhật ký bay → Mở JSON**, chọn `chuyen-ngan.json`. Chờ phát hết rồi thử **Xem từ đầu**.
5. Khi đang xem, mở **Nhật ký bay → Bay mẫu**. Sau vài giây, chọn **Nhật ký bay → Về chuyến bay đang dở**.

**Tự kiểm tra.** Bạn trở lại tọa độ và Tick của bước 1 trong trạng thái **Tạm dừng**, dù vừa xem một hành trình khác. Bấm **Tiếp tục** để tự lái. Camera lúc trở lại là **Bám đuôi**.

### Giới hạn bản ghi

- Mỗi chuyến tự ghi **36.000 tick đầu tiên**, tương đương **10 phút mô phỏng**. Đồng hồ bắt đầu khi ứng dụng chạy hoặc khi bạn đặt lại, kể cả lúc chưa cất cánh.
- Tạm dừng, mở nhật ký, mở hộp đổi phím hay xem một bản ghi khác không tiêu tốn thời lượng của chuyến tự lái.
- Khi xuất hiện **Đã đạt giới hạn 10 phút**, bạn vẫn lái tiếp được nhưng phần sau mốc đó không được ghi. Muốn ghi lượt mới, hãy lưu trước rồi đặt lại. Bấm **Lưu JSON** không tự bắt đầu một lượt mới.
- Tệp chứa các lệnh theo thời gian. Nó không chứa video, góc camera hoặc cấu hình phím. Nếu cần xem trên máy khác, hãy mang cả `offline.html` và bản ghi JSON tương thích sang máy đó.

## 9. Thực hành với tệp JSON

### Bài 8 · Tạo chuyến bay 8 giây có thể lặp lại

Bài này dành cho người muốn hiểu cách phát lại. Bạn có thể bỏ qua nếu chỉ muốn tự lái.

1. Mở Notepad hoặc trình soạn thảo văn bản thuần. Sao chép **toàn bộ** khối bên dưới.
2. Chọn **Save As**, đặt tên `bay-8-giay.json`. Trên Windows, chọn **All files** để tránh đuôi `.txt`. Lưu bằng UTF-8.
3. Trở lại Flight Simulator, chọn **Nhật ký bay → Mở JSON** và chọn tệp vừa lưu.
4. Chuyển sang **Bám đuôi** hoặc **Buồng lái** để theo dõi. Chờ đến **Đã phát hết**, mở nhật ký để đối chiếu.

```json
{
  "version": 3,
  "seed": 43127,
  "ticks": 480,
  "events": [
    [0,   0, 1, 0, 0, 0],
    [60,  0, 0, 0, 0, 0],
    [120, 0, 0, 0, 1, 0],
    [180, 0, 0, 1, 0, 0],
    [240, 0, 0, 0, 0, 0],
    [300, 0, 0, 0, 0, 1],
    [301, 0, 0, 0, 0, 0]
  ]
}
```

| Thời gian | Điều bạn sẽ thấy |
|---|---|
| 0–1 s | Mk.II bay thẳng lên |
| 1–2 s | Thả lệnh, ổn định gần Y = 5 m |
| 2–3 s | Xoay phải tại chỗ từ 000° tới 090° |
| 3–4 s | Tiến theo hướng +X |
| 4–5 s | Giảm tốc, dừng gần X = 5 m |
| 5–8 s | Nhận lệnh hạ cánh, chạm sân rồi đứng yên |

**Tự kiểm tra.** Khi phát hết, Tick bằng **480**, hướng **090°**, X gần **5 m**, Y và Z gần **0 m**. HUD hiện **Trên mặt đất**. Nhật ký ghi khoảng **15 m** và **0/4 cổng** vì chuyến này không đi qua cổng 1.

### Cách đọc dữ liệu

Bốn trường ngoài cùng gồm `version` là phiên bản định dạng, `seed` nhận diện cảnh tập, `ticks` là tổng số bước và `events` là các thời điểm thay đổi lệnh. Với bản F6 hiện tại, phiên bản bản ghi là **3**, hạt giống cảnh là **43127**.

Mỗi hàng trong `events` có sáu giá trị theo thứ tự sau.

| Vị trí | Ý nghĩa | Cách đọc |
|---|---|---|
| 1 | Tick bắt đầu | Chia cho 60 để ra giây mô phỏng |
| 2 | Dịch ngang | −1 sang trái, +1 sang phải |
| 3 | Độ cao | −1 xuống, +1 lên |
| 4 | Tiến hoặc lùi | −1 lùi, +1 tiến |
| 5 | Xoay thân | −1 xoay trái, +1 xoay phải |
| 6 | Yêu cầu hạ cánh | 1 để yêu cầu, 0 khi không gửi lệnh mới |

Ví dụ, hàng `[120, 0, 0, 0, 1, 0]` bắt đầu xoay phải ở giây thứ 2. Hàng tại tick 180 thay lệnh xoay bằng lệnh tiến. Ở tick 300, ứng dụng nhận yêu cầu hạ cánh trong một bước. Trả cờ này về 0 ở tick 301 vẫn cho phép quá trình hạ tự động tiếp tục.

Muốn tự thử thêm, đổi giá trị xoay tại tick 120 từ `1` thành `-1` và lưu thành tệp khác. Dự đoán hướng cuối trước khi mở. Bạn sẽ thấy **270°** và X gần **−5 m**.

Ứng dụng chỉ nhận tệp tối đa 4.000.000 byte, từ 1 đến 36.000 tick, đúng bốn trường ngoài cùng. Danh sách sự kiện phải bắt đầu từ tick 0 và tăng nghiêm ngặt. Mỗi tick sự kiện phải nhỏ hơn `ticks`. Bốn trục dùng giá trị từ −1 đến 1. Trong JSON, dùng dấu chấm cho số thập phân và không thêm chú thích.

## 10. Khắc phục sự cố

### Mở ứng dụng

| Hiện tượng | Cách xử lý |
|---|---|
| Trình duyệt hiện mã HTML hoặc trang GitHub | Mở đường dẫn đến `offline.html` trên GitHub, chọn **Download raw file** rồi mở tệp đã tải. |
| Màn hình dừng ở **Đang tải mô hình Mk.II…** | Kiểm tra bạn có bấm đúp `index.html` không. Dùng `offline.html` hoặc mở qua localhost như mục 1. Nếu cần, thử lại bằng trình duyệt Chromium trên máy tính. |
| Địa chỉ `127.0.0.1` không mở được | Kiểm tra cửa sổ máy chủ còn chạy. Nếu cổng 8000 bận, đổi sang 8001 trong cả câu lệnh và địa chỉ. Địa chỉ này chỉ trỏ đến chính máy đang mở trình duyệt. |
| Báo 404 hoặc **Không tìm thấy viewer** | Khởi động lại máy chủ từ thư mục có cả `apps` và `Vulture_MkII_Jet_Variant`. Chạy trong riêng thư mục `apps/flight` sẽ thiếu đường dẫn tới viewer. |
| Báo **Viewer nền đã đổi** | Lấy lại ứng dụng và viewer từ cùng phiên bản của nhánh hoặc dùng bản offline nguyên vẹn. |
| Báo **Không khởi tạo được WebGL 2** | Kiểm tra hỗ trợ WebGL 2 và tăng tốc đồ họa của trình duyệt. Nếu máy hoặc trình duyệt chặn tính năng này, thử một thiết bị khác. |
| Khung hình chậm hoặc bị mất WebGL | Thử thu nhỏ cửa sổ và đóng các thẻ 3D khác. Nếu ứng dụng báo **Mất WebGL**, bạn cần tải lại trang. Phần bản ghi chưa lưu có thể mất. |

### Lái, qua cổng và phát lại

| Hiện tượng | Cách xử lý |
|---|---|
| Bấm **W** nhưng Mk.II vẫn đứng tại sân | Kiểm tra Y. Cất cánh bằng **↑** trước rồi mới giữ W. |
| Phím cách không tạm dừng sau khi đóng hộp thoại | Chờ trạng thái **Đang chờ** kết thúc. Bấm vào vùng 3D để chuyển bàn phím về cảnh bay hoặc dùng nút **Tạm dừng**. |
| Chuyển thẻ rồi quay lại thấy mô hình không bay tiếp theo hướng cũ | Thả và nhấn lại phím. Với tay cầm, đưa hai cần về giữa và nhả nút trước khi lái. |
| Bấm phím nhưng hướng đi khác bảng | Kiểm tra **Hướng**, nhãn phím, các cần đang nghiêng và camera. Nếu cần, chọn **Đổi phím → Mặc định** và **Bám đuôi**. |
| Bấm **L** không thấy đáp hoặc nút hạ cánh bị mờ | Thả lệnh lên. Kiểm tra bạn còn trên không, không tạm dừng, không phát lại và chưa ở chế độ hạ tự động. |
| Thấy **0 m** nhưng chưa được tính cổng | So Y với độ cao mục tiêu. Khoảng cách trên chỉ dẫn chỉ tính theo phương ngang. |
| Đã qua 4 cổng mà chưa hoàn tất | Đưa X và Z gần 0, đợi giảm tốc rồi hạ cánh trong vòng bán kính 3,5 m. |
| Không nhìn thấy Mk.II hoặc không kéo được camera | **Buồng lái** ẩn thân. Đổi sang **Xoay tự do → Căn góc nhìn** để quan sát từ ngoài. |
| Các nút lái bị khóa, thấy **Xem từ đầu** | Mở **Nhật ký bay → Về chuyến bay đang dở**, chờ hiện **Tạm dừng** rồi chọn **Tiếp tục**. |
| Nhật ký báo **Chưa kết nối** | Kiểm tra trình duyệt đã nhận tay cầm, bấm một nút rồi thả, đóng nhật ký để phiên tự lái chạy một lúc và mở lại. |
| Nút **Lưu JSON** hoặc **Phát lại** trong nhật ký bị mờ | Chuyến của bạn chưa ghi được bước nào. Trở về phiên tự lái, để Tick tăng rồi mở lại nhật ký. |
| Tệp đã lưu chỉ thấy đứng yên hoặc khác chuyến đang xem | **Lưu JSON** xuất phiên tự lái, kể cả lúc bạn đang xem mẫu. Kiểm tra dòng **Bản ghi chuyến bay của bạn** và giới hạn 10 phút đầu. |
| **Mở JSON** báo lỗi | Kiểm tra tệp có phải bản ghi Flight Simulator phiên bản 3 hay không. Tệp dự án Mechanical Design Studio hoặc tệp JSON có trường thừa sẽ bị từ chối. Dùng bài 8 để thử một tệp hợp lệ. |

## Giới hạn và tài liệu liên quan

Flight Simulator là trò chơi bay arcade trên một sân tập hư cấu. Tốc độ, góc xoay, giới hạn sân và cách chuyển tư thế là các quy tắc của trò chơi. Không dùng chúng để đánh giá khả năng bay thật. Ứng dụng chưa mô phỏng va chạm của từng bộ phận với địa hình, nội thất buồng lái tương tác hoặc phát lại góc camera.

Các bài tập trên dùng cấu hình phím mặc định của F6. Bản offline và bản chạy qua máy chủ đã được thử trong Chromium. Thiết bị cảm ứng được giả lập, tay cầm được kiểm tra bằng dữ liệu mô phỏng. Hiệu năng trên điện thoại, tay cầm vật lý và các trình duyệt khác có thể khác.

- [README và cách chạy nhanh](FLIGHT_README.md)
- [Cách ghép mô hình 3D và điều khiển ở F1](F1_INTEGRATION.md)
- [Quy tắc bay và góc nhìn ở F2–F3](F2_F3_INTEGRATION.md)
- [Sân tập, định dạng bản ghi, bản offline và kết quả đo hiệu năng F4–F6](F4_F6_RELEASE.md)
- [Lộ trình và checklist kiểm thử](FLIGHT_DEVELOPMENT_GUIDE.md)
