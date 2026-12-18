"""Write src/cutouts.json with the pixel size of every cut-out in public/cutouts (run after cutout.py)."""
import glob
import json
import os

from PIL import Image

dims = {}
for f in sorted(glob.glob('public/cutouts/*.png')):
    name = os.path.basename(f)[:-4]
    if name.endswith('_rim'):
        continue
    dims[name] = list(Image.open(f).size)
json.dump(dims, open('src/cutouts.json', 'w'), indent=1)
print(len(dims), 'cut-outs')
