# Vulture Mk.II — Flight Simulator

Nhánh `feature/flight-simulator` hướng tới trải nghiệm lái mô hình hư cấu trong không gian 3D: cất cánh, bay tự do, hạ cánh, góc nhìn, HUD và replay. Nền chung: `d2be832`. Không mô phỏng chiến đấu hay xác nhận khả năng bay của thiết kế thật.

- [Hướng dẫn các giai đoạn](docs/DEVELOPMENT_GUIDE.md)
- [Quy ước cho Codex](AGENTS.md)
- [Viewer nền](Vulture_MkII_Jet_Variant/viewers/vulture_mkii.html)
- [Seed minh họa đường bay](apps/flight/index.html) (2D chiếu từ XYZ, chưa có rig 3D)

## Chạy thử
```bash
node --test apps/flight/tests/*.test.mjs
python -m http.server 8000
```
Mở http://localhost:8000/apps/flight/ . Node.js 20+, không cần cài dependencies. Seed là chuyển động arcade định hướng vận tốc, không phải mô hình lực nâng/động cơ vật lý.
