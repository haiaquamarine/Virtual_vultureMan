# 🤖 Hướng Dẫn Dành Cho AI: Chuyển Đặc Tả Vulture Thành Mô Phỏng 3D HTML (Three.js)

> **Mục đích file này:** Cung cấp kiến trúc lập trình, quy tắc toán học 3D, mẫu code chuẩn và các bẫy cần tránh để bất kỳ AI nào khi đọc **1 bản đặc tả kỹ thuật** ([VULTURE_3D_SPEC_FOR_AI.md](../Vulture_V1_Standard/VULTURE_3D_SPEC_FOR_AI.md) **hoặc** [VULTURE_3D_SPEC_JET_VARIANT.md](VULTURE_3D_SPEC_JET_VARIANT.md)) đều có thể sinh ra bộ mô phỏng 3D HTML chính xác, chạy mượt trực tiếp trên trình duyệt mà không gặp lỗi CORS, lệch trục xoay hay xuyên hình học.

---

## 1. Kiến Trúc File & Khả Năng Chạy Trực Tiếp (`file://` vs `http://`)

Người dùng thường mở file `.html` bằng cách **double-click trực tiếp trên Windows (`file:///...`)** hoặc qua server cục bộ (`http://127.0.0.1:...`).

| Cách tổ chức | Khi mở `file://` | Khi dùng khi tạo bộ 5 viewer | Khuyến nghị |
|---|---|---|---|
| `<script type="module">` import local `./file.js` | ❌ **Lỗi CORS** trên Chrome/Edge | Sạch | **TRÁNH DÙNG** |
| Single HTML tự chứa toàn bộ (inline `<script type="module">` import Three.js từ CDN) | ✅ **Chạy tốt** | Phải copy lại hàm dựng nếu tạo 5 file | Dùng khi chỉ tạo **1 file standalone** |
| **Classic `<script src="vulture_builders.js">` (IIFE) + `<script type="module">` truyền `THREE` vào** | ✅ **Chạy tốt 100%** | ✅ **1 nguồn tọa độ chung cho cả L0, L1, L2, L3 & Master** | **KHUYẾN NGHỊ TỐI ĐA** |

### Cấu trúc thư mục chuẩn khi dựng bộ mô phỏng đầy đủ:
```text
viewers/
├── vulture_builders.js        # IIFE: window.VultureBuilders.buildVultureRig(THREE)
├── vulture_viewer_app.js      # IIFE: Scene, Studio Lights, Raycaster, 2-Point Measure
├── vulture_L0_skeleton.html   # Layer 0 — Khung xương trần
├── vulture_L1_mechanical.html # Layer 1 — L0 + Máy móc (chưa lắp vỏ)
├── vulture_L2_armor.html      # Layer 2 — L0 + L1 + Vỏ giáp ngoài
├── vulture_L3_cockpit.html    # Layer 3 — Cận cảnh nội thất buồng lái
└── vulture_master.html        # Master — Gộp L0–L3 + Explode + Cross-Section + Poses
```

---

## 2. Quy Tắc Toán Học 3D & Tránh Lỗi Hình Học Thường Gặp

### 2.1 Căn hướng ống/trụ giữa 2 điểm bất kỳ (`alignToDir`)
Không bao giờ tự tính góc Euler bằng tay cho thanh nối `p1 → p2`. Dùng `quaternion.setFromUnitVectors`:
```js
function alignToDir(mesh, dir) {
  const up = new THREE.Vector3(0, 1, 0);
  const dn = dir.clone().normalize();
  if (dn.lengthSq() < 1e-8) return;
  if (Math.abs(dn.dot(up)) > 0.9999) {
    if (dn.y < 0) mesh.rotation.x = Math.PI;
  } else {
    mesh.quaternion.setFromUnitVectors(up, dn);
  }
}
```

### 2.2 Bẫy `ExtrudeGeometry.center()` & Thứ tự Euler (`'XYZ'` vs `'ZYX'`)
1. Khi tạo tấm giáp vát bằng `THREE.ExtrudeGeometry` (vẽ trên mặt `XY`, đùn theo `+Z`) rồi gọi `geo.center()`:
   - Tâm xoay chuyển về giữa bounding box chứ không còn ở gốc `(0, 0)` của `Shape`!
   - Vì vậy khi đặt tấm nghiêng theo vách sườn (`rotation.y = Math.PI/2`), Three.js dùng mặc định `rotation.order = 'XYZ'` sẽ xoay trục `X` **trước** khi xoay `Y` `90°`. Hãy đặt `mesh.rotation.order = 'ZYX'` và xoay `rotation.z` để nghiêng vách sườn vào trong/ra ngoài một cách trực quan!
