# Vulture Mk.III · Dùng thử và kiểm tra C1–C9

[Tiến độ và lỗi mở](../CINEMATIC_STATUS.md) · [Đề bài từng mốc](../CINEMATIC_DEVELOPMENT_GUIDE.md) · [Số đo chi tiết](measures.json) · [Kiểm thử và hiệu năng](TESTS.md) · [Suite gốc](../USER_GUIDE.md)

![Thử vật liệu ở cụm đầu, vai, ngực và gốc cánh](views/c6-studio.jpg)

## Phim và bản thử đóng gói C10

[Xem 13 ảnh, phim và hướng dẫn sử dụng ZIP](../c10/README.md). Gói [Vulture-MkIII-local.zip](../../delivery/interactive/Vulture-MkIII-local.zip) chứa cả Mk.III và đường quay về Mk.II. Chạy máy chủ từ thư mục chứa `START.txt` sau khi giải nén. Với bản tải đầy đủ nhánh, dùng thêm [phòng chiếu](http://127.0.0.1:8000/delivery/).

## Mở bản thử

Tải đầy đủ nhánh `feature/vulture-mkiii-cinematic`. Từ thư mục chứa `cinematic/`, chạy `python -m http.server 8000 --bind 127.0.0.1`. Trên Windows có thể dùng `py`. Mở [Mk.III](http://127.0.0.1:8000/cinematic/#explore) trên trình duyệt có WebGL 2. Bản ZIP cũ chỉ phục vụ Suite Mk.II.

1. Nhấn **Mk.III · Đo trên II** trên thanh thao tác. Chọn **Sơn**, **Đất sét** để kiểm tra khối, **Đường bao** để xem dáng hoặc **Mk.II gốc** để so ngay tại chỗ. Nhấn **Xong** hoặc Escape. Đổi chế độ vẫn giữ lựa chọn trong tab.
2. Trong **Explore**, bỏ chọn nhóm mặc định để tắt màu nhấn. Chọn tư thế mở cánh và xem từ trên, rồi chọn gốc, khuỷu và đầu cánh. Thử ẩn L2 để thấy khung và cơ cấu. Chuyển sang quỳ, bật **Người 1,75 m**, thử **Sàn thay bậc** và góc khoang lái. Bỏ chọn phương án sàn để xem bảy bậc mới.
3. Chọn `cockpit.hatch.l2`, chuyển sang **Design**, chọn nắp và thử tỉ lệ X bằng `1.20`. Áp dụng rồi trở về Explore. Hộp bao hiển thị 1,440 m. Hoàn tác trong Design, quay lại để thấy 1,200 m. Thử ghim A/B, đổi riêng hai màu giáp chân, lưu và mở lại dự án. Mã chọn, phép đo, báo cáo, mặt cắt và GLB đều tham chiếu Mk.II. Chế độ đo, tách cụm hoặc mặt cắt đang hoạt động sẽ tạm bỏ lớp bổ sung. Lớp gần trong suốt cũng bỏ chi tiết phụ.
4. Vào **Simulate**, chọn chuyến mới để lấy bản đã áp dụng. Thử **Nhật ký bay** và bản mẫu. Chuyển giữa xoay tự do, bám đuôi, buồng lái và điện ảnh. Chọn **Đường băng đêm**, bật/tắt HUD, thử giảm chuyển động. Camera buồng lái dùng khung nhìn ổn định của Flight, che thân máy và hiển thị thông số Flight. Muốn quan sát đệm ghế, khóa và dây, quay về Explore, chọn quỳ và bật L3.
5. Khi máy chậm, chọn **Nhẹ** và tắt bóng. LOD tự động dựa trên chiều rộng canvas lúc vẽ và chế độ. Dưới 550 px dùng Nhẹ, còn lại dùng Trung bình khi bay và Cao khi xem hoặc chỉnh. Hai hiệu ứng quầng sáng và mờ hậu cảnh cần mức Trung bình trở lên và bộ đệm màu số thực. Bóng đổ giữa các chi tiết cũng cần từ Trung bình. Giảm chuyển động giữ camera điện ảnh cố định tương đối với vị trí bay và tắt các hiệu ứng động bổ sung.

**Khôi phục.** Chọn Mk.II trong bảng diện mạo để giữ phiên. Nếu bộ nạp lỗi, đọc cảnh báo ở bảng này, lưu dự án rồi tải lại trang. Có thể mở tệp ở [Suite Mk.II](http://127.0.0.1:8000/apps/suite/). Đổi giao diện không tự lưu. Thiếu WebGL 2 hoặc nguồn Suite sẽ cần xử lý theo thông báo của Suite.

## C1 · Hợp đồng giữa hai phiên bản

Từ commit C0 [8e26806](https://github.com/haiaquamarine/Virtual_vultureMan/commit/8e2680664981949844a60af9955e9b6322f275af), mọi mô-đun hiển thị mới nằm trong [cinematic](../../cinematic/index.html). [Điểm nối](../../cinematic/src/frame.mjs) kiểm SHA-256 trước khi bổ sung móc vào bản sao trong bộ nhớ của module đã duyệt. `ports` vẫn kiểm các ứng dụng, bộ nạp rig vẫn kiểm viewer. Dùng cùng đồng hồ, sự kiện và phiên Suite. Khi thay chế độ, gỡ bộ vẽ, bóng, bộ đệm, vật liệu, hình học và texture riêng trước khi Suite giải phóng iframe. Không tạo vòng lặp hoặc đồng hồ mô phỏng thứ hai.

[Lược đồ thực thi](../../cinematic/src/asset.mjs) và [mẫu dữ liệu](../../cinematic/asset.json) có thể tái tạo bằng `node cinematic/tools/catalog.mjs`. Đơn vị m, s, rad. +X phải, +Y lên, +Z trước. Không đổi hệ trục. Phép biến đổi thế giới của mỗi mảnh bằng ma trận chủ nhân nhân ma trận cục bộ. Riêng thang dùng mép trước của bậc thấp và phương thẳng đứng thế giới.

| Trường | Ràng buộc |
|---|---|
| `asset`, `version`, `units` | `vulture.mkiii`, số 1, `m` |
| `parts[].id` | Mã Design duy nhất, đủ 451 nhóm của 882 mesh |
| `parent`, `layer` | Mã khớp hoặc khung gốc, lớp `l0`–`l3` trùng kiểm kê |
| `select` | Mã nhóm Explore tương ứng, tổng 251 |
| `edit` | Danh sách khóa từ `keysFor` của bảy chi tiết. Mảng rỗng là chỉ đọc |
| Mảnh con | Khóa `id/tên`, thí dụ `cockpit.hatch.l2.breastplate/keel`. Tên ô trên cánh lấy theo vị trí dọc dầm. Nhiều mảnh cùng trỏ về một nhóm |

Mô hình Design có cây riêng. Lớp hiển thị theo chính bản sao đang chỉnh. Từng instance trả lại nhóm chủ khi chọn. Vật liệu và đèn thay tạm trong lúc vẽ được phục hồi kể cả khi vẽ lỗi. Dự án Suite v1, cấu hình Studio v2 và replay v3 giữ định dạng cũ. Cài đặt hình ảnh không vào JSON. Thay đổi ảnh hưởng kích thước cần đo đòi hỏi một phiên bản kiểm kê mới, quy tắc di chuyển dữ liệu và bộ kiểm thử riêng. Chưa công bố phiên bản đo như vậy.

## C2 · Dáng và kích thước

| Mk.II C0 | Mk.III đơn sắc |
|---|---|
| ![Đứng](../cinematic/reference/spread-front.jpg) | ![Khối đứng](views/c2-clay.jpg) |
| ![Nghiêng](../cinematic/reference/ground-side.jpg) | ![Khối nghiêng](views/c2-side.jpg) |
| ![Quỳ](../cinematic/reference/boarding-front.jpg) | ![Khối quỳ](views/c2-kneel.jpg) |

[Đường bao](views/c2-ink.jpg) · [Cận đầu và ngực](views/c2-head.jpg). Ở mặt trước, tìm khe mắt ngang, mép dưới nắp nhọn, năm đốt eo, ổ hông, đĩa gối, gót và đệm sàn. Vòm đầu, ốp tai, cổ, ngực, ổ cánh, gót và các tấm ngoài làm thay đổi đường bao thật. Dải sáng và vân vật liệu chỉ thay đổi cách bắt sáng. Giữ trục xoay gốc. Với người và bậc vươn ra, góc quỳ trước được nới khung bằng hệ số zoom 0,84. Dùng số liệu để so kích thước.

| Tư thế | Mk.II X × Y × Z (m) | Mk.III X × Y × Z (m) | Dầm X | Khung cánh L0 X |
|---|---|---|---:|---:|
| spread | 19,843 × 8,908 × 3,694 | 19,843 × 8,916 × 3,772 | 15,063 | 18,701 |
| ground | 8,275 × 7,863 × 7,256 | 8,291 × 7,964 × 7,263 | 6,519 | 7,771 |
| boarding | 8,162 × 6,258 × 7,923 | 8,180 × 6,300 × 7,923 | 6,519 | 7,674 |
| vtol | 20,216 × 7,729 × 5,346 | 20,216 × 7,769 × 5,346 | 15,114 | 19,054 |
| cruise | 20,726 × 3,043 × 7,400 | 20,726 × 3,043 × 7,490 | 15,447 | 19,532 |
| dive | 5,627 × 4,802 × 9,204 | 5,639 × 4,872 × 9,204 | 4,831 | 5,170 |
| falcon | 6,247 × 2,489 × 9,681 | 6,265 × 2,585 × 9,782 | 5,559 | 5,703 |
| mantle | 4,685 × 3,117 × 8,401 | 4,685 × 3,284 × 8,401 | 4,565 | 4,565 |

Phủ bì mới tính hợp của hộp C0 và đỉnh của mọi mảnh ở mức rất cao, kể cả thang khi triển khai. Loại người, sàn thay thế và hiệu ứng. Hộp C0 đã làm tròn đến micromét. Chênh lệch cỡ một micromét có thể do làm tròn. Hai cột cuối giữ cách đo C0, không quy về sải danh nghĩa trong đặc tả.

## C3 · Đọc cánh và đuôi

![Từ trên](views/c3-top.jpg)

Từ giữa nhìn ra, tìm ba vòng chỉ thị tại [gốc](views/c3-wingRoot.jpg), [khuỷu](views/c3-wingElbow.jpg) và [đầu cánh](views/c3-wingTip.jpg). Tọa độ X của điểm neo trước khi tạo dáng có trị tuyệt đối 1,05, 3,45 và 6,35 m. Mỗi bên có 6 + 4 + 2 khoang tấm. Mép trước có nẹp sáng, [mặt dưới](views/c3-under.jpg) có giằng và ống. So với [gốc cánh C0](../cinematic/reference/spread-wingRoot.jpg).

16 lông chính mỗi bên gồm 12 trạm nguyên và 4 trạm xen 9,2–9,8. 12 lông phủ theo 12 trạm nguyên. [Nhìn sau](views/c3-rear.jpg), [đuôi](views/c3-tail.jpg) gồm r0 giữa, r1–r4 mỗi bên. Giữ lớp phủ chồng ở mép lông, phần nắp đồng tâm trên ổ và tấm đuôi xen lớp. Kiểm tra tiếp khe giữa lông kề, vai với cánh gập và các ty bên trong. Phép sàng lọc dưới đây chỉ kiểm tra ba ổ bên phải, chưa bao phủ mọi cặp lông.

## C4 · Chốt và đường truyền chuyển động

| Bên | Trước | Sau |
|---|---|---|
| Trái | ![Chốt trái](views/c4-left-base.jpg) | ![Giá trái](views/c4-left-paint.jpg) |
| Phải | ![Chốt phải](views/c4-right-base.jpg) | ![Giá phải](views/c4-right-paint.jpg) |

Ống trên và ty thuộc `leg.{side}.knee.l1.ankle-sleeve` và `ankle-shaft`. Đầu dưới bám theo chốt bán kính 0,049 m trong `leg.{side}.ankle.l1.unnamed-cylinder-geometry`. Hai tai giá và bụng đỡ quay cùng cổ chân. Tắt L2, giữ L0 + L1 để thấy giá. Mở L2 để thấy vòng che. Cổ có vòng xếp, vai có kẹp ống, eo có vỏ và đai, gốc cánh có ống dẫn theo khớp. Đây là các chi tiết diễn họa.

Trong [dữ liệu](measures.json), `columns` định nghĩa thứ tự cột. `runs` gồm ba chuỗi, mỗi chuỗi đo thuận và ngược với 8 và 16 khoảng mỗi chặng, tổng 300 hàng gồm cả mẫu lặp. Các chuỗi là `spread → ground → boarding`, `vtol → cruise → falcon`, `falcon → mantle → dive`. Mỗi hàng có thời gian tính từ đầu chuỗi.

- Cả hai bên cho khoảng cách tam giác chốt–`lug1` và `web`–`ankle.l0.unnamed-buffer-geometry` bằng 0 ở toàn bộ mẫu. Chốt cũ vẫn cách cụm gốc khoảng 38 mm theo C0. Giá mới bổ sung tiếp xúc hình ảnh. Chưa đo độ xuyên hoặc kiểm tra tất cả các mặt tiếp giáp.
- Cặp `inner–outer` và `outer–tip` dùng mảnh `socket` của nhóm `l2.dorsal-plate` bên phải. Hộp bao cách trên 0,1 m thì ghi cận dưới, gần hơn mới tính tam giác. Cận dưới nhỏ nhất quan sát được lần lượt khoảng 1,394 và 2,185 m. Các số này là giữa ổ, không phải khe giữa hai vỏ.
- Mọi khoảng cách bề mặt đều không dấu. Giá trị 0 bao gồm cả chạm và xuyên. Không suy ra an toàn, tải trọng hoặc khả năng chế tạo từ các mẫu.

## C5 · Đường vào khoang

| Phương án được chọn | Phương án so sánh |
|---|---|
| ![Thang và người](views/c5-entry.jpg) | ![Sàn và người](views/c5-platform.jpg) |
| ![Nắp đóng](views/c5-closed.jpg) | ![Ghế và bảng điều khiển](views/c5-seat.jpg) |

[Nhìn dọc thang](views/c5-stairs.jpg). Thang giúp đọc đường đi từ sàn và thu theo chuyển động bậc cũ. Sàn cần hạ tầng riêng. Mốc C0 1,625 m là điểm thấp nhất của hình học bậc. Tâm mép trên phía trước cùng bậc cao 1,686 m. Bảng dưới dùng mép trên, trước, không tính gờ chống trượt. Mẫu người chỉ cho tỉ lệ.

| Mốc từ sàn lên | Y (m) | Z (m) |
|---|---:|---:|
| 1 | 0,211 | 3,924 |
| 2 | 0,422 | 3,700 |
| 3 | 0,632 | 3,476 |
| 4 | 0,843 | 3,252 |
| 5 | 1,054 | 3,028 |
| 6 | 1,265 | 2,804 |
| 7 | 1,475 | 2,580 |
| Bậc cũ dưới | 1,686 | 2,239 |
| Bậc cũ trên | 1,971 | 2,102 |
| Bệ | 2,176 | 1,884 |

Dùng tay vịn hai bên để lần theo đường tới khung cửa và ghế. Khi bật L3 có đệm, đai và khóa, cụm cần và màn phụ. [Buồng lái có HUD](views/c5-pilot-true.jpg) · [Tắt HUD](views/c5-pilot-false.jpg). Cần và đèn trên mô hình chỉ minh họa. Số liệu thật của phiên giả lập nằm ở HUD.

`edits` lưu [giây, khoảng nắp–bệ, khoảng nắp–nóc] cho 33 mẫu mỗi chiều, thời gian chặng 1,5 s. Dấu −1, 0, +1 tương ứng cùng chọn tỉ lệ rộng 0,8 / 1 / 1,2 và dịch Z −0,10 / 0 / +0,10 m ở cả ba chi tiết. Nắp còn đổi điểm xoay Y ±0,06 m và bù góc ±0,30 rad. Đây là ba tổ hợp đồng biến. Mẫu mặc định mở cho nắp–bệ bằng 0 từ 0 tới 1,171875 s, đóng từ 0,328125 tới 1,5 s. Biên trên chạm tại 1,171875 và 1,21875 s khi mở, 0,28125 và 0,328125 s khi đóng. Biên dưới nhỏ nhất 0,215237 m. Khi mở hết mặc định khoảng nắp–bệ là 0,959785 m và nắp–nóc 0,038812 m. Phép đo này lấy hình học Studio, chưa kết luận lớp trang trí mới có đủ khoảng hở.

## C6 · Vật liệu và màu

![Các mẫu dưới một đèn chính và cùng môi trường phản chiếu](views/c6-swatches.jpg)

| Tên trên bảng | Công dụng | Màu sRGB | Nhám | Kim loại |
|---|---|---|---:|---:|
| ivory | Sơn sáng | #D3D9D2 | 0,34 | 0,31 |
| slate | Sơn xanh xám | #345160 | 0,38 | 0,53 |
| core | Khung tối | #172830 | 0,49 | 0,47 |
| nickel | Thép gia công | #A2B2B7 | 0,24 | 0,86 |
| cast | Kim loại đúc | #566974 | 0,54 | 0,72 |
| copper | Viền và tay vịn | #C48145 | 0,31 | 0,75 |
| carbon | Composite | #172124 | 0,42 | 0,22 |
| rubber | Gioăng | #10171B | 0,79 | 0,02 |
| seat | Ghế | #7C4F38 | 0,84 | 0 |
| glass | Kính cảm biến tối | #072331 | 0,09 | 0,45 |
| stripe / edge | Nhận diện / mòn | #F7A941 / #C3BBA1 | 0,39 / 0,45 | 0,26 / 0,73 |
| cyan / ember | Đèn | #81F9FB / #FF6023 | 0,18 / 0,24 | 0,18 / 0,18 |

[Studio](views/c6-studio.jpg) · [Đêm cùng góc](views/c6-night.jpg) · [Tắt mòn](views/c6-clean.jpg) · [Cận khóa có mòn](views/c6-lock.jpg) · [Cận khóa sạch](views/c6-lock-clean.jpg).

Hai texture RGBA 128 × 128 sinh bằng hàm tuần hoàn trong [surfaces.mjs](../../cinematic/src/surfaces.mjs), tổng 128 KiB trước mipmap. Vân chính chạy theo U, thay đổi nhanh theo V. Kênh xanh lá nhân hệ số nhám. Pháp tuyến và nhám là dữ liệu tuyến tính. Bảng dùng sRGB. UV theo từng hình, chưa chuẩn hóa mật độ texel khi kéo dài. Tấm có góc cắt và mép vát theo tỉ lệ cục bộ. Tùy chọn mòn chỉ điều khiển vết ở khóa và vệt theo ty của lớp mới. Bảy vỏ chỉnh được giữ màu Studio, viền ghép có màu riêng. GLB xuất từ cây Mk.II, giữ màu thiết kế và dữ liệu gốc, không chứa lớp Mk.III, đèn, bối cảnh, hậu kỳ hoặc các bản đồ mới. Không nhập texture hay mô hình từ bên ngoài.

## C7 · Ánh sáng

| Cảnh | Màu nền | Đèn chính / cường độ | Đèn viền / cường độ | Phản xạ phòng | Mật độ sương |
|---|---|---|---|---:|---:|
| [Studio](views/c6-studio.jpg) | #253746 | #FFE6C9 / 2,2 | #92DCFF / 1,9 | 0,52 | 0,008 |
| [Nhà chứa](views/c7-hangar.jpg) | #243644 | #FFDBAD / 2,45 | #68CEFF / 2,4 | 0,46 | 0,019 |
| [Núi](views/c7-alpine.jpg) | #9FC3D6 | #FFEDCE / 2,65 | #C4E7FF / 1,36 | 0,68 | 0,006 |
| [Đường băng](views/c7-night.jpg) | #071326 | #89C7FF / 1,24 | #FF994D / 2,32 | 0,36 | 0,012 |

Đèn ở (6, 11, 5) và (−6, 5, −7) so với gốc sáng, cùng đèn bán cầu 0,84. Giữ phơi sáng của renderer. Khi bay, gốc sáng tịnh tiến theo vị trí, hướng đèn không quay cùng camera. Bóng đổ dùng bản đồ 1024² và các mảng tiếp xúc gốc. Nhà chứa rộng 32 m, cao 12 m, chỉ dùng để đối chiếu tỉ lệ. Không có va chạm với tường. Phản xạ dùng môi trường phòng có sẵn, không dò tia cảnh thật.

Cùng góc đầu và ngực, so [tắt tất cả](views/c7-off.jpg) với từng hiệu ứng [phản xạ](views/c7-reflection.jpg), [sương](views/c7-mist.jpg), [bóng](views/c7-shadow.jpg), [quầng sáng](views/c7-glow.jpg), [mờ theo độ sâu](views/c7-focus.jpg) và [phối hợp](views/c7-lens.jpg). Mờ hậu cảnh là phép lấy mẫu màn hình theo chiều sâu. Tác dụng sương yếu ở cự ly gần. Đối chiếu thêm [chi phí vẽ](TESTS.md).

## C8 · Hai đoạn đối chiếu chuyển động

Ảnh động chẩn đoán dùng 4 khung/giây để đọc từng mốc. Trái là Mk.II, phải là Mk.III. Mốc thời gian và tick ghi ngay trên khung. Hai bên dùng chung mẫu đã giải.

![Đứng gập, quỳ, đứng lên](motion/design.webp)

Mẫu cách nhau 0,125 s nên đoạn quỳ chạy chậm một nửa. Trong thao tác thông thường, mở `Explore → Đứng gập cánh → Quỳ → Đứng gập cánh` để xem tốc độ gốc. Với chuỗi đo bắt đầu từ mở cánh, gối chạm ở mẫu 2,53125 s, nắp và bậc bắt đầu thay đổi giữa 2,625 và 2,71875 s. Tới 3 s nắp ở −2,16 rad, Z cục bộ bậc 0,92 m. Chiều ngược bắt đầu thu bậc ngay, gối còn tì đến mẫu 0,28125 s. Tâm đế phải giữ X = 0,572 và Z = 0,085 m trong các lượt đứng–quỳ hai chiều. Tâm đế không thay thế điểm tiếp xúc của từng rãnh cao su.

![Cùng bản ghi Flight](motion/simulate.webp)

19 mẫu từ cất cánh tới hạ cánh, lấy dày ở đầu và cuối. Khoảng tick thay đổi nên dùng số tick để đối chiếu. Hai bên chỉ đọc trạng thái mô phỏng. Góc lệch của chi tiết lông tối đa 0,009 rad, lệch pha theo trạm. Độ dài luồng nhiệt, đèn phụ và bụi dựa vào thời gian mô phỏng, độ cao và độ thu cánh. Bụi chỉ hiện dưới 4 m khi đã rời sàn. Các hiệu ứng mới dừng theo đồng hồ, không điều khiển lực hoặc khớp gốc. Tắt **Hiệu ứng bay** vẫn giữ luồng gốc Flight. Bật **Giảm chuyển động** để cố định góc điện ảnh tương đối.

## C9 · Chọn mức chi tiết

| Mức | Ảnh cùng khung | Tam giác mở cánh | Tam giác quỳ |
|---|---|---:|---:|
| Nhẹ | [LOD 0](views/c9-lod0.jpg) | 61.558 | 62.686 |
| Trung bình | [LOD 1](views/c9-lod1.jpg) | 101.354 | 102.734 |
| Cao | [LOD 2](views/c9-lod2.jpg) | 145.106 | 146.486 |
| Rất cao | [LOD 3](views/c9-lod3.jpg) | 163.826 | 165.206 |

Đây là tổng tam giác hình học gốc và mảnh đủ điều kiện theo LOD, chưa trừ che khuất, chưa cộng môi trường, bóng, chọn và hiệu ứng. Dùng chung hình cho các instance cùng vật liệu. Tăng lần lượt từ khối chính đến nẹp, đinh và hàng tán nhỏ. Mốc tham khảo trong hướng dẫn chưa phải mức tối thiểu. Không tăng số mặt ở chỗ không nhìn thấy. Chưa có mức kết xuất ngoại tuyến. Xem [kết quả, giới hạn và cách thử lại](TESTS.md).
