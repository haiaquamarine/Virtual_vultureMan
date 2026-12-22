# M1 — Kiểm kê rig Mk.II

Tạo tự động bằng [inventory.mjs](../apps/mechanical/tools/inventory.mjs). Đọc [sổ sai khác và giới hạn](M1_DISCREPANCIES.md) trước khi sử dụng số liệu.

## Nguồn và cách đọc

- Mọi hàng lấy từ [viewer nền](../Vulture_MkII_Jet_Variant/viewers/vulture_mkii.html), SHA-256 `4ee3e97e854eefbc8de4aa4104afbe208894b7319338a1deda33bdb0b803ac59`.
- Phiên bản cấu trúc dữ liệu 1. Đơn vị m, rad, s. Trục +X phải, +Y lên, +Z trước. Các bộ ba XYZ bên dưới tính bằng mét, làm tròn tới 6 chữ số sau dấu phẩy.
- **Neo** lấy từ `userData.anchor`. **Cục bộ** là vị trí tương đối với cha. **Thế giới** là vị trí tính từ chuỗi ma trận sau khi dựng cây, trước lần áp tư thế đầu tiên. Đây là mốc kiểm kê, chưa phải tư thế `spread` đã hiệu chỉnh.
- Cột L0–L3 đếm mesh hình học trực tiếp dưới từng nút, kể cả lớp ẩn. Không cộng lại mesh con cháu. Hai cặp tên AxisSeat và ForearmBasis do adapter đặt cho nhóm đổi hệ trục vô danh.
- Có 100 khớp, 6 nhóm phụ và 125 liên kết giữa núm chỉnh góc với khớp. Có 23 nút có vị trí thế giới khác neo khai báo trên 10⁻⁹ m ở ít nhất một trục.

## Kiểm tra số lượng

| Lớp | Nhóm chi tiết | Mesh hình học | Hiệu ứng | Dự phòng rời | Đăng ký |
| --- | ---: | ---: | ---: | ---: | ---: |
| L0 | 95 | 150 | 0 | 0 | 150 |
| L1 | 79 | 175 | 0 | 0 | 175 |
| L2 | 274 | 541 | 82 | 10 | 633 |
| L3 | 3 | 16 | 0 | 0 | 16 |
| Tổng | 451 | 882 | 82 | 10 | 974 |

## Cây khớp và nhóm phụ

