# Vulture Mk.III · Xem phim và dựng lại C10

[Phim MP4](../../delivery/film/Vulture-MkIII.mp4) · [Bản tương tác ZIP](../../delivery/interactive/Vulture-MkIII-local.zip) · [Mã kiểm tra](SHA256SUMS) · [Nhật ký và các giới hạn còn mở](../CINEMATIC_STATUS.md)

![Vulture Mk.III trong nhà chứa với người tham chiếu](stills/hangar.jpg)

## Ba cách xem

1. **Chỉ xem phim.** Tải riêng MP4 bằng nút tải tệp gốc trên GitHub. Mở trong trình phát hỗ trợ H.264 và AAC. Có tiếng máy, gió và chuyển động cơ khí. Không có lời thoại.
2. **Xem phim cùng bộ ảnh.** Tải và giải nén toàn bộ nhánh `feature/vulture-mkiii-cinematic`. Tại thư mục chứa `README.md` ở gốc, chạy `python -m http.server 8000 --bind 127.0.0.1`. Trên Windows có thể dùng `py` thay `python`. Mở [phòng chiếu](http://127.0.0.1:8000/delivery/). Chọn một trong năm mốc dưới phim. Ở **Hai thế hệ**, đổi góc nhìn để đối chiếu. Trong **Ảnh tĩnh**, bấm ảnh để phóng to, dùng ← và → để duyệt, Esc để đóng. Giữ nguyên vị trí tương đối của `delivery/` và `docs/`.
3. **Điều khiển mô hình.** Chỉ cần giải nén ZIP tương tác. Tắt máy chủ trước bằng Ctrl+C nếu đang dùng cùng cổng. Chạy lệnh trên trong thư mục `Vulture-MkIII` chứa `START.txt`, rồi mở [Mk.III](http://127.0.0.1:8000/cinematic/#explore) trên trình duyệt có WebGL 2. Gói này chứa mã chạy cục bộ. Bộ ảnh, phim và công cụ dựng nằm riêng trong nhánh.

**Bài thử khoảng 3 phút.** Xem giây 8–12 khi cửa mở. Trong Explore, chọn tư thế quỳ, mở **Mk.III · Đo trên II**, bật người 1,75 m và chọn nhà chứa. Đổi về Mk.II để so vị trí bậc đầu. Trong Design, chọn nắp khoang và thử hệ số rộng 1,20. Áp dụng rồi hoàn tác. Sang Simulate, mở Nhật ký bay và chạy bản mẫu. So góc sau với giây 22 trong phim. Chuyển động trong phim được dàn dựng riêng nên đường bay và tốc độ không trùng bản mẫu. Xem thêm [hướng dẫn tương tác](../mkiii/README.md).

## Đối chiếu với C0

Hai cột cùng tư thế, góc máy, trường nhìn, lớp, nền, sàn và đèn C0, 1136 × 832 px. Cột phải dùng lớp chi tiết Mk.III mức 3 với vật liệu sơn. Khi so sánh, công cụ tắt đèn bổ sung, bóng C7, quầng sáng và lấy nét cận cảnh. Chênh lệch nén JPEG nhỏ có thể xuất hiện. Bấm ảnh để xem bản lớn.

| Mk.II tại C0 | Mk.III tại C10 | Điểm nên quan sát |
|---|---|---|
| [![Toàn thân Mk.II](../cinematic/reference/spread-front.jpg)](../cinematic/reference/spread-front.jpg) | [![Toàn thân Mk.III](comparison/spread-front.jpg)](comparison/spread-front.jpg) | Vòng cổ, đốt eo và gốc cánh |
| [![Nhìn trên Mk.II](../cinematic/reference/spread-top.jpg)](../cinematic/reference/spread-top.jpg) | [![Nhìn trên Mk.III](comparison/spread-top.jpg)](comparison/spread-top.jpg) | Đường ghép và gân trên các tấm cánh |
| [![Cổ chân Mk.II](../cinematic/reference/spread-ankle.jpg)](../cinematic/reference/spread-ankle.jpg) | [![Cổ chân Mk.III](comparison/spread-ankle.jpg)](comparison/spread-ankle.jpg) | Tai đỡ và vị trí chốt |
| [![Gốc cánh Mk.II](../cinematic/reference/spread-wingRoot.jpg)](../cinematic/reference/spread-wingRoot.jpg) | [![Gốc cánh Mk.III](comparison/spread-wingRoot.jpg)](comparison/spread-wingRoot.jpg) | Mép nẹp và vòng ổ trục |
| [![Khoang Mk.II](../cinematic/reference/boarding-cockpit.jpg)](../cinematic/reference/boarding-cockpit.jpg) | [![Khoang Mk.III](comparison/boarding-cockpit.jpg)](comparison/boarding-cockpit.jpg) | Đệm ghế, khóa và màn hình |
| [![Hành trình Mk.II](../cinematic/reference/cruise-front.jpg)](../cinematic/reference/cruise-front.jpg) | [![Hành trình Mk.III](comparison/cruise-front.jpg)](comparison/cruise-front.jpg) | Đường viền cánh và bề rộng phủ bì |

## Bảng cảnh quay

24 khung/giây, khung đầu mang số 0. Cột thời gian tính bằng giây, kết thúc ngay trước mốc kế tiếp. Góc là trường nhìn dọc của camera phối cảnh. Bấm số khung để xem JPEG trước khi phủ chữ, chỉnh màu và làm tối mép ảnh.

| Giây | Khung | Chuyển động máy quay | Ánh sáng | Ảnh |
|---|---|---|---|---|
| 0–6 | 0–143 | 39°, đi từ trái vào chính diện, bắt đầu quỳ ở giây 4 | Nhà chứa, dải sáng trên xà, người tham chiếu | [67](stills/hangar.jpg) |
| 6–8,33 | 144–199 | 35°, hạ thấp theo khớp gối | Nhà chứa, nét gần | [181](stills/knee.jpg) |
| 8,33–12 | 200–287 | 42°, trượt ngang cửa và thang | Nhà chứa, nét gần | [268](stills/entry.jpg) |
| 12–15 | 288–359 | 41°, lùi và nâng máy khi đứng lên | Nhà chứa, bóng sàn | [335](stills/rise.jpg) |
| 15–18 | 360–431 | 39°, về trục giữa để thấy hai đầu cánh | Nhà chứa, bóng sàn | [430](stills/spread.jpg) |
| 18–21,5 | 432–515 | 43°, cắt sang góc trước trên cao khi chuyển sang hành trình | Studio và trời thung lũng | [491](stills/cruise.jpg) |
| 21,5–25 | 516–599 | 39°, bám từ sau, đổi phía | Trời thung lũng, tắt bóng sàn | [548](stills/valley.jpg) |
| 25–28 | 600–671 | 41°, hạ theo thân đến khi tiếp sân | Sân đêm, đèn biên | [671](stills/touchdown.jpg) |
| 28–30 | 672–719 | 40°, vòng sang phải khi cánh thu | Sân đêm, mờ dần | [698](stills/fold.jpg) |

Bốn ảnh bổ sung chụp ở mức chi tiết 3 gồm [nhìn từ trên](stills/plan.jpg), [đầu và ngực](stills/sensor.jpg), [cổ chân](stills/ankle.jpg) và [cửa khoang cạnh người tham chiếu](stills/access.jpg). Phim dùng mức 2. Cả 13 ảnh đều là JPEG 1280 × 540.

## Tài sản và chuyển động

- Mốc đầu vào [e36bca0](https://github.com/haiaquamarine/Virtual_vultureMan/commit/e36bca0f7a298e64fd9c0e441f1ac3a9b6a325f4) chứa [danh mục vulture.mkiii v1](../../cinematic/asset.json), rig Mk.II và lớp hiển thị C1–C9. [Studio riêng](../../cinematic/delivery/studio.mjs) mở bản sao viewer trong phiên dựng và gọi cùng bộ giải tư thế cho từng khung. Mỗi ảnh được vẽ trực tiếp trong WebGL 2 bằng Three.js r183. Không cần xuất sang Blender hay đổi hệ trục. Đơn vị m, s và rad, +Y lên, +Z trước, +X phải. Trường nhìn nhập theo độ như API camera.
- [Kịch bản](../../cinematic/delivery/timeline.mjs) ghi điểm đặt camera và điểm nhìn theo từng cảnh. [Bối cảnh](../../cinematic/delivery/scenery.mjs) tạo hình học nhà chứa, địa hình và sân đêm bằng mã. Phơi sáng lần lượt 0,82 / 0,94 / 1,17. Cảnh bay giữ tâm máy trong vùng quay, cho địa hình chạy theo −Z ở 29 m/s và nghiêng thân quanh +Z tối đa 0,18 rad. Đây là giả định dựng cảnh. Cắt cảnh tại giây 18 và 25, không mô phỏng liên tục đường bay giữa ba địa điểm.
- [Âm thanh](../../cinematic/delivery/sound.mjs) tự tổng hợp tiếng động cơ, servo, va chạm và gió từ dao động và nhiễu với hạt giống 103. PCM stereo 16 bit, 48 kHz. Không sử dụng bản ghi hoặc nhạc bên ngoài. [Mã hóa](../../cinematic/delivery/encode.mjs) dùng FFmpeg, chữ tiêu đề DejaVu Sans Bold và DejaVu Sans Mono.

## Tái tạo khung 67 từ mã nguồn

Dùng **toàn bộ nhánh** trên máy có Node.js 20 trở lên, Python 3 và Playwright cho Node cùng Chromium hỗ trợ WebGL 2. Môi trường đã thử dùng Linux, Node.js 24.24.0, Python 3.12.16, Playwright 1.62.1 và Chromium 143.0.7499.0 với ANGLE SwiftShader. Lệnh dưới đây dùng Bash từ gốc repo. Nếu chưa có Playwright, có thể cài trong thư mục tạm. Chỉ bước cài công cụ cần mạng.

```bash
work=$(mktemp -d)
npm install --prefix "$work" playwright
export NODE_PATH="$work/node_modules"
"$work/node_modules/.bin/playwright" install chromium
```

Nếu đã cài, kiểm tra bằng `node -p "require('playwright/package.json').version"`. Có thể đặt `CHROMIUM` bằng đường dẫn tuyệt đối tới bản Chromium cài riêng. Khi cần dựng bằng phần mềm trong môi trường thử cục bộ tin cậy, dùng `export SWIFTSHADER=1`. Bỏ biến này khi dùng GPU thật.

Giữ máy chủ ở cổng 8000 chạy từ gốc repo trong terminal khác. Trong terminal đã chuẩn bị công cụ, chạy lần lượt các lệnh sau.

```bash
origin=http://127.0.0.1:8000
out=$(mktemp -d)
node cinematic/delivery/render.cjs "$origin" "$out/one" 67
echo "$out/one/0067.jpg"
sha256sum "$out/one/0067.jpg" docs/c10/stills/hangar.jpg
```

Kết quả mong đợi là ảnh 1280 × 540 ở 2,792 giây, thấy cả thân máy, người tham chiếu và vạch sàn. Ảnh gốc chưa có chữ tiêu đề. Lần thử độc lập trong cùng môi trường cho hai tệp giống từng byte. Trên cấu hình khác, kiểm tra bố cục, tư thế và ánh sáng trước khi kết luận từ sai khác do GPU, phông chữ hoặc bộ mã hóa.

## Dựng toàn bộ và kiểm tra gói

Cần FFmpeg kèm libx264, AAC, bộ lọc drawtext, ffprobe và ffplay cho các lệnh phim. Bản đã thử là 7.1.6. Mặc định dùng `/usr/share/fonts/truetype/dejavu`. Có thể đặt `FONTS` trỏ tới thư mục chứa `DejaVuSans-Bold.ttf` và `DejaVuSansMono.ttf`. Dành ít nhất 250 MB cho chuỗi ảnh và đầu ra. Dùng tên mới cho từng lần chạy để tránh ghi đè.

```bash
node cinematic/delivery/render.cjs "$origin" "$out/proof" proof
node cinematic/delivery/render.cjs "$origin" "$out/stills" stills
node cinematic/delivery/details.cjs "$origin" "$out/details"
node cinematic/delivery/compare.cjs "$origin" "$out/comparison"
node cinematic/delivery/render.cjs "$origin" "$out/frames" all
node cinematic/delivery/encode.mjs "$out/frames" "$out/Vulture-MkIII.mp4"
ffprobe -v error -count_frames -show_streams "$out/Vulture-MkIII.mp4"
ffplay -autoexit "$out/Vulture-MkIII.mp4"
python cinematic/delivery/package.py "$out/local.zip"
python -m zipfile -t "$out/local.zip"
python -m zipfile -e "$out/local.zip" "$out/clean"
(cd "$out/clean/Vulture-MkIII" && sha256sum -c SHA256SUMS)
node cinematic/delivery/presentation.cjs "$origin"
```

`proof` dựng 25 khung xem nhanh ở nửa độ phân giải. `stills` dựng chín ảnh theo bảng cảnh. `all` tạo `0000.jpg` đến `0719.jpg`. Có thể thay `all` bằng `432-515` để kiểm tra riêng một cảnh. Trước khi mã hóa cần đủ 720 JPEG trong cùng thư mục. Với bản phân phối có sẵn, đối chiếu từ gốc repo bằng `sha256sum -c docs/c10/SHA256SUMS`. Dùng tệp theo đúng byte trong Git nếu Git tự đổi xuống dòng.

Để thử riêng ZIP, chạy máy chủ bên dưới trong terminal dựng, rồi chạy kiểm thử bằng terminal đã có Playwright. Có thể dùng cùng một terminal như sau.

```bash
python -m http.server 8001 --bind 127.0.0.1 --directory "$out/clean/Vulture-MkIII" &
server=$!
node cinematic/delivery/trial.cjs http://127.0.0.1:8001
kill "$server"
```

**Giới hạn.** Đây là phim kết xuất WebGL theo từng khung. Mức chi tiết, phản xạ, bóng tiếp xúc và âm thanh phục vụ trình diễn. Có thể thấy răng cưa ở mép kim loại và vân mảnh khi chuyển động nhanh. Hình người chỉ biểu thị tỉ lệ. Phép đo, chọn và xuất GLB của bản tương tác vẫn dựa trên Mk.II. C9 và I8 còn các hạng mục phần cứng. Muốn quay lại giao diện cũ, mở [Suite gốc](http://127.0.0.1:8000/apps/suite/) khi đang chạy máy chủ ở cổng 8000.

## Định dạng và mã SHA-256

| Tệp | Quy cách | SHA-256 |
|---|---|---|
| `Vulture-MkIII.mp4` | 4.872.918 byte, 1280 × 540, 24 fps cố định, 720 khung, 30,000 s, H.264 YUV 4:2:0 BT.709, AAC stereo 48 kHz | `e8e2bc9fe0812d20ab0061512643ee24840aea31fe523724ba1e5bebd198c631` |
| `Vulture-MkIII-local.zip` | 83 tệp, gồm danh sách mã băm cho 82 tệp còn lại | `d17680e70140857a1f1e8e054f319f96601ad722a0193d539c2fb50799f1ccc0` |

Kiểm tra sau mã hóa bằng ffprobe và giải mã toàn bộ bằng FFmpeg. Âm lượng trung bình −17,9 dBFS, đỉnh −3,0 dBFS theo `volumedetect`. Không phát hiện đoạn đen liên tục từ 0,55 giây hoặc đứng hình từ 0,5 giây ở ngưỡng −55 dB. Các phép đo tự động không đánh giá được cảm nhận thẩm mỹ hoặc chất lượng âm thanh trên loa thật.
