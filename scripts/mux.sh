#!/bin/bash
# usage: mux.sh <video.mp4> <sound.wav> <final_name_without_ext>
set -eo pipefail
ffmpeg -loglevel error -y -i "$1" -i "$2" -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -shortest out/tmp_mux.mp4
mv out/tmp_mux.mp4 "out/$3.mp4"
cp "$2" "out/$3_sound.wav"
