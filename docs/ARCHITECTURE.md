# Kiến trúc Vulture Suite

## Những gì có trong I0

Ba trang HTML độc lập cùng đọc [viewer gốc](../Vulture_MkII_Jet_Variant/viewers/vulture_mkii.html). Mỗi trang có DOM, tài nguyên WebGL và trạng thái riêng. I0 giữ nguyên ba cây mã nguồn. Chưa có shell, bộ điều phối chế độ, dự án tổng hợp hoặc thư mục lõi mới. [Sổ tiến độ](INTEGRATION_STATUS.md) phân biệt phần đã kiểm chứng với kế hoạch.

| Ứng dụng | Mã cần đọc | Điều cần bảo toàn |
|---|---|---|
| Explorer | [Nạp viewer](../apps/explorer/src/viewer.mjs), [ánh xạ](../apps/explorer/src/rig-adapter.mjs), [hiển thị](../apps/explorer/src/performance.mjs) | Viewer gắn điều khiển vào document, dùng setAnimationLoop. Cô lập, tách cụm và cắt chỉ thay đổi cách quan sát. |
| Studio | [Mô hình](../apps/mechanical/src/model.mjs), [tham số](../apps/mechanical/src/parameters.mjs), [viewport](../apps/mechanical/src/viewport.mjs) | Cây giải tư thế tách khỏi bản sao chỉnh sửa. Bảy vỏ có tài nguyên riêng. Phân biệt xem trước, áp dụng, lịch sử và A/B. |
| Flight | [Vòng lặp](../apps/flight/src/app.mjs), [rig](../apps/flight/src/rig-adapter.mjs), [hoạt ảnh](../apps/flight/src/animation.mjs), [gộp mesh](../apps/flight/src/batching.mjs) | Đồng hồ mô phỏng 1/60 s tách khỏi vẽ. Gốc thế giới điều khiển dịch chuyển. Gộp mesh có thể ẩn các mesh gốc. |

## Kiến trúc tích hợp I1–I8

```mermaid
flowchart TD
    Shell["Giao diện và điều hướng"] --> Modes["Chế độ đang hoạt động"]
    Modes --> E["Explorer"]
    Modes --> M["Studio"]
    Modes --> F["Flight"]
    E --> W["Dự án và phiên bản thiết kế"]
    M --> W
    F --> W
    W --> R["Tạo rig và ánh xạ chi tiết"]
    R --> B["Viewer nền đã xác minh"]
```

### Quyền sở hữu trạng thái

- **Khung ứng dụng** ở `apps/suite/`, sở hữu vùng giao diện, trạng thái điều hướng, xử lý lỗi khởi tạo và bàn phím chung. Giữ nguyên ba URL độc lập làm đường đối chiếu.
- **Dịch vụ dùng chung** ở `shared/`, xác minh nguồn, tạo rig riêng, quản lý ID và chuyển cấu hình đã kiểm tra. Chỉ tách các phần có hợp đồng và phép thử chung. Mỗi chế độ có thể giải phóng những gì nó tạo. Không hủy tài nguyên còn được chế độ khác tham chiếu.
- **Phiên trong bộ nhớ** giữ camera, chọn, bản nháp, undo/redo và phiên bay tạm dừng theo từng chế độ. Thay đổi chế độ phải giải phóng phím đang giữ, hủy thao tác bất đồng bộ cũ và tránh áp kết quả của lần mở trước lên lần mới.
- **Dữ liệu dự án** lưu cấu hình được áp dụng, ID ngữ nghĩa, thông tin phiên bản, ghi chú và bản ghi được người dùng chọn. Không ghi đối tượng Three.js, DOM, UUID lúc chạy, bộ hẹn giờ hay vị trí đã bị dịch để minh họa tháo lắp.

### Chuyển chế độ

