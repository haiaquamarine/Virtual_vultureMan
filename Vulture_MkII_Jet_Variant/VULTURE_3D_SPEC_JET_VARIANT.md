# 🦅 VULTURE Mk.II (Jet-Feather & Vector-Tail Variant) — Đặc Tả Kỹ Thuật 3D Độc Lập

> **Mục đích tài liệu:** Bản đặc tả kỹ thuật **độc lập hoàn toàn (Standalone Blueprint)** dành cho AI hoặc kỹ sư 3D dựng mô hình và mô phỏng cỗ máy chiến đấu **Vulture Mk.II** bằng Three.js / WebGL / Blender / Unity. Tài liệu chứa toàn bộ hệ quy chiếu, tọa độ khớp, cấu trúc 4 lớp (`L0`–`L3`), vật liệu PBR, ma trận tư thế và vector tháo lắp — **không phụ thuộc bất kỳ tài liệu nào khác**.
>
> **Triết lý thiết kế Mk.II:** Lấy cảm hứng từ silhouette chim săn mồi cơ khí, chuyển hóa theo **kỹ thuật hàng không phản lực thực tế**:
> 1. **Bay nhờ 10 động cơ phản lực vector ở lông vũ cánh** (không phụ thuộc lớn vào lực nâng khí động bản cánh).
> 2. **Cụm đuôi chim xòe 9 lan phản lực** giúp điều hướng lên/xuống (pitch), tăng tốc gắt và duy trì tốc độ cao.
> 3. **Khớp chân gấp đa nấc + khớp gập thắt lưng** hạ cửa khoang lái xuống `~2.10 m` để phi công tự trèo vào trực tiếp.

---

## 1. Hệ Quy Chiếu & Thông Số Vật Lý Tổng Thể

### 1.1 Quy ước trục tọa độ (Right-Handed, Three.js / glTF Standard)

| Quy ước | Giá trị | Ghi chú |
|---|---|---|
| **Đơn vị chuẩn** | `1 unit = 1.0 meter` | Toàn bộ kích thước tính bằng mét |
| **Gốc tọa độ `(0, 0, 0)`** | Mặt đất tại tâm giữa 2 bàn chân | Bàn chân (hoặc đệm gối khi quỳ) chạm đúng `Y = 0.000` |
| **Trục `+Y`** | Hướng lên (Up) | Đỉnh đầu `7.75 m`; đỉnh giáp vai `8.50 m` |
| **Trục `+Z`** | Hướng về phía trước (Forward) | Hướng mũi cảm biến, ngực trước, bảng HUD |
| **Trục `+X`** | Bên phải cỗ máy (Right) | `s = -1` là **Trái (Left)**, `s = +1` là **Phải (Right)** |

### 1.2 Thông số tổng thể & Ngân sách lực đẩy

| Thông số | Giá trị Mk.II | Cơ sở kỹ thuật |
|---|---|---|
| **Chiều cao đứng (đầu / đỉnh vai)** | `7.75 m` / `8.50 m` | Đủ chứa khoang lái ngả 30° + chân giảm chấn 2 đoạn |
| **Chiều cao cửa khoang khi quỳ (`boarding`)** | **`~2.05 – 2.20 m`** | Hông hạ xuống `0.95 m` + gập thắt lưng `+25°` + 2 bậc thang ngực |
| **Sải cánh (A-Pose `spread` / gập `ground`)** | `15.6 m` (`X: ±7.80 m`) / `~4.2 m` | Cánh gọn chắc, dây cung thu hẹp (`0.52 → 0.36 m`) để treo động cơ phản lực |
| **Cụm đuôi chim phản lực** | **9 lan**, dài `1.10–1.35 m`, xòe `±10°..±44°` | Bề rộng quạt khi xòe tối đa `~1.55 m`, đặt tại hông sau |
| **Chiều dài thân (mũi → đuôi ống xả)** | `~5.5 m` (`Z: -2.53 .. +0.88`) | Từ ống xả lưng/đuôi đến mép trước ngực |
| **Khối lượng rỗng / MTOW** | `~5,200 kg` / `7,200 kg` | Khung Ti-6Al-4V & CrMo 4130 + vỏ RAM Carbon + CMC |
| **Hệ động cơ phân tán (19+2)** | `10 × 4.5 kN` (lông vũ cánh, max `5.5 kN`)<br>`9 × 3.2 kN` (lông vũ đuôi, max `4.0 kN`)<br>`2 × 22 kN` (lõi turbofan lưng + máy phát) | Tổng lực đẩy danh định **`117.8 kN`** (Boost **`135.0 kN`**)<br>**`TWR = 1.67`** (Boost **`1.91`** ở `7,200 kg`) — VTOL & bay thuần phản lực |
| **Nhiên liệu JP-8** | **`950 L`** (`~750 kg`) | `500 L` lưng + `2 × 150 L` cánh trong + `150 L` hông sau |
| **Hệ thủy lực / Điện** | `3,000 PSI` / `270 V DC` | Bus siêu dẫn từ 2 máy phát lưng cấp tụ điện Railgun |

---

## 2. Bảng Tọa Độ Khớp Chuẩn (Master Joint Anchors)

