"""Reproducible, runtime-only localhost archive. Never reuse the Suite distribution."""
from hashlib import sha256
from pathlib import Path
import sys
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

ROOT = Path(__file__).resolve().parents[2]
VIEWER = 'Vulture_MkII_Jet_Variant/viewers/vulture_mkii.html'
PIN = '4ee3e97e854eefbc8de4aa4104afbe208894b7319338a1deda33bdb0b803ac59'
PREFIX = 'Vulture-MkIII/'
GUIDE = """VULTURE Mk.III   /   C10      22.12.2026
Bản thử tương tác dành cho localhost. Giải nén toàn bộ trước khi mở.

1. Cài Python 3 nếu máy chưa có. Mở terminal ở thư mục chứa tệp này.
2. Chạy lệnh sau và giữ cửa sổ mở
   python -m http.server 8000 --bind 127.0.0.1
   Windows có thể dùng py thay cho python.
3. Mở trình duyệt có WebGL 2 và vào http://127.0.0.1:8000/cinematic/
   Dùng Ctrl+C để tắt máy chủ. Không mở index.html bằng nhấp đúp.

Trong Explore, bỏ chọn chi tiết để xem toàn thân. Chọn tư thế quỳ rồi thử
góc buồng lái. Nhấn Mk.III · Đo trên II, bật Người 1,75 m, thử Nhà chứa.
Trong Design, chọn nắp khoang, thử hệ số rộng 1.20 và Áp dụng.
Trong Simulate, vào Nhật ký bay, chọn bản mẫu và đổi góc máy.
Chọn Nhẹ nếu máy chậm. Lưu dự án trước khi đóng tab. Cài đặt diện mạo
chỉ áp dụng trong phiên. Phép đo, vùng chọn và GLB dùng hình học Mk.II.

Khôi phục bằng cách chọn Mk.II trong bảng diện mạo hoặc mở Suite gốc
http://127.0.0.1:8000/apps/suite/
Viewer nền
http://127.0.0.1:8000/Vulture_MkII_Jet_Variant/viewers/vulture_mkii.html

Gói này chỉ chứa tệp chạy. Phim, bộ ảnh, mã dựng và tài liệu C10 nằm
riêng trong nhánh feature/vulture-mkiii-cinematic của Virtual_vultureMan.
Mô hình và chuyển động hư cấu. Chưa nghiệm thu trên thiết bị thật.
"""

def files():
    paths = {VIEWER, 'docs/E1_NODES.csv', 'cinematic/asset.json'}
    for folder in ('apps/explorer', 'apps/flight', 'apps/mechanical', 'apps/suite', 'cinematic', 'shared'):
        base = ROOT / folder
        for mask in ('*.html', '*.css', '*.mjs', 'src/**/*.mjs'):
            for p in base.glob(mask):
                if p.is_symlink() or ROOT not in p.resolve().parents:
                    raise ValueError(p)
                if p.name not in ('offline.html', 'vulture-explorer.html'):
                    paths.add(p.relative_to(ROOT).as_posix())
    required = {'cinematic/frame.html', 'cinematic/index.html', 'cinematic/src/display.mjs',
                'apps/suite/index.html', 'apps/suite/src/ports.mjs', 'shared/rig.mjs'}
    if not required <= paths:
        raise ValueError(required - paths)
    data = {name: (ROOT / name).read_bytes().replace(b'\r\n', b'\n') for name in sorted(paths)}
    if sha256(data[VIEWER]).hexdigest() != PIN:
        raise ValueError('Viewer digest mismatch')
    data['START.txt'] = GUIDE.encode()
    data['SHA256SUMS'] = ''.join(f'{sha256(b).hexdigest()}  {n}\n' for n,b in sorted(data.items())).encode()
    return data

def build(dest):
    if dest.suffix.lower() != '.zip':
        raise ValueError('Choose a new .zip path')
    data = files()
    with ZipFile(dest, 'x') as archive:
        for name, content in sorted(data.items()):
            entry = ZipInfo(PREFIX + name, (2026,12,22,0,0,0))
            entry.create_system = 3
            entry.external_attr = 0o100644 << 16
            archive.writestr(entry, content, compress_type=ZIP_DEFLATED, compresslevel=9)
    with ZipFile(dest) as archive:
        if archive.testzip() or len(archive.namelist()) != len(data):
            raise ValueError('Invalid archive')
    print(len(data), 'files', sha256(dest.read_bytes()).hexdigest())

if __name__ == '__main__':
    build(Path(sys.argv[1]))
