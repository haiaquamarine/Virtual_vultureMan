# Hướng dẫn triển khai Vulture Suite · I0–I8

Đọc [quy ước](../AGENTS.md), [cách chạy](../README.md), [kiến trúc](ARCHITECTURE.md) và [checklist chính](INTEGRATION_STATUS.md) trước khi bắt đầu. Các mục dưới đây mô tả phạm vi và điều kiện nghiệm thu. Xem [kết quả chạy Suite và phép đo còn thiếu](SUITE_RELEASE.md) khi tiếp tục I8. Chỉ làm mốc được yêu cầu, dùng tiêu chí ở cuối từng mục để quyết định có thể đánh dấu hoàn thành hay chưa.

| Mốc | Sản phẩm cần có | Phụ thuộc chính |
|---|---|---|
| I0 | Ba ứng dụng độc lập cùng một repo | Viewer gốc và ba bản nguồn |
| I1 | Khung điều hướng | I0 |
| I2 | Chuyển chế độ an toàn | I1 |
| I3 | Danh mục chi tiết dùng chung | I2 và danh mục E1, M1 |
| I4 | Chỉnh và đo cùng một thiết kế | I3 |
| I5 | Bản thiết kế trong chuyến bay | I4 |
| I6 | Lưu, mở và nhập dữ liệu | I4, I5 |
| I7 | Giao diện và khả năng truy cập | I6 |
| I8 | Đo hiệu năng và phát hành | I7 |

## I0 · Tập hợp nguồn và xác lập mốc hồi quy

1. Đối chiếu commit gốc và mã băm của thư mục mô hình trên cả ba nhánh. Tạo `integration/vulture-suite` từ `d2be832`. Nhập ảnh chụp từng thư mục ứng dụng theo các commit đã khóa trong sổ tiến độ. Không di chuyển đầu nhánh nguồn.
2. Giữ ba đường dẫn `apps/explorer/`, `apps/flight/`, `apps/mechanical/` và mọi tệp bên trong. Dùng tiền tố EXPLORER, FLIGHT, MECHANICAL cho ba bộ README, hướng dẫn phát triển và sử dụng. Đổi đích liên kết theo vị trí mới. Giữ báo cáo E/F/M và đường dẫn dữ liệu mà công cụ đọc.
3. Kiểm tra Git tree của từng ứng dụng so với bản nguồn, SHA-256 của viewer và liên kết trong tài liệu. Chạy các lệnh ở cuối trang. Mở riêng từng ứng dụng qua localhost. Xác nhận bản phân phối độc lập vẫn hoạt động.
4. Ghi kết quả thực tế và giới hạn vào sổ tiến độ. Không thêm trang Suite, mã điều hướng, adapter chung hoặc thư viện mới trong I0.

**Đạt khi** cả ba cây ứng dụng và cây mô hình trùng nguồn, cả 99 phép thử cũ đạt, ba trang chạy độc lập, tài liệu đủ và có cách tái kiểm tra. Nếu sai, so sánh với commit nguồn, sửa cách nhập thay vì thay đổi tiêu chí của kiểm thử.

## I1 · Khung điều hướng

1. Tạo `apps/suite/index.html` và module khởi động nhỏ. Bố trí vùng điều hướng Explore, Design, Simulate, nhãn chế độ hiện tại, vùng nội dung và trạng thái đang tải, lỗi, thử lại.
2. Dùng duy nhất một vùng chứa chế độ. Khi ba trang còn dùng selector toàn cục, có thể dùng một iframe cùng nguồn, tháo trang cũ khi rời. Giữ nguyên URL độc lập của từng ứng dụng. Không chèn ba tài liệu HTML vào cùng document.
3. Chỉ tải trang đã chọn. Nếu thay trang có thể làm mất công việc, cảnh báo trước, cho hủy và hướng dẫn lưu từ ứng dụng gốc. Chưa hứa giữ phiên khi rời trang. Chưa truyền dữ liệu hình học.
4. Kiểm tra mở thẳng từng lựa chọn, điều hướng bằng bàn phím, bấm nhanh nhiều lần, đường dẫn sai, mất WebGL 2 và thử lại. Thử cả hủy chuyển trang.

**Đạt khi** người dùng truy cập được ba chế độ trong cùng một tab, nhận biết đúng trang, quay lại được khi lỗi và không bị mất dữ liệu chưa lưu một cách âm thầm. Ba trang cũ vẫn mở được. Dừng trước phần quản lý trạng thái I2.

## I2 · Vòng đời và tài nguyên

