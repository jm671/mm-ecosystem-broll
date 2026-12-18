// S06 Custom app.
// "We can build you an app for that as well."
import React from 'react';
import {Easing, interpolate, useCurrentFrame} from 'remotion';
import {clamp, Phone} from './shared';
import {ACCENT, BgSwap, CREAM, drift, Headline, Plate, PrintShape, rack, SceneShell, Shot, Tag} from './kit';
import {ENQ, Slip} from './eco';

export const S6_FRAMES = 116;
const T = {
  slideIn: [0, 16] as [number, number],
  pile: [8, 12, 16, 20, 24, 28],
  snap: 44,
  rows: 50,
  title: 66,
  slideOut: [98, 114] as [number, number],
};

const STATUS: [string, string][] = [
  ['NEW', ACCENT],
  ['QUOTED', '#ffd93b'],
  ['BOOKED', '#8fe36b'],
  ['NEW', ACCENT],
  ['BOOKED', '#8fe36b'],
  ['QUOTED', '#ffd93b'],
];

const Board: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <div style={{position: 'absolute', inset: 0, padding: '80px 24px 24px', fontFamily: 'Inter'}}>
      <div style={{fontSize: 34, fontWeight: 700, color: '#141416'}}>Job board</div>
      <div style={{fontSize: 18, color: '#77777c', marginBottom: 20}}>6 enquiries today · sorted</div>
      {STATUS.map(([s, c], i) => {
        const t = f - (T.rows + i * 3);
        const op = interpolate(t, [0, 3], [0, 1], clamp);
        const dx = interpolate(t, [0, 5], [60, 0], {...clamp, easing: Easing.out(Easing.cubic)});
        return (
          <div key={i} style={{opacity: op, transform: `translateX(${dx}px)`, display: 'flex', alignItems: 'center', padding: '16px 14px', marginBottom: 10, borderRadius: 14, background: '#fff', border: '2px solid #e4e1da'}}>
            <div>
              <div style={{fontSize: 22, fontWeight: 700, color: '#1e1e21'}}>{ENQ[i][0]}</div>
              <div style={{fontSize: 16, color: '#77777c'}}>{ENQ[i][1]}</div>
            </div>
            <div style={{marginLeft: 'auto', padding: '6px 12px', borderRadius: 8, background: c, fontSize: 14, fontWeight: 700, letterSpacing: 2}}>{s}</div>
          </div>
        );
      })}
    </div>
  );
};

// the pile scatters away as the phone snaps in
const Pile: React.FC = () => {
  const f = useCurrentFrame();
  const out = interpolate(f, [T.snap - 2, T.snap + 6], [0, 1], {...clamp, easing: Easing.in(Easing.cubic)});
  const pos: [number, number, number][] = [
    [380, 820, -12],
    [700, 900, 9],
    [480, 1080, 5],
    [720, 1180, -8],
    [360, 1300, 14],
    [640, 1420, -4],
  ];
  return (
    <div style={{position: 'absolute', inset: 0, opacity: 1 - out}}>
      {pos.map(([x, y, r], i) => (
        <div key={i} style={{position: 'absolute', inset: 0, transform: `translate(${(x - 540) * out * 1.6}px, ${(y - 1100) * out * 1.6}px)`}}>
          <Slip i={i} x={x} y={y} start={T.pile[i]} rotate={r} />
        </div>
      ))}
    </div>
  );
};

const ShotA: React.FC = () => (
  <>
    <Plate depth={0} content={false} maxBlur={2}>
      <BgSwap srcs={['bg/sewing_pattern_lines.jpg', 'bg/sewing_pattern_lines.jpg']} filters={['grayscale(1) brightness(1.55) contrast(0.42)', 'grayscale(1) brightness(1.6) contrast(0.4)']} />
    </Plate>
    <Plate depth={0.5}>
      <PrintShape src="torn_white_scrap.png" x={540} y={1080} w={900} h={1100} rotate={3} start={T.snap - 2} />
    </Plate>
    <Plate depth={0.8}>
      <Pile />
      <Phone x={540} y={1100} w={440} h={860} rotate={-2} start={T.snap}>
        <Board />
      </Phone>
    </Plate>
    <Plate depth={1.1}>
      <Headline text="Sorted." y={420} size={170} start={T.title} />
      <Tag text="CUSTOM APP" x={540} y={1720} start={T.rows + 6} bg={CREAM} />
    </Plate>
  </>
);
// snap zoom on the app landing
const cam = (f: number) => ({
  x: drift(f, 16, 96, 0, 10),
  y: drift(f, 16, 96, 0, -14),
  s: drift(f, 16, 96, 1, 1.05) + interpolate(f, [T.snap, T.snap + 3, T.snap + 12], [0, 0.07, 0.02], clamp),
  focus: rack(f, [
    [0, 0.8],
    [T.title - 2, 1.1],
  ]),
});

export const Scene6: React.FC = () => (
  <SceneShell
    frames={S6_FRAMES}
    slideIn={T.slideIn}
    slideOut={T.slideOut}
    moves={[0, T.slideIn[1], T.snap + 3, ...T.slideOut]}
    hunts={[80]}
    dust="overlays/s06_dust.mp4"
    leak="overlays/s06_leak.mp4"
    leakOpacity={0.22}
    lensSplit={4}
    lensSoft={1.8}
  >
    <Shot from={0} to={S6_FRAMES} cam={cam}>
      <ShotA />
    </Shot>
  </SceneShell>
);
