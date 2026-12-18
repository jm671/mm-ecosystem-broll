"""Make a scene's overlay tracks: a constant dust layer from clean frames only, one deliberate
sprocket flash, and short warm leaks on each cut.

usage: python3 scripts/make_tracks.py <tag> <frames> [--flash F] [--cuts c1,c2,...]
writes scripts/<tag>_dust.json, scripts/<tag>_leak.json,
       public/overlays/<tag>_dust.mp4, public/overlays/<tag>_leak.mp4
"""
import argparse
import json
import subprocess

DUST = 'public/overlays/dust_scratch_burn_vertical.mp4'
LEAK = 'public/overlays/film_burn_light_leak_vertical.mp4'
# warm leak pieces that peak a few frames in (src start, length, offset of the peak)
LEAKS = [(16, 9, 4), (133, 6, 2), (64, 8, 3), (179, 8, 3)]


def luma(path):
    out = subprocess.run(
        ['ffmpeg', '-v', 'error', '-i', path, '-vf', 'scale=54:96,signalstats,metadata=print:key=lavfi.signalstats.YAVG:file=-', '-f', 'null', '-'],
        capture_output=True, text=True, check=True,
    ).stdout
    return [float(l.split('=')[1]) for l in out.splitlines() if 'YAVG' in l]


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('tag')
    ap.add_argument('frames', type=int)
    ap.add_argument('--flash', type=int, default=None)
    ap.add_argument('--cuts', default='')
    a = ap.parse_args()
    cuts = [int(c) for c in a.cuts.split(',') if c]

    y = luma(DUST)
    runs, s = [], None
    for i, v in enumerate(y + [999]):
        if v <= 26 and s is None:
            s = i
        if v > 26 and s is not None:
            if i - s >= 8:
                runs.append((s + 1, i - s - 2))
            s = None
    segs, d, k, flip = [], 0, 0, 0
    fl = a.flash - 2 if a.flash is not None else None
    while d < a.frames:
        if fl is not None and d == fl:
            segs.append([DUST, 13, 5, d])
            d += 5
            continue
        s0, n = runs[k % len(runs)]
        if k and k % len(runs) == 0:
            flip ^= 1
        lim = (fl - d) if (fl is not None and d < fl) else 10**6
        n = min(n, a.frames - d, lim)
        segs.append([DUST, s0, n, d, flip])
        d += n
        k += 1
    json.dump(segs, open(f'scripts/{a.tag}_dust.json', 'w'))

    leaks = []
    for i, c in enumerate(cuts):
        s0, n, peak = LEAKS[i % len(LEAKS)]
        leaks.append([LEAK, s0, n, c - peak])
    json.dump(leaks, open(f'scripts/{a.tag}_leak.json', 'w'))

    for kind in ('dust', 'leak'):
        subprocess.run(['python3', 'scripts/overlay_track.py', f'public/overlays/{a.tag}_{kind}.mp4', str(a.frames), f'scripts/{a.tag}_{kind}.json'], check=True)


if __name__ == '__main__':
    main()