1. Chuẩn hóa hợp đồng `mount(root, services)`, `getState()`, `suspend()`, `resume()`, `restoreState(state)`, `dispose()`. Tách khởi động tự động của trang độc lập khỏi phần tái sử dụng. Giới hạn selector và CSS theo vùng chứa.
2. Chỉ cho lần chuyển mới nhất hoàn tất. Khi rời, thu hồi bàn phím, cảm ứng và tay cầm, ngắt listener, observer, timer, requestAnimationFrame và setAnimationLoop của chế độ cũ. Hủy công việc đang chờ hoặc bỏ kết quả tới muộn.
3. Giữ camera và lựa chọn Explorer, bản nháp và lịch sử Studio, phiên bay trực tiếp trong bộ nhớ. Khi quay về Flight, đặt lại mốc đồng hồ, xóa phím kẹt và đợi Tiếp tục. Không dùng replay thay cho phiên tạm dừng.
4. Đo số canvas đang vẽ, listener, timer và tài nguyên trước và sau 30 lượt chuyển. Thử chuyển khi giữ ↑, khi đang sửa tham số và khi đang phát lại. Ép lỗi khởi tạo rồi quay về chế độ trước.

**Đạt khi** chỉ chế độ hiện tại nhận đầu vào và vẽ, không tăng tick khi tạm dừng, không chạy bù thời gian rời trang, không cộng dồn sự kiện hoặc tài nguyên sau các chu kỳ. Khôi phục được trạng thái đã nêu.

## I3 · Nguồn mô hình và danh mục chi tiết

1. Tách logic đọc, xác minh viewer và tạo rig vào các module nhỏ. Dùng cùng nguồn đã kiểm tra, tạo cây đối tượng riêng cho mỗi mục đích. Thử cả nguồn đúng, nguồn sai băm và xuống dòng CRLF.
2. Đối chiếu [E1](E1_INVENTORY.md), [bảng nút](E1_NODES.csv), [M1](M1_INVENTORY.md) và hai rig adapter. Lập bảng trên cây gốc trước gộp mesh, hiệu ứng, tách cụm hoặc chỉnh sửa. Phân biệt nút, mesh cấu trúc, nhóm Explorer và nhóm Studio.
3. Lưu ID ngữ nghĩa hai chiều và quyền chỉnh sửa. Khi bấm trực tiếp, giữ ngữ cảnh mesh để phân giải. Với nhóm cha có nhiều đích, trả danh sách. ID lạ hoặc không còn hợp lệ phải báo rõ.
4. Kiểm thử số lượng, trùng lặp, thiếu chi tiết, nhóm chỉ đọc, thay tư thế và tạo rig mới. Kiểm tra lại tám tư thế viewer, ghi riêng ngoại lệ khi mô hình thay đổi thành phần. Không áp số lượng lúc khởi tạo cho bản đã gộp mesh.

**Đạt khi** theo dõi được đủ 882 mesh cấu trúc của rig ban đầu, 251 nhóm Explorer, 451 nhóm Studio, 107 nhóm một–nhiều, đúng bảy chi tiết được chỉnh sửa và vẫn đọc được ID cũ. Chưa thêm luồng chỉnh sửa liên chế độ.

## I4 · Từ quan sát đến chỉnh sửa

1. Thêm lệnh mở chi tiết trong Design. Với nhóm eo, thử chọn nóc khoang và bệ cửa riêng. Với chi tiết chỉ đọc, giải thích lý do và giữ lựa chọn.
2. Tách bản nháp, bản đã áp dụng và bản gốc. Studio quản lý thao tác sửa, bỏ, áp dụng và hoàn tác. Khi áp dụng hợp lệ, phát phiên bản mới, đánh dấu số đo nào cần tính lại. Không đưa biến đổi tách cụm, ẩn hay mặt cắt vào thiết kế.
3. Quay lại Explorer, giữ phần đang chọn và đo lại theo phiên bản mới. Không tự di chuyển ghi chú sang chi tiết khác. Nếu bản nháp chưa lưu, bảo toàn hoặc để người dùng quyết định.
4. Bài đối chiếu dùng tư thế spread, lắp nguyên cụm. Đo độ rộng hộp bao theo X của `cockpit.hatch.l2`. Thử đổi hệ số rộng của vỏ từ 1 lên 1.2, áp dụng, rồi hoàn tác. Giá trị tham chiếu lần lượt khoảng 1,20 m, 1,44 m, 1,20 m. Dùng sai số phù hợp với độ chính xác hiển thị, ghi rõ trục và tư thế.

**Đạt khi** chọn đúng chi tiết hai chiều, bỏ xem trước không đổi bản đã áp dụng, chỉnh sửa hợp lệ xuất hiện trong Explorer, hoàn tác khôi phục số đo và dữ liệu sai không thay đổi dự án.

## I5 · Đưa thiết kế vào Flight

