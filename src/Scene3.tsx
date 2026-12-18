// S03 Paul ads.
// "Paul's got over a decade in video and results-based advertising, so he gets the right offer in front of the right people on Meta."
import React from 'react';
import {clamp, DrawLine, Phone, PENCIL_BLUE} from './shared';
import {accelInto, ACCENT, BgSwap, CREAM, Cutout, decelFrom, drift, Headline, Plate, PrintShape, rack, SceneShell, Shot, SvgLayer, Tag} from './kit';
import {AdScreen} from './eco';
import {interpolate} from 'remotion';

export const S3_FRAMES = 264;
const L = 14;
const T = {
  slideIn: [0, 16] as [number, number],
  paul: 14,
  tag: 26,
  years: 46,
  results: 96,
  cut1: 155,
  phone: 153,
  people: [160, 164, 168, 172],
  circle: 206,
  tag2: 196,
  slideOut: [246, 262] as [number, number],
};

const ShotA: React.FC = () => (
  <>
    <Plate depth={0} content={false} maxBlur={2}>
      <BgSwap srcs={['bg/blue_tile_grid.jpg', 'bg/blue_tile_grid.jpg']} filters={['grayscale(1) brightness(1.15) contrast(1.05)', 'grayscale(1) brightness(1.05) contrast(1.1)']} tint="#38C3DC" />
    </Plate>
    <Plate depth={0.55}>
      <PrintShape src="torn_white_scrap.png" x={520} y={1200} w={1040} h={900} rotate={-3} start={T.paul - 2} color={CREAM} />
    </Plate>
    <Plate depth={0.75}>
      <Cutout name="paul" x={520} y={1260} h={820} start={T.paul} outline={ACCENT} />
      <Headline text="10+ years" y={420} size={170} start={T.years} />
    </Plate>
    <Plate depth={0.95}>
      <Tag text="PAUL · META ADS + APPS" x={540} y={1720} start={T.tag} />
      <Tag text="VIDEO" x={250} y={640} start={T.results - 30} rotate={-4} bg={CREAM} />
      <Tag text="RESULTS-BASED ADS" x={760} y={700} start={T.results} rotate={3} bg={CREAM} />
    </Plate>
  </>
);
// a flatter, telephoto feel: small parallax spread, long lens drift
const camA = (f: number) => ({
  x: drift(f, 16, T.cut1, 0, 30),
  y: drift(f, 16, T.cut1, 0, -14),
  s: drift(f, 16, T.cut1 - 12, 1, 1.04) + accelInto(f, T.cut1, L, 0.4),
  focus: rack(f, [
    [0, 0.75],
    [T.results - 4, 0.95],
  ]),
});

const ShotB: React.FC = () => (
  <>
    <Plate depth={0} content={false} maxBlur={2}>
      <BgSwap srcs={['bg/halftone_gradient.jpg', 'bg/gritty_white_specks.jpg']} filters={['contrast(1.05)', 'contrast(1.1)']} offset={6} />
    </Plate>
    <Plate depth={0.6}>
      <Phone x={540} y={600} w={340} h={640} rotate={-2} start={T.phone} screenBg="#111">
        <AdScreen offer="clear" play={T.phone} />
      </Phone>
    </Plate>
    <Plate depth={0.75}>
      <Cutout name="teen" x={170} y={1440} h={430} start={T.people[0]} rotate={-3} />
      <Cutout name="couple_a" x={520} y={1430} h={470} start={T.people[1]} rotate={1} outline={ACCENT} />
      <Cutout name="elder" x={880} y={1440} h={430} start={T.people[2]} rotate={2} />
      <SvgLayer>
        <DrawLine d="M520 1160 C 760 1160, 790 1420, 760 1600 C 700 1720, 330 1720, 290 1560 C 250 1360, 320 1180, 540 1168" len={1800} start={T.circle} dur={14} color={PENCIL_BLUE} width={9} />
        <DrawLine d="M540 930 L540 1150" len={260} start={T.circle - 10} dur={8} color={PENCIL_BLUE} width={6} />
      </SvgLayer>
    </Plate>
    <Plate depth={0.9}>
      <Tag text="RIGHT OFFER · RIGHT PEOPLE" x={540} y={1790} start={T.tag2} />
    </Plate>
  </>
);
const camB = (f: number) => ({
  x: drift(f, T.cut1, 244, 0, -20),
  y: drift(f, T.cut1, 244, 0, 24),
  s: 1 + decelFrom(f, T.cut1, L, 0.26) + drift(f, T.cut1 + 14, 244, 0, 0.05),
  focus: rack(f, [
    [0, 0.6],
    [T.circle - 6, 0.75],
  ]),
});

export const Scene3: React.FC = () => (
  <SceneShell
    frames={S3_FRAMES}
    slideIn={T.slideIn}
    slideOut={T.slideOut}
    moves={[0, T.slideIn[1], T.paul + 6, T.cut1, T.circle, ...T.slideOut]}
    hunts={[130]}
    dust="overlays/s03_dust.mp4"
    leak="overlays/s03_leak.mp4"
    leakOpacity={0.26}
    lensSplit={6}
    lensSoft={2.4}
  >
    <Shot from={0} to={T.cut1} cam={camA} cuts={[[T.cut1, 'zoom']]}>
      <ShotA />
    </Shot>
    <Shot from={T.cut1} to={S3_FRAMES} cam={camB} cuts={[[T.cut1, 'zoom']]}>
      <ShotB />
    </Shot>
  </SceneShell>
);
