# CC0 UI SFX text pack

This directory stores 45 CC0 WAV files as a self-contained text-only package for connectors that cannot upload binary blobs.

- index.json preserves source metadata, authorship, license URLs, and per-file SHA-256.
- LICENSE_RECORD.md preserves the source/license audit record.
- part-*.b64 are ordered Base64 fragments of one zlib-compressed concatenation of the WAV files in index.json order.
- manifest.json records offsets, lengths, and SHA-256 values for exact reconstruction.
- restore.py uses only the Python standard library. Run python restore.py here to recreate the WAV files under restored/.

No project files, videos, or chat data are included.