| ID | Tên trong rig hoặc bí danh | ID cha | Neo XYZ | Cục bộ XYZ | Thế giới XYZ | L0 / L1 / L2 / L3 |
| --- | --- | --- | --- | --- | --- | --- |
| `arm.left.elbow` | `ArmElbow-1` | `arm.left.shoulder` | -1.34, 4.85, 0.2 | -0.42, -1.35, -0.08 | -1.464, 4.85, 0.2 | 0 / 0 / 2 / 0 |
| `arm.left.forearm` | `ForearmRoll-1` | `arm.left.axis-seat` | -1.34, 4.85, 0.2 | 0, 0, 0 | -1.464, 4.85, 0.2 | 0 / 0 / 0 / 0 |
| `arm.left.shoulder` | `ArmShoulder-1` | `body.waist` | -0.92, 6.2, 0.28 | -1.044, 1.6, 0.28 | -1.044, 6.2, 0.28 | 1 / 3 / 1 / 0 |
| `arm.right.elbow` | `ArmElbow1` | `arm.right.shoulder` | 1.34, 4.85, 0.2 | 0.42, -1.35, -0.08 | 1.464, 4.85, 0.2 | 0 / 0 / 2 / 0 |
| `arm.right.forearm` | `ForearmRoll1` | `arm.right.axis-seat` | 1.34, 4.85, 0.2 | 0, 0, 0 | 1.464, 4.85, 0.2 | 0 / 0 / 0 / 0 |
| `arm.right.shoulder` | `ArmShoulder1` | `body.waist` | 0.92, 6.2, 0.28 | 1.044, 1.6, 0.28 | 1.044, 6.2, 0.28 | 1 / 3 / 1 / 0 |
| `body.keel` | `PelvicKeel` | `body.root` | 0, 4.18, 0.12 | 0, 4.18, 0.12 | 0, 4.18, 0.12 | 0 / 0 / 1 / 0 |
| `body.root` | `BodyPivot` | — | 0, 0, 0 | 0, 0, 0 | 0, 0, 0 | 2 / 1 / 2 / 0 |
| `body.waist` | `WaistPitch` | `body.root` | 0, 4.6, 0 | 0, 4.6, 0 | 0, 4.6, 0 | 9 / 5 / 48 / 15 |
| `cockpit.hatch` | `CanopyHatch` | `body.waist` | 0, 6.98, 0.88 | 0, 2.38, 0.88 | 0, 6.98, 0.88 | 0 / 0 / 8 / 1 |
| `cockpit.steps` | `BoardingSteps` | `body.waist` | 0, 5.75, 0.62 | 0, 1.15, 0.62 | 0, 5.75, 0.62 | 0 / 0 / 20 / 0 |
| `head.neck` | `NeckPan` | `body.waist` | 0, 7.02, 0.1 | 0, 2.42, 0.1 | 0, 7.02, 0.1 | 1 / 6 / 0 / 0 |
| `head.tilt` | `HeadTilt` | `head.neck` | 0, 7.45, 0.22 | 0, 0.533, 0.12 | 0, 7.553, 0.22 | 0 / 0 / 6 / 0 |
| `leg.left.ankle` | `Ankle-1` | `leg.left.knee` | -0.5, 0.55, 0 | 0.05, -2.1, -0.52 | -0.572, 0.55, 0 | 1 / 17 / 3 / 0 |
| `leg.left.foot` | `FootGimbal-1` | `leg.left.ankle` | -0.5, 0.29, 0.075 | 0, -0.26, 0.075 | -0.572, 0.29, 0.075 | 0 / 1 / 11 / 0 |
| `leg.left.hip` | `Hip-1` | `body.root` | -0.58, 4.3, 0 | -0.652, 4.3, 0 | -0.652, 4.3, 0 | 5 / 1 / 7 / 0 |
| `leg.left.knee` | `Knee-1` | `leg.left.hip` | -0.55, 2.65, 0.52 | 0.03, -1.65, 0.52 | -0.622, 2.65, 0.52 | 2 / 10 / 7 / 0 |
| `leg.left.toe` | `ToeHinge-1` | `leg.left.foot` | -0.5, 0.12, 0.19 | 0, -0.17, 0.115 | -0.572, 0.12, 0.19 | 1 / 0 / 1 / 0 |
| `leg.right.ankle` | `Ankle1` | `leg.right.knee` | 0.5, 0.55, 0 | -0.05, -2.1, -0.52 | 0.572, 0.55, 0 | 1 / 17 / 3 / 0 |
| `leg.right.foot` | `FootGimbal1` | `leg.right.ankle` | 0.5, 0.29, 0.075 | 0, -0.26, 0.075 | 0.572, 0.29, 0.075 | 0 / 1 / 11 / 0 |
| `leg.right.hip` | `Hip1` | `body.root` | 0.58, 4.3, 0 | 0.652, 4.3, 0 | 0.652, 4.3, 0 | 5 / 1 / 7 / 0 |
| `leg.right.knee` | `Knee1` | `leg.right.hip` | 0.55, 2.65, 0.52 | -0.03, -1.65, 0.52 | 0.622, 2.65, 0.52 | 2 / 10 / 7 / 0 |
| `leg.right.toe` | `ToeHinge1` | `leg.right.foot` | 0.5, 0.12, 0.19 | 0, -0.17, 0.115 | 0.572, 0.12, 0.19 | 1 / 0 / 1 / 0 |
| `tail.center.feather.r0` | `TailFeather0` | `tail.root` | 0, 4.41, -0.83 | 0, 0.19, -0.21 | 0, 4.41, -0.83 | 1 / 1 / 6 / 0 |
| `tail.left.feather.r1` | `TailFeather-1` | `tail.root` | -0.103, 4.253, -0.816 | -0.103, 0.033, -0.196 | -0.103, 4.253, -0.816 | 1 / 1 / 6 / 0 |
| `tail.left.feather.r2` | `TailFeather-2` | `tail.root` | -0.206, 4.096, -0.802 | -0.206, -0.124, -0.182 | -0.206, 4.096, -0.802 | 1 / 1 / 6 / 0 |
| `tail.left.feather.r3` | `TailFeather-3` | `tail.root` | -0.309, 3.939, -0.788 | -0.309, -0.281, -0.168 | -0.309, 3.939, -0.788 | 1 / 1 / 6 / 0 |
| `tail.left.feather.r4` | `TailFeather-4` | `tail.root` | -0.412, 3.782, -0.774 | -0.412, -0.438, -0.154 | -0.412, 3.782, -0.774 | 1 / 1 / 6 / 0 |
| `tail.right.feather.r1` | `TailFeather1` | `tail.root` | 0.103, 4.253, -0.816 | 0.103, 0.033, -0.196 | 0.103, 4.253, -0.816 | 1 / 1 / 6 / 0 |
| `tail.right.feather.r2` | `TailFeather2` | `tail.root` | 0.206, 4.096, -0.802 | 0.206, -0.124, -0.182 | 0.206, 4.096, -0.802 | 1 / 1 / 6 / 0 |
| `tail.right.feather.r3` | `TailFeather3` | `tail.root` | 0.309, 3.939, -0.788 | 0.309, -0.281, -0.168 | 0.309, 3.939, -0.788 | 1 / 1 / 6 / 0 |
| `tail.right.feather.r4` | `TailFeather4` | `tail.root` | 0.412, 3.782, -0.774 | 0.412, -0.438, -0.154 | 0.412, 3.782, -0.774 | 1 / 1 / 6 / 0 |
| `tail.root` | `TailRoot` | `tail.sweep` | 0, 4.22, -0.62 | 0, 0, 0 | 0, 4.22, -0.62 | 9 / 10 / 1 / 0 |
| `tail.sweep` | `TailSweep` | `body.root` | 0, 4.22, -0.62 | 0, 4.22, -0.62 | 0, 4.22, -0.62 | 0 / 0 / 1 / 0 |
| `wing.left.covert.s0` | `WingCovert-1_0` | `wing.left.inner` | -1.25, 6.894125, 0.129 | -0.2, 0.094125, 0.129 | -1.25, 6.894125, 0.129 | 1 / 0 / 2 / 0 |
| `wing.left.covert.s1` | `WingCovert-1_1` | `wing.left.inner` | -1.7, 6.95975, 0.114 | -0.65, 0.15975, 0.114 | -1.7, 6.95975, 0.114 | 1 / 0 / 2 / 0 |
| `wing.left.covert.s10` | `WingCovert-1_10` | `wing.left.tip` | -6.75, 6.801747, -0.286943 | -0.4, -0.01492, 0.086391 | -6.75, 6.801747, -0.286943 | 1 / 0 / 2 / 0 |
| `wing.left.covert.s11` | `WingCovert-1_11` | `wing.left.tip` | -7.41, 6.725885, -0.353701 | -1.06, -0.090782, 0.019632 | -7.41, 6.725885, -0.353701 | 1 / 0 / 2 / 0 |
| `wing.left.covert.s2` | `WingCovert-1_2` | `wing.left.inner` | -2.15, 7.025375, 0.099 | -1.1, 0.225375, 0.099 | -2.15, 7.025375, 0.099 | 1 / 0 / 2 / 0 |
| `wing.left.covert.s3` | `WingCovert-1_3` | `wing.left.inner` | -2.6, 7.091, 0.084 | -1.55, 0.291, 0.084 | -2.6, 7.091, 0.084 | 1 / 0 / 2 / 0 |
| `wing.left.covert.s4` | `WingCovert-1_4` | `wing.left.inner` | -3.05, 7.156625, 0.069 | -2, 0.356625, 0.069 | -3.05, 7.156625, 0.069 | 1 / 0 / 2 / 0 |
| `wing.left.covert.s5` | `WingCovert-1_5` | `wing.left.outer` | -3.45, 7.181057, 0.046851 | 0, 0.031057, 0.126851 | -3.45, 7.181057, 0.046851 | 1 / 0 / 2 / 0 |
| `wing.left.covert.s6` | `WingCovert-1_6` | `wing.left.outer` | -4.11, 7.105195, -0.019908 | -0.66, -0.044805, 0.060092 | -4.11, 7.105195, -0.019908 | 1 / 0 / 2 / 0 |
| `wing.left.covert.s7` | `WingCovert-1_7` | `wing.left.outer` | -4.77, 7.029333, -0.086667 | -1.32, -0.120667, -0.006667 | -4.77, 7.029333, -0.086667 | 1 / 0 / 2 / 0 |
| `wing.left.covert.s8` | `WingCovert-1_8` | `wing.left.outer` | -5.43, 6.953471, -0.153425 | -1.98, -0.196529, -0.073425 | -5.43, 6.953471, -0.153425 | 1 / 0 / 2 / 0 |
| `wing.left.covert.s9` | `WingCovert-1_9` | `wing.left.outer` | -6.09, 6.877609, -0.220184 | -2.64, -0.272391, -0.140184 | -6.09, 6.877609, -0.220184 | 1 / 0 / 2 / 0 |
| `wing.left.inner` | `WingPitch-1` | `wing.left.shoulder` | -1.05, 6.8, 0 | 0, 0, 0 | -1.05, 6.8, 0 | 9 / 1 / 20 / 0 |
| `wing.left.jet.s0` | `WingJet-1_0` | `wing.left.inner` | -1.38, 6.813125, -0.161 | -0.33, 0.013125, -0.161 | -1.38, 6.813125, -0.161 | 1 / 1 / 6 / 0 |
| `wing.left.jet.s1` | `WingJet-1_1` | `wing.left.inner` | -1.83, 6.87275, -0.176 | -0.78, 0.07275, -0.176 | -1.83, 6.87275, -0.176 | 1 / 1 / 6 / 0 |
| `wing.left.jet.s10` | `WingJet-1_10` | `wing.left.tip` | -6.88, 6.660747, -0.576943 | -0.53, -0.15592, -0.203609 | -6.88, 6.660747, -0.576943 | 1 / 1 / 6 / 0 |
| `wing.left.jet.s11` | `WingJet-1_11` | `wing.left.tip` | -7.54, 6.578885, -0.643701 | -1.19, -0.237782, -0.270368 | -7.54, 6.578885, -0.643701 | 1 / 1 / 6 / 0 |
| `wing.left.jet.s2` | `WingJet-1_2` | `wing.left.inner` | -2.28, 6.932375, -0.191 | -1.23, 0.132375, -0.191 | -2.28, 6.932375, -0.191 | 1 / 1 / 6 / 0 |
| `wing.left.jet.s3` | `WingJet-1_3` | `wing.left.inner` | -2.73, 6.992, -0.206 | -1.68, 0.192, -0.206 | -2.73, 6.992, -0.206 | 1 / 1 / 6 / 0 |
| `wing.left.jet.s4` | `WingJet-1_4` | `wing.left.inner` | -3.18, 7.051625, -0.221 | -2.13, 0.251625, -0.221 | -3.18, 7.051625, -0.221 | 1 / 1 / 6 / 0 |
| `wing.left.jet.s5` | `WingJet-1_5` | `wing.left.outer` | -3.58, 7.070057, -0.243149 | -0.13, -0.079943, -0.163149 | -3.58, 7.070057, -0.243149 | 1 / 1 / 6 / 0 |
| `wing.left.jet.s6` | `WingJet-1_6` | `wing.left.outer` | -4.24, 6.988195, -0.309908 | -0.79, -0.161805, -0.229908 | -4.24, 6.988195, -0.309908 | 1 / 1 / 6 / 0 |
| `wing.left.jet.s7` | `WingJet-1_7` | `wing.left.outer` | -4.9, 6.906333, -0.376667 | -1.45, -0.243667, -0.296667 | -4.9, 6.906333, -0.376667 | 1 / 1 / 6 / 0 |
| `wing.left.jet.s8` | `WingJet-1_8` | `wing.left.outer` | -5.56, 6.824471, -0.443425 | -2.11, -0.325529, -0.363425 | -5.56, 6.824471, -0.443425 | 1 / 1 / 6 / 0 |
| `wing.left.jet.s9` | `WingJet-1_9` | `wing.left.outer` | -6.22, 6.742609, -0.510184 | -2.77, -0.407391, -0.430184 | -6.22, 6.742609, -0.510184 | 1 / 1 / 6 / 0 |
| `wing.left.jet.s9p2` | `WingJet-1_9.2` | `wing.left.tip` | -6.352, 6.681237, -0.523536 | -0.002, -0.13543, -0.150202 | -6.352, 6.681237, -0.523536 | 1 / 1 / 6 / 0 |
| `wing.left.jet.s9p4` | `WingJet-1_9.4` | `wing.left.tip` | -6.484, 6.664864, -0.536887 | -0.134, -0.151802, -0.163554 | -6.484, 6.664864, -0.536887 | 1 / 1 / 6 / 0 |
| `wing.left.jet.s9p6` | `WingJet-1_9.6` | `wing.left.tip` | -6.616, 6.648492, -0.550239 | -0.266, -0.168175, -0.176906 | -6.616, 6.648492, -0.550239 | 1 / 1 / 6 / 0 |
| `wing.left.jet.s9p8` | `WingJet-1_9.8` | `wing.left.tip` | -6.748, 6.63212, -0.563591 | -0.398, -0.184547, -0.190257 | -6.748, 6.63212, -0.563591 | 1 / 1 / 6 / 0 |
| `wing.left.mount` | `Scapula-1` | `body.waist` | -0.74, 6.77, -0.04 | -0.74, 2.17, -0.04 | -0.74, 6.77, -0.04 | 0 / 0 / 3 / 0 |
| `wing.left.outer` | `WingElbow-1` | `wing.left.inner` | -3.45, 7.15, -0.08 | -2.4, 0.35, -0.08 | -3.45, 7.15, -0.08 | 7 / 20 / 13 / 0 |
| `wing.left.shoulder` | `WingShoulder-1` | `wing.left.mount` | -1.05, 6.8, 0 | -0.31, 0.03, 0.04 | -1.05, 6.8, 0 | 0 / 0 / 0 / 0 |
| `wing.left.tip` | `WingtipFold-1` | `wing.left.outer` | -6.35, 6.816667, -0.373333 | -2.9, -0.333333, -0.293333 | -6.35, 6.816667, -0.373333 | 5 / 2 / 6 / 0 |
| `wing.right.covert.s0` | `WingCovert1_0` | `wing.right.inner` | 1.25, 6.894125, 0.129 | 0.2, 0.094125, 0.129 | 1.25, 6.894125, 0.129 | 1 / 0 / 2 / 0 |
| `wing.right.covert.s1` | `WingCovert1_1` | `wing.right.inner` | 1.7, 6.95975, 0.114 | 0.65, 0.15975, 0.114 | 1.7, 6.95975, 0.114 | 1 / 0 / 2 / 0 |
| `wing.right.covert.s10` | `WingCovert1_10` | `wing.right.tip` | 6.75, 6.801747, -0.286943 | 0.4, -0.01492, 0.086391 | 6.75, 6.801747, -0.286943 | 1 / 0 / 2 / 0 |
| `wing.right.covert.s11` | `WingCovert1_11` | `wing.right.tip` | 7.41, 6.725885, -0.353701 | 1.06, -0.090782, 0.019632 | 7.41, 6.725885, -0.353701 | 1 / 0 / 2 / 0 |
| `wing.right.covert.s2` | `WingCovert1_2` | `wing.right.inner` | 2.15, 7.025375, 0.099 | 1.1, 0.225375, 0.099 | 2.15, 7.025375, 0.099 | 1 / 0 / 2 / 0 |
| `wing.right.covert.s3` | `WingCovert1_3` | `wing.right.inner` | 2.6, 7.091, 0.084 | 1.55, 0.291, 0.084 | 2.6, 7.091, 0.084 | 1 / 0 / 2 / 0 |
| `wing.right.covert.s4` | `WingCovert1_4` | `wing.right.inner` | 3.05, 7.156625, 0.069 | 2, 0.356625, 0.069 | 3.05, 7.156625, 0.069 | 1 / 0 / 2 / 0 |
| `wing.right.covert.s5` | `WingCovert1_5` | `wing.right.outer` | 3.45, 7.181057, 0.046851 | 0, 0.031057, 0.126851 | 3.45, 7.181057, 0.046851 | 1 / 0 / 2 / 0 |
| `wing.right.covert.s6` | `WingCovert1_6` | `wing.right.outer` | 4.11, 7.105195, -0.019908 | 0.66, -0.044805, 0.060092 | 4.11, 7.105195, -0.019908 | 1 / 0 / 2 / 0 |
| `wing.right.covert.s7` | `WingCovert1_7` | `wing.right.outer` | 4.77, 7.029333, -0.086667 | 1.32, -0.120667, -0.006667 | 4.77, 7.029333, -0.086667 | 1 / 0 / 2 / 0 |
| `wing.right.covert.s8` | `WingCovert1_8` | `wing.right.outer` | 5.43, 6.953471, -0.153425 | 1.98, -0.196529, -0.073425 | 5.43, 6.953471, -0.153425 | 1 / 0 / 2 / 0 |
| `wing.right.covert.s9` | `WingCovert1_9` | `wing.right.outer` | 6.09, 6.877609, -0.220184 | 2.64, -0.272391, -0.140184 | 6.09, 6.877609, -0.220184 | 1 / 0 / 2 / 0 |
| `wing.right.inner` | `WingPitch1` | `wing.right.shoulder` | 1.05, 6.8, 0 | 0, 0, 0 | 1.05, 6.8, 0 | 9 / 1 / 20 / 0 |
| `wing.right.jet.s0` | `WingJet1_0` | `wing.right.inner` | 1.38, 6.813125, -0.161 | 0.33, 0.013125, -0.161 | 1.38, 6.813125, -0.161 | 1 / 1 / 6 / 0 |
| `wing.right.jet.s1` | `WingJet1_1` | `wing.right.inner` | 1.83, 6.87275, -0.176 | 0.78, 0.07275, -0.176 | 1.83, 6.87275, -0.176 | 1 / 1 / 6 / 0 |
| `wing.right.jet.s10` | `WingJet1_10` | `wing.right.tip` | 6.88, 6.660747, -0.576943 | 0.53, -0.15592, -0.203609 | 6.88, 6.660747, -0.576943 | 1 / 1 / 6 / 0 |
| `wing.right.jet.s11` | `WingJet1_11` | `wing.right.tip` | 7.54, 6.578885, -0.643701 | 1.19, -0.237782, -0.270368 | 7.54, 6.578885, -0.643701 | 1 / 1 / 6 / 0 |
| `wing.right.jet.s2` | `WingJet1_2` | `wing.right.inner` | 2.28, 6.932375, -0.191 | 1.23, 0.132375, -0.191 | 2.28, 6.932375, -0.191 | 1 / 1 / 6 / 0 |
| `wing.right.jet.s3` | `WingJet1_3` | `wing.right.inner` | 2.73, 6.992, -0.206 | 1.68, 0.192, -0.206 | 2.73, 6.992, -0.206 | 1 / 1 / 6 / 0 |
| `wing.right.jet.s4` | `WingJet1_4` | `wing.right.inner` | 3.18, 7.051625, -0.221 | 2.13, 0.251625, -0.221 | 3.18, 7.051625, -0.221 | 1 / 1 / 6 / 0 |
| `wing.right.jet.s5` | `WingJet1_5` | `wing.right.outer` | 3.58, 7.070057, -0.243149 | 0.13, -0.079943, -0.163149 | 3.58, 7.070057, -0.243149 | 1 / 1 / 6 / 0 |
| `wing.right.jet.s6` | `WingJet1_6` | `wing.right.outer` | 4.24, 6.988195, -0.309908 | 0.79, -0.161805, -0.229908 | 4.24, 6.988195, -0.309908 | 1 / 1 / 6 / 0 |
| `wing.right.jet.s7` | `WingJet1_7` | `wing.right.outer` | 4.9, 6.906333, -0.376667 | 1.45, -0.243667, -0.296667 | 4.9, 6.906333, -0.376667 | 1 / 1 / 6 / 0 |
| `wing.right.jet.s8` | `WingJet1_8` | `wing.right.outer` | 5.56, 6.824471, -0.443425 | 2.11, -0.325529, -0.363425 | 5.56, 6.824471, -0.443425 | 1 / 1 / 6 / 0 |
| `wing.right.jet.s9` | `WingJet1_9` | `wing.right.outer` | 6.22, 6.742609, -0.510184 | 2.77, -0.407391, -0.430184 | 6.22, 6.742609, -0.510184 | 1 / 1 / 6 / 0 |
| `wing.right.jet.s9p2` | `WingJet1_9.2` | `wing.right.tip` | 6.352, 6.681237, -0.523536 | 0.002, -0.13543, -0.150202 | 6.352, 6.681237, -0.523536 | 1 / 1 / 6 / 0 |
| `wing.right.jet.s9p4` | `WingJet1_9.4` | `wing.right.tip` | 6.484, 6.664864, -0.536887 | 0.134, -0.151802, -0.163554 | 6.484, 6.664864, -0.536887 | 1 / 1 / 6 / 0 |
| `wing.right.jet.s9p6` | `WingJet1_9.6` | `wing.right.tip` | 6.616, 6.648492, -0.550239 | 0.266, -0.168175, -0.176906 | 6.616, 6.648492, -0.550239 | 1 / 1 / 6 / 0 |
| `wing.right.jet.s9p8` | `WingJet1_9.8` | `wing.right.tip` | 6.748, 6.63212, -0.563591 | 0.398, -0.184547, -0.190257 | 6.748, 6.63212, -0.563591 | 1 / 1 / 6 / 0 |
| `wing.right.mount` | `Scapula1` | `body.waist` | 0.74, 6.77, -0.04 | 0.74, 2.17, -0.04 | 0.74, 6.77, -0.04 | 0 / 0 / 3 / 0 |
| `wing.right.outer` | `WingElbow1` | `wing.right.inner` | 3.45, 7.15, -0.08 | 2.4, 0.35, -0.08 | 3.45, 7.15, -0.08 | 7 / 20 / 13 / 0 |
| `wing.right.shoulder` | `WingShoulder1` | `wing.right.mount` | 1.05, 6.8, 0 | 0.31, 0.03, 0.04 | 1.05, 6.8, 0 | 0 / 0 / 0 / 0 |
| `wing.right.tip` | `WingtipFold1` | `wing.right.outer` | 6.35, 6.816667, -0.373333 | 2.9, -0.333333, -0.293333 | 6.35, 6.816667, -0.373333 | 5 / 2 / 6 / 0 |
| `arm.left.axis-seat` | `AxisSeat-1` | `arm.left.elbow` | -1.34, 4.85, 0.2 | 0, 0, 0 | -1.464, 4.85, 0.2 | 0 / 0 / 0 / 0 |
| `arm.left.forearm-basis` | `ForearmBasis-1` | `arm.left.forearm` | -1.34, 4.85, 0.2 | 0, 0, 0 | -1.464, 4.85, 0.2 | 1 / 1 / 1 / 0 |
| `arm.left.pod-a` | `ArmPod-1` | `arm.left.shoulder` | -1.28, 5.43, -0.14 | -0.48, -0.64, -0.41 | -1.524, 5.56, -0.13 | 0 / 0 / 5 / 0 |
| `arm.right.axis-seat` | `AxisSeat1` | `arm.right.elbow` | 1.34, 4.85, 0.2 | 0, 0, 0 | 1.464, 4.85, 0.2 | 0 / 0 / 0 / 0 |
| `arm.right.forearm-basis` | `ForearmBasis1` | `arm.right.forearm` | 1.34, 4.85, 0.2 | 0, 0, 0 | 1.464, 4.85, 0.2 | 1 / 1 / 1 / 0 |
| `arm.right.pod-a` | `ArmPod1` | `arm.right.shoulder` | 1.28, 5.43, -0.14 | 0.48, -0.64, -0.41 | 1.524, 5.56, -0.13 | 0 / 0 / 5 / 0 |

