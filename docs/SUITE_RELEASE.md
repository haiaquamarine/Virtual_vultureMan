# Vulture Suite · Bản thử I8

**Ngày 22/12/2026.** I1–I7 đã có kiểm thử. I8 còn mở để đo trên thiết bị thật. Xem [checklist](INTEGRATION_STATUS.md) và [hướng dẫn sử dụng](USER_GUIDE.md). Các số liệu dưới đây mô tả phép thử trong môi trường Linux x86-64, CPU AMD EPYC 9V74, Chromium 143.0.7499.0, ANGLE Vulkan SwiftShader, Node.js 24.24.0. Máy chạy không có GPU vật lý khả dụng. Màn hình nhỏ và cảm ứng đều giả lập.

## 1. Kiểm tra từ bản tải sạch

Dùng Bash, Python 3 và Node.js 20 trở lên. Các lệnh tạo tệp trong một thư mục tạm mới. Công cụ đóng gói không ghi đè gói cũ. Bộ thử dạng Node không cần tải gói npm. Kiểm tra giao diện cần có Playwright và Chromium trong môi trường kiểm thử, không phải trong gói người dùng.

```bash
git switch integration/vulture-suite
git diff --exit-code 324312e HEAD -- Vulture_MkII_Jet_Variant apps/explorer apps/flight apps/mechanical
git show HEAD:Vulture_MkII_Jet_Variant/viewers/vulture_mkii.html | sha256sum
node --test apps/*/tests/*.test.mjs
node apps/flight/tools/build-offline.mjs --check
node apps/mechanical/tools/inventory.mjs --check
out=$(mktemp -d)
python apps/suite/tools/package.py "$out/Vulture-Suite.zip"
python apps/suite/tools/package.py "$out/rebuild.zip"
cmp "$out/Vulture-Suite.zip" "$out/rebuild.zip"
python -m zipfile -t "$out/Vulture-Suite.zip"
python -m zipfile -e "$out/Vulture-Suite.zip" "$out"
cd "$out/Vulture-Suite"
node --test apps/*/tests/*.test.mjs
python apps/mechanical/tools/package.py "$out/Studio.zip"
python -m http.server 8000 --bind 127.0.0.1
```

Với bản tải ZIP không có thư mục Git, bỏ qua các lệnh git và kiểm tra trực tiếp bằng `sha256sum Vulture_MkII_Jet_Variant/viewers/vulture_mkii.html`. SHA-256 gốc là `4ee3e97e854eefbc8de4aa4104afbe208894b7319338a1deda33bdb0b803ac59`. Gói Suite chứa mã chạy, kiểm thử, tài liệu và công cụ. Ba ảnh tham khảo chỉ có trong repo đầy đủ. Không dùng đường dẫn file:// cho Suite.

Ở terminal thứ hai, từ gốc vừa giải nén, chạy các lệnh dưới đây. Có thể đặt biến môi trường CHROMIUM thành đường dẫn trình duyệt cụ thể. Chỉ dùng SWIFTSHADER=1 cho phép thử phần mềm. Trên máy thật hãy bỏ biến đó, kiểm tra tên GPU được in ra và dừng các tác vụ nặng trước khi đo.

```bash
base=http://127.0.0.1:8000
node apps/suite/tools/navigation.cjs "$base"
node apps/suite/tools/smoke.cjs "$base"
node apps/suite/tools/package-smoke.cjs "$base"
node apps/suite/tools/benchmark.cjs "$base"
```

