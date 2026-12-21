# Quy ước phát triển với Codex

- Đọc README.md, docs/DEVELOPMENT_GUIDE.md và đặc tả trong Vulture_MkII_Jet_Variant/ trước khi sửa. Bắt đầu từ giai đoạn chưa hoàn thành thấp nhất.
- Nhánh này phát triển độc lập từ d2be832 (codex/vulture-mkii-visual-review). Không merge/reset/force-push nhánh khác, không sửa main.
- Giữ Vulture_MkII_Jet_Variant/viewers/vulture_mkii.html làm baseline hồi quy. Không sửa baseline chỉ để prototype chạy; khi cần dùng chung rig, tách adapter/migration có kiểm thử và lưu bản viewer cũ.
- Mọi số liệu từ đặc tả, từ mã dựng hình thực tế, và giả định thử nghiệm phải được phân biệt; không tự đồng bộ bằng cách ghi đè một nguồn. Đơn vị m, s, rad; trục +Y lên, +Z trước, +X phải; giải thích rõ nếu một màn hình dùng hệ khác.
- Ưu tiên module nhỏ, logic thuần có unit test, không thêm framework/phụ thuộc nếu chưa có lý do. Bảo toàn bản HTML offline; prototype module chạy qua localhost.
- Chỉ mô phỏng hình học, chuyển động và nội dung hư cấu phi tác chiến; không phát triển logic vũ khí, ngắm bắn hay hướng dẫn chế tạo thực tế.
- Mỗi giai đoạn: nêu kế hoạch, thực hiện phạm vi đã chọn, chạy test, kiểm thử trình duyệt nếu có UI, cập nhật mục tiến độ và ghi những hạn chế/giả định. Nếu không thể kiểm thử hãy ghi rõ.
- Không coi kết quả hình học/động học là chứng nhận an toàn hay tính khả thi kỹ thuật.
