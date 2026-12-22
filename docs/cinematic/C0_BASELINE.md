# C0 · Hồ sơ hình ảnh và kích thước trước khi nâng cấp

**Vulture Mk.II đang chạy trong Suite** · 22/12/2026 · [Nguồn c608090](https://github.com/haiaquamarine/Virtual_vultureMan/commit/c60809064721188fe801bb2c5e1b7f26e5f433f7) · [20 ảnh đối chiếu](reference/README.md) · [Dữ liệu đo](baseline.json) · [C0–C10](../CINEMATIC_DEVELOPMENT_GUIDE.md) · [Tiến độ](../CINEMATIC_STATUS.md)

![Mk.II mở cánh, toàn thân nhìn từ phía trước, hai đầu cánh còn đủ trong khung](reference/spread-front.jpg)

Đây là ảnh thật của viewer Mk.II trước khi nâng cấp. Ở khoảng cách này, cánh mở chữ V nông, đầu nhỏ có dải sáng hổ phách và chân thon đã tạo được hình chim săn mồi. Khi tiến gần, các mặt vỏ phẳng chiếm phần lớn khung hình. C0 giữ đường nét nhận diện, xác định những vùng đáng đầu tư và lập mốc để so sánh sau mỗi thay đổi.

## 1. Quy ước đo dùng từ C0

Dùng hệ trục tay phải của viewer. Một đơn vị bằng 1 m. +X sang phải của mô hình, +Y lên, +Z ra trước. Thời gian tính bằng giây, góc tính bằng radian. Với chân chạm đất, mặt sàn là Y = 0. Hộp bao song song với trục thế giới. Ba kích thước X, Y, Z lần lượt là rộng, cao, sâu. Độ cao của mô hình trong chuyến bay và chiều cao hộp bao là hai đại lượng riêng.

| Tên dùng khi trao đổi | Cách xác định | Mở cánh | Gập cánh |
|---|---|---:|---:|
| Sải danh nghĩa theo [đặc tả mục 1.2](../../Vulture_MkII_Jet_Variant/VULTURE_3D_SPEC_JET_VARIANT.md) | Số liệu ý tưởng ghi trong tài liệu gốc | 15,60 m | khoảng 4,20 m |
| Sải dầm chính | Chiều rộng hộp bao sáu mảnh `WingBox` của hai bên | 15,063 m | 6,519 m |
| Sải khung cánh | Toàn bộ mảnh L0 có mã bắt đầu bằng `wing.`, kể cả khung lông | 18,701 m | 7,771 m |
| Rộng phủ bì | Hai biên X xa nhất của tất cả 882 mảnh cấu trúc | **19,843 m** | **8,275 m** |

**Quyết định C0.** Để dựng bối cảnh, giữ trọn mô hình trong khung và so ngoại hình, dùng kích thước phủ bì theo từng tư thế. Để so riêng phần dầm, dùng sải dầm chính. Giữ nguyên số danh nghĩa để truy vết ý tưởng. Chưa có quyết định thu cánh hoặc sửa tỉ lệ. Đặc biệt, ngay cả khi chỉ đo dầm ở tư thế gập, kết quả vẫn lớn hơn 4,20 m. Vì vậy bỏ phần lông khỏi phép đo chưa giải quyết được chênh lệch.

| Tư thế trong viewer | Mã | Rộng X (m) | Cao Y (m) | Sâu Z (m) | Sải dầm (m) |
|---|---|---:|---:|---:|---:|
| Đứng mở cánh | `spread` | 19,843 | 8,908 | 3,694 | 15,063 |
| Đứng gập cánh | `ground` | 8,275 | 7,863 | 7,256 | 6,519 |
| Quỳ mở khoang | `boarding` | 8,162 | 6,258 | 7,923 | 6,519 |
| Bay thẳng đứng | `vtol` | 20,216 | 7,729 | 5,346 | 15,114 |
| Bay hành trình | `cruise` | 20,726 | 3,043 | 7,400 | 15,447 |
| Bổ nhào | `dive` | 5,627 | 4,802 | 9,204 | 4,831 |
| Lao ngang | `falcon` | 6,247 | 2,489 | 9,681 | 5,559 |
| Bay nhanh gập dọc lưng | `mantle` | 4,685 | 3,117 | 8,401 | 4,565 |

Trong tám mốc tĩnh, **bay hành trình rộng nhất**. Khung cảnh chỉ vừa đủ cho tư thế đứng mở cánh có thể cắt mất hai đầu cánh khi bay. Khi gập dọc lưng, mô hình hẹp hơn nhưng kéo dài theo Z. Muốn xác định khoảng trống cho cả hoạt ảnh phải đo thêm những khung hình giữa hai tư thế.

Bảng trình bày đến 0,001 m. [JSON](baseline.json) lưu sáu chữ số thập phân khi cần, gồm biên nhỏ nhất, lớn nhất, kích thước và mã chi tiết ngoài cùng bên phải. Mỗi tư thế được gọi trên một bản Mk.II mới để tránh cộng dồn dịch chuyển. Đối chiếu kích thước, đừng dùng vị trí Z tuyệt đối của chuyến bay làm chuẩn cho hình dáng.

## 2. Kiểm kê hình học và liên kết

Nguồn đo là [viewer](../../Vulture_MkII_Jet_Variant/viewers/vulture_mkii.html), qua [bộ đọc M1](../../apps/mechanical/tools/baseline.mjs) đã khóa SHA-256. [Kiểm kê M1](../M1_INVENTORY.md) chứa từng khớp, điểm neo và mã chi tiết. [Sổ sai khác](../M1_DISCREPANCIES.md) giữ những vấn đề cần duyệt giữa đặc tả, lúc lắp ban đầu và lúc giải tư thế.

| Lớp | Mesh cấu trúc | Tam giác | Vai trò khi xem lại |
|---|---:|---:|---|
| L0 | 150 | 4.872 | Theo dõi đường nối giữa khung thân và cánh |
| L1 | 175 | 9.700 | Kiểm tra trục, ống, moay-ơ, điểm tựa |
| L2 | 541 | 29.994 | Đánh giá đường bao, bề dày và chỗ ghép tấm |
| L3 | 16 | 292 | Đánh giá nội thất, tầm nhìn và tỉ lệ người |
| **Tổng** | **882** | **44.858** | Loại trừ 82 mesh hiệu ứng và 10 mảnh dự phòng rời |

Số tam giác được cộng theo từng mảnh đã lắp, kể cả hình học được dùng lặp. Mỗi mảnh dùng số chỉ mục chia ba, hoặc số đỉnh chia ba khi thiếu chỉ mục. Không tính sàn, người tham chiếu, bóng và giao diện. 42 đối tượng vật liệu dùng chung được đếm theo đối tượng thực, nhiều đối tượng có thể có cùng cách hoàn thiện bề mặt.

| Vùng theo tiền tố mã | Mesh | Tam giác | Điểm cần chú ý |
|---|---:|---:|---|
| Cánh | 500 | 26.672 | 16 lông chính và 12 lông phủ mỗi bên. Kiểm tra nhịp lặp khi mở hết |
| Chân | 134 | 7.040 | Vị trí chân, đế và cảm giác chịu tải |
| Đuôi | 93 | 3.728 | Khoảng hở giữa chín lan đuôi khi thu |
| Thân | 83 | 3.268 | Nóc, bệ cửa và phần nội thất gắn vào eo |
| Tay | 30 | 2.968 | Kiểm tra hình dáng ở góc bên khi thu cánh |
| Khoang | 29 | 582 | Các mảnh thuộc nhánh nắp và bậc |
| Đầu | 13 | 600 | Nhận diện dải sáng và khối cảm biến khi nhìn gần |

Phân vùng theo mã khớp và phân lớp là hai cách đếm cùng một mô hình. Ví dụ ghế thuộc nhóm thân nhưng nằm trong L3. Không cộng hai bảng với nhau. Kiểu hình học gồm 302 hình trụ, 281 hình hộp, 19 hình cầu và 280 mảnh BufferGeometry khác. Số lượng mảnh giúp tìm nơi cần quan sát. Không dùng số tam giác làm điểm thẩm mỹ.

**Mốc tương thích cần bảo vệ.** 100 khớp, 6 nhóm biến đổi phụ, 251 nhóm Explore, 451 nhóm Design, 7 chi tiết có tham số. Các mã trong `editableIds` gồm nắp, nóc, bệ cửa, hai giáp cẳng chân và hai vỏ bàn chân. [Danh mục Suite](../../shared/parts.mjs) kiểm tra số lượng và liên kết trước khi gộp hình học. [Dự án Suite v1](../../shared/workspace.mjs) lưu mã nguồn viewer, phiên bản thiết kế và bản ghi bay. C0 không thay đổi các hợp đồng này.

## 3. Ba điểm phải kiểm tra bằng mắt và số đo

### Lối vào khoang khi quỳ

| Tương quan người và máy | Tầm nhìn tới bậc và ghế |
|---|---|
| ![Người cao 1,75 m cạnh mô hình quỳ](reference/boarding-front.jpg) | ![Bậc, tay nắm và cửa khoang nhìn gần](reference/boarding-cockpit.jpg) |

Ở `boarding`, hai đệm gối có điểm thấp nhất Y = 0. Phần hình học của bậc dưới nằm từ **1,625 đến 1,810 m**, bậc trên từ **1,910 đến 2,074 m**. Bệ cửa từ **2,102 đến 2,240 m**. Đây là khoảng Y của toàn khối nghiêng, kể cả mép dưới. Đặt cạnh hình người 1,75 m, bậc thấp nhất gần ngang đầu. C5 cần thể hiện bằng hình cách đi từ sàn tới bậc đầu, tay vịn rồi đến ghế. Có thể thử thang thu hồi hoặc sàn tiếp cận trong nhà chứa. C0 chưa chọn cơ cấu.

### Liên kết dưới cổ chân

![Càng, vòng trục, ty và gót trong góc Khớp cổ chân](reference/spread-ankle.jpg)

Ở cả hai bên và cả ba tư thế `spread`, `ground`, `boarding`, chốt dưới có khoảng cách bề mặt tới ty là 0. Khoảng cách tới mảnh gần nhất của cụm cổ chân và bàn chân, sau khi loại chính chốt, là **0,038012 m**. Mảnh gần nhất nằm ở L0 cổ chân. C4 cần xem cận hai phía và theo dõi khi gập để quyết định cách thể hiện giá đỡ.

[Phép đo](../../tools/cinematic/audit.mjs) nhận diện chốt bằng chủ sở hữu, lớp L1 và bán kính hình trụ 0,049 m. Dừng nếu tìm thấy số chốt khác một mỗi bên. Dùng [khoảng cách giữa hai bề mặt](../../apps/mechanical/src/surface.mjs) trên các tam giác đã chuyển về hệ thế giới. Khoảng cách 0 có thể là chạm hoặc giao nhau. Những số này không đánh giá độ bền hoặc khả năng làm việc của khớp.

### Nhịp cánh và trục gập

| Khuỷu cánh | Đầu cánh |
|---|---|
| ![Khe tại khuỷu giữa hai tấm sáng](reference/spread-wingElbow.jpg) | ![Cụm xoay gần đầu cánh](reference/spread-wingTip.jpg) |

Khối lông xếp lớp và màu tối dưới giáp giúp nhìn ra hướng gập. Ở góc cận, nhiều tấm sơn sáng có độ rộng và độ phản xạ gần nhau. Đầu tiên hãy thử thay khoảng ngắt giữa các nhóm và cách mép tấm bắt sáng. Chi tiết nhỏ tập trung ở trục xoay và chỗ tháo mở. C3 phải so cả tư thế mở, thu và hành trình trước khi duyệt.

## 4. Định hướng mỹ thuật cho Mk.III

**Hình dung một nguyên mẫu hàng không đã bay thử và được bảo dưỡng kỹ.** Nhìn xa thấy chim săn mồi. Ở tầm trung, người xem chỉ được các cụm đang đỡ, xoay và gập. Nhìn sát thấy từng lớp vật liệu và lý do các mép bị mòn. Tỉ trọng gợi ý khi lựa chọn hình ảnh là 50% hàng không, 30% hình thái chim, 20% giả tưởng. Đây là định hướng sáng tạo để thử, chưa phải thiết kế đã được duyệt.

| Màu gợi ý | Tỉ lệ thị giác | Vị trí và cách hoàn thiện |
|---|---:|---|
| `#B8BEC1` · trắng xám | 40% | Tấm vỏ lớn, sơn mờ có phản xạ rộng |
| `#343B40` · graphite | 25% | Khung và vỏ đúc, nhám hơn trục |
| `#647480` · thép xanh | 15% | Chi tiết chuyển động, gờ bắt sáng và vân gia công |
| `#151A1D` · đen | 10% | Gioăng mờ, đệm và vật liệu composite có thớ khi nhìn sát |
| `#A68053` · đồng | 5% | Viền moay-ơ, tay nắm, điểm có thao tác |
| `#FF823C` · hổ phách | 3% | Mắt và đèn trạng thái, giữ rõ hình dạng khi phát sáng |
| `#63DCE5` · cyan | 2% | Màn hình trong khoang và chỉ báo phụ |

Tỉ lệ màu là gợi ý cho toàn bộ thiết kế dưới ánh sáng trung tính. Không yêu cầu đếm pixel mỗi ảnh. Mk.II đã có lớp sơn hạt nhám, kim loại gia công, kim loại đúc, cao su, phản xạ môi trường, bóng tiếp xúc giả lập và nhịp quỳ trước khi mở cửa. Đối chiếu trực tiếp phiên bản đã khóa khi đọc [đánh giá đời trước](../../Vulture_MkII_Jet_Variant/VULTURE_MKII_VISUAL_REVIEW.md).

**Thứ tự thử sau C0.** Tập trung trước vào đầu, ngực, cửa khoang và gốc cánh trong cùng một khung. Chỉ mở rộng sau khi so ảnh toàn thân, cận và chuyển động. Vết xước xuất hiện ở tay nắm, bậc và mép thường mở. Vùng có nhiệt chỉ đổi sắc cục bộ. Để lại mảng phẳng sạch cho mắt nghỉ. Không rải đinh, vết bẩn hay đèn phát sáng đồng đều.

| Góc kiểm tra sau mỗi vòng | Câu hỏi quyết định |
|---|---|
| Toàn thân thu nhỏ, cả khi bỏ màu | Có nhận ra Vulture qua dáng cánh, đầu, đuôi và tư thế? |
| Góc ngang của máy đứng rồi quỳ | Có cảm giác đế giữ sàn, gối nhận tải rồi cửa mới mở? |
| Cận gốc cánh và cổ chân | Có thể chỉ rõ trục, phần cố định, phần chuyển động và hai đầu liên kết? |
| Cận khoang, hình người và ánh sáng trung tính | Lối vào có dễ hiểu? Phân biệt được sơn, thép, gioăng và kính? |
| Hai chế độ bay nhìn sau và ngang | Có thấy rõ đường bao của cánh, tay, chân, đuôi mà không cần dựa vào hiệu ứng? |

[Quy trình tái lập và giới hạn](../CINEMATIC_STATUS.md) · [Ảnh đầy đủ](reference/README.md) · [Lộ trình tiếp theo](../CINEMATIC_DEVELOPMENT_GUIDE.md)
