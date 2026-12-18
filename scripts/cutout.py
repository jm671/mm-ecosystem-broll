"""Turn a transparent-background photo into a Vox-style printed cut-out.

usage: python3 scripts/cutout.py <src.png> <name> [maxdim] [--keep-colour]

Writes public/cutouts/<name>.png  (black-and-white photo, coarse halftone,
                                   thin uneven paper border)
       public/cutouts/<name>_rim.png (a wider rough silhouette, used as a mask
                                   for the blue outline and print fringes)

Every cut-out goes through the same settings so they all match.
"""
import sys

import numpy as np
from PIL import Image
from scipy import ndimage

CELL = 7.0          # halftone cell in px (coarse, visible at 1080 wide)
ANGLE = 45.0        # screen angle
HT_MIX = 0.5        # how much of the dot screen shows over the continuous tone
CONTRAST = 1.22
BORDER = 9.0        # paper border width in px
RIM = 24.0          # blue outline silhouette width in px
PAPER = np.array([246, 243, 235]) / 255.0
INK = np.array([22, 22, 26]) / 255.0


def smooth_noise(shape, scale, seed):
    rng = np.random.default_rng(seed)
    n = ndimage.gaussian_filter(rng.standard_normal(shape), scale)
    return n / (np.abs(n).max() + 1e-9)


def main():
    src, name = sys.argv[1], sys.argv[2]
    maxdim = int(sys.argv[3]) if len(sys.argv) > 3 and sys.argv[3].isdigit() else 1500
    keep_colour = '--keep-colour' in sys.argv
    seed = abs(hash(name)) % 10_000

    im = Image.open(src).convert('RGBA')
    bbox = im.getchannel('A').point(lambda a: 255 if a > 24 else 0).getbbox()
    im = im.crop(bbox)
    s = maxdim / max(im.size)
    im = im.resize((round(im.width * s), round(im.height * s)), Image.LANCZOS)
    pad = int(RIM + 24)
    canvas = Image.new('RGBA', (im.width + pad * 2, im.height + pad * 2), (0, 0, 0, 0))
    canvas.paste(im, (pad, pad))
    arr = np.asarray(canvas).astype(np.float64) / 255.0
    rgb, a = arr[..., :3], arr[..., 3]
    h, w = a.shape

    # continuous tone, black and white, a little more contrast
    L = rgb @ np.array([0.3, 0.59, 0.11])
    L = np.clip((L - 0.5) * CONTRAST + 0.52, 0, 1)

    # amplitude-modulated dot screen
    yy, xx = np.mgrid[0:h, 0:w].astype(np.float64)
    th = np.deg2rad(ANGLE)
    u = (xx * np.cos(th) - yy * np.sin(th)) / CELL
    v = (xx * np.sin(th) + yy * np.cos(th)) / CELL
    d = np.hypot(u - np.floor(u) - 0.5, v - np.floor(v) - 0.5)
    r = np.sqrt((1 - L) / np.pi)
    ink = np.clip((r - d) * CELL + 0.5, 0, 1)
    tone = HT_MIX * (1 - ink) + (1 - HT_MIX) * L

    if keep_colour:
        photo = rgb * 0.5 + tone[..., None] * 0.5
    else:
        photo = INK + (PAPER - INK) * tone[..., None]

    # thin, uneven paper border around the cut line
    hard = a > 0.5
    dist = ndimage.distance_transform_edt(~hard)
    n1 = smooth_noise(a.shape, 26, seed)
    n2 = smooth_noise(a.shape, 3, seed + 1) * 0.35
    bw = BORDER * (1 + 0.55 * n1 + n2)
    border_a = np.clip(bw - dist + 0.5, 0, 1)
    pa = np.clip(a, 0, 1)
    out_rgb = photo * pa[..., None] + PAPER * (1 - pa[..., None])
    out_a = np.maximum(border_a, pa)
    out = np.dstack([out_rgb, out_a])
    Image.fromarray((np.clip(out, 0, 1) * 255).astype(np.uint8), 'RGBA').save(f'public/cutouts/{name}.png', optimize=True)

    # wider rough silhouette for the blue outline / misregistration
    n3 = smooth_noise(a.shape, 30, seed + 2)
    rw = RIM * (1 + 0.4 * n3) + smooth_noise(a.shape, 2.5, seed + 3) * 2.2
    rim_a = np.clip(rw - dist + 0.5, 0, 1)
    rim = np.dstack([np.ones_like(a), np.ones_like(a), np.ones_like(a), np.maximum(rim_a, hard)])
    Image.fromarray((rim * 255).astype(np.uint8), 'RGBA').save(f'public/cutouts/{name}_rim.png', optimize=True)
    print(name, canvas.size)


if __name__ == '__main__':
    main()
