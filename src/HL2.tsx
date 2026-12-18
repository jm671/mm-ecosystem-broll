// HL02 Claude is the messenger. (Nathan, Wix Headless)
// "I'm still the one running the show. Claude's more like the messenger. It's connected to both Base44 and Wix Headless,
//  so I tell it what I want, and it talks between the platforms and gets it done exactly how I asked."
import React from 'react';
import {Easing, interpolate, useCurrentFrame} from 'remotion';
import {clamp, DrawLine, HandText, PENCIL_BLUE, Piece, Stamp, STAMP_NAVY} from './shared';
import {ACCENT, BgSwap, CREAM, Cutout, decelFrom, accelInto, drift, Headline, Plate, PrintShape, rack, SceneShell, Shot, SvgLayer, Tag} from './kit';
import {Node} from './wix';

export const HL2_FRAMES = 370;
const L = 14;
const T = {
  slideIn: [0, 16] as [number, number],
  nathan: 14,
  title: 24,
  tag: 40,
  cut1: 96,
  title2: 98,
  envelope: 100,
  nodes: [143, 180],
  lines: [150, 186],
  note: 216,
  trips: [259, 286, 313] as number[],
  stamp: 331,
  slideOut: [352, 368] as [number, number],
};

const ShotA: React.FC = () => (
  <>
    <Plate depth={0} content={false} maxBlur={3}>
      <BgSwap srcs={['bg/blue_tile_grid.jpg', 'bg/blue_tile_grid.jpg']} filters={['grayscale(1) brightness(1.15)', 'grayscale(1) brightness(1.05)']} tint="#38C3DC" />
    </Plate>
    <Plate depth={0.5}>
      <PrintShape src="torn_aged_round.png" x={540} y={1220} w={1000} h={1000} start={T.nathan - 2} color={CREAM} />
    </Plate>
    <Plate depth={0.85}>
      <Cutout name="nathan" x={540} y={1250} h={900} start={T.nathan} outline={ACCENT} />
    </Plate>
    <Plate depth={1.2}>
      <Headline text="Running the show" y={380} size={120} start={T.title} />
      <Tag text="NATHAN · DESIGN + AI" x={540} y={1770} start={T.tag} />
    </Plate>
  </>
);
const camA = (f: number) => ({
  x: drift(f, 16, T.cut1, 0, 20),
  y: drift(f, 16, T.cut1, 0, -30) + accelInto(f, T.cut1, L, 100),
  s: drift(f, 16, T.cut1, 1, 1.05) + accelInto(f, T.cut1, L, 0.4),
  focus: rack(f, [[0, 0.85], [T.title, 1.2], [T.title + 24, 0.85]]),
});

// the messenger card travels between the two platforms
const Envelope: React.FC = () => {
  const f = useCurrentFrame();
  if (f < T.envelope) return null;
  let x = 540;
  let y = 1000;
  T.trips.forEach((s, i) => {
    const p = interpolate(f, [s, s + 16], [0, 1], {...clamp, easing: Easing.bezier(0.7, 0, 0.18, 1)});
    if (f >= s) {
      const from = i % 2 === 0 ? 540 : i === 1 ? 230 : 850;
      const to = i === 0 ? 230 : i === 1 ? 850 : 540;
      x = from + (to - from) * p;
      y = 1000 - Math.sin(p * Math.PI) * 140 + (to === 540 ? 0 : 140 * p * (i === 2 ? -1 : 1) * 0);
    }
  });
  const pop = interpolate(f - T.envelope, [0, 6], [1.2, 1], clamp);
  return (
    <div style={{position: 'absolute', left: x - 170, top: y - 110, width: 340, height: 220, transform: `scale(${pop}) rotate(${-3 + Math.sin(f / 9) * 2}deg)`, filter: 'drop-shadow(8px 14px 18px rgba(10,8,6,0.35))'}}>
      <div style={{position: 'absolute', inset: 0, background: '#fdfcf8', border: '3px solid #1e1e21'}} />
      <svg width={340} height={220} style={{position: 'absolute', inset: 0}}>
        <path d="M3 3 L170 120 L337 3" fill="none" stroke="#1e1e21" strokeWidth={3} />
      </svg>
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 22, textAlign: 'center', fontFamily: 'Inter', fontWeight: 700, fontSize: 34, letterSpacing: 6, color: '#1e1e21'}}>CLAUDE</div>
    </div>
  );
};
const ShotB: React.FC = () => (
  <>
    <Plate depth={0} content={false} maxBlur={3}>
      <BgSwap srcs={['bg/halftone_gradient.jpg', 'bg/gritty_white_specks.jpg']} filters={['contrast(1.05)', 'contrast(1.1)']} offset={3} />
    </Plate>
    <Plate depth={0.5}>
      <Node x={230} y={1300} w={360} h={260} label="BASE44" sub="THE APP" start={T.nodes[0]} rotate={-3} dark />
      <Node x={850} y={1300} w={380} h={260} label="WIX HEADLESS" sub="THE BACK END" start={T.nodes[1]} rotate={3} />
      <SvgLayer>
        <DrawLine d="M300 1160 C 360 1060, 420 1020, 470 1010" len={300} start={T.lines[0]} dur={10} color={PENCIL_BLUE} width={6} />
        <DrawLine d="M780 1160 C 720 1060, 660 1020, 610 1010" len={300} start={T.lines[1]} dur={10} color={PENCIL_BLUE} width={6} />
      </SvgLayer>
    </Plate>
    <Plate depth={0.85}>
      <Envelope />
      <Piece x={540} y={640} w={560} h={220} rotate={-2} start={T.note} bg="#fdfcf8" height={1}>
        <svg width={560} height={220} style={{position: 'absolute', inset: 0}}>
          <HandText text="Add bookings to the app" x={280} y={110} size={64} width={480} start={T.note + 2} dur={16} />
        </svg>
      </Piece>
      <Stamp label="DONE AS ASKED" start={T.stamp} color={STAMP_NAVY} x={540} y={1650} rotate={-5} width={720} height={200} size={84} letterSpacing={5} />
    </Plate>
    <Plate depth={1.2}>
      <Headline text="The messenger" y={340} size={140} start={T.title2} />
    </Plate>
  </>
);
const camB = (f: number) => ({
  x: drift(f, T.cut1, 350, 0, -20),
  y: drift(f, T.cut1, 350, 0, 30),
  s: 1 + decelFrom(f, T.cut1, L, 0.26) + drift(f, T.cut1 + 14, 350, 0, 0.05),
  focus: rack(f, [[0, 1.2], [T.nodes[0], 0.5], [T.note, 0.85]]),
});

export const HL2: React.FC = () => (
  <SceneShell frames={HL2_FRAMES} slideIn={T.slideIn} slideOut={T.slideOut} moves={[0, T.slideIn[1], T.cut1, T.note + 4, T.stamp + 4, ...T.slideOut]} hunts={[240]} dust="overlays/hl2_dust.mp4" leak="overlays/hl2_leak.mp4" leakOpacity={0.26} lensSplit={7} lensSoft={2.8}>
    <Shot from={0} to={T.cut1} cam={camA} cuts={[[T.cut1, 'zoom']]}>
      <ShotA />
    </Shot>
    <Shot from={T.cut1} to={HL2_FRAMES} cam={camB} cuts={[[T.cut1, 'zoom']]}>
      <ShotB />
    </Shot>
  </SceneShell>
);