Chạy các [kịch bản của ba trang độc lập](DEVELOPMENT_GUIDE.md#kiem-thu) riêng. Khi muốn tách đo tải trang và chu kỳ chuyển, đặt SAMPLES_ONLY=1 hoặc CYCLES_ONLY=1 cho một lượt benchmark. Không bật cả hai cùng lúc.

## 2. Bằng chứng chức năng

| Phạm vi | Kết quả |
|---|---|
| Node.js | 109/109 đạt, gồm 30 Explorer, 33 Flight, 36 Studio, 10 Suite. Không bỏ qua phép thử. |
| Tài nguyên I0 | Đối chiếu cây nguồn, kiểm kê Studio và kiểm tra dựng lại các HTML độc lập. Viewer giữ nguyên. |
| [Định tuyến](../apps/suite/tools/navigation.cjs) | Đường dẫn sai, phím tắt, hủy chuyển, lỗi tải, quay lại, chuyển nhanh, từ chối giá trị ngoài miền, storage bị chặn và thiếu WebGL 2 ở cả ba chế độ. |
| [Thao tác đầy đủ](../apps/suite/tools/smoke.cjs) | Đã chọn, chỉnh, giữ nháp, áp dụng, đo, hoàn tác, làm lại, ghim A, cất cánh, rời khi giữ phím, trở về phiên và replay tạm dừng. Đã lưu, từ chối JSON sai, hủy và mở lại. Kiểm tra ghi chú tiếng Việt ở 1440×900 và 390×844, thay đổi sang 844×390. |
| [Gói localhost](../apps/suite/tools/package-smoke.cjs) | Chỉ cho phép HTTP tới máy chủ cục bộ. Đã dùng hai cần cảm ứng cùng lúc, thử 36.000 lệnh và 2.000 mặt cắt, sửa thiết kế, xoay màn hình và phát lại. Phép thử zoom dùng CSS 125%. |
| Trang độc lập | Sáu trong bảy kịch bản đạt ngay. Flight từng hiện Đang chờ khi nhấn Space ngay sau khi đóng Đổi phím. Kịch bản đó đạt khi chạy lại chậm hơn 120 ms mỗi thao tác. Vẫn cần theo dõi riêng ở Flight. |

## 3. Phương pháp và phép đo thử

[benchmark.cjs](../apps/suite/tools/benchmark.cjs) quan sát lệnh vẽ WebGL trên canvas gắn vào document. Một mốc thời gian có lệnh vẽ được tính là một khung hình. Đếm cả lệnh instanced. Không suy FPS từ số lần gọi requestAnimationFrame khi ứng dụng bỏ qua khung tĩnh. Thời gian tải tính từ bắt đầu điều hướng tới lần đầu quan sát được khung WebGL, gồm tải và biên dịch. Thời gian chuyển tính từ lúc bấm nút. Bộ nhớ là JS heap sau thu gom rác qua Chromium DevTools, không đo VRAM hay toàn bộ tiến trình.

Cửa sổ trình duyệt 1024×768, không đổi thiết lập đồ họa. Explore và Design xoay camera trên tư thế ban đầu. Simulate dùng Bám đuôi và giữ ↑, đợi độ cao dương. Làm nóng một giây, đo trong khoảng ba giây. So cùng cửa sổ, do Suite có thêm thanh điều hướng nên diện tích canvas có thể khác. Lượt khảo sát đầu có nhiều trình duyệt hoạt động cùng lúc, một mẫu Flight không quan sát được khung vẽ mới. Đã tách lượt đo, bổ sung kiểm tra có chuyển động trước khi lấy mẫu và từ chối cửa sổ đo thiếu khung.

Số liệu lượt riêng, trung vị ba lần cho từng trang. FPS tính trên khung thực sự có lệnh WebGL. Thời gian tải và JS heap gồm chi phí của công cụ đo. Hai cột FPS theo thứ tự trang độc lập và Suite.

| Chế độ | FPS độc lập | FPS Suite | Tải độc lập / Suite (ms) | Lệnh vẽ mỗi khung độc lập / Suite | Heap độc lập / Suite (MiB) |
|---|---:|---:|---:|---:|---:|
| Explore | 6.43 | 7.99 | 2699 / 2880 | 644 / 642 | 10.07 / 13.64 |
| Design | 9.63 | 10.25 | 3648 / 3989 | 896 / 896 | 12.37 / 15.64 |
| Simulate | 7.23 | 6.27 | 2854 / 2906 | 693 / 692 | 10.87 / 14.31 |

Sau 30 lần chuyển Explore → Design → Simulate → Explore, thời gian ngắn nhất 2528 ms, trung vị dưới 3011 ms, phân vị 95 3428 ms và dài nhất 3754 ms. Trong 31 điểm đo, mỗi lần chỉ có một canvas gửi lệnh vẽ. Các số dưới đây so sánh lần quay lại đầu tiên sau làm nóng với lần cuối cùng của cùng chế độ.

| Chế độ | Listener đầu → cuối | Timer lặp đầu → cuối | RAF chờ đầu → cuối | Heap đầu → cuối (MiB) |
|---|---:|---:|---:|---:|
| Explore | 599 → 599 | 0 → 0 | 1 → 1 | 14.92 → 15.07 |
| Design | 326 → 326 | 0 → 0 | 1 → 1 | 15.91 → 15.97 |
| Simulate | 192 → 192 | 1 → 1 | 1 → 1 | 14.12 → 14.18 |

Bộ đếm listener tính cả mã theo dõi trong trang. Các giá trị giữa lượt đo từng trang và lượt đổi chế độ có thể khác nhau. Không thấy tích lũy theo số lần chuyển trong phép thử này. Kết quả không loại trừ được rò rỉ bộ nhớ GPU. FPS phần mềm dưới mức 30 FPS đề xuất. Không dùng kết quả này để đánh giá GPU thật hoặc kết luận Suite nhanh hơn ứng dụng độc lập.

## 4. Nghiệm thu còn lại trên máy thật

Đây là ngưỡng thử do nhóm tích hợp đề xuất cho đợt đo phần cứng, không phải thông số của mô hình. Mỗi thiết bị cần ghi rõ hệ điều hành, CPU, GPU, trình duyệt, độ phân giải, tỉ lệ điểm ảnh và mức chất lượng. Lưu đầu ra của ba lượt, đối chiếu cùng thao tác và cùng đường bay. Xem lại hình học, lựa chọn và phép đo nếu đổi tối ưu vẽ.

- [ ] Xác nhận dùng GPU phần cứng và thử ít nhất một điện thoại thật. Thử nhập liệu, hai cần, tay cầm, đổi chiều, thu phóng và trở về tab khi đang giữ phím.
- [ ] Trung vị khi có chuyển động đạt ít nhất 30 FPS và 80% FPS của trang độc lập tương ứng. Phân vị 95 thời gian đổi chế độ không quá 3 giây.
- [ ] Sau 30 lần đổi, một canvas vẽ, số listener và timer không tăng tích lũy. Heap cuối cùng ở cùng chế độ không vượt 120% sau làm nóng. Theo dõi thêm bộ nhớ GPU bằng công cụ hệ thống.
- [ ] Xác nhận lưu/mở dự án và phát lại cả khi ngắt Internet, kiểm tra các liên kết, ghi lỗi và kết quả vào sổ tiến độ. Nếu không đạt, giữ I8 mở, đính kèm cấu hình và cách tái hiện.

## 5. Quay về bản tham chiếu

Lưu dự án Suite, xuất thêm cấu hình Studio và replay rời nếu cần mở bằng các trang cũ. Giữ nguyên bản JSON gốc vì I0 chưa có trình đọc dự án tổng hợp. Để so sánh, mở trực tiếp ba đường dẫn độc lập hoặc dùng `git worktree add --detach ../vulture-i0 324312e` để dựng mốc I0 ở thư mục riêng. Không reset nhánh đang làm việc.
