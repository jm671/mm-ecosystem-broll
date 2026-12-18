#!/bin/bash
# Rebuild every scene's overlay tracks from the committed segment lists (scripts/sNN_dust.json, sNN_leak.json).
# The baked mp4s are not in git; run this once after cloning, before rendering.
set -e
cd "$(dirname "$0")/.."
declare -A FRAMES=([s01]=356 [s02]=346 [s03]=372 [s04]=160 [s05]=170 [s06]=256 [s07]=350)
for s in s01 s02 s03 s04 s05 s06 s07; do
  for kind in dust leak; do
    python3 scripts/overlay_track.py public/overlays/${s}_${kind}.mp4 ${FRAMES[$s]} scripts/${s}_${kind}.json
  done
done