Tất cả 4 lớp (`L0`, `L1`, `L2`, `L3`) sử dụng chung bảng tọa độ thế giới sau ở tư thế chuẩn **`spread` (A-Pose đứng thẳng)** để lắp khít tuyệt đối:

| Bộ phận / Pivot | Tọa độ thế giới `[X, Y, Z]` (m) | Bậc tự do (DoF) & Ghi chú |
|---|---|---|
| **Root / BodyPivot** | `[0.00, 0.00, 0.00]` | Dịch chuyển & nghiêng toàn thân (`cruise`, `vtol`, `boarding`) |
| **Hip Frame (Khung hông)** | `X: ±0.58, Y: 4.02 → 4.58, Z: ±0.28` | Space-frame ống CrMo 4130; đỡ thắt lưng, 2 chân và đuôi 9 lan |
| **WaistPitchPivot (Khớp thắt lưng)** | `[0.00, 4.60, 0.00]` | Bản lề ngang cúi trước **`0° → +28°`** (làm con của Hip, cha của Spine/Chest) |
| **PelvicKeelPivot (Vây hông gập)** | `[0.00, 4.18, 0.12]` | Xoay **`0° → +55°`** gập ra sau khi quỳ để tránh chạm nền |
| **TailRootPivot (Gốc đuôi 9 lan)** | `[0.00, 4.22, -0.32]` | **Pitch `-90° → +50°`**, **Roll `±25°`** (điều hướng lên/xuống & bù góc bay ngang) |
| **TailFanSpars `j = -4..+4` (9 lan đuôi)** | Gốc `[0, 0, 0]` cục bộ `TailRootPivot` | Lan giữa `j=0` cố định (`0°`); 4 cặp lan xòe đối xứng từ `±4.5°/lan` (`±18°`) đến `±11°/lan` (`±44°`) |
| **Spine (Cột sống chữ I)** | `[0.00, 4.62 → 5.67, -0.02]` | Chiều dài `1.05 m`, tiết diện `0.16 × 0.22 m` |
| **Chest Tub (Khoang ngực)** | `Y: 5.70 → 7.00` | Đáy `0.96 × 1.22 m` (`X: ±0.48, Z: -0.64..+0.58`) → Đỉnh `1.56 × 1.82 m` (`X: ±0.78, Z: -0.94..+0.88`) |
| **BoardingSteps (2 bậc thang ngực)** | `[0.00, 5.75..5.95, 0.62]` | Gấp phẳng dưới giáp ngực; mở ra trước `+0.30 m` khi `boarding` |
| **CanopyHatchPivot (Nắp khoang lái)** | `[0.00, 6.98, 0.88]` | Bản lề trên; xoay `0° → -68°` mở hướng lên-ra trước |
| **NeckBasePivot / HeadGimbalPivot** | `[0.00, 7.02, 0.10]` → `[0.00, 7.45, 0.22]` | Cổ `Pan ±60°`, Đầu `Tilt ±30°`, mũi radome `[0, 7.59, 0.70]` |
| **CoreEnginePivot_L/R (Lõi lưng)** | `[±0.46, 6.65, -1.08]` | **Tilt-Pylon `0° → -75°`** (nghiêng theo hướng bay); ống xả `[±0.46, 6.65, -2.03]` |
| **WingShoulderPivot_L/R** | `[±1.05, 6.80, 0.00]` | Khớp cầu Ø`40 cm` (`3-DoF`) tích hợp khớp xoay cấp dầu kín |
| **WingElbowPivot_L/R** | `[±3.45, 7.15, -0.08]` | Khớp khuỷu cánh `1-DoF` (`0° → +120°` gập sau lưng) |
| **WingOuterEnd / Wingtip** | `[±6.45, 6.80, -0.35]` → `[±7.80, 6.65, -0.52]` | Sải cánh tổng **`15.6 m`**, dây cung gọn `0.52 → 0.36 m` |
| **5× WingJetFeatherPivots (mỗi bên)** | Nội suy `[±3.85, 7.10, -0.45]` → `[±6.20, 6.82, -0.62]` | **Gimbal 2 trục:** Pitch **`-90° → +90°`** + Splay **`±35°`** |
| **ArmShoulderPivot_L/R** | `[±0.92, 6.20, 0.28]` | Khớp cầu Ø`24 cm` (`3-DoF`) |
| **ArmElbowPivot_L/R** | `[±1.34, 4.85, 0.20]` | Gập `0° → -130°` (gập ngược nòng súng lên cao khi quỳ) |
| **RailgunMuzzle Tip** | `[±1.86, 1.30, 0.62]` | Chiều dài nòng `~3.65 m` tính từ khuỷu tay |
| **LegHipPivot_L/R** | `[±0.58, 4.30, 0.00]` | Mở rộng hành trình: `-50°` (bay) → **`+95°`** (quỳ gối) |
| **LegKneePivot_L/R** | `[±0.55, 2.65, 0.52]` | Hành trình rộng **`0° → +160°`**; mặt trước có đệm quỳ cao su |
| **LegAnklePivot_L/R** | `[±0.50, 0.55, 0.00]` | Hành trình **`-60° → +95°`** để xếp phẳng ống chân sát đất |
| **FootPad & 4 Toes** | Foot `[±0.50, 0.12, 0.12]`, Toes `Y = 0.000` | `3` ngón trước (`-38°, 0°, +38°`, dài `0.52 m`) + `1` ngón sau (`0.38 m`), gập khóa `±90°` |

