// S02 Goes nowhere.
// "If the ad's reaching the wrong people, the offer's confusing, or your website looks like it's from 2009,
//  you've just paid for a really nice video that goes nowhere."
import React from 'react';
import {Easing, interpolate, useCurrentFrame} from 'remotion';
import {clamp, DrawLine, GRAPHITE, HandText, Phone, Piece, Stamp} from './shared';
import {accelInto, BgSwap, CREAM, Cutout, decelFrom, drift, Headline, PaperPiece, Plate, PrintShape, rack, SceneShell, Shot, SvgLayer, Tag} from './kit';
import {AdScreen, DAVE_RED, OldSite} from './eco';

export const S2_FRAMES = 407;
const L = 14;
const T = {
  slideIn: [0, 16] as [number, number],
  ad: 14,
  people: [18, 24, 30],
  crosses: [48, 56, 64],
  cut1: 80,
  flyer: 78,
  burst: [92, 100, 108, 116],
  q: 130,
  cut2: 170,
  site: 168,
  stamp2009: 196,
  counter: 230,
  cut3: 306,
  reel: 304,
  road: [316, 346] as [number, number],
  stop: 352,
  title: 330,
  slideOut: [388, 404] as [number, number],
};

// ---------- A: wrong people ----------
const ShotA: React.FC = () => (
  <>
    <Plate depth={0} content={false} maxBlur={3}>
      <BgSwap srcs={['bg/gritty_white_specks.jpg', 'bg/halftone_gradient.jpg']} filters={['contrast(1.1)', 'contrast(1.05)']} />
    </Plate>
    <Plate depth={0.5}>
      <Phone x={540} y={560} w={300} h={560} rotate={2} start={T.ad} screenBg="#111">
        <AdScreen play={T.ad} />
      </Phone>
      <SvgLayer>
        <DrawLine d="M540 860 C 420 980, 300 1020, 230 1120" len={420} start={30} dur={12} color={GRAPHITE} width={4} />
        <DrawLine d="M540 860 C 540 980, 545 1040, 540 1130" len={300} start={32} dur={12} color={GRAPHITE} width={4} />
        <DrawLine d="M540 860 C 660 980, 780 1020, 850 1120" len={420} start={34} dur={12} color={GRAPHITE} width={4} />
      </SvgLayer>
    </Plate>
    <Plate depth={0.85}>
      <Cutout name="teen" x={220} y={1420} h={560} start={T.people[0]} rotate={-3} />
      <Cutout name="woman" x={540} y={1450} h={560} start={T.people[1]} rotate={2} />
      <Cutout name="elder" x={860} y={1420} h={560} start={T.people[2]} rotate={-2} />
      <SvgLayer>
        {[220, 540, 860].map((x, i) => (
          <DrawLine key={x} d={`M${x - 150} ${1250} L${x + 150} ${1560} M${x + 150} ${1250} L${x - 150} ${1560}`} len={900} start={T.crosses[i]} dur={8} color={DAVE_RED} width={11} />
        ))}
      </SvgLayer>
    </Plate>
    <Plate depth={1.2}>
      <Tag text="WRONG PEOPLE" x={540} y={1800} start={T.crosses[0] - 4} bg={DAVE_RED} color="#fff" />
    </Plate>
  </>
);
const camA = (f: number) => ({
  x: drift(f, 16, T.cut1, 0, 20) + accelInto(f, T.cut1, L, 900),
  y: drift(f, 16, T.cut1, 0, 20),
  s: drift(f, 16, T.cut1, 1, 1.05),
  focus: rack(f, [
    [0, 0.5],
    [T.crosses[0] - 6, 0.85],
  ]),
});

