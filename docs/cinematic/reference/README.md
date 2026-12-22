# C0 · 20 góc đối chiếu của Vulture Mk.II

[Hồ sơ và kích thước](../C0_BASELINE.md) · [Lộ trình](../../CINEMATIC_DEVELOPMENT_GUIDE.md) · [Mã băm ảnh](SHA256SUMS)

Tất cả là hình chụp trực tiếp từ [viewer Mk.II](../../../Vulture_MkII_Jet_Variant/viewers/vulture_mkii.html) tại [c608090](https://github.com/haiaquamarine/Virtual_vultureMan/commit/c60809064721188fe801bb2c5e1b7f26e5f433f7), trước khi tạo hình Mk.III. Bấm ảnh để phóng to. Ảnh được căn khung theo tư thế. Để so kích thước thật, dùng bảng đo theo mét trong hồ sơ.

## 1. Tám tư thế nhìn tổng thể

| Mở cánh · độ trải và tỉ lệ thân | Gập cánh · khoảng hở bên vai |
|---|---|
| ![Đứng mở cánh](spread-front.jpg) | ![Đứng gập cánh](ground-front.jpg) |
| **Quỳ · đối chiếu với người cao 1,75 m** | **Bay thẳng đứng · vị trí tay và chân** |
| ![Quỳ, mở cửa, có hình người](boarding-front.jpg) | ![Bay thẳng đứng](vtol-front.jpg) |
| **Hành trình · đường dẫn mép cánh** | **Bổ nhào · đường bao thu gọn** |
| ![Bay hành trình](cruise-front.jpg) | ![Bổ nhào](dive-front.jpg) |
| **Lao ngang · đầu, vai và tay** | **Gập dọc lưng · cánh so với đuôi** |
| ![Lao ngang](falcon-front.jpg) | ![Gập cánh dọc lưng](mantle-front.jpg) |

## 2. Từ khung thân ra đầu cánh

| Nhìn từ trên · độ thuôn và nhịp lông | Gốc · tiếp giáp vai và thân |
|---|---|
| ![Nhìn từ trên khi mở hết cánh](spread-top.jpg) | ![Gốc cánh](spread-wingRoot.jpg) |
| **Khuỷu · chỗ đổi đoạn** | **Đầu cánh · trục và vỏ** |
| ![Khớp khuỷu cánh](spread-wingElbow.jpg) | ![Khớp đầu cánh](spread-wingTip.jpg) |

## 3. Chi tiết cơ khí và khoang lái

| Cổ chân · đầu ty và điểm tựa | Khoang mở · tay nắm, màn hình và bậc |
|---|---|
| ![Khớp cổ chân](spread-ankle.jpg) | ![Khoang lái khi quỳ](boarding-cockpit.jpg) |
| **Đuôi · khe giữa các tấm** | **Bắp tay · đường bao và khớp nối** |
| ![Giáp lông đuôi](spread-tail.jpg) | ![Hộp bắp tay](spread-arm.jpg) |

## 4. Góc ngang và phía sau

| Đứng · điểm chạm dưới chân | Quỳ · vị trí gối và góc nghiêng thân |
|---|---|
| ![Đứng gập cánh nhìn ngang](ground-side.jpg) | ![Quỳ nhìn ngang](boarding-side.jpg) |
| **Hành trình · góc đuôi khi bay** | **Lao ngang · kiểm tra đường bao** |
| ![Bay hành trình nhìn sau](cruise-rear.jpg) | ![Lao ngang nhìn bên](falcon-side.jpg) |

## Cách chụp lại

Đọc [danh sách tư thế và góc máy](../../../tools/cinematic/views.json) theo thứ tự ghi trong tệp. Tên ảnh ghép `tư-thế`, dấu gạch ngang và `góc`, giữ đúng chữ hoa. Ví dụ `spread-wingRoot.jpg` được chụp ở tư thế đứng mở cánh và góc gốc cánh.

1. Dùng repo đầy đủ, Node.js, Playwright và Chromium. Chạy [capture.cjs](../../../tools/cinematic/capture.cjs) với một thư mục đầu ra **chưa tồn tại**. Công cụ kiểm tra SHA-256 của viewer rồi mở tệp HTML cục bộ trong phiên trình duyệt mới, tắt mạng. Không ghi đè thư mục đã có.
2. Lượt C0 dùng Chromium 143.0.7499.0, Playwright 1.62.1 và SwiftShader. Kích thước cửa sổ 1440 × 900, tỉ lệ điểm ảnh 1. Lấy vùng canvas 1136 × 832 tại (0, 68), JPEG chất lượng 92. Ẩn thanh công cụ và gợi ý chỉ trong lúc chụp. Giữ các lớp, ánh sáng, vật liệu và thông số mặc định. Chỉ bật người tham chiếu ở `boarding-front`.
3. Sau khi đổi tư thế, chờ 3,2 giây, chọn góc, căn lại và đợi hai khung hình. Nếu làm thủ công, bấm **↺** cạnh ô góc nhìn sau khi mô hình dừng. Không kéo xoay hoặc thu phóng.
4. Kiểm tra [SHA256SUMS](SHA256SUMS) để biết bộ ảnh **đã lưu** còn nguyên. Ảnh chụp lại có thể khác từng pixel do bộ vẽ, khử răng cưa, màn hình động và thời điểm lấy hình. Khi so phiên bản, giữ hai ảnh song song và ghi thay đổi ở đường bao, chỗ tiếp xúc hoặc độ đọc của chi tiết. Không chấm bản mới bằng cách yêu cầu trùng mã băm.

```bash
out=$(mktemp -d)
SWIFTSHADER=1 node tools/cinematic/capture.cjs "$out/frames"
(cd docs/cinematic/reference && sha256sum -c SHA256SUMS)
```

Nếu dùng Chromium ngoài Playwright, đặt biến môi trường `CHROMIUM` bằng đường dẫn đến tệp thực thi. Bộ ảnh chỉ kiểm chứng hình ảnh của viewer. Chuyển chế độ, nhập tệp, phiên bay và khả năng chạy trên phần cứng được kiểm tra riêng trong [sổ tiến độ](../../CINEMATIC_STATUS.md).
