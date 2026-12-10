"""Cache the pinned MIT-licensed YAM visual model for the offline artwork renderer."""
import hashlib
import json
from pathlib import Path
from urllib.request import Request, urlopen
from concurrent.futures import ThreadPoolExecutor

ROOT = Path(__file__).resolve().parent.parent
REVISION = '526cc497b73413ecd990200b926be9357c6e6b26'
SOURCE = f'https://raw.githubusercontent.com/google-deepmind/mujoco_menagerie/{REVISION}/i2rt_yam'
OUT = ROOT / 'work' / 'yam-model'
FILES = ['yam.xml', 'LICENSE', 'assets/model2.stl'] + [f'assets/model2__{n}.stl' for n in range(2, 18)]

def download(name):
    destination = OUT / name
    destination.parent.mkdir(parents=True, exist_ok=True)
    if not destination.exists():
        request = Request(f'{SOURCE}/{name}', headers={'User-Agent': 'Kinex-artwork'})
        with urlopen(request, timeout=60) as response:
            destination.write_bytes(response.read())
    return {'file': name, 'sha256': hashlib.sha256(destination.read_bytes()).hexdigest()}

if __name__ == '__main__':
    with ThreadPoolExecutor(max_workers=6) as pool:
        manifest = list(pool.map(download, FILES))
    (OUT / 'source.json').write_text(json.dumps({'source': SOURCE, 'revision': REVISION, 'files': manifest}, indent=2))
    notices = ROOT / 'public' / 'licenses'
    notices.mkdir(exist_ok=True)
    (notices / 'yam-model.txt').write_text(
        'YAM visual model used to render the Kinex ASCII artwork.\n'
        f'Source: {SOURCE}\n\n' + (OUT / 'LICENSE').read_text(), encoding='utf-8')
    print(f'Cached {len(FILES)} YAM files at {REVISION}')