// ---------- B: confusing offer ----------
const Burst: React.FC<{x: number; y: number; r: number; text: string; start: number; rot?: number; color?: string; size?: number}> = ({x, y, r, text, start, rot = 0, color = '#ffd93b', size = 46}) => {
  const f = useCurrentFrame();
  if (f < start) return null;
  const s = interpolate(f - start, [0, 4], [1.4, 1], clamp);
  const pts = Array.from({length: 28}, (_, i) => {
    const a = (i / 28) * Math.PI * 2;
    const rr = i % 2 ? r * 0.78 : r;
    return `${x + Math.cos(a) * rr},${y + Math.sin(a) * rr}`;
  }).join(' ');
  return (
    <g transform={`rotate(${rot} ${x} ${y}) translate(${x * (1 - s)} ${y * (1 - s)}) scale(${s})`}>
      <polygon points={pts} fill={color} stroke="#1e1e21" strokeWidth={3} style={{filter: 'url(#ink)'}} />
      <text x={x} y={y} textAnchor="middle" dominantBaseline="central" fontFamily="Barlow800" fontSize={size} fill="#1e1e21">
        {text}
      </text>
    </g>
  );
};
const Flyer: React.FC = () => (
  <PaperPiece x={540} y={930} w={800} h={1080} rotate={-2} start={T.flyer} bg="#fdfcf8">
    <div style={{position: 'absolute', inset: 0, padding: 40, fontFamily: 'Inter'}}>
      <div style={{fontFamily: 'Barlow800', fontSize: 74, lineHeight: 1, color: '#1e1e21'}}>MEGA SPRING DEAL!!</div>
      <div style={{fontSize: 30, marginTop: 14, color: '#333'}}>Up to 50% off* selected services, conditions apply, ask us</div>
      <div style={{fontSize: 30, marginTop: 10, color: '#333'}}>OR free turf with any job over $5k**</div>
      <div style={{fontSize: 30, marginTop: 10, color: '#333'}}>OR 10% off your second quote***</div>
      <div style={{fontSize: 30, marginTop: 10, color: '#333', textDecoration: 'line-through'}}>From $2,499</div>
      <div style={{fontSize: 30, color: '#333'}}>From $1,999 (from $2,999 in winter)</div>
      <div style={{fontSize: 13, color: '#666', marginTop: 360, lineHeight: 1.3}}>
        *Selected services only. Not valid with other offers. **Turf type at our discretion. ***Second quote must be booked within 7 days of the first quote and does not apply to retaining, paving,
        irrigation or planting. Prices subject to change. Weekend surcharge may apply. Offer may end without notice. See website for full terms which are not yet online.
      </div>
    </div>
    <svg width={800} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
      <Burst x={620} y={520} r={120} text="50% OFF*" start={T.burst[0]} rot={-12} />
      <Burst x={200} y={640} r={110} text="FREE!" start={T.burst[1]} rot={10} color="#ff8a3b" />
      <Burst x={560} y={760} r={100} text="NEW*" start={T.burst[2]} rot={-6} color="#8fe36b" />
      <Burst x={300} y={480} r={90} text="HURRY" start={T.burst[3]} rot={14} color="#ffd93b" size={38} />
    </svg>
  </PaperPiece>
);
const ShotB: React.FC = () => (
  <>
    <Plate depth={0} content={false} maxBlur={3}>
      <BgSwap srcs={['bg/crumpled_lined_paper.jpg', 'bg/gritty_white_specks.jpg']} filters={['contrast(1.05)', 'contrast(1.1)']} offset={9} />
    </Plate>
    <Plate depth={0.7}>
      <Flyer />
    </Plate>
    <Plate depth={1.1}>
      <SvgLayer>
        <HandText text="??" x={800} y={360} size={240} width={200} start={T.q} dur={10} color={DAVE_RED} rotate={8} />
      </SvgLayer>
      <Tag text="CONFUSING OFFER" x={540} y={1640} start={T.q - 10} bg={DAVE_RED} color="#fff" rotate={2} />
    </Plate>
  </>
);
const camB = (f: number) => ({
  x: decelFrom(f, T.cut1, L, 900) + drift(f, T.cut1 + 14, T.cut2, 0, -16) + accelInto(f, T.cut2, L, 900),
  y: drift(f, T.cut1, T.cut2, 0, -30),
  s: drift(f, T.cut1, T.cut2, 1.02, 1.07),
  focus: rack(f, [
    [0, 0.7],
    [T.q - 4, 1.1],
  ]),
});