I1 chỉ cung cấp đường mở ba ứng dụng. I2 mới hoàn thiện vòng đời. Khi chuyển, chặn đầu vào cũ, tạm dừng đồng hồ, chụp trạng thái, dừng vẽ và gỡ sự kiện trước khi kích hoạt chế độ đích. Khi quay lại, dựng lại tài nguyên nếu đã giải phóng và đặt lại mốc thời gian. Flight chờ người dùng tiếp tục. Nếu nạp lỗi, trở về chế độ an toàn và giữ bản nháp. Mỗi thời điểm chỉ một chế độ nhận đầu vào và dựng hình.

### Định danh và phiên bản hình học

Đối chiếu trên rig gốc ở tư thế ban đầu, trước gộp mesh, tách cụm hoặc thay hình học. Trong 882 mesh cấu trúc, Explorer phân 251 nhóm và Studio phân 451 nhóm. Theo lần đối chiếu ban đầu, 144 nhóm Explorer tương ứng một nhóm Studio, 107 nhóm tương ứng nhiều nhóm. Bộ thử I3 tái lập phép đối chiếu trên tám tư thế và một rig mới.

Ví dụ, `cockpit.hatch.l2` gồm phần vỏ `cockpit.hatch.l2.breastplate` và chi tiết chỉ đọc. `body.waist.l2` có cả nóc khoang và bệ cửa. Ưu tiên chi tiết người dùng bấm. Nếu chỉ biết nhóm cha, cho chọn rõ ràng. Giữ ID cũ của ghi chú và báo lỗi khi không thể ánh xạ.

Studio là nơi xác nhận bản thiết kế. Mỗi lần áp dụng tạo một phiên bản để các chế độ đọc. Explorer đo lại trên phiên bản đó. Flight lấy bản cố định cho một lượt bay, áp dụng trên bản thể hiện riêng trước khi chụp tư thế và gộp mesh. Không thay đổi lượt bay đang dở khi Studio có bản mới. Thay đổi vỏ chỉ tác động hình ảnh. Khớp chưa có quy tắc chuyển đổi phải được báo rõ.

### Khả năng tương thích từ I6

| Dữ liệu cũ | Quy tắc tích hợp |
|---|---|
| Explorer, ghi chú cục bộ v1 | Giữ khóa theo nguồn và ID cũ. Phân biệt báo cáo xuất với dữ liệu có thể phục hồi. |
| Thiết kế v2 và dự án Studio v1 | Dùng bộ kiểm tra gốc. Phân biệt tệp tham số, dự án A/B và GLB tĩnh. |
| [Replay Flight v3](../apps/flight/src/replay.mjs) | Giữ đúng bốn trường version, seed, ticks, events. Lưu liên kết bản thiết kế bên ngoài replay. Replay là chuỗi lệnh, không đủ làm trạng thái tiếp tục phiên trực tiếp. |
| Dự án Suite v1 | Có workspaceVersion, baselineSha256, phiên bản thiết kế, chế độ và dữ liệu riêng từng module. Kiểm tra toàn bộ trong bộ nhớ tạm trước khi thay thế dự án đang mở. |

Các số đo hình học sử dụng m, s, rad, +Y lên, +Z trước, +X phải. Khi báo cáo, ghi rõ tư thế, phiên bản và trạng thái tách cụm. Giữ riêng số liệu từ [đặc tả](../Vulture_MkII_Jet_Variant/VULTURE_3D_SPEC_JET_VARIANT.md), quan sát trên rig và giả định arcade. Xem [sổ sai khác](M1_DISCREPANCIES.md).


## Điểm nối thực tế của Suite