1. Chọn bản gốc hoặc bản đã áp dụng cho chuyến bay mới. Khóa phiên bản trong suốt lượt bay. Khi có thiết kế mới, đề nghị dùng cho lượt tiếp theo và giữ lựa chọn tiếp tục chuyến đang dở.
2. Dựng bản thể hiện riêng. Áp thay đổi vỏ hợp lệ trước khi chụp tư thế ground, vtol, cruise và gộp mesh. Kiểm tra màu, tỉ lệ, vị trí, bản lề và vật liệu dùng chung. Báo tham số chưa hỗ trợ, tránh âm thầm bỏ qua.
3. Giữ nguyên đồng hồ 1/60 s, chuyển động arcade và đầu vào replay v3. Không cộng dịch chuyển pose gốc vào dịch chuyển thế giới. Không suy ra đặc tính bay từ kích thước vỏ.
4. Phát cùng chuỗi lệnh trên hai bản thiết kế. Đối chiếu tick, vị trí, hướng, cổng và kết thúc. Chụp đối chiếu tư thế mặt đất, treo, hành trình và hạ cánh. Quay về Studio để kiểm tra hình học ban đầu không bị ảnh hưởng bởi gộp mesh.

**Đạt khi** khác biệt hình ảnh đúng bản đã chọn, kết quả mô phỏng tái lập, không đổi thiết kế giữa lượt và phát được bản ghi cũ.

## I6 · Dự án thống nhất

1. Định nghĩa lược đồ `workspaceVersion: 1` theo [kiến trúc](ARCHITECTURE.md). Liệt kê trường bắt buộc, tùy chọn, đơn vị, giới hạn kích thước, bản thiết kế, liên kết replay và dữ liệu chỉ sống trong phiên. Viết mẫu hợp lệ và mẫu bị từ chối trước khi nối giao diện.
2. Nhận diện định dạng, kiểm tra phiên bản và băm nguồn. Tái sử dụng bộ kiểm tra Studio và Flight. Đọc dữ liệu tạm, xác minh tham chiếu rồi mới thay dự án. Cảnh báo khi có thay đổi chưa lưu. Không ghi đè khóa ghi chú cũ.
3. Cho tạo, lưu, mở dự án và nhập từng loại tệp được hỗ trợ. Giữ đúng replay v3 khi xuất riêng. Phân biệt báo cáo chỉ đọc với dữ liệu có thể nhập. Nêu rõ những gì không được lưu như undo, phiên bay trực tiếp hoặc bản nháp nếu chưa hỗ trợ.
4. Thử vòng lưu → đóng → mở với ghi chú tiếng Việt, hai cấu hình A/B, tư thế, lớp ẩn và replay. Thử JSON hỏng, bản quá mới, sai viewer, số ngoài miền, tệp quá lớn và ID không tồn tại.

**Đạt khi** dữ liệu đã cam kết lưu được khôi phục, kết quả phát lại không đổi, tệp cũ hợp lệ vẫn được đọc đúng loại và nhập lỗi không làm mất dự án đang mở.

## I7 · Giao diện và khả năng truy cập

1. Đồng bộ tên chế độ, điều hướng, bố cục bảng công cụ, trạng thái tải, thông báo lỗi, nhãn bản nháp và bản áp dụng. Thể hiện rõ Flight đang dùng phiên bản nào.
2. Tách phím tắt chung khỏi phím từng chế độ. Khi nhập liệu, không kích hoạt điều khiển bay. Phục hồi focus sau hộp thoại, cung cấp nhãn cho nút biểu tượng, trạng thái có chữ và thao tác bàn phím tương đương.
3. Kiểm tra ở 1440×900 và 390×844, xoay ngang, thu phóng, thay đổi kích thước khi đang dựng hình và khi mở bảng. Kiểm tra thao tác chạm, kéo, hai cần lái đồng thời và vùng cuộn.
4. Thực hành trọn quy trình chọn chi tiết → sửa → đo lại → bay → lưu → mở. Thử khi mất WebGL, lưu trữ bị chặn và tệp nhập không hợp lệ. Cập nhật hướng dẫn, bao gồm cách phục hồi.

**Đạt khi** các tác vụ chính hoàn thành bằng bàn phím và bằng thao tác phù hợp trên màn hình nhỏ, không có nút thiết yếu bị che, không cuộn ngang ngoài ý muốn hoặc xung đột phím giữa các chế độ.

## I8 · Hiệu năng, đóng gói và phát hành

