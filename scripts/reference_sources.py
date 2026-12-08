#!/usr/bin/env python3
"""Restore optional Shotcraft reference implementations at their original paths.

python scripts/reference_sources.py              # restore from pinned Git history
python scripts/reference_sources.py --check      # verify restored sources
python scripts/reference_sources.py --output DIR # materialize in another directory

Ready components never depend on these files. Local Git history is preferred;
ZIP downloads of the same immutable commit support shallow/source-only copies.
"""
import argparse
import hashlib
import io
import json
from pathlib import Path
import subprocess
import tarfile
import urllib.request

ROOT = Path(__file__).resolve().parent.parent
MANIFEST = ROOT / "presets/shotcraft/reference-sources.json"


def digest(data):
    return hashlib.sha256(data.replace(b"\r\n", b"\n")).hexdigest()


def source_files(manifest):
    commit = manifest["commit"]
    prefixes = ["presets/shotcraft/demos", "presets/shotcraft/lib"]
    result = subprocess.run(
        ["git", "-c", "core.longpaths=true", "archive", "--format=tar", commit, *prefixes],
        cwd=ROOT, capture_output=True, check=False,
    ) if (ROOT / ".git").exists() else None
    if result is not None and result.returncode == 0:
        archive, strip_root = result.stdout, False
    else:
        url = f"https://codeload.github.com/cheeryeee/youiz/tar.gz/{commit}"
        with urllib.request.urlopen(url, timeout=60) as response:
            archive = response.read()
        strip_root = True
    files = {}
    with tarfile.open(fileobj=io.BytesIO(archive), mode="r:*") as tar:
        for member in tar:
            if not member.isfile():
                continue
            name = member.name.split("/", 1)[1] if strip_root and "/" in member.name else member.name
            if name in manifest["files"]:
                files[name] = tar.extractfile(member).read()
    if set(files) != set(manifest["files"]):
        raise ValueError("Archive does not contain the complete pinned reference set")
    for name, data in files.items():
        if digest(data) != manifest["files"][name]:
            raise ValueError(f"Archive checksum mismatch: {name}")
    return files


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true")
    parser.add_argument("--output", type=Path, default=ROOT)
    args = parser.parse_args()
    manifest = json.loads(MANIFEST.read_text(encoding="utf-8"))
    output = args.output.resolve()
    targets = {}
    for name, checksum in manifest["files"].items():
        target = (output / name).resolve()
        if not target.is_relative_to(output):
            raise ValueError(f"Path escapes output directory: {name}")
        if target.exists() and digest(target.read_bytes()) != checksum:
            raise ValueError(f"Refusing to overwrite changed reference: {target}")
        if args.check and not target.is_file():
            raise FileNotFoundError(target)
        targets[name] = target
    if not args.check:
        files = source_files(manifest)
        for name, target in targets.items():
            if not target.exists():
                target.parent.mkdir(parents=True, exist_ok=True)
                target.write_bytes(files[name])
    print(f"Verified {len(targets)} reference files at {output}")


if __name__ == "__main__":
    main()
