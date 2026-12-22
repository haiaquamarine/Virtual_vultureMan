# Vulture Mk.III · Hướng dẫn phát triển C0–C10

Nhánh `feature/vulture-mkiii-cinematic` tách từ [Vulture Suite tại c608090](https://github.com/haiaquamarine/Virtual_vultureMan/commit/c60809064721188fe801bb2c5e1b7f26e5f433f7). [Checklist và nhật ký](CINEMATIC_STATUS.md) cho biết việc đã làm. [Hồ sơ C0](cinematic/C0_BASELINE.md) và [ảnh Mk.II](cinematic/reference/README.md) là mốc đối chiếu cố định. Các mục C1–C10 dưới đây là kế hoạch.

**Mục tiêu** là tạo một cỗ máy mang dáng chim săn mồi, có chi tiết đủ thuyết phục khi quay gần và vẫn tương tác được trong ba chế độ của Suite. Ưu tiên đầu, ngực, cửa khoang và gốc cánh trong cùng một góc máy. Lấy hình ảnh nguyên mẫu hàng không được bảo dưỡng kỹ làm định hướng. Giữ công việc trong phạm vi mô hình 3D, chuyển động hư cấu phi tác chiến và trình diễn hình ảnh.

| Mốc | Câu hỏi cần trả lời khi kết thúc | Đầu vào |
|---|---|---|
| [C0](#c0) | Mk.II trông thế nào và đo bằng cách nào? | Commit Suite gốc |
| [C1](#c1) | Có thể bật thử, tắt và quay về Mk.II an toàn? | C0 |
| [C2](#c2) | Bóng dáng, đầu và thân có còn nhận ra ở khung hình nhỏ? | C1 |
| [C3](#c3) | Điểm gập có rõ cả khi mở và thu cánh? | C2 |
| [C4](#c4) | Có thể lần theo những liên kết cơ khí đang chuyển động? | C2–C3 |
| [C5](#c5) | Người lái đi từ sàn đến ghế thế nào? | C4 |
| [C6](#c6) | Phân biệt được vật liệu khi bỏ màu? | C2–C5 |
| [C7](#c7) | Ánh sáng, không gian và bóng có làm rõ kích thước máy? | C6 |
| [C8](#c8) | Chuyển động có điểm tựa và cảm giác trọng lượng? | C4–C7 |
| [C9](#c9) | Có thể dùng cùng thiết kế trong ba chế độ với chi phí hợp lý? | C1–C8 |
| [C10](#c10) | Người khác có thể tái tạo bộ ảnh, phim và bản trình diễn? | C9 |

## Cách làm việc trên nhánh

1. Đọc [AGENTS.md](../AGENTS.md), [README](../README.md), hướng dẫn này, checklist và phần tài liệu nền liên quan. Kiểm tra nhánh, commit, thay đổi chưa lưu. Lấy nội dung trực tiếp từ repo đầy đủ. Gói localhost cũ phục vụ chạy Suite nên không chứa đủ hồ sơ điện ảnh.
2. Ghi mục tiêu, đầu vào và giới hạn của mốc được yêu cầu. Mỗi mốc kết thúc bằng bằng chứng, kết quả kiểm thử, phần chưa giải quyết và cách trở về trạng thái cũ. Không tự chuyển sang mốc sau.
3. Bảo toàn toàn bộ `Vulture_MkII_Jet_Variant/`, `apps/`, `shared/`, `dist/` của bản tham chiếu. Mọi thử nghiệm Mk.III sau C0 đặt riêng trên nhánh này. Dùng điểm mở riêng khi cần tích hợp thử. Không ghi đè ứng dụng độc lập, hạ điều kiện kiểm tra mã băm hoặc thay bản phát hành.
4. Dùng m, s, rad và hệ trục trong [hồ sơ C0](cinematic/C0_BASELINE.md). Khi công cụ dựng hình dùng hệ khác, ghi cách đổi trục, dấu, đơn vị và thử với ba điểm chuẩn trước khi nhập lại. Tách dữ liệu đo, giá trị đặc tả và lựa chọn thẩm mỹ.
5. Trong các mốc sau, lưu ảnh ứng viên theo mốc riêng. Cùng tư thế, góc, kích thước khung và trạng thái lớp với ảnh gốc. So một biến mỗi lần. Nếu phải đổi camera hoặc ánh sáng, chụp thêm một ảnh ở thiết lập chuẩn. Ghi rõ thiết bị, phần mềm, nguồn tài sản và quyền sử dụng. Không đưa nội dung sinh từ ảnh minh họa vào bộ ảnh đo C0.

<a name="c0"></a>

## C0 · Kiểm kê và xác lập mốc so sánh

**Đầu vào.** [Đặc tả](../Vulture_MkII_Jet_Variant/VULTURE_3D_SPEC_JET_VARIANT.md), [kiểm kê khớp](M1_INVENTORY.md), [sai khác](M1_DISCREPANCIES.md), [kiến trúc Suite](ARCHITECTURE.md) và [viewer](../Vulture_MkII_Jet_Variant/viewers/vulture_mkii.html).

1. Xác nhận commit cha và khóa SHA-256 của viewer trước khi đo. Đếm khớp, nhóm, mesh, tam giác, vật liệu theo cùng bộ lọc. Tách hiệu ứng, bộ phận dự phòng và hình học của cảnh.
2. Với từng tư thế mặc định, chuyển đỉnh sang hệ thế giới rồi tính biên. Ghi sải dầm, sải khung, kích thước phủ bì và nguồn của từng đại lượng. Đo thêm Y của bậc, bệ, đệm gối và khoảng cách theo từng bên cổ chân.
3. Dùng [danh sách góc](../tools/cinematic/views.json) chụp tư thế chính và chi tiết. Bật người 1,75 m ở góc toàn thân khi quỳ. Kiểm tra đủ góc, mở được từng ảnh, chú thích đúng và lưu mã băm.
4. Ghi bảng màu định hướng, tiêu chí cho toàn cảnh, trung cảnh, cận cảnh và các sai khác cần xử lý sau. Cập nhật hướng dẫn, checklist và kết quả [kiểm thử chung](#kiem-thu).

**Đạt khi** có thể chạy lại kiểm kê, đối chiếu được 8 tư thế, 11 góc, 20 ảnh và ba nhóm số đo trọng tâm. Cây nguồn được bảo vệ phải trùng commit cha. Dừng ở tài liệu, ảnh, dữ liệu và phép kiểm tra chỉ đọc. Chưa xây bộ nạp, tài sản mới, khớp, giao diện hay đường dẫn chạy Mk.III.

<a name="c1"></a>

## C1 · Thiết kế cách dùng chung mô hình

**Đầu vào.** [Điểm nối của Suite](ARCHITECTURE.md), [danh mục](../shared/parts.mjs), [dự án](../shared/workspace.mjs) và dữ liệu C0.

1. Ghi quyết định về ranh giới giữa hình ảnh Mk.III, mô hình dùng để đo, cây khớp và dữ liệu người dùng. Xác định khi nào một thay đổi chỉ ảnh hưởng cách vẽ và khi nào cần cập nhật hình học đo. Nếu chỉ đo được Mk.II, phải ghi rõ đối tượng được đo.
2. Xác định mã bền vững cho tài sản và phiên bản, đơn vị, khớp cha, lớp L0–L3, vùng chọn và tham số có thể sửa. Cho phép một ID cũ ứng với nhiều mảnh hình ảnh. Không dựa vào UUID lúc chạy hay thứ tự con.
3. Thử tối thiểu trên một mẫu tách biệt bằng dữ liệu có sẵn. Kiểm tra nạp, chuyển về mặc định, thiếu tệp, sai phiên bản, mã trùng và giải phóng tài nguyên. Không nới khóa kiểm kê 882 mảnh của Mk.II để nhận mô hình khác.
4. Thiết kế cách đọc dự án cũ, báo lỗi có thể phục hồi và xuất dữ liệu riêng khi cần. Kiểm tra trước khi thay phiên đang mở.

**Bàn giao và nghiệm thu.** Tài liệu quyết định, lược đồ dữ liệu, mẫu tối thiểu và kiểm thử tự động. Xác minh 251 nhóm Explore, 451 nhóm Design, 7 chi tiết chỉnh được, các ID chỉ đọc và dự án cũ. Mẫu lỗi phải quay về Mk.II mà không làm mất dữ liệu. Chưa tạo hình học ngoại hình C2.

<a name="c2"></a>

## C2 · Tỉ lệ, đầu, thân và chân

**Đầu vào.** Ánh xạ đã kiểm tra ở C1 và các góc `spread-front`, `ground-side`, `boarding-front`.

1. Dựng bản khối đơn sắc cùng tư thế và camera. Đánh dấu mắt, mép ngực, eo, tâm hông, gối và điểm chạm sàn. Giữ phiên bản gốc bên cạnh.
2. Thử đầu có khe cảm biến sâu, cổ có vòng che, giáp ngực có bề dày, eo có khối khung trung tâm và gót dễ nhận ra. Giữ đường mỏ, dải sáng và dáng chân thon. Chừa khoảng chuyển động của nắp và vai.
3. Chụp thử cụm đầu–ngực–gốc cánh trước khi mở rộng. Xem toàn thân thu nhỏ, đường bao đen trên nền sáng và ảnh cận dưới ánh sáng xiên. Ghi rõ phần nào thay đổi đường bao thực.
4. Đo lại kích thước tám tư thế. Lập bảng trước/sau và lý do thay đổi. Giữ các điểm nối cũ trừ khi có xử lý chuyển đổi được kiểm thử.

**Đạt khi** người xem nhận ra Vulture với vật liệu trung tính, không có mảnh rời ngoài dự kiến, đầu và ngực đọc rõ khi đứng lẫn quỳ. Kèm ảnh so sánh, kích thước và kết quả thử chọn chi tiết. Cánh và nội thất chi tiết để mốc sau.

<a name="c3"></a>

## C3 · Cánh, lông và đuôi

1. Dùng `spread-top` để đánh dấu gốc, khuỷu, đầu cánh, đường ráp vỏ và chín lan đuôi. Kiểm tra riêng 16 lông chính và 12 lông phủ mỗi bên. Tách số lông quan sát được khỏi mô tả danh nghĩa.
2. Hoàn thiện một đoạn cánh mẫu. Thử mặt trên có mảng sạch, mặt dưới thấy khung, mép tấm bắt sáng và ranh giới rõ tại điểm gập. So với ảnh cận C0 trước khi nhân sang bên còn lại.
3. Kiểm tra chiều trái/phải, dấu xoay và khoảng hở khi gập. Đối chiếu chuỗi mở → gập → quỳ, bay treo → hành trình, lao ngang và gập dọc lưng. Xem cả chiều ngược.
4. Ghi kích thước dầm, khung và phủ bì ở từng tư thế. Xác định các vùng chồng lớp chủ ý và sai khác cần sửa, giữ chọn đúng mã sau khi tách cụm.

**Đạt khi** chỉ được cả ba khớp cánh khi bật lớp vỏ, đầu cánh không bị cắt ở góc toàn thân, không có lỗi lật mặt hoặc mất mảnh ở các mẫu đã kiểm tra. Bàn giao ảnh trên, dưới, sau, cận và danh sách cặp chuyển sang C4.

<a name="c4"></a>

## C4 · Liên kết cơ khí và tiếp xúc

1. Bắt đầu từ hai chốt dưới cổ chân ở C0. Quan sát với L0 + L1 rồi hiện L2. Phân biệt khoảng hở, chi tiết lồng nhau và liên kết bị thiếu. Chỉ rõ vật nào chuyển động cùng đầu nào của ty.
2. Thể hiện giá đỡ, ống bảo vệ, gioăng và điểm giữ dây ở nơi nhìn thấy khi khớp quay. Kiểm tra tay, eo, cổ và gốc cánh theo cùng cách. Không đặt chi tiết nhỏ che khớp để giấu khoảng hở.
3. Dùng hộp bao để lọc, đo bề mặt cho cặp cần xem. Ghi ID, phiên bản, chuỗi, số mẫu, thời điểm và ảnh. Với hai chặng, thử 8 rồi 16 khoảng mỗi chặng, tương ứng 17 và 33 mẫu. Tăng mật độ quanh vị trí thay đổi nhanh.
4. Kiểm tra liên kết khi chuyển động chậm và khi đổi chiều. Ghi ngoại lệ có lý do, không tự loại cặp có số đo 0. Kiểm tra lớp ẩn và lớp hiện.

**Đạt khi** giải thích được từng đầu liên kết chính, có số đo và hình trước/sau cho cả hai cổ chân. Báo cáo nêu các thời điểm đã lấy mẫu cùng phần chưa thể kết luận. Không suy ra chứng nhận cơ khí từ ảnh hoặc khoảng cách rời rạc.

<a name="c5"></a>

## C5 · Lối vào, nội thất và góc nhìn người lái

1. Đặt hình người 1,75 m vào góc quỳ. Đặt cạnh nhau phương án bậc bổ sung và sàn tiếp cận để chọn cách kể cảnh người lái vào khoang. Đo từng mép bậc trong cùng hệ tọa độ.
2. Thể hiện chuỗi tiếp cận từ mặt đất, tay vịn, bệ cửa tới ghế. Dựng vỏ có độ dày, gioăng, khóa, dây đai, đệm, bảng điều khiển và ánh sáng chức năng. Ưu tiên các vị trí có tương tác.
3. Chạy mở và đóng nắp, thử kích thước mặc định và các giá trị biên Design hỗ trợ. So hai tư thế ngực. Xác minh thay đổi nắp, nóc, bệ cửa không làm mất vùng chọn.
4. Thử camera bên trong với HUD bật và tắt. Nếu hiển thị tốc độ, độ cao, hướng và trạng thái, dùng dữ liệu hiện có của Flight. Kiểm tra độ đọc được cả khi phát lại.

**Đạt khi** có ảnh góc ngoài kèm tỉ lệ người, góc cửa, góc người lái và chuỗi đóng mở. Có thể lần theo đường vào ghế. Ghi rõ mức hỗ trợ nội thất ở từng chế độ, các trường hợp che hình và kết quả đo cặp nắp–bệ.

<a name="c6"></a>

## C6 · Vật liệu, UV và dấu sử dụng

1. Tạo bảng mẫu dưới một nguồn sáng cố định. Dùng [bảng màu C0](cinematic/C0_BASELINE.md) làm điểm xuất phát cho sơn, thép gia công, kim loại đúc, composite, cao su, kính và vật liệu ghế. Ghi rõ độ nhám, độ kim loại và bề mặt nào cho phép đổi màu.
2. Kiểm tra cách trải bề mặt (UV), chiều vân và độ phân giải ở đúng khoảng cách quay. Vát mép theo kích thước vật thể. Dành hình học cho đường bao, dùng bản đồ pháp tuyến và độ nhám cho chi tiết nhỏ trên bề mặt.
3. Chỉ đặt dấu mòn nơi có tiếp xúc, dấu tháo lắp ở cửa và vết trượt dọc ty. Thử tắt lớp mòn để chắc rằng vật liệu nền vẫn đọc được. Cho phép nhận ra lớp đệm, vòng kim loại và vỏ sơn cả khi xem ảnh xám.
4. Kiểm tra trên ảnh cận và mô hình xuất GLB. Thử đổi màu một bên chân, hoàn tác, mở lại. Kiểm tra mặt sau, khe nối, màu không gian tuyến tính và sRGB, đường may UV, dung lượng và nguồn gốc texture.

**Đạt khi** có ảnh cùng góc dưới ít nhất hai điều kiện sáng, không thấy đường nối ngoài ý muốn ở các vùng cận, màu tùy biến không lan sang chi tiết khác. Ghi những kênh vật liệu chưa thể mang qua GLB. Không thay bảng màu gốc của Mk.II.

<a name="c7"></a>

## C7 · Ánh sáng, bối cảnh và cảm giác tỉ lệ

1. Dựng góc studio trung tính đầu tiên. Chốt camera, phơi sáng và vị trí nguồn sáng để so sánh các bản vật liệu. Thêm bóng tiếp xúc và bóng giữa các chi tiết, kiểm tra cả lúc rời đất.
2. Thử nhà chứa có cửa, cột, sàn và hình người theo tỉ lệ. Dùng kích thước phủ bì để bố trí. Sau đó thử môi trường núi ban ngày và đường băng đêm cho Flight. Mỗi cảnh phải có cấu hình nhẹ.
3. Bật riêng phản xạ, sương, quầng sáng và độ sâu trường ảnh. Chụp cặp bật/tắt. Khi đo hoặc chỉnh, để chữ, viền chọn và hai điểm đo rõ ở cả nền sáng và tối.
4. Kiểm tra nguồn sáng bám đúng môi trường khi đổi camera. Đối chiếu bóng với đệm chân, gối và mặt sàn trong lúc quỳ. Đo chi phí mỗi hiệu ứng trên cùng máy.

**Đạt khi** bàn giao bộ ảnh studio, nhà chứa, địa hình và cảnh đêm kèm thông số sáng. Không cháy trắng mảng giáp chính, mất đường biên cánh hoặc che số đo. Tắt từng hiệu ứng vẫn dùng được ba chế độ.

<a name="c8"></a>

## C8 · Trọng lượng, máy quay và hiệu ứng bay

1. Ghi chuyển động đối chiếu ở tốc độ thường và chậm. Theo dõi bàn chân giữ sàn, nhịp gối tiếp đất, thân ổn định, nắp mở, bậc ra. Kiểm tra cả trình tự đứng lên và trường hợp chuyển tư thế giữa chừng.
2. Thể hiện độ trễ nhỏ có chủ đích giữa các nhóm lông, điểm dừng của bộ phận và chuyển động của camera. Kiểm tra khung đầu, cuối, thời điểm đảo chiều và lúc người dùng tạm dừng.
3. Thử một lượt bay mẫu với camera bám đuôi, buồng lái, xoay tự do và điện ảnh. Hiệu ứng nhiệt, bụi gần đất và ánh sáng phụ bám theo dữ liệu chuyến bay. Không để thời gian dựng khung hình làm thay đổi đường bay.
4. So cùng bản ghi ở cùng tick với Mk.II. Đối chiếu vị trí, hướng, trạng thái, cổng, bắt đầu lại, thoát phát lại và quay về sau chuyển chế độ. Thử tắt hiệu ứng và giảm chuyển động máy quay.

**Đạt khi** có đoạn đối chiếu lên xuống và bay, ghi lại các điểm tì và thời điểm mở cửa. Không trượt chân ngoài dự kiến, không còn hiệu ứng treo sau khi đóng cảnh. Trình tự lệnh và kết quả mô phỏng cũ phải được bảo toàn.

<a name="c9"></a>

## C9 · Mức chi tiết và kiểm thử trong Suite

**Các số dưới đây chỉ là ngân sách thử ban đầu.** Giữ hoặc điều chỉnh dựa trên thời gian khung hình, bộ nhớ, chất lượng khi nhìn gần và phần cứng thật.

| Mức | Tam giác tham khảo | Mục đích |
|---|---:|---|
| Nhẹ | 50.000–100.000 | Toàn cảnh xa, màn hình nhỏ |
| Trung bình | 150.000–300.000 | Flight |
| Cao | 500.000–1 triệu | Explore và Design |
| Rất cao | 2–5 triệu | Cận cảnh trên máy phù hợp |
| Bản điện ảnh | 5–20 triệu hoặc hơn nếu có lợi | Kết xuất ngoài thời gian thực |

1. So từng mức chi tiết (LOD) ở cùng kích thước chiếu lên màn hình. Khi đổi mức, kiểm tra giật hình, nhấp nháy, ID chọn, ghi chú, mặt cắt và số đo. Dùng hình học đo đã công bố ở C1 để phép đo không phụ thuộc mức hiển thị.
2. Chạy lại [ba bài thực hành Suite](USER_GUIDE.md#muc-luc). Với dự án Mk.II, kiểm tra nắp 1,200 → 1,440 → 1,200 m, ghim A/B, hai màu chân, chuyến cũ giữ thiết kế, đủ bốn cổng, lưu và mở lại. Với mẫu mới, dùng số đo đã duyệt cho phiên bản đó.
3. Kiểm tra JSON cũ, tệp sai, hủy thao tác, thiếu WebGL 2, tải hỏng, mất ngữ cảnh đồ họa, chuyển chế độ 30 lần, mở lại dự án và giải phóng tài nguyên. So với [kiểm thử Suite](SUITE_RELEASE.md).
4. Ghi CPU, GPU, RAM, độ phân giải, trình duyệt, thời gian tải lạnh/ấm, thời gian khung hình trung vị và p95, FPS, số lệnh vẽ, mức bộ nhớ trước/sau. So cùng thiết bị và cảnh. Dùng điện thoại thật, bàn phím, cảm ứng và tay cầm. Tách số liệu giả lập.

**Đạt khi** các thao tác liên chế độ giữ đúng dữ liệu, có đường quay về Mk.II đã thử, không tăng tài nguyên liên tục qua các vòng và đạt ngân sách đã đặt cho máy mục tiêu. Ghi mức chi tiết dùng cho mỗi phép thử. Nếu thiếu phần cứng hoặc chưa có ngưỡng định lượng được thống nhất, ghi rõ phần nghiệm thu còn mở. Trạng thái C9 và I8 được theo dõi riêng.

<a name="c10"></a>

## C10 · Ảnh, phim giới thiệu và hồ sơ bàn giao

1. Lập bảng cảnh quay, thời lượng, camera, ánh sáng, phiên bản tài sản và phần mềm. Dùng Blender/Cycles hoặc công cụ kết xuất đã chọn sau khi kiểm tra tương thích. Nếu có cảnh tạo trong môi trường khác, ghi rõ cách chuyển hình học và chuyển động.
2. Chụp tối thiểu bộ ảnh toàn thân, nhìn trên, đầu–ngực, cổ chân, khoang có người tham chiếu, cánh đang thu, hành trình và tiếp đất. Đặt ảnh so sánh C0 cạnh ảnh mới trong cùng điều kiện.
3. Gợi ý đoạn phim 30 giây gồm 0–6 s thấy quy mô nhà chứa, 6–12 s cận gối và cửa, 12–18 s đứng lên mở cánh, 18–25 s bay qua địa hình, 25–30 s về sân. Điều chỉnh nhịp theo chuyển động đã kiểm tra. Dựng từ hoạt ảnh 3D thực.
4. Kiểm tra tệp sau mã hóa trên trình phát độc lập. Ghi độ phân giải, tốc độ khung hình, số khung, thời lượng, nguồn âm thanh nếu có và SHA-256. Ghi hướng dẫn kết xuất lại, danh sách tài sản và hạn chế.
5. Kiểm tra gói dùng thử trong thư mục sạch, chạy lại bộ kiểm thử và cập nhật hướng dẫn người dùng. Tách ảnh, phim và bản chạy tương tác. Chỉ công bố hoặc hợp nhất khi có yêu cầu.

**Đạt khi** người khác có thể mở bản trình diễn, đối chiếu ảnh, xem trọn phim và tái tạo ít nhất một khung hình từ hướng dẫn. Không ghi đè bản phân phối cũ.

<a name="kiem-thu"></a>

## Kiểm thử và cách ghi nhận

Dùng Bash, Node.js 20 trở lên và Python 3 ở gốc bản tải đầy đủ. Các phép đo và kiểm thử Node dưới đây không cần gói npm. Kiểm tra Git khi có bản clone. Với bản ZIP, so cây nguồn trên GitHub theo mã commit và kiểm tra SHA-256 tại máy.

```bash
git branch --show-current
git status --short
git diff --check
base=c60809064721188fe801bb2c5e1b7f26e5f433f7
git diff --exit-code "$base" -- Vulture_MkII_Jet_Variant apps shared dist
sha256sum Vulture_MkII_Jet_Variant/viewers/vulture_mkii.html
node --test apps/*/tests/*.test.mjs tools/cinematic/*.test.mjs
node apps/flight/tools/build-offline.mjs --check
node apps/mechanical/tools/inventory.mjs --check
node tools/cinematic/audit.mjs --check
(cd docs/cinematic/reference && sha256sum -c SHA256SUMS)
```

Khi tệp HTML được Git chuyển thành CRLF, dùng `git show HEAD:Vulture_MkII_Jet_Variant/viewers/vulture_mkii.html | sha256sum` để đối chiếu byte lưu trong Git. Kiểm tra riêng phần thay đổi chưa commit. [Bộ đọc](../apps/mechanical/tools/baseline.mjs) chuẩn hóa xuống dòng trước khi kiểm tra. Giữ mốc JSON và ảnh gốc cố định. Nếu số đo khác, xuất sang đường dẫn mới bằng `node tools/cinematic/audit.mjs > /tmp/vulture-observed.json` rồi tìm nguyên nhân trước khi kết luận.

Cần Playwright và Chromium để kiểm tra giao diện. Ghi phiên bản thực chạy. Terminal thứ nhất chạy `python -m http.server 8000 --bind 127.0.0.1`. Terminal thứ hai chạy từ cùng gốc repo.

```bash
origin=http://127.0.0.1:8000
node apps/suite/tools/smoke.cjs "$origin"
node apps/suite/tools/navigation.cjs "$origin"
out=$(mktemp -d)
node tools/cinematic/capture.cjs "$out/frames"
python apps/suite/tools/package.py "$out/Vulture-Suite.zip"
python -m zipfile -t "$out/Vulture-Suite.zip"
```

Nếu dùng Chromium cài riêng, đặt `CHROMIUM` bằng đường dẫn tệp thực thi. Đặt `SWIFTSHADER=1` khi thử WebGL phần mềm, bỏ biến này trên máy dùng GPU thật. Đọc [hướng dẫn chụp](cinematic/reference/README.md) trước khi so ảnh. Chạy thêm kiểm thử độc lập và đo hiệu năng theo [quy trình Suite](DEVELOPMENT_GUIDE.md#kiem-thu) và [báo cáo I8](SUITE_RELEASE.md) khi phạm vi từng mốc cần đến.

**Mẫu nhật ký.** Ghi ngày, mốc, commit đầu vào, phạm vi, thay đổi, lệnh và số ca thực chạy, ảnh hoặc tệp kết quả, lỗi có thể tái hiện, giới hạn thiết bị, việc còn mở và cách khôi phục. Đánh dấu checklist sau khi kiểm tra tiêu chí riêng của từng mốc.

**Mẫu giao việc cho phiên tiếp theo**

> Trên nhánh feature/vulture-mkiii-cinematic, đọc AGENTS.md, README.md, docs/CINEMATIC_DEVELOPMENT_GUIDE.md, docs/CINEMATIC_STATUS.md và docs/cinematic/C0_BASELINE.md. Thực hiện riêng giai đoạn C… theo đúng tiêu chí, giữ nguyên viewer nền và Vulture Suite. Chạy kiểm thử liên quan, cập nhật checklist, ghi bằng chứng và vấn đề còn mở. Dừng trước giai đoạn tiếp theo.