---

## 3. Kiến Trúc 4 Lớp Chi Tiết (Layered Breakdown)

```mermaid
flowchart LR
    L0["🦴 LAYER 0\nKhung Xương\n(Twin-Spar + Tail Fan + Folding Legs)"]
    L1["⚙️ LAYER 1\nMáy Móc & Phản Lực\n(10 Wing Jets + 9 Tail Jets + 2 Cores)"]
    L3["🎯 LAYER 3\nKhoang Lái Nội Thất\n(Reclined 30° + 19-Jet HUD + Boarding)"]
    L2["🛡️ LAYER 2\nVỏ Giáp & Chịu Nhiệt\n(CMC Jet Shrouds + Knee Pads + Steps)"]
    L4["✨ MASTER\nTháo Lắp Tương Tác\n(Explode + Cross-Section + Poses)"]

    L0 --> L1 --> L2 --> L4
    L0 --> L3 --> L2
```

> [!IMPORTANT]
> **Quy tắc kiến trúc Rig cho AI:** Mọi mesh của cả 4 lớp phải gắn `userData.layer` (`"L0"`, `"L1"`, `"L2"`, `"L3"`) và gắn vào đúng **Joint Pivot** ở Mục 2. Khi kích hoạt tư thế (bay `vtol`, `cruise` hoặc quỳ `boarding`), toàn bộ khung xương + ống dẫn + động cơ + vỏ giáp di chuyển đồng bộ theo pivot.

---

### 🦴 LAYER 0 — Khung Xương Cấu Trúc (`Structural Frame`)

Chỉ chứa dầm chịu lực, ống khung, vỏ khớp rỗng CNC và trục quạt — chưa có lõi động cơ, xi-lanh thủy lực, dây cáp hay vỏ bọc.

1. **Khung Ngực Monocoque (`Chest Tub`):**
   - Hình hộp vát thuôn từ đáy (`0.96 × 1.22 m` tại `Y=5.70`) lên trần (`1.56 × 1.82 m` tại `Y=7.00`).
   - Gồm sàn Ti-6Al-4V dày `6 cm`, `4` cột góc Ø`7.2 cm`, khung viền trần, `2` thanh giằng trần sau (`Z=-0.45`, `Z=+0.15` — để trống phía trước cho cửa khoang lái), vách bên và vách sau bằng tấm titanium bán trong suốt (`opacity 0.52` ở L0).
   - Hardpoints: trục giằng cánh xuyên ngực (`Y=6.80`, Ø`17 cm`) nối ra 2 ống lót vai Ø`38 cm`; 2 bệ vai tay (`[±0.92, 6.20, 0.28]`); 2 pylon động cơ lưng (`[±0.46, 6.65, -0.96]`).
2. **Cột Sống, Khớp Thắt Lưng & Khung Hông (`Spine + Waist + Hip`):**
   - **WaistPitchPivot (`Y=4.60`):** Khớp bản lề ngang chịu tải nối đáy cột sống với đỉnh khung hông, cho phép cúi ngực về trước `0° → +28°`.
   - **Cột sống (`Y: 4.62 → 5.67`):** Dầm chữ I thép/titanium có `4` lỗ giảm trọng dọc bản bụng.
   - **Khung hông (`Y: 4.02 → 4.58`):** Giàn space-frame ống CrMo Ø`7.2 cm` có thanh giằng chữ X, 2 ổ khớp hông CNC, thanh gập `PelvicKeelPivot` ở giữa dưới.
3. **Khung Đuôi Xòe 9 Lan (`9-Rib Fan Tail Frame`):**
   - Gắn ở `[0, 4.22, -0.32]` phía sau khung hông qua khớp cầu 2 trục chịu lực (`TailRootPivot`).
   - Cụm trục quạt bán nguyệt (**Fan Hub Sector**) có `9` chốt xoay đồng tâm (`j = -4..+4`) và thanh liên kết nan quạt đồng bộ.
   - `9` thanh xương sống lan đuôi bằng Ti-6Al-4V (lan giữa `0.95 m`, hai bên thu ngắn dần tới `0.78 m`).
4. **Cổ & Khung Đầu (`Neck + Head Frame`):**
   - Trụ cổ Ø`12 cm` trên đỉnh ngực, 2 vòng gimbal (`Pan` + `Tilt`), khung dây tam giác nhôm Al 7075 (`dài ~0.54 m`).
5. **Khung Cánh Kép Chịu Lực Phản Lực (`Twin-Spar Jet Wing Frame` ×2):**
   - Thiết kế tối ưu cho lực đẩy tập trung chứ không phải cánh lượn bản rộng: dây cung hẹp (`0.52 m` cánh trong, `0.36 m` cánh ngoài).
   - **Cánh trong (`2.40 m`):** Spar trước Ti Ø`11 cm` + spar sau Ti Ø`8 cm` nối bằng giàn chéo chịu xoắn, nâng dốc từ `Y=6.80 → 7.15`.
   - **Khớp khuỷu (`[±3.45, 7.15, -0.08]`):** Bản lề chịu mô-men lớn + ổ xoay cấp dầu.
   - **Cánh ngoài (`3.00 m`) + Đầu cánh (`1.35 m`):** 2 thanh spar thuôn về `[±7.80, 6.65, -0.52]`; dọc mép sau cánh ngoài có **`5` giá đỡ gimbal chữ U bằng thép CrMo** (mỗi giá chịu lực đẩy `> 6 kN` và xoay `±90°`).
