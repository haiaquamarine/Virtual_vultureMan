# M2–M3 · Chỉnh thử mô hình và đọc kết quả lắp khít

Hãy [chạy Studio từ gốc repo](MECHANICAL_README.md#chạy-studio). Việc chỉnh sửa diễn ra trong bộ nhớ của trang. Tệp JSON lưu các thay đổi đã áp dụng. Bạn có thể mở [viewer nền](../Vulture_MkII_Jet_Variant/viewers/vulture_mkii.html) ở thẻ khác để so sánh.

## Thử một thay đổi có thể kiểm chứng

1. Tải lại Studio để có cấu hình mặc định. Giữ tư thế **Đứng mở cánh** và chọn **Nắp khoang lái**. Nhấn **Cận cảnh**. Kéo để xoay, lăn chuột hoặc chụm hai ngón để đổi khoảng cách.
2. Mở **Lắp khít**. Ở phạm vi **Đang chọn**, có 7 cặp liên quan đến nắp trong tổng số 5.949 cặp nhóm. Bấm vào từng dòng để đưa camera đến cặp tương ứng.
3. Về **Tham số**. Nhập lần lượt `1.2` cho tỉ lệ rộng, `0.1` cho dịch vỏ Z, `0.06` cho dịch bản lề Y và `0.3` cho bù góc X. Các thay đổi hiện ngay trên mô hình. Bảng **Thay đổi** so sánh bản xem trước với bản đã áp dụng.
4. Mở lại **Lắp khít**. Tổng toàn mô hình là **5.951** cặp. Giữ nguyên các bộ lọc khi so sánh. Chênh lệch hai cặp trong tổng số chưa cho biết bề mặt nào thật sự giao nhau.
5. Về **Tham số** và chọn **Bỏ xem trước**. Tổng trở về 5.949. Nếu muốn giữ phương án, thử lại và chọn **Áp dụng**. Lúc này bảng thay đổi so với mặc định.
6. Chọn **Lưu JSON** để tải `vulture-design-v2.json`. Thử **Khôi phục toàn bộ mặc định**, sau đó **Nạp JSON**. Kiểm tra bản xem trước rồi mới áp dụng. Có thể hoàn tác cả lần khôi phục.

**Hoàn tác** và **Làm lại** lưu tối đa 50 bước đã áp dụng trong phiên. Khi có bản xem trước, hãy áp dụng hoặc bỏ trước khi chuyển lịch sử hay nạp tệp. Ngoài ô nhập liệu, dùng Ctrl/Cmd + Z để hoàn tác, Ctrl/Cmd + Shift + Z để làm lại. Áp dụng phương án mới sau khi hoàn tác sẽ xóa nhánh làm lại.

## Phạm vi tham số M2

Danh sách chọn gồm 451 nhóm của [kiểm kê M1](M1_INVENTORY.md). Có thể bấm trực tiếp lên mesh đang hiện. Bảy chi tiết lớp L2 sau cho phép chỉnh thử. Các nhóm khác chỉ đọc.

| Chi tiết | ID theo M1 |
|---|---|
| Nắp khoang lái | `cockpit.hatch.l2.breastplate` |
| Nóc khoang lái | `body.waist.l2.cabin-roof` |
| Bệ cửa | `body.waist.l2.door-sill` |
| Giáp cẳng chân trái và phải | `leg.left.knee.l2.shin-armor`, `leg.right.knee.l2.shin-armor` |
| Vỏ bàn chân trái và phải | `leg.left.foot.l2.foot-shell`, `leg.right.foot.l2.foot-shell` |

Các miền dưới đây là **giả định thử nghiệm** do Studio đặt. Hệ trục của mô hình có +X sang phải, +Y lên trên và +Z ra trước. Các trục cục bộ đổi hướng theo khớp cha.

| Khóa | Miền | Mặc định và tác động |
|---|---|---|
| `width` | 0.8 đến 1.2 | 1, nhân tỉ lệ X cục bộ của riêng mesh |
| `offsetZ` | −0.1 đến 0.1 m | 0, cộng vào Z trong hệ cha của mesh |
| `color` | `#RRGGBB` | Màu từ vật liệu viewer, không đổi hộp bao |
| `pivotY` | −0.06 đến 0.06 m | 0, dịch khớp nắp và các con theo Y của cha khớp |
| `angle` | −0.3 đến 0.3 rad | 0, cộng vào góc X của khớp nắp sau khi tính tư thế |

Hai dòng cuối chỉ áp dụng cho nắp. Góc bù không giải quyết chênh lệch góc mở giữa đặc tả và viewer ở M1-04. Studio tính tư thế bằng bản riêng của viewer rồi chép các biến đổi sang cây hiển thị. Bảy mesh chỉnh được có bản sao hình học và vật liệu riêng. Mỗi lần cập nhật đều bắt đầu từ tư thế tham chiếu để tránh tích lũy sai lệch khi kéo thanh chỉnh.

### Cấu hình và nguồn dữ liệu

Ví dụ tệp v2 hợp lệ cho một thay đổi chiều rộng.

```json
{
  "designVersion": 2,
  "baselineSha256": "4ee3e97e854eefbc8de4aa4104afbe208894b7319338a1deda33bdb0b803ac59",
  "units": {"length": "m", "angle": "rad", "time": "s"},
  "changes": {"cockpit.hatch.l2.breastplate": {"width": 1.1}}
}
```

- Tệp chứa các tham số chỉnh sửa, không lưu tư thế, bộ lọc, camera, trạng thái lớp hoặc lịch sử. Khóa vắng mặt dùng mặc định. Tệp được xử lý cục bộ, tối đa 1 MiB.
- [Bộ đọc](../apps/mechanical/src/parameters.mjs) kiểm tra phiên bản, SHA-256, đơn vị, ID, kiểu, miền và các khóa được phép trước khi thay bản xem trước. Nếu nhập sai, sửa trường báo lỗi hoặc bỏ bản xem trước. Không thể sửa quan hệ cha qua v2.
- V1 là kiểm kê, chưa có tham số cho người dùng. Tạo bằng `node apps/mechanical/tools/inventory.mjs --json > inventory.json` từ gốc repo. Studio kiểm tra cả chu trình và cha bị thiếu. Chỉ khi dữ liệu khớp kiểm kê hiện hành mới chuyển sang mặc định v2. Nếu đang có thay đổi đã áp dụng, việc nạp v1 sẽ cho xem trước thao tác đưa chúng về mặc định.

## Đọc kết quả M3

Mỗi lần mở **Lắp khít**, Studio dùng trạng thái hiện tại, gồm cả thay đổi đang xem trước. Chọn **Toàn mô hình** để bỏ giới hạn theo chi tiết, rồi lọc theo loại hoặc tìm theo tên hay ID. Chọn **Toàn cảnh** để xem lại cả mô hình.

- **Ứng viên** nghĩa là hộp bao song song trục thế giới (AABB) chồng lên nhau trên cả ba trục vượt ngưỡng số. Ví dụ hai thanh dài đặt chéo song song có thể nằm cách nhau trong khi hai hộp bao chồng lên nhau.
- **Chạm hộp** gồm các trường hợp sát biên trong sai số số học 0.000001 m. Cặp tách rời vượt ngưỡng trên bất kỳ trục nào sẽ không liệt kê. Ngưỡng này không phải dung sai lắp ráp.
- **Ngoại lệ** vẫn xuất hiện và có lý do. Chỉ cặp `ankle-shaft` và `ankle-sleeve` thuộc cùng `leg.left.knee.l1` hoặc cùng `leg.right.knee.l1` được bỏ qua ở ba tư thế trong bảng. Trong viewer, `ankleLinks` đặt trục trượt bên trong ống bọc. Không mở rộng ngoại lệ sang các chi tiết lân cận.

[Thuật toán M3](../apps/mechanical/src/clearance.mjs) biến đổi từng đỉnh bằng ma trận thế giới của mesh rồi lấy các cực trị XYZ. Bước sắp xếp theo X giúp loại sớm các hộp ở xa nhau trong **một tư thế tĩnh**. Phép kiểm tra dùng 882 mesh hình học đang gắn, loại 82 hiệu ứng và 10 mesh rời. Ẩn lớp bằng L0–L3 chỉ đổi hình hiển thị. Bật **Chỉ kiểm tra lớp đang hiển thị** để loại cả mesh bị ẩn hoặc trong suốt hoàn toàn.

Mỗi dòng gộp các cặp mesh giữa hai nhóm M1 khác nhau. Nếu có cả chạm và chồng lấn, ưu tiên ví dụ chồng lấn. Khung xanh ngọc A và cam B đánh dấu **một cặp mesh đại diện**. ΔXYZ là độ dài phần chung có dấu của hai khoảng theo từng trục, tính bằng mét, hiển thị làm tròn. Số âm biểu thị khe hở trên trục đó trước khi làm tròn. Các số này không đo độ xuyên bề mặt.

### Kết quả mặc định đã tái lập

Không lọc theo lớp, loại, từ khóa hoặc chi tiết. Mỗi cặp nhóm được tính một lần.

| Tư thế | Ứng viên | Chạm hộp | Ngoại lệ | Tổng |
|---|---:|---:|---:|---:|
| Đứng mở cánh · `spread` | 5.944 | 3 | 2 | 5.949 |
| Đứng gập cánh · `ground` | 7.544 | 1 | 2 | 7.547 |
| Quỳ mở khoang · `boarding` | 7.546 | 0 | 2 | 7.548 |

[Xem lệnh kiểm thử](MECHANICAL_DEVELOPMENT_GUIDE.md). Bộ kiểm thử đối chiếu tất cả ma trận thế giới với bản tham chiếu, so tập cặp với phép duyệt mọi cặp và kiểm tra mẫu có kết quả biết trước. Đã chạy thử Studio, demo M0 và viewer bằng Chromium 143 với WebGL phần mềm ở 1440×900 và 390×844 giả lập cảm ứng.

## Vấn đề ghi nhận tại thời điểm kết thúc M3

- Chín mục trong [sổ sai khác M1](M1_DISCREPANCIES.md) vẫn chờ duyệt. Đặc tả, hình học viewer và các miền thử nghiệm tiếp tục được giữ riêng. Khi viewer đổi, cần đối chiếu mã băm, các điểm đọc mã và ánh xạ ID trước khi dùng lại.
- Nhiều cặp là các lớp lồng nhau hoặc hộp bao quá rộng. Chưa phân loại thủ công hết. M3 không xét cặp bên trong cùng nhóm và không xác nhận giao cắt tam giác. Không thấy cảnh báo cũng chưa đủ để kết luận có khoảng hở.
- Chỉ có ba tư thế tĩnh trong Studio. Chưa kiểm tra đường đi giữa chúng hoặc tính lại căn chân xuống nền theo lớp vỏ đã chỉnh. Các kiểm tra tám tư thế của M1 vẫn áp dụng cho viewer gốc.
- Chưa xác minh trên điện thoại thật, trình duyệt ngoài Chromium hoặc với GPU của người dùng. Studio cần WebGL 2, Web Crypto và giải nén gzip trong trình duyệt. Chưa có số đo hiệu năng trên thiết bị đích.
- Xem [tình trạng cập nhật ở M4–M6](M4_M6_RELEASE.md). Kết quả chỉ phục vụ xem xét hình học của mô hình ảo, không xác nhận an toàn hay khả năng chế tạo.
