import base64, hashlib, json, pathlib, zlib
ROOT = pathlib.Path(__file__).resolve().parent
m = json.loads((ROOT/'manifest.json').read_text(encoding='utf-8'))
data = ''.join((ROOT/p['name']).read_text(encoding='ascii').strip() for p in m['parts'])
raw = zlib.decompress(base64.b64decode(data))
assert len(raw) == m['raw_bytes']
assert hashlib.sha256(raw).hexdigest() == m['combined_sha256']
out = ROOT/'restored'
for f in m['files']:
    b = raw[f['offset']:f['offset']+f['length']]
    assert hashlib.sha256(b).hexdigest() == f['sha256']
    p = out/pathlib.PurePosixPath(f['file'])
    p.parent.mkdir(parents=True, exist_ok=True)
    p.write_bytes(b)
print('restored %d files to %s' % (len(m['files']), out))
