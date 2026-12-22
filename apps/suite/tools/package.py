"""Build the Suite localhost archive from a checkout. No network or third-party packages."""
import argparse
from hashlib import sha256
from pathlib import Path
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED

ROOT = Path(__file__).resolve().parents[3]
BASE = Path('Vulture_MkII_Jet_Variant')
VIEWER = BASE / 'viewers/vulture_mkii.html'
DIGEST = '4ee3e97e854eefbc8de4aa4104afbe208894b7319338a1deda33bdb0b803ac59'


def build(output):
    if output.suffix.lower() != '.zip':
        raise ValueError('Choose a new .zip file')
    paths = {ROOT / name for name in ('README.md', 'AGENTS.md', VIEWER)}
    for folder in ('apps', 'docs', 'shared', BASE):
        for path in (ROOT / folder).rglob('*'):
            if path.is_symlink():
                raise ValueError(f'Unexpected symlink {path}')
            if path.suffix in {'.md', '.mjs', '.html', '.css', '.csv', '.cjs', '.py'} and path.is_file():
                if not set(path.parts).intersection({'node_modules', '__pycache__'}):
                    paths.add(path)
    for name in ['apps/suite/index.html', 'apps/flight/offline.html', 'apps/explorer/vulture-explorer.html',
                 'apps/mechanical/tools/package.py', 'shared/parts.mjs', 'docs/E1_NODES.csv']:
        if ROOT / name not in paths:
            raise FileNotFoundError(name)
    if sha256((ROOT / VIEWER).read_bytes().replace(b'\r\n', b'\n')).hexdigest() != DIGEST:
        raise ValueError('Viewer SHA-256 mismatch')
    with ZipFile(output, 'x') as archive:
        for path in sorted(paths):
            if path.is_symlink() or ROOT not in path.resolve().parents:
                raise ValueError(f'Unexpected source {path}')
            entry = ZipInfo('Vulture-Suite/' + path.relative_to(ROOT).as_posix())
            entry.create_system = 3
            entry.external_attr = 0o100644 << 16
            archive.writestr(entry, path.read_bytes().replace(b'\r\n', b'\n'),
                             compress_type=ZIP_DEFLATED, compresslevel=9)
    with ZipFile(output) as archive:
        if archive.testzip() is not None:
            raise ValueError('Corrupt archive')
    print(sha256(output.read_bytes()).hexdigest(), output, len(paths), 'files')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('output', type=Path, nargs='?', default=Path('Vulture-Suite.zip'))
    build(parser.parse_args().output)
