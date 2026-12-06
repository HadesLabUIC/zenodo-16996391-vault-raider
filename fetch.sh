#!/usr/bin/env bash
# Re-download every file of Zenodo record 16996391 ([Artifact] Vault Raider: Stealthy UI-based Attacks Against Password Managers in Desktop Environments)
set -euo pipefail
OUT="${1:-zenodo-files}"
mkdir -p "$OUT"
curl -fL --retry 3 -o "$OUT/videos.zip" 'https://zenodo.org/api/records/16996391/files/videos.zip/content'
curl -fL --retry 3 -o "$OUT/README.md" 'https://zenodo.org/api/records/16996391/files/README.md/content'
curl -fL --retry 3 -o "$OUT/code.zip" 'https://zenodo.org/api/records/16996391/files/code.zip/content'
echo "done -> $OUT"