6. **Khung Tay & Nòng Railgun (`Arm + Railgun Frame` ×2):**
   - Khớp vai cầu Ø`24 cm`, xương tay trên Ø`10 cm`, khớp khuỷu hành trình rộng (`-130°`), xương nòng bát giác Ø`17 cm` dài `~3.65 m` với `5` vòng kẹp phân đoạn.
7. **Khung Chân Gấp Đa Nấc (`Folding Digitigrade Leg Frame` ×2):**
   - Đùi (`1.73 m`) từ hông `[±0.58, 4.30, 0]` xuống-trước tới gối `[±0.55, 2.65, 0.52]` kèm thanh giằng song song.
   - Ống chân (`2.16 m`) từ gối xuống-sau tới cổ chân `[±0.50, 0.55, 0]`, nối qua xương Tarsometatarsus (`0.45 m`) xuống lòng bàn chân `[±0.50, 0.12, 0.12]` và `4` ngón chân chạm `Y = 0`.
   - Các hốc khớp hông/gối/cổ chân được mở rộng góc thoát để đùi–ống chân–bàn chân xếp phẳng sát nhau khi quỳ mà không cấn cơ khí.

---

### ⚙️ LAYER 1 — Hệ Thống Cơ Khí & Phản Lực Phân Tán (`Distributed Jet & Mechanical Systems`)

Lắp trực tiếp lên khung L0 — phô diễn đầy đủ bộ máy vận hành khi chưa bọc vỏ ngoài:

1. **10 Động Cơ Phản Lực Lông Vũ Cánh (`Wing Micro-Turbojets` ×10):**
   - Gắn trên `5` gimbal chữ U dọc mép sau mỗi cánh ngoài (`10` chiếc tổng).
   - Kích thước lõi: dài **`1.35 m`** (lan trong `i=0`, `4.5 kN`) tăng dần tới **`1.95 m`** (lan ngoài `i=4`, `5.5 kN`), tiết diện lõi dẹt `0.19–0.22 m × 0.085–0.095 m`.
   - Cấu tạo chi tiết từng động cơ: cửa hút chữ nhật phía trước, lõi máy nén–buồng đốt turbine hình trụ lồng giữa thân, vành phun nhiên liệu, loa xả 2D Inconel dẹt ở đuôi.
   - Cấp dầu: ống thép bọc lưới vàng (`Ø1.6 cm`) đi từ bồn cánh trong → qua khớp nối xoay đồng tâm (Rotary Fuel Swivel Brass) ở khuỷu cánh → vào trục gimbal của 5 động cơ.
2. **9 Động Cơ Phản Lực Đuôi (`Tail Micro-Turbojets` ×9):**
   - Gắn trên `9` lan xương tại `TailRootPivot`.
   - Kích thước cân đối: lan tâm (`j=0`) dài **`1.35 m`** (`0.18 × 0.075 m`), thuôn dần ra 2 mép tới **`1.10 m`** (`0.16 × 0.070 m`, lan `j=±4`). Lực đẩy `3.2 kN` danh định / `4.0 kN` boost mỗi lan.
   - Cơ cấu điều khiển: `2` xi-lanh thủy lực ở gốc đuôi chỉnh Pitch/Roll; `1` xi-lanh ngang nối thanh liên kết xòe/khép quạt; **`1` bộ chia nhiên liệu 9 đầu (9-Way Fuel Manifold)** sau khung hông.
3. **2 Động Cơ Lõi Lưng Nghiêng Trục (`Tilt-Core Turbofans` ×2):**
   - Nhỏ gọn (`Ø50 cm × 0.95 m`, `22 kN` mỗi chiếc) tại `[±0.46, 6.65, -1.08]`, gắn trên pylon xoay được `0° → -75°`.
   - Gồm 12 cánh fan trước, vỏ máy nén, hộp máy phát điện `270 V DC` bên hông, ống xả vector Inconel phía sau.
4. **Hệ Nhiên Liệu (`950 L` JP-8) & Làm Mát Tái Sinh:**
   - `1` bồn chính lưng (`500 L`, `0.64 × 0.44 × 0.26 m`) + `2` bồn cánh trong (`150 L` mỗi bên) + `1` bồn hông sau (`150 L`, `0.48 × 0.28 × 0.20 m`) cấp cho cụm đuôi 9 lan.
   - Dầu nhiên liệu đi vòng qua áo làm mát xung quanh buồng đốt micro-jet trước khi phun đốt (regenerative cooling).
5. **Hệ Thủy Lực `3,000 PSI` (`~28` Actuator) & Hệ Điện Railgun:**
   - Trạm bơm thủy lực + bình tích áp ở cột sống (`Y = 4.95..5.25`), bổ sung **`2` xi-lanh gập thắt lưng (`WaistPitch`)** và xi-lanh hành trình dài ở khớp đùi/gối để hạ/nâng thân `7.2 tấn` khi quỳ.
   - Bus `270 V DC` → cáp siêu dẫn dọc cánh tay trên → `4` tụ điện cao áp + `6` cuộn dây đồng gia tốc điện từ dọc mỗi nòng Railgun.
   - Bơm glycol + `2` két tản nhiệt vây đồng-nhôm ở 2 sườn ngực (`[±0.62, 5.95, 0.05]`); hộp Avionics Core ở mặt sau vách ngực (`[0, 6.28, -0.92]`); cụm cảm biến EO/IR trong khung đầu.
