"""Bake a scene-length overlay track from Paul's film overlays.

usage: python3 scripts/overlay_track.py <out.mp4> <frames> <segments.json>

segments.json is a list of [src_file, src_start_frame, length, dst_start_frame, hflip]
Frames not covered by a segment are black (screen blending makes black vanish).
Output is 1080x1920, exactly 30 fps, so frame N in Remotion is frame N here.
"""
import json
import os
import shutil
import subprocess
import sys
import tempfile


def main():
    out, total, segfile = sys.argv[1], int(sys.argv[2]), sys.argv[3]
    segs = json.load(open(segfile))
    tmp = tempfile.mkdtemp()
    cache = {}
    for src, *_ in segs:
        if src in cache:
            continue
        d = os.path.join(tmp, f'src{len(cache)}')
        os.makedirs(d)
        subprocess.run(['ffmpeg', '-v', 'error', '-i', src, '-q:v', '3', f'{d}/%05d.jpg'], check=True)
        cache[src] = d
    seq = os.path.join(tmp, 'seq')
    os.makedirs(seq)
    black = os.path.join(tmp, 'black.jpg')
    subprocess.run(['ffmpeg', '-v', 'error', '-f', 'lavfi', '-i', 'color=black:s=1080x1920', '-frames:v', '1', black], check=True)
    frames = [black] * total
    flips = [False] * total
    for src, s0, n, d0, *rest in segs:
        flip = bool(rest[0]) if rest else False
        for i in range(n):
            if 0 <= d0 + i < total:
                frames[d0 + i] = os.path.join(cache[src], f'{s0 + i + 1:05d}.jpg')
                flips[d0 + i] = flip
    for i, (f, fl) in enumerate(zip(frames, flips)):
        dst = os.path.join(seq, f'{i:05d}.jpg')
        if fl:
            subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-vf', 'hflip', '-q:v', '3', dst], check=True)
        else:
            shutil.copy(f, dst)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-framerate', '30', '-i', f'{seq}/%05d.jpg', '-c:v', 'libx264', '-crf', '20',
                    '-pix_fmt', 'yuv420p', '-g', '1', out], check=True)
    shutil.rmtree(tmp)
    print('wrote', out, total, 'frames')


if __name__ == '__main__':
    main()
