# E4–E6 · Tháo lắp, học theo chủ đề và kiểm tra bản ngoại tuyến

[Explorer độc lập](../apps/explorer/vulture-explorer.html) · [Chạy từ mã nguồn](EXPLORER_README.md#chạy-thử) · [Checklist](EXPLORER_DEVELOPMENT_GUIDE.md#8-tiến-độ) · [Kiểm kê E1](E1_INVENTORY.md)

## E4 · Tháo lắp

Mở **Tháo lắp**, chọn cụm rồi kéo **Độ tách**. L0 giữ nguyên làm mốc. Thanh tiến độ phía dưới dùng để tua theo lớp. **Phát** chạy một lượt 12 giây, có thể tạm dừng và phát lại. **Lắp lại** trả độ tách về 0. Đổi lớp hoặc chỉnh rig trong lúc phát sẽ thoát dòng thời gian, giữ các lớp đang hiển thị. **Đặt lại** khôi phục toàn bộ lớp.

| Tiến độ | Lớp mới | Độ tách ban đầu | Camera viewer |
|---|---|---:|---|
| 0–22% | L0 · Khung | 0% | Tổng thể |
| 22–48% | L1 · Máy móc | 80% | Phía sau |
| 48–72% | L3 · Khoang lái | 80% | Khoang lái |
| 72–94% | L2 · Vỏ | 90% | Tổng thể |
| 94–100% | Giữ toàn bộ | 0% | Tổng thể |

- **Căn cứ.** [Đặc tả, mục 6](../Vulture_MkII_Jet_Variant/VULTURE_3D_SPEC_JET_VARIANT.md) quy định mốc và gợi ý vector. [Hướng dẫn mô phỏng, mục 3.2](../Vulture_MkII_Jet_Variant/AI_HTML_SIMULATION_GUIDE.md) nêu độ tách đầu mỗi bước. Thời lượng, góc nhìn theo bước, đoạn giữ cuối và nội suy là lựa chọn giao diện.
- **Giới hạn hình học.** [Vector thực dùng](../apps/explorer/src/explode.mjs) theo nhóm E1, trong hệ cục bộ của nút cha. Một số nhóm như giáp ngực gộp nhiều tấm. Hướng tách là minh họa, có thể giao nhau và không mô phỏng đường tháo thật.
- **Bảo toàn rig.** Trước khi giải khớp, phục hồi bản sao vị trí gốc của từng mesh đã dịch. Sau khi giải xong, đọc vị trí mới theo tư thế rồi cộng vector nhân độ tách. Không sửa pivot, góc khớp hoặc keyframe. Điểm đo bám theo mesh. Kích thước và khoảng cách khi đang tách thuộc trạng thái minh họa. Muốn đo mô hình lắp hoàn chỉnh hãy đưa độ tách về 0.

## E5 · Học, ghi chú và xuất báo cáo

1. Mở **Học & ghi chú** hoặc **Học** trên màn hình nhỏ. Chọn chủ đề và nhấn **Xem** để phát lại. **Trước** và **Tiếp** đi vòng qua bốn chủ đề. Mỗi bước đặt lại độ tách, chọn, đo, mặt cắt, tư thế, camera và lớp. Hãy lưu mặt cắt hoặc xuất báo cáo trước khi chuyển chủ đề nếu cần giữ kết quả.
2. Bài khung dùng `WaistPitch` ở L0. Bài cánh tập trung vào `WingElbow1`. Bài chân dùng `Ankle1`. Bài khoang lái mở nắp ở `boarding` và chọn nội thất L3. [Nội dung và nguồn từng bước](../apps/explorer/src/explorer-state.mjs) dựa trên [rig hiện hành](../Vulture_MkII_Jet_Variant/viewers/vulture_mkii.html), không suy ra khả năng chịu tải.
3. Gõ ghi chú cho bộ phận đang chọn. Bật **Mặt cắt**, chọn trục, vị trí và phía giữ lại rồi mở **Học** và nhấn **Lưu mới**. Chọn mặt cắt đã lưu và nhấn **Áp dụng**. Mặt cắt giữ tọa độ thế giới, không lưu cả tư thế. Đợi tư thế chuyển xong trước khi áp dụng vì kết thúc chuyển động sẽ căn lại khoảng cắt.
4. Ghi chú tối đa 2.000 ký tự mỗi ID và các mặt cắt lưu trong `localStorage` theo mã băm viewer. Trình duyệt có thể tách dữ liệu giữa `file://` và localhost, hoặc giới hạn lưu tệp cục bộ. Khi bị chặn, dữ liệu chỉ còn trong phiên. **Xuất báo cáo JSON** lưu cả ghi chú, dữ liệu đo, mặt cắt và thông tin trình duyệt nếu đã đo FPS. Hãy kiểm tra nội dung trước khi chia sẻ.
5. `vulture.explorer/1` ghi khung hình, tư thế, camera, lớp và độ đục, ID ẩn/cô lập, hộp bao trước cắt, độ tách, mặt phẳng, tọa độ điểm đo, nguồn và chủ đề đã mở gần nhất. Gốc tọa độ thế giới của viewer, đơn vị m, +X phải, +Y lên, +Z trước. Báo cáo là ảnh chụp dữ liệu. Muốn lưu động tác để phát lại, dùng chức năng keyframe của viewer.

## E6 · Dựng và kiểm thử

Từ thư mục gốc, chạy với Node.js 20 trở lên. Công cụ dựng chỉ dùng thư viện tích hợp của Node.js.

```bash
node apps/explorer/tools/build-offline.mjs
node --test apps/explorer/tests/*.test.mjs
```

Tệp HTML chứa bảng ánh xạ module, CSS, CSV và viewer đã kiểm tra SHA-256. Viewer nền vẫn có Git blob `d7737511f4de79d4369e6c03bb715ef47bdbc855`. Sau mỗi sửa đổi ứng dụng phải dựng lại tệp. Bộ kiểm thử đối chiếu tệp đã lưu với kết quả dựng mới.

Với Playwright và Chromium đã cài, chạy kiểm thử ngoại tuyến bằng lệnh đầu tiên. Lệnh thứ hai cần máy chủ `python -m http.server 8000` ở thư mục gốc.

```bash
node apps/explorer/tools/release-smoke.cjs
node apps/explorer/tools/browser-smoke.cjs http://localhost:8000/apps/explorer/
```

### Tối ưu hiển thị

[Module hiệu năng](../apps/explorer/src/performance.mjs) nhóm các mesh lá đục có cùng geometry và vật liệu bằng `InstancedMesh`. Chỉ trong lúc vẽ, bản sao theo ma trận thế giới thay thế các mesh gốc. Khối `finally` phục hồi khả năng hiển thị ngay cả khi renderer báo lỗi. Mesh trong suốt đi theo đường vẽ riêng. Các lớp tô sáng tái sử dụng mesh, tối đa bằng số mesh của nhóm lớn nhất từng chọn. Khi không có chuyển động, chỉ vẽ lại lúc có thay đổi hoặc cập nhật màn hình khoang lái. Vòng tính rig vẫn chạy.

### Kiểm tra còn mở trên thiết bị thật

1. Tải tệp độc lập, ngắt mạng, mở lại tệp. Ghi tên máy, hệ điều hành, GPU, trình duyệt và phiên bản. Kiểm tra console và ghi lại kích thước vùng vẽ.
2. Nhấn **Đặt lại**, đợi đứng yên ở `spread`. Nhấn **Đo FPS trong 5 giây** bên dưới bảng điều khiển. Phép đo buộc vẽ liên tục. Lặp ba lượt trên máy tính và điện thoại, xuất JSON sau mỗi lượt. Giữ riêng kết quả từng cấu hình.
3. Trên điện thoại kiểm tra chạm, chụm, kéo, xoay màn hình, lưu ghi chú và tải báo cáo. Ghi lại FPS, lệnh vẽ, lỗi console, thiết bị và các bước tái hiện trước khi đóng E6. Hướng dẫn không quy định ngưỡng FPS đạt.

### Kết quả ngày 21/12/2026

- Node.js 24.24.0 đạt 30/30. Bao gồm 100 chu kỳ tách rồi lắp, đối chiếu ma trận cục bộ và thế giới, keyframe, đổi tư thế, thay cụm, lớp bị ẩn, mặt cắt, đo và dữ liệu báo cáo. Kiểm tra phục hồi sau lỗi vẽ và tái sử dụng lớp tô sáng đạt.
- Chromium headless với WebGL 2 phần mềm, 1440×900 dùng bàn phím và 390×844 giả lập cảm ứng. Tệp độc lập mở qua `file://` khi tắt mạng, không có yêu cầu HTTP(S) hay lỗi trang và console ở hai lượt cuối. Kiểm tra tua hai chiều, phát tới cuối, mở lại bài đầu sau bốn chủ đề, lưu và nạp mặt cắt, ghi chú sau tải lại, xóa và tải JSON. Đối chiếu tư thế, lớp và nhóm chính xác, cho phép sai số camera 10⁻⁹ m.
- Bản HTML độc lập 576.074 byte với xuống dòng LF, SHA-256 `60d480a97b87410e7a0a2409571f2a724e08c7c4e73150e5072d9fbacb0a9ed2`.

| Khung trình duyệt | Canvas | Lệnh vẽ trước → sau gộp | FPS sau gộp | Geometry / texture |
|---|---|---:|---:|---:|
| 390×844 | 390×388 | 891 → 635 | 3,8 | 605 / 5 |
| 1440×900 | 835×836 | 891 → 635 | 1,6 | 605 / 5 |

Cùng tư thế `spread`, góc tổng thể, bốn lớp 100%, không chọn, không cắt và không tách sau **Đặt lại**. Giảm 256 lệnh vẽ mỗi khung (28,7%). Số geometry và texture do renderer quản lý không đổi, không thể suy ra số byte bộ nhớ từ hai bộ đếm này. FPS là một lượt đo liên tục khoảng 5 giây mỗi cỡ trong môi trường dùng chung, có kiểm thử khác chạy đồng thời. Không dùng các giá trị này để dự đoán tốc độ trên GPU của người dùng.

**Chưa xác minh** FPS trên thiết bị vật lý, cảm ứng thật, Safari, Firefox và mức dùng bộ nhớ GPU theo byte. Những giới hạn [E2–E3](E2_E3_EXPLORER.md) về mặt cắt chưa bịt kín và phân nhóm E1 vẫn còn. Yêu cầu chạy qua máy chủ áp dụng cho bản module. Bản HTML đóng gói dùng trực tiếp trên Chromium đã thử.

Kiểm thử hồi quy bản module qua localhost cũng đạt ở cả hai kích thước. Đã kiểm tra chọn hai chiều, ẩn/hiện, cô lập, cận cảnh, đo và xóa, mặt cắt X/Y/Z và đảo phía, khôi phục lớp, 8 tư thế, đổi camera, đổi kích thước, xuất và nạp lại keyframe. Không có lỗi trang hoặc console ở lượt cuối.