// ---------- C: website from 2009 ----------
const ShotC: React.FC = () => (
  <>
    <Plate depth={0} content={false} maxBlur={3}>
      <BgSwap srcs={['bg/dark_grid_distressed.jpg', 'bg/dark_grid_distressed.jpg']} filters={['brightness(1.1)', 'brightness(1) contrast(1.08)']} offset={3} />
    </Plate>
    <Plate depth={0.75}>
      <Piece x={540} y={960} w={860} h={940} rotate={1.5} start={T.site} bg="#e9e9e2" height={1}>
        <OldSite />
      </Piece>
    </Plate>
    <Plate depth={1.2}>
      <Stamp label="2009" start={T.stamp2009} color={DAVE_RED} x={760} y={300} rotate={-8} width={460} height={210} size={150} letterSpacing={8} />
    </Plate>
  </>
);
const camC = (f: number) => ({
  x: decelFrom(f, T.cut2, L, 900) + drift(f, T.cut2 + 14, T.cut3, 0, 18),
  y: drift(f, T.cut2, T.cut3 - 14, 0, 90) + accelInto(f, T.cut3, L, 80),
  s: drift(f, T.cut2, T.cut3 - 14, 1, 1.06) + accelInto(f, T.cut3, L, 0.4),
  focus: rack(f, [
    [0, 0.75],
    [T.stamp2009 - 4, 1.2],
    [T.counter, 0.75],
  ]),
});

// ---------- D: goes nowhere ----------
const Road: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <SvgLayer>
      <DrawLine d="M330 1180 C 480 1120, 560 1260, 700 1200 S 820 1080, 860 1000" len={900} start={T.road[0]} dur={T.road[1] - T.road[0]} color={GRAPHITE} width={6} />
      {f >= T.stop && (
        <>
          <DrawLine d="M830 960 L900 1040 M900 960 L830 1040" len={240} start={T.stop} dur={6} color={DAVE_RED} width={12} />
        </>
      )}
    </SvgLayer>
  );
};
const ShotD: React.FC = () => (
  <>
    <Plate depth={0} content={false} maxBlur={3}>
      <BgSwap srcs={['bg/halftone_gradient.jpg', 'bg/gritty_white_specks.jpg']} filters={['contrast(1.05)', 'contrast(1.1)']} offset={4} />
    </Plate>
    <Plate depth={0.55}>
      <PrintShape src="torn_aged_round.png" x={300} y={1250} w={620} h={620} start={T.cut3 - 2} color={DAVE_RED} opacity={0.85} />
      <Road />
    </Plate>
    <Plate depth={0.9}>
      <Cutout name="film_reel" x={300} y={1250} h={470} start={T.reel} rotate={-6} />
      <Headline text="Goes nowhere" y={560} size={150} start={T.title} color={DAVE_RED} fringe="#1e1e21" />
    </Plate>
  </>
);
const camD = (f: number) => ({
  x: drift(f, T.cut3, 386, 0, 40),
  y: drift(f, T.cut3, 386, 0, -16),
  s: 1 + decelFrom(f, T.cut3, L, 0.26) + drift(f, T.cut3 + 14, 386, 0, 0.05),
  focus: rack(f, [
    [0, 0.55],
    [T.title - 2, 0.9],
  ]),
});

export const Scene2: React.FC = () => (
  <SceneShell
    frames={S2_FRAMES}
    slideIn={T.slideIn}
    slideOut={T.slideOut}
    moves={[0, T.slideIn[1], T.crosses[0], T.cut1, T.cut2, T.stamp2009 + 4, T.cut3, T.stop, ...T.slideOut]}
    hunts={[250]}
    dust="overlays/s02_dust.mp4"
    leak="overlays/s02_leak.mp4"
    leakOpacity={0.26}
    lensSplit={14}
    lensSoft={3.6}
  >
    <Shot from={0} to={T.cut1} cam={camA} cuts={[[T.cut1, 'x']]}>
      <ShotA />
    </Shot>
    <Shot from={T.cut1} to={T.cut2} cam={camB} cuts={[[T.cut1, 'x'], [T.cut2, 'x']]}>
      <ShotB />
    </Shot>
    <Shot from={T.cut2} to={T.cut3} cam={camC} cuts={[[T.cut2, 'x'], [T.cut3, 'zoom']]}>
      <ShotC />
    </Shot>
    <Shot from={T.cut3} to={S2_FRAMES} cam={camD} cuts={[[T.cut3, 'zoom']]}>
      <ShotD />
    </Shot>
  </SceneShell>
);