6. **Mã màu ống & dây dẫn (`TubeGeometry`):**
   - Nhiên liệu JP-8: `#d4a017` | Thủy lực áp: `#b71c1c` | Thủy lực hồi: `#1e4e8c` | Làm mát Glycol: `#2e8b57` | Cáp siêu dẫn: `#cfd8dc`.

---

### 🛡️ LAYER 2 — Vỏ Giáp Khí Động, Vỏ Chịu Nhiệt & Tiện Ích Lên Khoang (`Armor & Thermal Shell`)

Thiết kế góc cạnh tàng hình (RAM Carbon + Satin Titanium + Gốm chịu nhiệt CMC):

1. **Đầu & Thân Trên:**
   - Mũi radome tam giác vát chúi xuống (`+0.18 rad`) + **khe visor hồng ngoại phát sáng đỏ cam (Germanium IR)**.
   - Giáp ngực composite trái/phải chừa cửa khoang giữa; **2 giáp vai nhọn Satin Titanium** vươn cao tới `Y = 8.50 m` (`±0.18 rad`) có khe hút gió tối màu ở đáy trước; giáp sườn có `5` nan chớp tản nhiệt; vỏ bọc 2 lõi turbofan lưng.
   - **2 Bậc Thang Gập Ngực (`Retractable Boarding Steps`):** Ẩn sát dưới mép ngực trước (`Y=5.75..5.95`), bung ra trước `30 cm` khi quỳ.
   - **Vây Hông Gập (`Foldable Pelvic Keel`):** Xoay gập ra sau `+55°` khi quỳ để bụng/hông hạ sát đất an toàn.
2. **Vỏ Cánh Gọn & 19 Vỏ Lông Vũ Phản Lực (CMC + Inconel):**
   - Vỏ airfoil mảnh, sắc cạnh bọc 2 thanh spar cánh (không có cửa quạt nâng dưới cánh).
   - **`10` vỏ lông vũ cánh + `9` vỏ lông vũ đuôi:** Dạng tấm thuôn hình thang vát góc bọc bằng vật liệu **gốm chịu nhiệt CMC (`#2d3138`)**, có khe hút gió trên thân và đầu xả **Inconel (`#4b382a`)**. Tùy chọn hiệu ứng **tia phản lực plasma đỏ-hồng (`#ff2a88`)** tại miệng xả khi ở chế độ bay/tăng lực.
3. **Vỏ Súng Railgun & Giáp Chân Có Đệm Quỳ:**
   - Vỏ bọc tụ điện + nòng bát giác Tungsten-Đồng + loa tản nhiệt đầu nòng.
   - Giáp đùi lục giác, giáp ống chân, bọc vuốt + đệm cao su ở 4 ngón chân.
   - **Đệm Quỳ Gối (`Knee Skid Heavy Rubber Pads`):** Gắn ở mặt trước-dưới của 2 giáp gối titanium (`0.26 × 0.22 × 0.06 m`, rãnh chống trượt), chịu trực tiếp toàn bộ tải tì gối xuống nền đất khi `boarding`.

---

### 🎯 LAYER 3 — Khoang Lái & Nội Thất (`Cockpit Interior`)

Khoang lái bọc kín không kính (quan sát qua camera 360°), đặt gọn bên trong Chest Tub (`Y: 5.75 → 6.95`):

| Thành phần | Tọa độ / Kích thước (World) | Chi tiết mô phỏng |
|---|---|---|
| **Sàn & Console Sườn** | Sàn `Y=5.75` (`0.88×0.04×1.15 m`)<br>Console `X=±0.40, Y=6.02` | Lót cách âm tối màu + 2 dải LED xanh dương (`Y=6.62`) |
| **Ghế Phi Công ACES-II** | Đáy `[0, 5.84, -0.18]`, lưng ngả **`-30°`** | Đỉnh tựa đầu `[0, 6.72, -0.62]` (cách trần `28 cm`, cách vách sau `32 cm`); đệm anti-G + dây đai 5 điểm |
| **Màn Hình Panorama 180° (MPD)** | Giữa `[0, 6.48, 0.48]` (`0.46×0.24 m`)<br>2 cánh bên `[±0.34, 6.48, 0.38]` (`±33°`) | `CanvasTexture` hiển thị đường chân trời, Mach/Alt, vòng tâm bắn, góc vector cánh/đuôi |
| **2× MFD & HUD Projector** | MFD `[±0.36, 6.22, 0.32]` (`0.22×0.16 m`)<br>HUD `[0, 6.84, 0.22]` | **MFD Trái:** ma trận công suất `10` Wing Jets + `9` Tail Jets + `2` Cores + `950 L` JP-8.<br>**MFD Phải:** radar, tụ Railgun, trạng thái khóa quỳ |
| **HOTAS, Pedal & Công Tắc Quỳ** | Sidestick `[+0.40, 6.25, 0.08]`<br>Twin Throttle `[-0.40, 6.22, 0.06]`<br>Touch Console `[0, 6.12, 0.32]`<br>Pedal `[±0.14, 5.88, 0.46]` | Bổ sung cần gạt **`BOARDING / KNEEL`** trên console phải để kích hoạt chuỗi hạ gối + bật bậc thang + mở nắp |
| **Hỗ Trợ Sự Sống (O2 & Bleed-Air)** | Bình O2 `[0.16, 5.86..6.26, -0.55..-0.68]`<br>Ống khí `X=-0.22, Y=5.79` | Bình oxy trụ sau lưng ghế + ống dẫn lên mặt nạ + ống dẫn khí mát dưới sàn |
| **Nắp Khoang Lái (Canopy Hatch)** | Bản lề `[0, 6.98, 0.88]` | Mặt ngoài giáp Ti (`L2`), mặt trong khung khóa (`L3`), bật lên **`-68°`** |