2. Với **Nắp Khoang Lái (`CanopyHatchPivot`)**:
   - Đặt pivot tại mép bản lề trên `[0, 6.98, 0.88]`, gắn tấm nắp treo xuống `-Y`.
   - Áp quy tắc bàn tay phải quanh `+X`: xoay góc **âm (`-1.18 rad`)** sẽ hất mép dưới nắp **lên trên và ra trước (`+Z, +Y`)**.

### 2.3 Cô lập vật liệu theo từng Lớp (`Material Isolation`)
Nếu 2 lớp dùng chung 1 `MeshStandardMaterial` (ví dụ `Al 7075` ở L0 và L1), khi kéo thanh **Opacity L0 xuống 20%** thì các chi tiết nhôm ở L1 cũng mờ theo. Giải pháp bắt buộc:
```js
const layerMaterialMaps = { L0: new Map(), L1: new Map(), L2: new Map(), L3: new Map() };
function getLayerMaterial(baseMat, layer) {
  const map = layerMaterialMaps[layer];
  if (!map.has(baseMat)) {
    const cloned = baseMat.clone();
    cloned.userData = { ...baseMat.userData }; // giữ baseOpacity & baseTransparent!
    map.set(baseMat, cloned);
  }
  return map.get(baseMat);
}
```
> **Lưu ý quan trọng:** Khi khôi phục `opacity = 1.0`, phải gán lại `m.opacity = m.userData.baseOpacity` và `m.transparent = m.userData.baseTransparent`, **không gán cứng `1.0` và `false`**, vì vách ngực `chestWall` có độ mờ gốc là `0.52`.

### 2.4 Căn chạm đất tự động (`FK Ground Snap`) khi chuyển Pose
Khi chuyển mượt (`lerp`) giữa tư thế đứng (`spread`) và quỳ (`boarding`), không dùng số `BodyPivot.position.y` cố định trong suốt quá trình nội suy vì đầu gối có thể đâm xuyên xuống `Y < 0` ở giữa chừng animation. Thay vào đó:
1. Cập nhật các góc xoay khớp theo tiến độ `t ∈ [0..1]`.
2. Gọi `rig.root.updateMatrixWorld(true)`.
3. Lấy giá trị `minY` trong world space của các điểm chạm đất (`LegAnkle/Toes` và `KneeSkidPad`), rồi dịch `bodyPivot.position.y -= minY` (với tư thế mặt đất/quỳ) để chân hoặc đệm gối luôn chạm đúng `Y = 0.000`.

---

## 3. Hướng Dẫn Dựng Các Hệ Thống Tương Tác Chuẩn

### 3.1 Màn hình Buồng Lái (`CanvasTexture` 2D động)
Tạo `document.createElement('canvas')` kích thước `512 × 256`, vẽ lưới radar, đường chân trời nhân tạo, thanh lực đẩy `19` động cơ (với bản Mk.II) hoặc `2` turbofan (với bản V1), gán cùng **1 instance `CanvasTexture`** (có `tex.colorSpace = THREE.SRGBColorSpace`) cho cả `map` và `emissiveMap` với `emissive: 0xffffff`.

### 3.2 Hệ thống Explode View & Assembly Playback
- Khi dựng từng cụm mesh, gọi helper `tag(obj, layer, label, [dx, dy, dz])` để lưu `{ obj, basePos: obj.position.clone(), vec: new THREE.Vector3(dx, dy, dz) }`.
- Hàm `setExplode(amount)` chỉ việc tính `obj.position.copy(basePos).addScaledVector(vec, amount)`.
- **Assembly Playback:** Lặp theo chu kỳ `t ∈ [0..1]`: lần lượt bật `L0` → `L1` (giảm Explode `80% → 0%`) → `L3` (giảm Explode `80% → 0%`) → `L2` (giảm Explode `90% → 0%`).

### 3.3 Cross-Section (Mặt phẳng cắt 3 trục)
- Bật `renderer.localClippingEnabled = true`.
- Khởi tạo `const clipPlane = new THREE.Plane(new THREE.Vector3(0, -1, 0), 5);`.
- Khi người dùng chọn trục (`Y`, `Z`, `X`) và kéo slider, cập nhật `clipPlane.normal` + `clipPlane.constant`, rồi gán `mat.clippingPlanes = [clipPlane]; mat.clipShadows = true;` cho toàn bộ material trong `layerMaterialMaps`.

