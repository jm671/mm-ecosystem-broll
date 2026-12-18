#!/bin/bash
# usage: render.sh <compId> <outname>
# Fails (non-zero) only if Remotion itself fails; then prints the end of its log.
set -e
log=/tmp/render_$2.log
if ! npx remotion render src/index.ts $1 out/tmp_$2.mp4 --browser-executable=/usr/bin/google-chrome --codec=h264 --crf=18 --concurrency=1 --log=error > "$log" 2>&1; then
  grep -vi webpack "$log" | tail -20
  exit 1
fi
mv out/tmp_$2.mp4 out/$2.mp4
echo "rendered $2"