---

## 4. Bảng Vật Liệu PBR Toàn Diện (Material Palette)

> [!TIP]
> **Quy tắc cô lập vật liệu:** Mỗi lớp (`L0`, `L1`, `L2`, `L3`) sử dụng **bộ clone material riêng** để việc chỉnh `opacity` hoặc `wireframe` cho từng lớp không làm ảnh hưởng các lớp còn lại.

| Lớp | Tên vật liệu | Hex Color | Metalness | Roughness | Opacity / Emissive |
|---|---|---|---|---|---|
| **L0** | Ti-6Al-4V (Khung chính, xương lan) | `#bcc1cb` | `0.72` | `0.36` | `1.0` |
| **L0** | CrMo 4130 Steel (Hông, cột sống, gimbal U) | `#626672` | `0.85` | `0.32` | `1.0` |
| **L0** | Al 7075 (Khung đầu, thanh giằng phụ) | `#aab0bc` | `0.58` | `0.40` | `1.0` |
| **L0** | CNC Machined Joint (Vỏ khớp, fan hub) | `#8e94a0` | `0.82` | `0.24` | `1.0` |
| **L0** | Ti Monocoque Bulkhead (Vách ngực) | `#aab2c0` | `0.68` | `0.42` | `0.52` (`DoubleSide`) |
| **L1** | Tilt-Core Turbofan Casing | `#525763` | `0.78` | `0.35` | `1.0` |
| **L1** | Micro-Jet Turbine Core (19 lõi) | `#454a54` | `0.86` | `0.28` | `1.0` |
| **L1** | Inconel 2D Vector Nozzle | `#4b382a` | `0.82` | `0.46` | `1.0` |
| **L1** | Rotary Fuel Swivel Brass | `#c59b38` | `0.88` | `0.25` | `1.0` |
| **L1** | Chrome Piston Rod | `#e6eaf2` | `0.95` | `0.12` | `1.0` |
| **L1** | Hydraulic Cylinder Body | `#263238` | `0.60` | `0.38` | `1.0` |
| **L1** | Copper/EM Coils & Radiators | `#b87333` | `0.86` | `0.28` | `1.0` |
| **L1** | Kevlar Fuel Bladder (`950 L`) | `#6b6035` | `0.25` | `0.65` | `1.0` |
| **L2** | RAM Carbon Composite (Giáp thân, đùi) | `#3b4048` | `0.18` | `0.68` | `1.0` |
| **L2** | Satin Titanium (Giáp vai, nắp, vuốt, bậc thang) | `#888e96` | `0.72` | `0.44` | `1.0` |
| **L2** | Wing Carbon Skin | `#23262d` | `0.22` | `0.58` | `1.0` |
| **L2** | CMC Thermal Feather Shroud (19 vỏ phản lực) | `#2d3138` | `0.34` | `0.52` | `1.0` |
| **L2** | Tungsten-Copper Railgun Shroud | `#4a413b` | `0.78` | `0.36` | `1.0` |
| **L2** | Germanium IR Visor | `#7a1212` | `0.35` | `0.15` | Emissive `#ff2600` (`2.2`) |
| **L2** | Jet Plume / Afterburner Glow | `#ff2a88` | `0.00` | `0.10` | Emissive `#ff2a88` (`2.4`), `opacity 0.65` |
| **L2** | Knee Skid Heavy Rubber & Foot Pads | `#17191d` | `0.05` | `0.94` | `1.0` |
| **L3** | Cockpit Liner / Anti-G Foam | `#242933` / `#1d2026` | `0.15` / `0.05` | `0.78` / `0.88` | `1.0` |
| **L3** | MPD / MFD Screens | `CanvasTexture` | `0.10` | `0.20` | Emissive `#ffffff` (`0.95`) |
| **L3** | Cockpit Ambient LED | `#00d8ff` | `0.10` | `0.20` | Emissive `#00b8e6` (`1.6`) |

---

## 5. Cây Phân Cấp Rig & Ma Trận Tư Thế (Kinematics)

### 5.1 Cây Transform (Parent → Child)