### 3.4 Raycaster Inspect & Đo Khoảng Cách 2 Điểm
- Khi gọi `raycaster.intersectObjects(rig.root.children, true)`, **bắt buộc lọc bỏ mesh có tổ tiên bị ẩn**:
```js
function isObjVisible(obj) {
  for (let cur = obj; cur; cur = cur.parent) {
    if (!cur.visible) return false;
  }
  return true;
}
```
- **Công cụ đo:** Lưu 2 điểm `THREE.Vector3` khi click (`P1`, `P2`), vẽ 2 sphere marker + `THREE.Line` màu cyan `#4dd0e1`, hiển thị khoảng cách `P1.distanceTo(P2)` và `ΔX, ΔY, ΔZ`.

---

## 4. Bộ Prompt Mẫu Để Giao Việc Cho AI

Bạn có thể copy nguyên văn một trong các prompt dưới đây và gửi kèm file đặc tả tương ứng:

### Prompt 1 — Dựng bộ mô phỏng đầy đủ 4 lớp + Master từ 1 bản đặc tả
> *"Hãy đọc kỹ file đặc tả `[VULTURE_3D_SPEC_FOR_AI.md hoặc VULTURE_3D_SPEC_JET_VARIANT.md]` và file hướng dẫn `AI_HTML_SIMULATION_GUIDE.md`. Hãy tạo bộ viewer Three.js chạy trực tiếp trên trình duyệt (`file://` và `http://`) gồm: `vulture_builders.js` (dựng chính xác đủ 4 lớp L0–L3 theo đúng tọa độ khớp ở Mục 2, vật liệu cô lập ở Mục 4, cây Rig & tư thế ở Mục 5), `vulture_viewer_app.js`, 4 trang xem riêng từng lớp (`L0..L3`) và trang `vulture_master.html` có Layer Stack, Opacity từng lớp, Explode View, Assembly Playback, Cross-Section 3 trục, Pose selector, đo 2 điểm và hover inspect."*

### Prompt 2 — Dựng riêng 1 file HTML duy nhất cho bản Mk.II (tập trung thử nghiệm đuôi 9 lan, 10 phản lực cánh & quỳ lên buồng lái)
> *"Dựa hoàn toàn vào `VULTURE_3D_SPEC_JET_VARIANT.md` và `AI_HTML_SIMULATION_GUIDE.md`, hãy viết 1 file HTML Three.js standalone duy nhất hiển thị Vulture Mk.II. Ngoài các nút bật/tắt L0–L3 và Opacity, hãy làm thật mượt các thanh kéo/nút sau: (1) nút `Kneeling / Boarding` nội suy mượt 1.5s hạ khớp gối chạm đất (`FK Ground Snap`) + cúi thắt lưng `+25°` + mở bậc thang ngực + bật nắp buồng lái `-68°`; (2) `Tail Fan Spread` xòe/xếp 9 lan đuôi; (3) `Tail Pitch` điều hướng đuôi lên/xuống; (4) `Wing Jet Vector` xoay 10 động cơ lông vũ cánh từ hướng sau sang chúc xuống `VTOL`; (5) bật/tắt tia lửa phản lực Afterburner."*

### Prompt 3 — Chuyển sang Blender Python (`bpy`) hoặc glTF export
> *"Dựa vào bảng tọa độ khớp Mục 2, cấu trúc L0–L3 Mục 3 và bảng vật liệu PBR Mục 4 trong `[file đặc tả]`, hãy viết script Python cho Blender (`bpy`) tạo các Collection `L0_Skeleton`, `L1_Mechanical`, `L2_Armor`, `L3_Cockpit` gắn vào một `Armature` khớp hoàn toàn với cây Rig ở Mục 5 và thiết lập sẵn Pose Library."*

---

## 5. Checklist Kiểm Tra Sau Khi AI Sinh Code

- [ ] **Không lỗi CORS khi mở `file://`:** Script nội bộ nạp qua `<script src="...">` cổ điển hoặc viết gộp inline, Three.js nạp từ CDN importmap.
- [ ] **Console = 0 errors:** Không có lỗi thiếu hàm, `undefined` mesh hay texture error.
- [ ] **Chạm đất chính xác:** Ở `spread` / `ground`, 4 ngón chân ở `Y = 0.000`; ở `boarding` (Mk.II), đệm gối chạm `Y = 0.000`, vây hông & súng & đuôi không đâm xuyên đất.
- [ ] **Khoang lái vừa khít:** Khi ẩn L2 hoặc mở nắp `Canopy`, ghế ngả 30°, màn hình 180°, HOTAS và bình O2 nằm gọn bên trong `Chest Tub` L0.
- [ ] **Độc lập từng lớp:** Kéo Opacity L0 xuống 20% không làm L1 hay L2 bị mờ theo; ẩn L2 vẫn raycast chính xác vào chi tiết L1/L3 bên trong.
