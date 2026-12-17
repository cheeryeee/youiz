"""Verify the browser index and its published Release assets (requires gh)."""
import json
import subprocess
from pathlib import Path
from urllib.parse import unquote

ROOT = Path(__file__).resolve().parents[1]
data = json.loads((ROOT / 'docs/resources/data.json').read_text('utf8'))
audit = json.loads((ROOT / 'docs/resources/audit.json').read_text('utf8'))
items = [x for k in ['components', 'music', 'sfx', 'transitions', 'references'] for x in data[k]]
assert len({x['id'] for x in items}) == len(items), 'Duplicate resource IDs'
assert not any('ChapterTitle' in x['id'] for x in items), 'Retired component returned'
assert all(len(data[k]) == audit['counts'][k] > 0 for k in audit['counts'])
consistent = sum(x['consistent'] for x in data['music'])
assert consistent == audit['consistentKeyTracks']
assert all(not x['url'] for x in data['references']), 'Private reference media was exposed'
for x in data['components']:
    for field in ['url', 'poster']:
        if x.get(field):
            p = (ROOT / 'docs/resources' / x[field]).resolve()
            assert p.is_relative_to(ROOT / 'docs'), p
            assert p.is_file(), p
for x in data['music']:
    assert len(x['windows']) == 3
    assert all(0 <= w[0] < x['duration'] for w in x['windows'])

releases = json.loads(subprocess.check_output([
    'gh', 'api', 'repos/cheeryeee/youiz-materials/releases?per_page=50'], text=True, encoding='utf8'))
assets = {a['browser_download_url']: (r, a) for r in releases for a in r['assets']}
media = data['music'] + data['sfx'] + data['transitions']
checked = 0
for x in media:
    assert x['url'] in assets, 'Missing release asset: ' + x['id']
    release, asset = assets[x['url']]
    assert not release['draft'], 'Draft release exposed: ' + x['id']
    assert asset['size'] == x['bytes'], 'Size mismatch: ' + x['id']
    if asset.get('digest'):
        assert asset['digest'] == 'sha256:' + x['sha256'], 'SHA256 mismatch: ' + x['id']
    checked += 1
assert data['transitionCompilation'] in assets
print(json.dumps({'valid': True, 'counts': audit['counts'],
                  'releaseAssetsChecked': checked + 1, 'consistentKeyTracks': consistent,
                  'referenceReleaseIsDraft': next((r['draft'] for r in releases
                                                  if r['tag_name'] == 'music-reference-2026-12-17'), None)}, indent=2))
