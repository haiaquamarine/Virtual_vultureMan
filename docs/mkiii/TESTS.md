# Thử nghiệm Mk.III · 22/12/2026

[Quay về hướng dẫn](README.md) · [Checklist và vấn đề mở](../CINEMATIC_STATUS.md#log-mkiii)

## Cách chạy lại

Dùng thư mục gốc nhánh đầy đủ, Node.js 24, Python 3 và Playwright với Chromium cho các bài trình duyệt. Không có thư viện thời gian chạy mới. Ảnh động kiểm tra dùng FFmpeg có `libwebp_anim`. Không cần FFmpeg để mở Mk.III.

```bash
node --test apps/*/tests/*.test.mjs tools/cinematic/*.test.mjs cinematic/tests/*.test.mjs
node apps/flight/tools/build-offline.mjs --check
node apps/mechanical/tools/inventory.mjs --check
node tools/cinematic/audit.mjs --check
node cinematic/tools/catalog.mjs | cmp - cinematic/asset.json
node cinematic/tools/measure.mjs --check
(cd docs/cinematic/reference && sha256sum -c SHA256SUMS)
sha256sum Vulture_MkII_Jet_Variant/viewers/vulture_mkii.html
git diff --exit-code 8e2680664981949844a60af9955e9b6322f275af HEAD -- Vulture_MkII_Jet_Variant apps shared dist docs/cinematic tools/cinematic
python -m http.server 8000 --bind 127.0.0.1
```

Giữ máy chủ và mở terminal thứ hai. Đặt `CHROMIUM` thành đường dẫn tệp thực thi nếu dùng trình duyệt cài riêng. Đặt `SWIFTSHADER=1` để thử kết xuất phần mềm như lượt này. Khi đo máy thật, bỏ biến này và ghi rõ GPU.

```bash
url=http://127.0.0.1:8000
node cinematic/tools/regress.cjs "$url" smoke
node cinematic/tools/regress.cjs "$url" navigation
node cinematic/tools/regress.cjs "$url" benchmark
node cinematic/tools/workflow.cjs "$url"
node cinematic/tools/diagnostic.cjs "$url"
node cinematic/tools/diagnostic.cjs "$url" perf
```

Lệnh chụp chẩn đoán sau đây ghi vào đường dẫn mới. Tách hẳn khỏi C0. Bài `diagnostic` có tham số thư mục sẽ ghi hai ảnh HUD.

```bash
node cinematic/tools/check-views.cjs "$url" review-views
node cinematic/tools/diagnostic.cjs "$url" review-views
node cinematic/tools/swatches.cjs "$url" review-views/c6-swatches.jpg
node cinematic/tools/motion.cjs "$url" review-motion
```

## Kết quả

- Node.js 24.24.0 đạt **123/123** gồm 115 kiểm thử kế thừa và 8 kiểm thử bổ sung. Không bỏ qua bài nào. Bản ngoại tuyến Flight 382.993 byte, kiểm kê M1, audit C0, danh mục, 20 mã băm ảnh và 8 tư thế, 12 lượt chuyển, 6 lượt nắp đều khớp. [Dữ liệu](measures.json) giữ từng thời điểm.
- Chromium 143.0.7499.0, mức tự động. Hai khung nhìn 1440 × 900 và 390 × 844, xoay ngang 844 × 390. Chọn và chuyển nắp, xem nháp, áp dụng, ghim A/B, đo 1,200 → 1,440 → 1,200 m, hoàn tác/làm lại, ghi chú Unicode, chuyến mới và bản ghi tạm dừng, JSON sai, hủy và mở lại đều đạt. Bài gốc có lúc đọc khung cũ khi thay dự án giữ nguyên hash. Bộ chạy đợi sự kiện đóng hộp thoại bắt đầu thay thế rồi dùng điều kiện sẵn sàng của Suite. Đã chạy lại cả hai kích thước thành công.
- Thử riêng `workflow` cho 181 → 656 → 1.322 → 2.102 → 181 instance ở bốn LOD rồi trở về Nhẹ, giữ mã nắp, ghi chú và mặt cắt. Ẩn L2 ở mức Cao còn 115 mảnh. Đổi tư thế khi đang chuyển, hoàn tác/làm lại hai màu chân. GLB thật 3.371.180 byte, 882 mesh, 2 ảnh nhúng, đúng hai màu trong dữ liệu dự án. Bài Node dùng dữ liệu ảnh giả để kiểm cấu trúc. Chưa dựng lại GLB trong phần mềm độc lập.
- Thử `navigation` và `diagnostic` đạt khi chặn lưu trữ, nhập đường dẫn lỗi, thiếu tệp, chuyển nhanh, dùng bàn phím, thiếu WebGL 2, mất rồi phục hồi context, thiếu asset, chuyển II → III, chọn cảm biến, bốn camera và HUD. Kiểm thử dữ liệu từ chối sai phiên bản, trùng, thiếu hoặc nâng quyền sửa mã. Lỗi trường trục mặt cắt trong bài thử đầu đã được sửa bằng cách kích hoạt nút mặt cắt thật.
- Bản mẫu đi qua đủ bốn cổng và hạ cánh. Kiểm trạng thái từng tick với hai tần suất lấy mẫu. Bài ghép ảnh kiểm đồng hồ không đổi khi vẽ hai phiên bản. [Đối chiếu quỳ](motion/design.webp) có 25 cặp, [bay](motion/simulate.webp) có 19 cặp. 43 ảnh tĩnh gồm ảnh phân tích khối, mốc cơ khí, riêng từng hiệu ứng, bảng vật liệu, bốn mức LOD và hai trạng thái HUD. Các ảnh từ WebGL và mô hình trong repo cùng hình học, vật liệu thủ tục mới, không dùng nội dung phim.

## Thiết bị và giới hạn

CPU máy ảo báo AMD EPYC 9V74, RAM khả dụng cho môi trường khoảng 9,7 GiB tổng. ANGLE Vulkan SwiftShader Subzero. Hệ điều hành máy ảo không cung cấp số VRAM thật. Các bài tự động chạy ở localhost. Lần mở đầu trong trình duyệt mới 3.241 ms và mở tiếp 3.113 ms ở 960 × 660. Mỗi trường hợp chỉ lấy một lần đến khi giao diện sẵn sàng. Không đo thời gian tải mạng Internet.

[30 vòng chuyển](cycles.txt) dùng 1024 × 768 và LOD tự động, 10 chu kỳ Explore → Design → Simulate → Explore. Thấp nhất 3.104 ms, trung vị theo bộ đo 3.917 ms, p95 13.487 ms, cao nhất 13.825 ms. Thời gian bao gồm nạp iframe và khởi tạo WebGL. Một số tác vụ khác chạy đồng thời ở lượt chuyển chế độ.

| Chế độ | Heap JS sau GC lần đầu → cuối (MiB) | Listener đầu → cuối | Canvas / RAF / timer cuối |
|---|---:|---:|---:|
| Explore | 12,62 → 13,15 | 601 → 601 | 1 / 1 / 0 |
| Design | 15,21 → 15,31 | 332 → 332 | 1 / 1 / 0 |
| Simulate | 12,90 → 12,93 | 194 → 194 | 1 / 1 / 1 |

Không thấy số canvas, RAF hay timer tăng theo chu kỳ. Heap có dao động. Kiểm tra này không loại trừ rò rỉ tài nguyên GPU.

### Chi phí vẽ Explore

[Lượt đo riêng](performance.txt) sau khi dừng các bài trình duyệt khác. Mở cánh, khung WebGL 384 × 256, mức đã chọn thủ công. Vẽ trực tiếp cùng camera, không qua bước gộp lệnh theo khung của Explore. Đọc lại một pixel sau mỗi lần vẽ để chờ GPU, bỏ khung đầu, lấy 12 mẫu. p95 với 12 mẫu là giá trị lớn nhất. FPS là số lượt vẽ chia tổng thời gian, không phải FPS khi điều khiển trên thiết bị thật.

| Thiết lập | Trung vị ms | p95 ms | FPS | Lệnh vẽ | Tam giác vẽ |
|---|---:|---:|---:|---:|---:|
| Mk.II trong điểm thử | 125,50 | 155,1 | 7,68 | 899 | 45.278 |
| Nhẹ | 150,25 | 176,5 | 6,55 | 909 | 61.968 |
| Trung bình | 190,35 | 211,9 | 5,19 | 927 | 101.764 |
| Cao, tắt các hiệu ứng dưới | 248,55 | 307,3 | 3,85 | 932 | 145.516 |
| Rất cao | 258,55 | 314,6 | 3,77 | 932 | 164.236 |
| Cao + bóng | 269,70 | 328,0 | 3,64 | 1.858 | 290.632 |
| Cao + sương | 228,55 | 266,0 | 4,30 | 932 | 145.516 |
| Cao + phản xạ | 213,10 | 237,2 | 4,68 | 932 | 145.516 |
| Cao + mờ hậu cảnh | 91,50 | 117,1 | 10,56 | 933 | 145.518 |
| Cao + quầng sáng | 86,80 | 104,8 | 11,35 | 933 | 145.518 |

Bóng gần gấp đôi số lệnh nên mặc định tắt. Hai lượt hậu kỳ chuyển sang đích vẽ riêng, khác đường khử răng cưa của canvas. Không suy ra bật hậu kỳ giúp tăng tốc từ những số đo này. Mức Nhẹ vẫn chậm trên trình kết xuất phần mềm. Chưa đặt ngưỡng nghiệm thu cho thiết bị thật. C9 và I8 vẫn có hạng mục mở độc lập.
