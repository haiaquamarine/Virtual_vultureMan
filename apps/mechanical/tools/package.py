"""Build the localhost Studio distribution with Python 3, without npm or git."""
from hashlib import sha256
from pathlib import Path
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED
import argparse

ROOT = Path(__file__).resolve().parents[3]
APP = ROOT / 'apps/mechanical'
VIEWER = ROOT / 'Vulture_MkII_Jet_Variant/viewers/vulture_mkii.html'


def build(output):
    digest = sha256(VIEWER.read_bytes().replace(b'\r\n', b'\n')).hexdigest()
    if f"sha256='{digest}'" not in (APP / 'src/viewer-hooks.mjs').read_text('utf-8'):
        raise ValueError('Viewer differs from the reviewed snapshot')
    files = [ROOT / 'README.md', ROOT / 'AGENTS.md', VIEWER, APP / 'tools/package.py']
    for pattern in ['docs/*.md', 'Vulture_MkII_Jet_Variant/*.md', 'apps/mechanical/*.html',
                    'apps/mechanical/*.css', 'apps/mechanical/src/*.mjs', 'apps/mechanical/tools/*.mjs',
                    'apps/mechanical/tools/*.cjs', 'apps/mechanical/tests/*.test.mjs']:
        files.extend(ROOT.glob(pattern))
    if output.suffix.lower() != '.zip':
        raise ValueError('Expected a new .zip file')
    # Fixed timestamps and ordering. Refuse to overwrite an existing file.
    with ZipFile(output, 'x') as archive:
        for path in sorted(files):
            if path.is_symlink() or ROOT not in path.resolve().parents:
                raise ValueError(f'Unexpected source path {path}')
            entry = ZipInfo('Mechanical-Design-Studio/' + path.relative_to(ROOT).as_posix())
            entry.create_system = 3
            entry.external_attr = 0o100644 << 16
            archive.writestr(entry, path.read_bytes(), compress_type=ZIP_DEFLATED, compresslevel=9)
    with ZipFile(output) as archive:
        if archive.testzip() is not None:
            raise ValueError('Archive verification failed')
    print(sha256(output.read_bytes()).hexdigest(), output, len(files), 'files')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('output', type=Path, nargs='?', default=Path('Mechanical-Design-Studio-M6.zip'))
    build(parser.parse_args().output)
