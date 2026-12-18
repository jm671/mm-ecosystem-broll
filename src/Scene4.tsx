// S04 Nathan design.
// "Nathan's our design and AI guy. He makes sure the website picks up the story where the video left off."
import React from 'react';
import {Easing, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {clamp, DrawLine, PENCIL_BLUE, Phone, Piece} from './shared';
import {accelInto, ACCENT, BgSwap, CREAM, Cutout, decelFrom, drift, Headline, Plate, PrintShape, rack, SceneShell, Shot, SvgLayer, Tag} from './kit';
import {AdScreen, NewSite} from './eco';

export const S4_FRAMES = 206;
const L = 14;
const T = {
  slideIn: [0, 16] as [number, number],
  nathan: 14,
  tag: 24,
  title: 34,
  cut1: 74,
  phone: 72,
  site: 76,
  fly: [100, 124] as [number, number],
  tag2: 140,
  slideOut: [188, 204] as [number, number],
};

const ShotA: React.FC = () => (
  <>
    <Plate depth={0} content={false} maxBlur={4}>
      <BgSwap srcs={['bg/blue_chalkboard.jpg', 'bg/blue_tile_grid.jpg']} filters={['grayscale(1) brightness(1.2)', 'grayscale(1) brightness(1.1)']} tint="#38C3DC" />
    </Plate>
    <Plate depth={0.4}>
      <PrintShape src="torn_aged_round.png" x={560} y={1220} w={980} h={980} start={T.nathan - 2} color={CREAM} />
    </Plate>
    <Plate depth={0.9}>
      <Cutout name="nathan" x={560} y={1250} h={900} start={T.nathan} outline={ACCENT} />
    </Plate>
    <Plate depth={1.4}>
      <Headline text="Design + AI" y={400} size={160} start={T.title} />
      <Tag text="NATHAN · DESIGN + AI" x={540} y={1760} start={T.tag} />
    </Plate>
  </>
);
// wide-lens feel: big parallax spread, strong push
const camA = (f: number) => ({
  x: drift(f, 16, T.cut1, 0, -40) + accelInto(f, T.cut1, L, -900),
  y: drift(f, 16, T.cut1, 0, 40),
  s: drift(f, 16, T.cut1, 1, 1.07),
  focus: rack(f, [
    [0, 0.9],
    [T.title - 4, 1.4],
    [T.title + 16, 0.9],
  ]),
});

// the last frame of the ad flies off the phone and becomes the site's hero
const Flyer: React.FC = () => {
  const f = useCurrentFrame();
  if (f < T.fly[0]) return null;
  const p = interpolate(f, T.fly, [0, 1], {...clamp, easing: Easing.bezier(0.7, 0, 0.18, 1)});
  const x = interpolate(p, [0, 1], [240, 650]);
  const y = interpolate(p, [0, 1], [760, 690]) - Math.sin(p * Math.PI) * 200;
  const w = interpolate(p, [0, 1], [280, 560]);
  const h = w * 0.64;
  const r = interpolate(p, [0, 0.5, 1], [-4, 8, 0]);
  return (
    <div style={{position: 'absolute', left: x - w / 2, top: y - h / 2, width: w, height: h, transform: `rotate(${r}deg)`, filter: `drop-shadow(${8 + Math.sin(p * Math.PI) * 20}px ${12 + Math.sin(p * Math.PI) * 30}px 20px rgba(10,8,6,0.35))`, background: '#fff', padding: 8}}>
      <Img src={staticFile('img/backyard.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
    </div>
  );
};
const ShotB: React.FC = () => {
  const f = useCurrentFrame();
  const landed = f >= T.fly[1];
  return (
    <>
      <Plate depth={0} content={false} maxBlur={4}>
        <BgSwap srcs={['bg/halftone_gradient.jpg', 'bg/gritty_white_specks.jpg']} filters={['contrast(1.05)', 'contrast(1.1)']} offset={2} />
      </Plate>
      <Plate depth={0.45}>
        <Phone x={240} y={820} w={300} h={560} rotate={-4} start={T.phone} screenBg="#111">
          <AdScreen play={T.phone - 100} />
        </Phone>
      </Plate>
      <Plate depth={0.8}>
        <Piece x={650} y={960} w={600} h={1000} rotate={2} start={T.site} bg="#fbfaf6" height={1}>
          <div style={{position: 'absolute', left: 0, top: 0, width: 760, height: 1260, transform: 'scale(0.79)', transformOrigin: '0 0'}}>
            <NewSite hero={landed ? <Img src={staticFile('img/backyard.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover'}} /> : <div style={{position: 'absolute', inset: 0, border: '4px dashed #aaa', borderRadius: 18}} />} />
          </div>
        </Piece>
        <SvgLayer>
          <DrawLine d="M300 560 C 380 380, 560 380, 640 520" len={500} start={T.fly[0] - 6} dur={10} color={PENCIL_BLUE} width={5} />
        </SvgLayer>
      </Plate>
      <Plate depth={1.45}>
        <Flyer />
        <Tag text="SAME STORY, NEXT CHAPTER" x={540} y={1700} start={T.tag2} />
      </Plate>
    </>
  );
};
const camB = (f: number) => ({
  x: decelFrom(f, T.cut1, L, -900) + drift(f, T.cut1 + 14, 186, 0, 60),
  y: drift(f, T.cut1, 186, 0, -40),
  s: drift(f, T.cut1, 186, 1, 1.08),
  focus: rack(f, [
    [0, 0.45],
    [T.fly[0], 1.45],
    [T.fly[1] + 2, 0.8],
  ]),
});

export const Scene4: React.FC = () => (
  <SceneShell
    frames={S4_FRAMES}
    slideIn={T.slideIn}
    slideOut={T.slideOut}
    moves={[0, T.slideIn[1], T.nathan + 6, T.cut1, T.fly[1], ...T.slideOut]}
    hunts={[160]}
    dust="overlays/s04_dust.mp4"
    leak="overlays/s04_leak.mp4"
    leakOpacity={0.26}
    lensSplit={10}
    lensSoft={5}
  >
    <Shot from={0} to={T.cut1} cam={camA} cuts={[[T.cut1, 'x']]}>
      <ShotA />
    </Shot>
    <Shot from={T.cut1} to={S4_FRAMES} cam={camB} cuts={[[T.cut1, 'x']]}>
      <ShotB />
    </Shot>
  </SceneShell>
);