1. Khóa phiên bản phát hành thử. So sánh với ba trang độc lập trên cùng thiết bị, kích thước, mức chất lượng, tư thế và đường bay. Ghi máy, GPU, trình duyệt, thời gian tải, FPS, số lệnh vẽ, bộ nhớ và thời gian đổi chế độ. Làm nóng rồi lặp lại, nêu rõ phương pháp và ngưỡng chấp nhận trước khi đo.
2. Thử 30 lần chuyển liên tiếp, mở dự án lớn, thay thiết kế và phát lại. Xem xu hướng tài nguyên sau khi trở về cùng cảnh. Kiểm tra lại thao tác chọn và phép đo sau mọi tối ưu gộp mesh.
3. Phát hành gói localhost đầy đủ, giữ hai HTML độc lập và ZIP Studio. Nếu tạo HTML Suite tự chứa, nhúng nguồn đã xác minh một lần, kiểm tra không truy cập mạng khi mở tệp. Phân biệt rõ tệp mở trực tiếp và gói cần máy chủ cục bộ.
4. Dựng lại từ bản checkout sạch. Thử khi ngắt mạng, giải nén vào thư mục mới, kiểm tra hướng dẫn bằng các bài tập I7, so băm viewer và chạy toàn bộ kiểm thử. Ghi cách quay lại bản ổn định bằng commit đã đánh dấu, bảo toàn dự án người dùng.

**Đạt khi** kiểm thử cũ và mới đều đạt, các gói hoạt động đúng như công bố, có kết quả trên thiết bị thật, hướng dẫn và vấn đề tồn đọng được ghi rõ. Không đóng mục hiệu năng chỉ dựa trên WebGL phần mềm.

<a id="kiem-thu"></a>
## Quy trình kiểm thử chung

Chạy từ thư mục gốc của repo đầy đủ với Bash, Node.js 20+ và Python 3. Với các mốc sau I0, bổ sung lệnh chạy mọi bộ thử mới của Suite và lõi dùng chung. Kiểm tra số phép thử thực chạy, không chỉ mã thoát.

```bash
git branch --show-current
git status --short
git diff --check
git diff --exit-code d2be832 -- Vulture_MkII_Jet_Variant/
git show HEAD:Vulture_MkII_Jet_Variant/viewers/vulture_mkii.html | sha256sum
node --test apps/*/tests/*.test.mjs
node apps/flight/tools/build-offline.mjs --check
node apps/mechanical/tools/inventory.mjs --check
```

Đối chiếu SHA-256 với [sổ tiến độ](INTEGRATION_STATUS.md). Lệnh git show đọc byte trong commit. Kiểm tra thêm git diff để bắt thay đổi cục bộ. Ở I0, mỗi lệnh sau phải cho kết quả rỗng và mã thoát 0. Sau I0, dùng chúng để xem phần đã thay đổi có chủ đích.

```bash
git diff --exit-code 79f32b8 HEAD -- apps/explorer/
git diff --exit-code 3c2d407 HEAD -- apps/flight/
git diff --exit-code e3f116e HEAD -- apps/mechanical/
```

Để kiểm tra trình duyệt, dùng môi trường có Playwright và Chromium. Chạy máy chủ như trong [README](../README.md) ở terminal khác. Thay cổng nếu đang bận và sửa URL tương ứng.

```bash
origin=http://127.0.0.1:8000
node apps/explorer/tools/browser-smoke.cjs "$origin/apps/explorer/"
node apps/explorer/tools/release-smoke.cjs
node apps/flight/tools/browser-smoke.cjs "$origin/apps/flight/"
node apps/flight/tools/release-smoke.cjs
node apps/mechanical/tools/browser-smoke.cjs "$origin"
node apps/mechanical/tools/studio-smoke.cjs "$origin"
node apps/mechanical/tools/release-smoke.cjs "$origin"
```

Kiểm tra ZIP bằng đường dẫn chưa tồn tại. Công cụ từ chối ghi đè. Giải nén và chạy lại kiểm thử Studio từ thư mục bên trong ZIP. ZIP này chỉ phân phối ứng dụng Studio.

```bash
out=$(mktemp -d)
python apps/mechanical/tools/package.py "$out/studio.zip"
python -m zipfile -t "$out/studio.zip"
python -m zipfile -e "$out/studio.zip" "$out"
(cd "$out/Mechanical-Design-Studio" && node --test apps/mechanical/tests/*.test.mjs)
```

## Cách giao việc theo giai đoạn

> Trên nhánh integration/vulture-suite, đọc AGENTS.md, README.md, docs/ARCHITECTURE.md, docs/DEVELOPMENT_GUIDE.md và docs/INTEGRATION_STATUS.md. Thực hiện riêng mốc I… theo tiêu chí đã ghi, giữ nguyên viewer nền và các điểm mở độc lập. Chạy kiểm thử, cập nhật sổ tiến độ, ghi lỗi và giới hạn còn lại. Dừng trước mốc tiếp theo.

Nếu còn kiểm thử chưa chạy, ghi rõ lý do, cách chạy lại và ảnh hưởng tới tiêu chí. Các checklist E/F/M trong tài liệu từng ứng dụng là mốc tham chiếu lịch sử.