## Tra cứu nhóm chi tiết

Ghép ID cha, mã lớp chữ thường và vai trò bằng dấu chấm. Ví dụ `leg.left.foot.l2.foot-sole`. Số trong ngoặc là số mesh cùng vai trò. Bản JSON từ dòng lệnh có đầy đủ ma trận và số đỉnh, tam giác của từng mesh.

| ID cha | Lớp | Vai trò (số mesh) |
| --- | --- | --- |
| `arm.left.elbow` | L2 | `arm-elbow-cover` (1), `forearm-cuff` (1) |
| `arm.left.shoulder` | L0 | `unnamed-cylinder-geometry` (1) |
| `arm.left.shoulder` | L1 | `arm-shoulder-core` (1), `unnamed-box-geometry` (1), `unnamed-cylinder-geometry` (1) |
| `arm.left.shoulder` | L2 | `upper-arm-armor` (1) |
| `arm.right.elbow` | L2 | `arm-elbow-cover` (1), `forearm-cuff` (1) |
| `arm.right.shoulder` | L0 | `unnamed-cylinder-geometry` (1) |
| `arm.right.shoulder` | L1 | `arm-shoulder-core` (1), `unnamed-box-geometry` (1), `unnamed-cylinder-geometry` (1) |
| `arm.right.shoulder` | L2 | `upper-arm-armor` (1) |
| `body.keel` | L2 | `unnamed-buffer-geometry` (1) |
| `body.root` | L0 | `unnamed-box-geometry` (1), `unnamed-cylinder-geometry` (1) |
| `body.root` | L1 | `unnamed-cylinder-geometry` (1) |
| `body.root` | L2 | `pelvic-armor` (1), `tail-sleeve` (1) |
| `body.waist` | L0 | `unnamed-box-geometry` (3), `unnamed-cylinder-geometry` (6) |
| `body.waist` | L1 | `unnamed-cylinder-geometry` (5) |
| `body.waist` | L2 | `arm-shoulder-cover` (2), `cabin-roof` (1), `door-sill` (1), `unnamed-box-geometry` (14), `unnamed-buffer-geometry` (11), `unnamed-cylinder-geometry` (19) |
| `body.waist` | L3 | `unnamed-box-geometry` (10), `unnamed-cylinder-geometry` (5) |
| `cockpit.hatch` | L2 | `breastplate` (1), `unnamed-cylinder-geometry` (7) |
| `cockpit.hatch` | L3 | `unnamed-box-geometry` (1) |
| `cockpit.steps` | L2 | `boarding-tread` (2), `unnamed-box-geometry` (16), `unnamed-cylinder-geometry` (2) |
| `head.neck` | L0 | `unnamed-cylinder-geometry` (1) |
| `head.neck` | L1 | `unnamed-cylinder-geometry` (6) |
| `head.tilt` | L2 | `unnamed-box-geometry` (3), `unnamed-buffer-geometry` (3) |
| `leg.left.ankle` | L0 | `unnamed-buffer-geometry` (1) |
| `leg.left.ankle` | L1 | `ankle-index` (2), `unnamed-cylinder-geometry` (15) |
| `leg.left.ankle` | L2 | `ankle-cuff` (3) |
| `leg.left.foot` | L1 | `unnamed-cylinder-geometry` (1) |
| `leg.left.foot` | L2 | `foot-shell` (1), `foot-sole` (1), `heel-cap` (1), `unnamed-box-geometry` (8) |
| `leg.left.hip` | L0 | `unnamed-cylinder-geometry` (5) |
| `leg.left.hip` | L1 | `hip-hub` (1) |
| `leg.left.hip` | L2 | `hip-socket` (1), `thigh-cheek` (2), `thigh-cheek-trim` (2), `unnamed-cylinder-geometry` (2) |
| `leg.left.knee` | L0 | `unnamed-cylinder-geometry` (2) |
| `leg.left.knee` | L1 | `ankle-shaft` (1), `ankle-sleeve` (1), `unnamed-cylinder-geometry` (8) |
| `leg.left.knee` | L2 | `ankle-fork` (2), `knee-pad` (1), `shin-armor` (1), `unnamed-box-geometry` (3) |
| `leg.left.toe` | L0 | `unnamed-cylinder-geometry` (1) |
| `leg.left.toe` | L2 | `toe-wedge` (1) |
| `leg.right.ankle` | L0 | `unnamed-buffer-geometry` (1) |
| `leg.right.ankle` | L1 | `ankle-index` (2), `unnamed-cylinder-geometry` (15) |
| `leg.right.ankle` | L2 | `ankle-cuff` (3) |
| `leg.right.foot` | L1 | `unnamed-cylinder-geometry` (1) |
| `leg.right.foot` | L2 | `foot-shell` (1), `foot-sole` (1), `heel-cap` (1), `unnamed-box-geometry` (8) |
| `leg.right.hip` | L0 | `unnamed-cylinder-geometry` (5) |
| `leg.right.hip` | L1 | `hip-hub` (1) |
| `leg.right.hip` | L2 | `hip-socket` (1), `thigh-cheek` (2), `thigh-cheek-trim` (2), `unnamed-cylinder-geometry` (2) |
| `leg.right.knee` | L0 | `unnamed-cylinder-geometry` (2) |
| `leg.right.knee` | L1 | `ankle-shaft` (1), `ankle-sleeve` (1), `unnamed-cylinder-geometry` (8) |
| `leg.right.knee` | L2 | `ankle-fork` (2), `knee-pad` (1), `shin-armor` (1), `unnamed-box-geometry` (3) |
| `leg.right.toe` | L0 | `unnamed-cylinder-geometry` (1) |
| `leg.right.toe` | L2 | `toe-wedge` (1) |
| `tail.center.feather.r0` | L0 | `unnamed-cylinder-geometry` (1) |
| `tail.center.feather.r0` | L1 | `unnamed-box-geometry` (1) |
| `tail.center.feather.r0` | L2 | `jet-feather` (1), `tail-dorsal-armor` (2), `tail-ventral-armor` (2), `unnamed-box-geometry` (1) |
| `tail.left.feather.r1` | L0 | `unnamed-cylinder-geometry` (1) |
| `tail.left.feather.r1` | L1 | `unnamed-box-geometry` (1) |
| `tail.left.feather.r1` | L2 | `jet-feather` (1), `tail-dorsal-armor` (2), `tail-ventral-armor` (2), `unnamed-box-geometry` (1) |
| `tail.left.feather.r2` | L0 | `unnamed-cylinder-geometry` (1) |
| `tail.left.feather.r2` | L1 | `unnamed-box-geometry` (1) |
| `tail.left.feather.r2` | L2 | `jet-feather` (1), `tail-dorsal-armor` (2), `tail-ventral-armor` (2), `unnamed-box-geometry` (1) |
| `tail.left.feather.r3` | L0 | `unnamed-cylinder-geometry` (1) |
| `tail.left.feather.r3` | L1 | `unnamed-box-geometry` (1) |
| `tail.left.feather.r3` | L2 | `jet-feather` (1), `tail-dorsal-armor` (2), `tail-ventral-armor` (2), `unnamed-box-geometry` (1) |
| `tail.left.feather.r4` | L0 | `unnamed-cylinder-geometry` (1) |
| `tail.left.feather.r4` | L1 | `unnamed-box-geometry` (1) |
| `tail.left.feather.r4` | L2 | `jet-feather` (1), `tail-dorsal-armor` (2), `tail-ventral-armor` (2), `unnamed-box-geometry` (1) |
| `tail.right.feather.r1` | L0 | `unnamed-cylinder-geometry` (1) |
| `tail.right.feather.r1` | L1 | `unnamed-box-geometry` (1) |
| `tail.right.feather.r1` | L2 | `jet-feather` (1), `tail-dorsal-armor` (2), `tail-ventral-armor` (2), `unnamed-box-geometry` (1) |
| `tail.right.feather.r2` | L0 | `unnamed-cylinder-geometry` (1) |
| `tail.right.feather.r2` | L1 | `unnamed-box-geometry` (1) |
| `tail.right.feather.r2` | L2 | `jet-feather` (1), `tail-dorsal-armor` (2), `tail-ventral-armor` (2), `unnamed-box-geometry` (1) |
| `tail.right.feather.r3` | L0 | `unnamed-cylinder-geometry` (1) |
| `tail.right.feather.r3` | L1 | `unnamed-box-geometry` (1) |
| `tail.right.feather.r3` | L2 | `jet-feather` (1), `tail-dorsal-armor` (2), `tail-ventral-armor` (2), `unnamed-box-geometry` (1) |
| `tail.right.feather.r4` | L0 | `unnamed-cylinder-geometry` (1) |
| `tail.right.feather.r4` | L1 | `unnamed-box-geometry` (1) |
| `tail.right.feather.r4` | L2 | `jet-feather` (1), `tail-dorsal-armor` (2), `tail-ventral-armor` (2), `unnamed-box-geometry` (1) |
| `tail.root` | L0 | `unnamed-cylinder-geometry` (9) |
| `tail.root` | L1 | `unnamed-cylinder-geometry` (10) |
| `tail.root` | L2 | `tail-root-armor` (1) |
| `tail.sweep` | L2 | `tail-socket` (1) |
| `wing.left.covert.s0` | L0 | `unnamed-cylinder-geometry` (1) |
| `wing.left.covert.s0` | L2 | `covert` (1), `unnamed-buffer-geometry` (1) |
| `wing.left.covert.s1` | L0 | `unnamed-cylinder-geometry` (1) |
| `wing.left.covert.s1` | L2 | `covert` (1), `unnamed-buffer-geometry` (1) |
| `wing.left.covert.s10` | L0 | `unnamed-cylinder-geometry` (1) |
| `wing.left.covert.s10` | L2 | `covert` (1), `unnamed-buffer-geometry` (1) |
| `wing.left.covert.s11` | L0 | `unnamed-cylinder-geometry` (1) |
| `wing.left.covert.s11` | L2 | `covert` (1), `unnamed-buffer-geometry` (1) |
| `wing.left.covert.s2` | L0 | `unnamed-cylinder-geometry` (1) |
| `wing.left.covert.s2` | L2 | `covert` (1), `unnamed-buffer-geometry` (1) |
| `wing.left.covert.s3` | L0 | `unnamed-cylinder-geometry` (1) |
| `wing.left.covert.s3` | L2 | `covert` (1), `unnamed-buffer-geometry` (1) |
| `wing.left.covert.s4` | L0 | `unnamed-cylinder-geometry` (1) |
| `wing.left.covert.s4` | L2 | `covert` (1), `unnamed-buffer-geometry` (1) |
| `wing.left.covert.s5` | L0 | `unnamed-cylinder-geometry` (1) |
| `wing.left.covert.s5` | L2 | `covert` (1), `unnamed-buffer-geometry` (1) |
| `wing.left.covert.s6` | L0 | `unnamed-cylinder-geometry` (1) |
| `wing.left.covert.s6` | L2 | `covert` (1), `unnamed-buffer-geometry` (1) |
| `wing.left.covert.s7` | L0 | `unnamed-cylinder-geometry` (1) |
| `wing.left.covert.s7` | L2 | `covert` (1), `unnamed-buffer-geometry` (1) |
| `wing.left.covert.s8` | L0 | `unnamed-cylinder-geometry` (1) |
| `wing.left.covert.s8` | L2 | `covert` (1), `unnamed-buffer-geometry` (1) |
| `wing.left.covert.s9` | L0 | `unnamed-cylinder-geometry` (1) |
| `wing.left.covert.s9` | L2 | `covert` (1), `unnamed-buffer-geometry` (1) |
| `wing.left.inner` | L0 | `unnamed-cylinder-geometry` (8), `wing-box` (1) |
| `wing.left.inner` | L1 | `wing-joint-core` (1) |
| `wing.left.inner` | L2 | `dorsal-plate` (6), `unnamed-buffer-geometry` (1), `ventral-plate` (6), `wing-fairing` (2), `wing-fold-index` (4), `wing-joint-cover` (1) |
| `wing.left.jet.s0` | L0 | `unnamed-cylinder-geometry` (1) |
| `wing.left.jet.s0` | L1 | `unnamed-box-geometry` (1) |
| `wing.left.jet.s0` | L2 | `jet-feather` (1), `unnamed-box-geometry` (4), `unnamed-buffer-geometry` (1) |
| `wing.left.jet.s1` | L0 | `unnamed-cylinder-geometry` (1) |
| `wing.left.jet.s1` | L1 | `unnamed-box-geometry` (1) |
| `wing.left.jet.s1` | L2 | `jet-feather` (1), `unnamed-box-geometry` (4), `unnamed-buffer-geometry` (1) |
| `wing.left.jet.s10` | L0 | `unnamed-cylinder-geometry` (1) |
| `wing.left.jet.s10` | L1 | `unnamed-box-geometry` (1) |
| `wing.left.jet.s10` | L2 | `jet-feather` (1), `unnamed-box-geometry` (4), `unnamed-buffer-geometry` (1) |
| `wing.left.jet.s11` | L0 | `unnamed-cylinder-geometry` (1) |
| `wing.left.jet.s11` | L1 | `unnamed-box-geometry` (1) |
| `wing.left.jet.s11` | L2 | `jet-feather` (1), `unnamed-box-geometry` (4), `unnamed-buffer-geometry` (1) |
| `wing.left.jet.s2` | L0 | `unnamed-cylinder-geometry` (1) |
| `wing.left.jet.s2` | L1 | `unnamed-box-geometry` (1) |
| `wing.left.jet.s2` | L2 | `jet-feather` (1), `unnamed-box-geometry` (4), `unnamed-buffer-geometry` (1) |
| `wing.left.jet.s3` | L0 | `unnamed-cylinder-geometry` (1) |
| `wing.left.jet.s3` | L1 | `unnamed-box-geometry` (1) |
| `wing.left.jet.s3` | L2 | `jet-feather` (1), `unnamed-box-geometry` (4), `unnamed-buffer-geometry` (1) |
| `wing.left.jet.s4` | L0 | `unnamed-cylinder-geometry` (1) |
| `wing.left.jet.s4` | L1 | `unnamed-box-geometry` (1) |
| `wing.left.jet.s4` | L2 | `jet-feather` (1), `unnamed-box-geometry` (4), `unnamed-buffer-geometry` (1) |
| `wing.left.jet.s5` | L0 | `unnamed-cylinder-geometry` (1) |
| `wing.left.jet.s5` | L1 | `unnamed-box-geometry` (1) |
| `wing.left.jet.s5` | L2 | `jet-feather` (1), `unnamed-box-geometry` (4), `unnamed-buffer-geometry` (1) |
| `wing.left.jet.s6` | L0 | `unnamed-cylinder-geometry` (1) |
| `wing.left.jet.s6` | L1 | `unnamed-box-geometry` (1) |
| `wing.left.jet.s6` | L2 | `jet-feather` (1), `unnamed-box-geometry` (4), `unnamed-buffer-geometry` (1) |
| `wing.left.jet.s7` | L0 | `unnamed-cylinder-geometry` (1) |
| `wing.left.jet.s7` | L1 | `unnamed-box-geometry` (1) |
| `wing.left.jet.s7` | L2 | `jet-feather` (1), `unnamed-box-geometry` (4), `unnamed-buffer-geometry` (1) |
| `wing.left.jet.s8` | L0 | `unnamed-cylinder-geometry` (1) |
| `wing.left.jet.s8` | L1 | `unnamed-box-geometry` (1) |
| `wing.left.jet.s8` | L2 | `jet-feather` (1), `unnamed-box-geometry` (4), `unnamed-buffer-geometry` (1) |
| `wing.left.jet.s9` | L0 | `unnamed-cylinder-geometry` (1) |
| `wing.left.jet.s9` | L1 | `unnamed-box-geometry` (1) |
| `wing.left.jet.s9` | L2 | `jet-feather` (1), `unnamed-box-geometry` (4), `unnamed-buffer-geometry` (1) |
| `wing.left.jet.s9p2` | L0 | `unnamed-cylinder-geometry` (1) |
| `wing.left.jet.s9p2` | L1 | `unnamed-box-geometry` (1) |
| `wing.left.jet.s9p2` | L2 | `jet-feather` (1), `unnamed-box-geometry` (4), `unnamed-buffer-geometry` (1) |
| `wing.left.jet.s9p4` | L0 | `unnamed-cylinder-geometry` (1) |
| `wing.left.jet.s9p4` | L1 | `unnamed-box-geometry` (1) |
| `wing.left.jet.s9p4` | L2 | `jet-feather` (1), `unnamed-box-geometry` (4), `unnamed-buffer-geometry` (1) |
| `wing.left.jet.s9p6` | L0 | `unnamed-cylinder-geometry` (1) |
| `wing.left.jet.s9p6` | L1 | `unnamed-box-geometry` (1) |
| `wing.left.jet.s9p6` | L2 | `jet-feather` (1), `unnamed-box-geometry` (4), `unnamed-buffer-geometry` (1) |
| `wing.left.jet.s9p8` | L0 | `unnamed-cylinder-geometry` (1) |
| `wing.left.jet.s9p8` | L1 | `unnamed-box-geometry` (1) |
| `wing.left.jet.s9p8` | L2 | `jet-feather` (1), `unnamed-box-geometry` (4), `unnamed-buffer-geometry` (1) |
| `wing.left.mount` | L2 | `unnamed-buffer-geometry` (1), `wing-fairing` (1), `wing-joint-cover` (1) |
| `wing.left.outer` | L0 | `unnamed-cylinder-geometry` (6), `wing-box` (1) |
| `wing.left.outer` | L1 | `bearing-cap` (2), `unnamed-cylinder-geometry` (17), `wing-joint-core` (1) |
| `wing.left.outer` | L2 | `dorsal-plate` (4), `ventral-plate` (4), `wing-fairing` (1), `wing-fold-index` (4) |
| `wing.left.tip` | L0 | `unnamed-cylinder-geometry` (4), `wing-box` (1) |
| `wing.left.tip` | L1 | `hinge-knuckle` (1), `unnamed-cylinder-geometry` (1) |
| `wing.left.tip` | L2 | `dorsal-plate` (2), `ventral-plate` (2), `wing-fold-index` (2) |
| `wing.right.covert.s0` | L0 | `unnamed-cylinder-geometry` (1) |
| `wing.right.covert.s0` | L2 | `covert` (1), `unnamed-buffer-geometry` (1) |
| `wing.right.covert.s1` | L0 | `unnamed-cylinder-geometry` (1) |
| `wing.right.covert.s1` | L2 | `covert` (1), `unnamed-buffer-geometry` (1) |
| `wing.right.covert.s10` | L0 | `unnamed-cylinder-geometry` (1) |
| `wing.right.covert.s10` | L2 | `covert` (1), `unnamed-buffer-geometry` (1) |
| `wing.right.covert.s11` | L0 | `unnamed-cylinder-geometry` (1) |
| `wing.right.covert.s11` | L2 | `covert` (1), `unnamed-buffer-geometry` (1) |
| `wing.right.covert.s2` | L0 | `unnamed-cylinder-geometry` (1) |
| `wing.right.covert.s2` | L2 | `covert` (1), `unnamed-buffer-geometry` (1) |
| `wing.right.covert.s3` | L0 | `unnamed-cylinder-geometry` (1) |
| `wing.right.covert.s3` | L2 | `covert` (1), `unnamed-buffer-geometry` (1) |
| `wing.right.covert.s4` | L0 | `unnamed-cylinder-geometry` (1) |
| `wing.right.covert.s4` | L2 | `covert` (1), `unnamed-buffer-geometry` (1) |
| `wing.right.covert.s5` | L0 | `unnamed-cylinder-geometry` (1) |
| `wing.right.covert.s5` | L2 | `covert` (1), `unnamed-buffer-geometry` (1) |
| `wing.right.covert.s6` | L0 | `unnamed-cylinder-geometry` (1) |
| `wing.right.covert.s6` | L2 | `covert` (1), `unnamed-buffer-geometry` (1) |
| `wing.right.covert.s7` | L0 | `unnamed-cylinder-geometry` (1) |
| `wing.right.covert.s7` | L2 | `covert` (1), `unnamed-buffer-geometry` (1) |
| `wing.right.covert.s8` | L0 | `unnamed-cylinder-geometry` (1) |
| `wing.right.covert.s8` | L2 | `covert` (1), `unnamed-buffer-geometry` (1) |
| `wing.right.covert.s9` | L0 | `unnamed-cylinder-geometry` (1) |
| `wing.right.covert.s9` | L2 | `covert` (1), `unnamed-buffer-geometry` (1) |
| `wing.right.inner` | L0 | `unnamed-cylinder-geometry` (8), `wing-box` (1) |
| `wing.right.inner` | L1 | `wing-joint-core` (1) |
| `wing.right.inner` | L2 | `dorsal-plate` (6), `unnamed-buffer-geometry` (1), `ventral-plate` (6), `wing-fairing` (2), `wing-fold-index` (4), `wing-joint-cover` (1) |
| `wing.right.jet.s0` | L0 | `unnamed-cylinder-geometry` (1) |
| `wing.right.jet.s0` | L1 | `unnamed-box-geometry` (1) |
| `wing.right.jet.s0` | L2 | `jet-feather` (1), `unnamed-box-geometry` (4), `unnamed-buffer-geometry` (1) |
| `wing.right.jet.s1` | L0 | `unnamed-cylinder-geometry` (1) |
| `wing.right.jet.s1` | L1 | `unnamed-box-geometry` (1) |
| `wing.right.jet.s1` | L2 | `jet-feather` (1), `unnamed-box-geometry` (4), `unnamed-buffer-geometry` (1) |
| `wing.right.jet.s10` | L0 | `unnamed-cylinder-geometry` (1) |
| `wing.right.jet.s10` | L1 | `unnamed-box-geometry` (1) |
| `wing.right.jet.s10` | L2 | `jet-feather` (1), `unnamed-box-geometry` (4), `unnamed-buffer-geometry` (1) |
| `wing.right.jet.s11` | L0 | `unnamed-cylinder-geometry` (1) |
| `wing.right.jet.s11` | L1 | `unnamed-box-geometry` (1) |
| `wing.right.jet.s11` | L2 | `jet-feather` (1), `unnamed-box-geometry` (4), `unnamed-buffer-geometry` (1) |
| `wing.right.jet.s2` | L0 | `unnamed-cylinder-geometry` (1) |
| `wing.right.jet.s2` | L1 | `unnamed-box-geometry` (1) |
| `wing.right.jet.s2` | L2 | `jet-feather` (1), `unnamed-box-geometry` (4), `unnamed-buffer-geometry` (1) |
| `wing.right.jet.s3` | L0 | `unnamed-cylinder-geometry` (1) |
| `wing.right.jet.s3` | L1 | `unnamed-box-geometry` (1) |
| `wing.right.jet.s3` | L2 | `jet-feather` (1), `unnamed-box-geometry` (4), `unnamed-buffer-geometry` (1) |
| `wing.right.jet.s4` | L0 | `unnamed-cylinder-geometry` (1) |
| `wing.right.jet.s4` | L1 | `unnamed-box-geometry` (1) |
| `wing.right.jet.s4` | L2 | `jet-feather` (1), `unnamed-box-geometry` (4), `unnamed-buffer-geometry` (1) |
| `wing.right.jet.s5` | L0 | `unnamed-cylinder-geometry` (1) |
| `wing.right.jet.s5` | L1 | `unnamed-box-geometry` (1) |
| `wing.right.jet.s5` | L2 | `jet-feather` (1), `unnamed-box-geometry` (4), `unnamed-buffer-geometry` (1) |
| `wing.right.jet.s6` | L0 | `unnamed-cylinder-geometry` (1) |
| `wing.right.jet.s6` | L1 | `unnamed-box-geometry` (1) |
| `wing.right.jet.s6` | L2 | `jet-feather` (1), `unnamed-box-geometry` (4), `unnamed-buffer-geometry` (1) |
| `wing.right.jet.s7` | L0 | `unnamed-cylinder-geometry` (1) |
| `wing.right.jet.s7` | L1 | `unnamed-box-geometry` (1) |
| `wing.right.jet.s7` | L2 | `jet-feather` (1), `unnamed-box-geometry` (4), `unnamed-buffer-geometry` (1) |
| `wing.right.jet.s8` | L0 | `unnamed-cylinder-geometry` (1) |
| `wing.right.jet.s8` | L1 | `unnamed-box-geometry` (1) |
| `wing.right.jet.s8` | L2 | `jet-feather` (1), `unnamed-box-geometry` (4), `unnamed-buffer-geometry` (1) |
| `wing.right.jet.s9` | L0 | `unnamed-cylinder-geometry` (1) |
| `wing.right.jet.s9` | L1 | `unnamed-box-geometry` (1) |
| `wing.right.jet.s9` | L2 | `jet-feather` (1), `unnamed-box-geometry` (4), `unnamed-buffer-geometry` (1) |
| `wing.right.jet.s9p2` | L0 | `unnamed-cylinder-geometry` (1) |
| `wing.right.jet.s9p2` | L1 | `unnamed-box-geometry` (1) |
| `wing.right.jet.s9p2` | L2 | `jet-feather` (1), `unnamed-box-geometry` (4), `unnamed-buffer-geometry` (1) |
| `wing.right.jet.s9p4` | L0 | `unnamed-cylinder-geometry` (1) |
| `wing.right.jet.s9p4` | L1 | `unnamed-box-geometry` (1) |
| `wing.right.jet.s9p4` | L2 | `jet-feather` (1), `unnamed-box-geometry` (4), `unnamed-buffer-geometry` (1) |
| `wing.right.jet.s9p6` | L0 | `unnamed-cylinder-geometry` (1) |
| `wing.right.jet.s9p6` | L1 | `unnamed-box-geometry` (1) |
| `wing.right.jet.s9p6` | L2 | `jet-feather` (1), `unnamed-box-geometry` (4), `unnamed-buffer-geometry` (1) |
| `wing.right.jet.s9p8` | L0 | `unnamed-cylinder-geometry` (1) |
| `wing.right.jet.s9p8` | L1 | `unnamed-box-geometry` (1) |
| `wing.right.jet.s9p8` | L2 | `jet-feather` (1), `unnamed-box-geometry` (4), `unnamed-buffer-geometry` (1) |
| `wing.right.mount` | L2 | `unnamed-buffer-geometry` (1), `wing-fairing` (1), `wing-joint-cover` (1) |
| `wing.right.outer` | L0 | `unnamed-cylinder-geometry` (6), `wing-box` (1) |
| `wing.right.outer` | L1 | `bearing-cap` (2), `unnamed-cylinder-geometry` (17), `wing-joint-core` (1) |
| `wing.right.outer` | L2 | `dorsal-plate` (4), `ventral-plate` (4), `wing-fairing` (1), `wing-fold-index` (4) |
| `wing.right.tip` | L0 | `unnamed-cylinder-geometry` (4), `wing-box` (1) |
| `wing.right.tip` | L1 | `hinge-knuckle` (1), `unnamed-cylinder-geometry` (1) |
| `wing.right.tip` | L2 | `dorsal-plate` (2), `ventral-plate` (2), `wing-fold-index` (2) |
| `arm.left.forearm-basis` | L0 | `unnamed-cylinder-geometry` (1) |
| `arm.left.forearm-basis` | L1 | `unnamed-cylinder-geometry` (1) |
| `arm.left.forearm-basis` | L2 | `forearm-armor` (1) |
| `arm.left.pod-a` | L2 | `pod-mark` (1), `pod-shell` (1), `unnamed-buffer-geometry` (1), `unnamed-cylinder-geometry` (2) |
| `arm.right.forearm-basis` | L0 | `unnamed-cylinder-geometry` (1) |
| `arm.right.forearm-basis` | L1 | `unnamed-cylinder-geometry` (1) |
| `arm.right.forearm-basis` | L2 | `forearm-armor` (1) |
| `arm.right.pod-a` | L2 | `pod-mark` (1), `pod-shell` (1), `unnamed-buffer-geometry` (1), `unnamed-cylinder-geometry` (2) |
