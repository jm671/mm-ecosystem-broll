// S01 Video ad leads.
// "A great video ad is one of the most effective ways to generate them. The video can't do all of the heavy lifting itself."
import React from 'react';
import {Easing, interpolate, useCurrentFrame} from 'remotion';
import {clamp, DrawLine, GRAPHITE, Phone} from './shared';
import {accelInto, ACCENT, BgSwap, CREAM, decelFrom, drift, Headline, Plate, PrintShape, rack, SceneShell, Shot, SvgLayer, Tag} from './kit';
import {AdScreen, Block, Counter, DAVE_RED, Slip} from './eco';

export const S1_FRAMES = 266;
const L = 14;
const T = {
  slideIn: [0, 16] as [number, number],
  phone: 14,
  title: 22,
  slips: [44, 58, 72, 86, 100],
  count: [46, 140] as [number, number],
  cut1: 156,
  stack: [150, 160, 170],
  heavy: 196,
  crush: [214, 228] as [number, number],
  lines: 229,
  slideOut: [248, 264] as [number, number],
};

const ShotA: React.FC = () => (
  <>
    <Plate depth={0} content={false} maxBlur={3}>
      <BgSwap srcs={['bg/halftone_gradient.jpg', 'bg/gritty_white_specks.jpg']} filters={['contrast(1.05)', 'contrast(1.1) brightness(1.02)']} />
    </Plate>
    <Plate depth={0.45}>
      <PrintShape src="torn_white_scrap.png" x={540} y={1060} w={900} h={1100} rotate={3} start={T.phone - 2} />
      <Counter x={850} y={590} start={T.count[0]} end={T.count[1]} to={12} label="LEADS" size={170} />
    </Plate>
    <Plate depth={0.8}>
      <Phone x={470} y={1060} w={420} h={820} rotate={-3} start={T.phone}>
        <AdScreen play={T.phone} />
      </Phone>
      <Headline text="Video works" y={270} size={140} start={T.title} />
    </Plate>
    <Plate depth={1.35}>
      <Slip i={0} x={760} y={900} start={T.slips[0]} rotate={6} from={[-260, 160]} />
      <Slip i={1} x={300} y={1450} start={T.slips[1]} rotate={-5} from={[180, -300]} />
      <Slip i={2} x={790} y={1330} start={T.slips[2]} rotate={4} from={[-300, -120]} />
      <Slip i={3} x={280} y={760} start={T.slips[3]} rotate={-7} from={[200, 220]} />
      <Slip i={4} x={720} y={1640} start={T.slips[4]} rotate={-3} from={[-240, -420]} />
    </Plate>
  </>
);

const camA = (f: number) => ({
  x: drift(f, 16, T.cut1, 0, -26),
  y: drift(f, 16, T.cut1, 0, 34) + accelInto(f, T.cut1, L, 120),
  s: drift(f, 16, T.cut1 - 10, 1, 1.05) + accelInto(f, T.cut1, L, 0.4),
  focus: rack(f, [
    [0, 0.8],
    [T.slips[1], 1.35],
    [118, 0.8],
  ]),
});

