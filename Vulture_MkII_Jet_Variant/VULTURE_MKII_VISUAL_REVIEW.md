# Đánh giá ngoại hình Vulture Mk.II

Đầu và dáng cánh tạo được hình chim săn mồi ngay khi nhìn từ trên xuống. Cụm cổ chân là chi tiết cơ khí thuyết phục nhất vì có thể phân biệt càng đỡ, moay-ơ, đầu bu-lông và ty trượt. Đuôi cũng có lớp vỏ sáng tách rõ khỏi lõi tối. Hai cụm này là mẫu để hoàn thiện các vùng còn lại. [Cụm cổ chân](viewers/vulture_mkii.html#L405) · [Các lớp trên lông đuôi](viewers/vulture_mkii.html#L205)

Bản đánh giá dựa trên tệp HTML đính kèm, trùng với viewer tại commit `c5fc2e5`. Các nhận xét ưu tiên những thay đổi có thể thấy trực tiếp trong mô hình số.

## Ưu tiên cao

### 1. Đưa toàn bộ cánh vào khung và mở góc nhìn khoang lái

Ở cửa sổ 1440 × 900 và khung di động mô phỏng 390 × 844, tư thế **Đứng · mở cánh** trong **Góc tổng thể** bị cắt đầu cánh ở mép phải. Khi chọn **Quỳ · mở khoang lái** rồi chuyển sang **Khoang lái**, các mảng vỏ và thanh khung chiếm gần hết hình, chỉ còn một phần màn hình và ghế. Khung tổng thể hiện lấy tâm thân và khoảng lùi cố định theo từng góc. [Mã đặt camera](viewers/vulture_mkii.html#L760)

Căn góc tổng thể theo biên của mô hình ở tư thế đang chọn, chừa lề hai bên và phía trên. Đặt góc cận khoang lái từ trước, hơi lệch sang bên, hướng vào mép cửa khi mở. **Đạt khi** hai đầu cánh và bàn chân đều nằm trong khung tổng thể, còn góc khoang lái thấy cùng lúc mép cửa, ghế và ít nhất một bậc lên xuống.

### 2. Làm chân có cảm giác chịu tải

Ở góc ngang, bàn chân đọc như một mũi nêm dài và hẹp. Bóng nền là một mảng mờ chung dưới thân, khiến điểm tiếp đất dưới từng đế khó nhận ra. Thêm gờ đế và rãnh chống trượt ở cận cảnh, làm phần gót dễ phân biệt hơn, giữ mũi nêm để duy trì dáng chân chim. Trong cảnh, thêm bóng tiếp xúc theo từng đế và đệm gối, đồng thời giảm độ nổi của lưới sàn. **Đạt khi** góc ngang cho thấy rõ phần đế đang tựa trên sàn khi đứng, và người xem nhận ra điểm tựa ở gối khi quỳ. [Đế chân và mũi nêm](viewers/vulture_mkii.html#L440) · [Bóng nền](viewers/vulture_mkii.html#L92)

### 3. Làm khoang lái trông như một khoang kín có lối vào

Nhìn từ trên trong **Đứng · mở cánh**, vẫn thấy khoảng hở phía trên khoang và màu ghế phía trong. Khi quỳ, bậc lên xuống có sẵn nhưng mép cửa, vị trí bám tay và mặt bậc khó phân biệt giữa các khối xung quanh. Thêm viền cửa, đường gioăng, tấm che phần nóc và dấu chống trượt trên bậc. Một tay nắm và một hình người theo tỉ lệ, hiển thị tùy chọn trong cảnh quỳ, giúp người xem hình dung đường lên. **Đạt khi** trạng thái đóng có đường ráp cửa rõ, còn trạng thái mở cho thấy thứ tự từ mặt đất lên bậc, tới tay nắm rồi vào ghế. Khi cần xem riêng nội thất, bật **Buồng lái** và tắt **Vỏ giáp**. [Khung, bậc và ghế](viewers/vulture_mkii.html#L247) · [Nắp trước](viewers/vulture_mkii.html#L277) · [Điều khiển các lớp](viewers/vulture_mkii.html#L510)

## Ưu tiên tiếp theo

### 4. Phân biệt vật liệu bằng phản xạ và độ nhám

Các tấm đã có nhiều sắc xám, nhưng vật liệu thường dùng chung `metalness = 0.65` và `roughness = 0.41`. Dưới cùng ánh sáng, sơn vỏ, kim loại ở khớp và đệm đen có phản xạ khá giống nhau. Tách ba nhóm dễ đọc trước khi thêm họa tiết. Cho vỏ sơn phản xạ mềm, ty và mặt moay-ơ bắt sáng rõ hơn, đế và gioăng có bề mặt mờ. Tập trung vết cọ nhẹ vào bậc lên xuống và mép tấm thường được mở. **Đạt khi** nhận ra ba nhóm ở cận cảnh cổ chân và thân, kể cả khi chúng có màu gần nhau. [Thiết lập ánh sáng và vật liệu](viewers/vulture_mkii.html#L82) · [Hàm tạo vật liệu](viewers/vulture_mkii.html#L118)

### 5. Làm rõ các đoạn cánh và vị trí gập

Góc trên cho thấy hàng tấm sáng lặp dọc mép cánh. Khi tắt **Vỏ giáp**, có thể đọc được dầm và chỗ phân đoạn, nhưng các điểm gập kém nổi bật khi bật vỏ. Lấy chi tiết ở cổ chân làm mẫu cho ngoại hình khớp cánh. Tạo đường ngắt giữa tấm vỏ ở ranh giới đoạn gập, nhấn nắp trục và đặt dấu căn nhỏ ở đúng chỗ chuyển động. Giữ các tấm ở giữa mỗi đoạn nhất quán để đường nét tổng thể vẫn gọn. **Đạt khi** có thể chỉ ra gốc, khuỷu và khớp đầu cánh ở cả hai tư thế mở và gập với lớp vỏ đang bật. [Dầm và các tấm vỏ cánh](viewers/vulture_mkii.html#L323)

### 6. Cho động tác quỳ một nhịp đặt tải rõ ràng

Hoạt ảnh đã dành phần cuối cho nắp mở, trong khi các khớp hạ thân dùng chung một đường nội suy. Làm rõ ba nhịp bằng một khoảng dừng ngắn khi gối chạm sàn, sau đó mới mở nắp và đưa bậc ra. Kiểm tra cả chiều đứng lên để tư thế không có cảm giác trượt trên sàn. **Đạt khi** hướng nhìn ngang cho thấy đế giữ điểm tựa trong lúc hạ, gối ổn định trước khi cửa mở và các mảng vỏ nhìn thấy được giữ khoảng hở trong suốt chuyển động. [Chuyển động mở cửa và bậc](viewers/vulture_mkii.html#L696) · [Cách xác định điểm tựa theo sàn](viewers/vulture_mkii.html#L732)

## Cách đối chiếu sau khi chỉnh

Dùng cùng tư thế, góc nhìn và mức bật các lớp để so sánh trước và sau. Kiểm tra góc tổng thể ở cả khung máy tính và khung di động. Chụp **Góc tổng thể** và **Nhìn từ trên** khi mở cánh, **Nhìn ngang** khi gập cánh và khi quỳ, cùng các góc cận **Khớp cổ chân**, **Khoang lái** và **Giáp lông đuôi**. Xem lại lúc quỳ và đứng lên ở tốc độ chậm để kiểm tra tiếp xúc với sàn và thứ tự chuyển động. [Viewer Vulture Mk.II](viewers/vulture_mkii.html)