| Mã nguồn | Trách nhiệm và ranh giới |
|---|---|
| [app.mjs](../apps/suite/src/app.mjs) | Điều hướng theo hash, dịch lựa chọn, yêu cầu xác nhận, bản nhớ từng chế độ và phiên bản bay. Chỉ thay dự án sau khi kiểm tra và mở thành công. |
| [mode-manager.mjs](../apps/suite/src/mode-manager.mjs) | Một iframe cùng nguồn. Mỗi thao tác có số thứ tự. Hủy lần nạp cũ, vô hiệu callback muộn, tháo frame khi đổi chế độ. |
| [frame.mjs](../apps/suite/src/frame.mjs) | Cài giao diện đã kiểm tra vào document riêng. Khôi phục trạng thái, dừng vẽ, giải phóng renderer và WebGL context. Khi document bị hủy, trình duyệt thu hồi listener và observer của nó. |
| [ports.mjs](../apps/suite/src/ports.mjs) | Đọc mẫu HTML và mã khởi động theo các SHA-256 I0 đã khóa. Tạo module trong bộ nhớ để truyền rig, đồng hồ và bản nhớ thay vì tự khởi động lại. Không ghi vào ứng dụng gốc. |
| [rig.mjs](../shared/rig.mjs) | Gọi bộ biên dịch có kiểm tra viewer. Thu thập cây ban đầu, thêm điểm quan sát trong bộ nhớ và dùng bộ nạp có sẵn của Studio. |
| [parts.mjs](../shared/parts.mjs) | Ghép hai adapter theo chính mesh trước khi tối ưu. Chỉ chuyển cặp ID. Áp dụng hệ số rộng, dịch vỏ, màu riêng, dịch bản lề và bù góc. |
| [session.mjs](../shared/session.mjs) | Giữ phiên live và preview ở cửa sổ cha. Nguồn lệnh chỉ gắn khi Flight hoạt động. Khi rời, ngắt nguồn lệnh, xóa phím và dừng clock. |
| [workspace.mjs](../shared/workspace.mjs) | Kiểm tra trường, giới hạn, liên kết phiên bản và dữ liệu định dạng cũ. Chỉ ghi dữ liệu JSON. |

### Hợp đồng tệp v1

Mọi trường dưới đây bắt buộc. Dùng UTF-8 và tệp tối đa 8 MiB. Không lưu mã thực thi, vật liệu hoặc đối tượng GPU. Xem [mẫu dữ liệu và ca từ chối](../apps/suite/tests/integration.test.mjs).

- `workspaceVersion` bằng 1, `baselineSha256` khớp viewer, `activeMode` là explore, design hoặc simulate. `revision` nguyên an toàn không âm, 0 dành cho bản gốc.
- `studio` là dự án Studio v1 chứa cấu hình A/B v2, tư thế, lớp ẩn và mặt cắt. `part` là ID Studio có trong danh mục. Dùng quy ước m, s, rad và miền của [parameters.mjs](../apps/mechanical/src/parameters.mjs).
- `explorer` chứa selection (ID hoặc null), notes (ID → văn bản tối đa 2.000 ký tự theo độ dài JS) và sections (axis X/Y/Z, offset hữu hạn, reverse kiểu boolean). Ghi chú không ghi đè khóa trình duyệt của ứng dụng độc lập.
- `flight` chứa revision, design v2, replay v3 hoặc null ở trường replay. Phiên bản bay không lớn hơn phiên bản dự án. Nếu cùng số phiên bản thì hình học phải trùng. Bản ghi riêng chứa lệnh của tối đa 36.000 tick. Thiết kế chỉ tác động hình ảnh.
- Người dùng có thể giữ bản nháp và undo/redo trong bộ nhớ tab. Trạng thái có thể nhập từ tệp được liệt kê trong [hướng dẫn sử dụng](USER_GUIDE.md). Phép đo tạm và thời điểm đang phát lại không được lưu.

### Khi mã nguồn độc lập thay đổi

Cơ chế nối bằng mã đã khóa cho phép đối chiếu chính xác với I0. Đổi mẫu HTML hoặc điểm khởi động có thể làm Suite từ chối nạp. Đọc diff, kiểm tra số lần xuất hiện từng điểm nối và chạy lại kiểm thử adapter trước khi cập nhật khóa. Không bỏ bước xác minh. Cấu hình máy chủ cần cho phép module blob cùng các module cùng nguồn. Không chuyển trực tiếp nội dung JSON người dùng vào module. Gói chạy tại localhost không cần CDN.