// ---------- B: the video can't carry everything ----------
const Stack: React.FC = () => {
  const f = useCurrentFrame();
  const e = Easing.in(Easing.cubic);
  const push = interpolate(f, T.crush, [0, 120], {...clamp, easing: e});
  const sq = interpolate(f, T.crush, [1, 0.55], {...clamp, easing: e});
  const settle = interpolate(f, [T.crush[1], T.crush[1] + 4, T.crush[1] + 10], [0, -14, 0], clamp);
  const fall = interpolate(f, [T.crush[1], T.crush[1] + 14], [0, 1], {...clamp, easing: Easing.in(Easing.quad)});
  const base = 1560;
  return (
    <>
      <div style={{position: 'absolute', inset: 0, transform: `scale(1, ${sq})`, transformOrigin: `540px ${base}px`}}>
        <Phone x={540} y={1300} w={300} h={560} rotate={0} start={T.cut1 - 2} screenBg="#111">
          <AdScreen play={T.cut1} />
        </Phone>
      </div>
      <div style={{position: 'absolute', inset: 0, transform: `translateY(${push + settle}px)`}}>
        <div style={{position: 'absolute', inset: 0, transform: `translate(${-fall * 260}px, ${fall * 220}px) rotate(${-fall * 18}deg)`, transformOrigin: '540px 880px'}}>
          <Block x={540} y={920} w={520} h={120} label="OFFER?" start={T.stack[0]} rotate={-2} />
        </div>
        <div style={{position: 'absolute', inset: 0, transform: `translate(${fall * 300}px, ${fall * 160}px) rotate(${fall * 22}deg)`, transformOrigin: '540px 760px'}}>
          <Block x={540} y={790} w={560} h={120} label="AUDIENCE?" start={T.stack[1]} rotate={2} />
        </div>
        <div style={{position: 'absolute', inset: 0, transform: `translate(${-fall * 180}px, ${fall * 120}px) rotate(${-fall * 12}deg)`, transformOrigin: '540px 640px'}}>
          <Block x={540} y={660} w={540} h={120} label="WEBSITE?" start={T.stack[2]} rotate={-1} />
        </div>
        <Headline text="Heavy lifting" y={470} size={150} start={T.heavy} color={DAVE_RED} fringe="#1e1e21" />
      </div>
      <SvgLayer>
        <DrawLine d="M300 1560 L230 1530 M290 1600 L215 1605 M305 1640 L240 1670" len={260} start={T.lines} dur={6} color={GRAPHITE} width={5} />
        <DrawLine d="M780 1560 L850 1530 M790 1600 L865 1605 M775 1640 L840 1670" len={260} start={T.lines} dur={6} color={GRAPHITE} width={5} />
      </SvgLayer>
    </>
  );
};

const ShotB: React.FC = () => (
  <>
    <Plate depth={0} content={false} maxBlur={3}>
      <BgSwap srcs={['bg/gritty_white_specks.jpg', 'bg/crumpled_lined_paper.jpg']} filters={['contrast(1.1)', 'contrast(1.05) brightness(1.05)']} offset={7} />
    </Plate>
    <Plate depth={0.5}>
      <PrintShape src="torn_tan_strip.png" x={540} y={1360} w={1000} h={620} rotate={-4} start={T.cut1 - 2} color={DAVE_RED} opacity={0.85} />
    </Plate>
    <Plate depth={0.9}>
      <Stack />
    </Plate>
    <Plate depth={1.2}>
      <Tag text="ONE VIDEO, NO BACKUP" x={540} y={1790} start={T.cut1 + 16} rotate={-2} bg={CREAM} />
    </Plate>
  </>
);

const camB = (f: number) => ({
  x: drift(f, T.cut1, 246, 0, 14),
  y: drift(f, T.cut1, 246, 0, -20) + interpolate(f, [T.crush[0], T.crush[1], T.crush[1] + 6, T.crush[1] + 16], [0, 30, -8, 0], clamp),
  s: 1 + decelFrom(f, T.cut1, L, 0.26) + drift(f, T.cut1 + 14, 246, 0, 0.06) + interpolate(f, [T.crush[0], T.crush[1], T.crush[1] + 8, T.crush[1] + 18], [0, 0.04, -0.01, 0], clamp),
  focus: rack(f, [
    [0, 0.9],
    [T.heavy - 2, 0.9],
  ]),
});

export const Scene1: React.FC = () => (
  <SceneShell
    frames={S1_FRAMES}
    slideIn={T.slideIn}
    slideOut={T.slideOut}
    moves={[0, T.slideIn[1], T.slips[0], T.cut1, T.crush[1], ...T.slideOut]}
    hunts={[126]}
    dust="overlays/s01_dust.mp4"
    leak="overlays/s01_leak.mp4"
    leakOpacity={0.26}
    lensSplit={9}
    lensSoft={3.2}
  >
    <Shot from={0} to={T.cut1} cam={camA} cuts={[[T.cut1, 'zoom']]}>
      <ShotA />
    </Shot>
    <Shot from={T.cut1} to={S1_FRAMES} cam={camB} cuts={[[T.cut1, 'zoom']]}>
      <ShotB />
    </Shot>
  </SceneShell>
);