```
Vulture_MkII_Root
└── BodyPivot
    ├── Hip_Group (L0 HipFrame + L1 TailFuelManifold/Tank)
    │   ├── PelvicKeelPivot [0, 4.18, 0.12]
    │   ├── TailRootPivot [0, 4.22, -0.32] (Pitch & Roll)
    │   │   └── TailFeatherPivot_0..8 (j = -4..+4, Spread Fan)
    │   ├── LegHipPivot_L/R [±0.58, 4.30, 0.00]
    │   │   └── LegKneePivot_L/R [∓0.03, -1.65, 0.52] (+ Knee Skid Pad)
    │   │       └── LegAnklePivot_L/R [∓0.05, -2.10, -0.52] (+ Foot & 4 Toes)
    │   └── WaistPitchPivot [0, 4.60, 0.00] (Forward Boarding Tilt 0°..+28°)
    │       ├── Spine_Chest_Group (L0 Spine/ChestTub + L1 Pumps/Bus/Radiators + L2 Armor/Shoulders/Steps + L3 Cockpit)
    │       │   └── CanopyHatchPivot [0, 6.98, 0.88]
    │       ├── NeckPivot [0, 7.02, 0.10] → HeadPivot [0, 0.43, 0.12]
    │       ├── CoreEnginePivot_L/R [±0.46, 6.65, -1.08] (Tilt-Pylon 0°..-75°)
    │       ├── WingShoulderPivot_L/R [±1.05, 6.80, 0.00]
    │       │   └── WingElbowPivot_L/R [±2.40, 0.35, -0.08]
    │       │       └── WingJetFeatherPivot_0..4 (Pitch ±90°, Splay ±35°)
    │       └── ArmShoulderPivot_L/R [±0.92, 6.20, 0.28]
    │           └── ArmElbowPivot_L/R [±0.42, -1.35, -0.08]
```

### 5.2 Ma trận góc xoay cho 5 Tư Thế chuẩn (Euler XYZ, đơn vị `rad`, `s = ±1`)

| Pivot | `spread` (A-Pose) | `ground` (Đứng gập cánh) | `vtol` (Bay đứng phản lực) | `cruise` (Bay ngang siêu âm) | `boarding` (Quỳ đón phi công) |
|---|---|---|---|---|---|
| **BodyPivot Pos** | `[0, 0, 0]` | `[0, 0, 0]` | `[0, 2.5, 0]` | `[0, 5.0, -4.5]` | `[0, -3.35, 0.30]` *(hoặc FK Ground Snap)* |
| **BodyPivot Rot** | `[0, 0, 0]` | `[0, 0, 0]` | `[0.15, 0, 0]` | `[1.22, 0, 0]` *(nghiêng `70°`)* | `[0, 0, 0]` |
| **WaistPitch Rot** | `[0, 0, 0]` | `[0, 0, 0]` | `[0, 0, 0]` | `[0.10, 0, 0]` | **`[+0.44, 0, 0]`** *(cúi ngực `+25°`)* |
| **PelvicKeel Rot** | `[0, 0, 0]` | `[0, 0, 0]` | `[0, 0, 0]` | `[0.25, 0, 0]` | **`[+0.96, 0, 0]`** *(gập keel `+55°`)* |
| **CanopyHatch Rot** | `[0, 0, 0]` | `[0, 0, 0]` | `[0, 0, 0]` | `[0, 0, 0]` | **`[-1.18, 0, 0]`** *(mở nắp `-68°`)* |
| **CoreEngine Rot** | `[0, 0, 0]` | `[0, 0, 0]` | `[+1.42, 0, 0]` | `[-1.22, 0, 0]` | `[0, 0, 0]` |
| **WingShoulder Rot** | `[0, 0, 0]` | `[0.25, -1.05s, -0.45s]` | `[0, -0.15s, 0.12s]` | `[-0.25, -0.35s, -0.08s]` | `[0.25, -1.05s, -0.45s]` |
| **WingElbow Rot** | `[0, 0, 0]` | `[0, 2.05s, -0.35s]` | `[0, 0.12s, -0.08s]` | `[0, 0.25s, 0]` | `[0, 2.05s, -0.35s]` |
| **10× WingJets** | `Rot.x: 0` | Xếp dọc cánh | **`Rot.x: +1.42`** *(thổi xuống)* | **`Rot.x: -1.22`**, `Rot.y: 0.10s` | Xếp dọc cánh |
| **TailRootPivot Rot** | `[+0.45, 0, 0]` | `[+0.75, 0, 0]` | `[+0.65, 0, 0]` | **`[-1.22, 0, 0]`** *(±`0.45` Pitch)* | **`[-0.35, 0, 0]`** *(hếch lên tránh đất)* |
| **9× TailFan Spread** | `±5°/lan` (`±20°`) | `±2.5°/lan` (`±10°`) | `±8°/lan` (`±32°`) | `±2.5°/lan` *(tăng tốc)* / `±11°` *(lượn)* | `±2.5°/lan` *(xếp gọn)* |
| **ArmShoulder / Elbow** | `[0,0,0]` / `[0,0,0]` | `[0.08,0,0.05s]` / `[-0.18,0,0]` | `[0.1,0,0.08s]` / `[-0.2,0,0]` | `[0.2,0,-0.08s]` / `[0.15,0,0]` | `[-0.35,0,0.12s]` / **`[-2.09,0,0]`** |
| **LegHip Rot** | `[0, 0, 0]` | `[0, 0, 0]` | `[-0.45, 0, 0.08s]` | `[-0.85, 0, 0]` | **`[-1.12, 0, 0.14s]`** *(quỳ gối trước)* |
| **LegKnee Rot** | `[0, 0, 0]` | `[0, 0, 0]` | `[0.75, 0, 0]` | `[1.25, 0, 0]` | **`[+2.68, 0, 0]`** *(gập `154°` sát đất)* |
| **LegAnkle Rot** | `[0, 0, 0]` | `[0, 0, 0]` | `[-0.30, 0, 0]` | `[-0.50, 0, 0]` | **`[-1.56, 0, 0]`** *(xếp bàn chân)* |

