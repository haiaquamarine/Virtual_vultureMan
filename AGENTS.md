# Quy ước phát triển Vulture Suite

1. Chỉ làm việc trên `integration/vulture-suite`. Giữ nguyên `main`, nhánh nền và các nhánh tính năng. Không tự merge, reset hoặc force-push. I0 nhập các phiên bản đã ghi trong [sổ tiến độ](docs/INTEGRATION_STATUS.md).
2. Trước khi sửa, đọc [README](README.md), [lộ trình](docs/DEVELOPMENT_GUIDE.md), [kiến trúc](docs/ARCHITECTURE.md), sổ tiến độ và [đặc tả](Vulture_MkII_Jet_Variant/VULTURE_3D_SPEC_JET_VARIANT.md). Đọc thêm hướng dẫn E/F/M liên quan nếu chạm vào ứng dụng đó. Các prompt cũ trong tài liệu E/F/M chỉ ghi lịch sử.
3. Nêu kế hoạch, thực hiện đúng giai đoạn được yêu cầu, dừng ở ranh giới đó. Nếu chưa chỉ định, dùng mốc I đầu tiên còn mở khi được yêu cầu tiếp tục. Không tự đánh dấu các mốc khác.
4. Giữ nguyên toàn bộ `Vulture_MkII_Jet_Variant/`, nhất là `viewers/vulture_mkii.html`. Kiểm tra SHA-256 trước và sau. Tách adapter và kiểm thử hồi quy nếu cần dùng lại rig. Bảo toàn các điểm mở độc lập, bản HTML ngoại tuyến, công cụ ZIP và dữ liệu cũ.
5. Phân biệt số liệu đặc tả, số đo thực hiện trên rig và giả định thử nghiệm. Đơn vị m, s, rad. Trục +Y lên, +Z trước, +X phải. Giải thích mọi chuyển hệ hoặc quy đổi. Giữ phạm vi hình học và chuyển động hư cấu phi tác chiến, không phát triển vũ khí, ngắm bắn, hướng dẫn chế tạo hoặc kết luận chứng nhận kỹ thuật.
6. Ưu tiên ES modules nhỏ, logic thuần có kiểm thử. Giải thích trước khi thêm phụ thuộc. Chạy ứng dụng module qua localhost. Tránh dùng trạng thái DOM, UUID hoặc chỉ số con làm ID lưu lâu dài.
7. Chạy kiểm thử cũ và mới, kiểm tra trình duyệt nếu có UI. Ghi lệnh, kết quả, hạn chế, lỗi còn mở và cập nhật checklist trong `docs/INTEGRATION_STATUS.md`. Ghi rõ phép thử bị chặn, tách giả lập khỏi thiết bị thật. Giữ đồng bộ hướng dẫn nếu thay đổi cách dùng.
