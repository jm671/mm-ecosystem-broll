#!/bin/bash
# usage: still.sh <compId> <prefix> frame...
comp=$1; pre=$2; shift 2
for fr in "$@"; do npx remotion still src/index.ts $comp stills/${pre}_$fr.jpg --frame=$fr --browser-executable=/usr/bin/google-chrome --image-format=jpeg --log=error 2>&1 | grep -vi webpack | grep -v "^$" | tail -3; done
python3 - "$pre" "$@" <<'PY'
import sys
from PIL import Image
pre=sys.argv[1]; fr=sys.argv[2:]
ims=[Image.open(f'stills/{pre}_{f}.jpg').resize((360,640)) for f in fr]
s=Image.new('RGB',(360*len(ims),640))
for i,im in enumerate(ims): s.paste(im,(i*360,0))
s.save(f'stills/{pre}_contact.jpg',quality=88)
PY