> [!NOTE]
> **Kiểm chứng khớp học `boarding`:** Đùi `1.73 m` + ống chân `2.16 m` khi gập góc `LegHip -1.12 rad`, `LegKnee +2.68 rad`, `LegAnkle -1.56 rad` đưa đệm gối chạm phẳng mặt đất (`Y ≈ 0.00`), hông hạ từ `4.30 m → 0.95 m`. Kết hợp gập thắt lưng `+25°` (`WaistPitch +0.44 rad`), mép cửa buồng lái hạ xuống **`~2.10 m`**; hai nòng súng Railgun hếch lên sau vai (`> 2.5 m`), đuôi 9 lan hếch lên (`> 1.3 m`) — hoàn toàn không chạm nền hay xuyên thân.

---

## 6. Thông Số Tháo Lắp, Cắt Lớp & Tương Tác Mô Phỏng

### 6.1 Bảng Vector Explode (`[dx, dy, dz]` ở độ mở `1.0`)

| Cụm thành phần | Lớp | Vector `[dx, dy, dz]` | Mô tả tách rời |
|---|---|---|---|
| Giáp ngực trái / phải | L2 | `[±0.7, +0.2, +1.3]` | Mở ngang & tiến trước |
| Giáp sườn & khe tản nhiệt | L2 | `[±1.1, 0.0, 0.0]` | Lộ két làm mát L1 |
| Giáp vai nhọn | L2 | `[±0.8, +1.4, 0.0]` | Nhấc lên lộ khớp cầu cánh |
| Nắp khoang lái & bậc thang | L2+L3 | `[0, +0.6, +1.8]` | Tách thẳng về trước |
| Ghế / MPD / HOTAS / Bình O2 | L3 | `[0, +0.1..+0.3, +1.2..+1.8]` | Trượt từ trong ngực ra trước |
| 2× Động cơ lõi lưng | L1+L2 | `[±0.5, +0.3, -1.2..-1.6]` | Rút lùi khỏi pylon lưng |
| Bồn nhiên liệu lưng & Avionics | L1 | `[0, +0.3, -1.2]` / `[0, 0, -0.9]` | Tách ra sau |
| Cụm thủy lực & Bus điện | L1 | `[0, 0, +0.8]` | Tách ra trước cột sống |
| Vỏ cánh & 10 Vỏ Jet-Feather cánh | L2 | Cánh `[±0.7..1.2, +1.0, 0]`; Feather `[±0.4, +0.4, -0.8]` | Tách bung lộ lõi micro-jet |
| 9 Vỏ & 9 Lõi Jet-Feather đuôi | L2 / L1 | Vỏ `[0, +0.2, -1.2]`; Lõi `[0, 0, -0.6]` | Tách giật cấp lộ khung quạt 9 lan |
| Đệm quỳ gối & Giáp chân | L2 | Đùi/Gối `[±0.8, 0, +0.5]`; Đệm gối `[±0.5, -0.2, +0.7]` | Tách ngang/trước |

### 6.2 Timeline Lắp Ráp (`t ∈ [0..1]`), Cross-Section & Camera Presets
- **Lắp ráp:** `0.00–0.22` (`L0` Khung xương) → `0.22–0.48` (`L1` Máy móc + 19 Micro-Jets lắp vào) → `0.48–0.72` (`L3` Nội thất khoang lái trượt vào ngực) → `0.72–0.94` (`L2` Vỏ giáp & CMC shrouds khép kín).
- **Cross-Section 3 trục (`localClippingEnabled = true`):** Ngang `Y` (`0..9 m`), Dọc `Z` (`-2.8..+2.5 m`), Đối xứng `X` (`-8..+8 m`).
- **Camera Presets:**
  - `3/4 Overview`: Pos `[13, 8.5, 16]`, Target `[0, 4.5, 0]`
  - `Rear Tail & Jets`: Pos `[-10, 6.5, -12]`, Target `[0, 4.8, -0.5]`
  - `Boarding Close-Up`: Pos `[5.5, 2.4, 5.8]`, Target `[0, 1.6, 0.8]` *(quan sát người bước từ đất vào khoang)*
  - `Cockpit Close-Up`: Pos `[1.55, 6.85, 2.05]`, Target `[0, 6.30, 0.05]`
  - `Pilot POV`: Pos `[0, 6.52, -0.25]`, Target `[0, 6.42, 0.55]`
- **Điều khiển đặc thù Mk.II cần có ở giao diện HTML:** `Tail Fan Spread (0–100%)`, `Tail Pitch (-35°..+35°)`, `Wing Jet Vector (-90°..+20°)`, `Afterburner Plumes (On/Off)`, nút **`Kneeling / Boarding`** (nội suy mượt 1.5s + FK Ground Snap).
