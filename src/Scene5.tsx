// S05 Steve enquiries.
// "And Steve's our expert developer, who turns that website into something that actually brings in enquiries."
import React from 'react';
import {Img, staticFile} from 'remotion';
import {Phone, Piece} from './shared';
import {accelInto, ACCENT, BgSwap, CREAM, Cutout, decelFrom, drift, Headline, PaperPiece, Plate, PrintShape, rack, SceneShell, Shot, Tag} from './kit';
import {Code, Counter, NewSite, Slip} from './eco';

export const S5_FRAMES = 208;
const L = 14;
const T = {
  slideIn: [0, 16] as [number, number],
  steve: 14,
  code: 18,
  tag: 26,
  title: 40,
  cut1: 80,
  site: 78,
  press: 112,
  slips: [124, 134, 142, 150, 157, 163],
  count: [126, 186] as [number, number],
  slideOut: [190, 206] as [number, number],
};

const CODE = [
  '<form action="/enquire">',
  '  <input name="suburb" />',
  '  <button>Get a free quote</button>',
  '</form>',
  '// fast on mobile, tracked to Meta',
  'export async function enquire(req) {',
  '  await crm.add(req.body)',
  '  await notify(team)',
  '}',
];

const ShotA: React.FC = () => (
  <>
    <Plate depth={0} content={false} maxBlur={3}>
      <BgSwap srcs={['bg/dark_grid_distressed.jpg', 'bg/dark_grid_distressed.jpg']} filters={['brightness(1.1)', 'brightness(1) contrast(1.08)']} />
    </Plate>
    <Plate depth={0.3}>
      <PaperPiece x={640} y={560} w={820} h={560} rotate={2} start={T.code} bg="#fdfcf8">
        <div style={{position: 'absolute', inset: 0, padding: '36px 40px'}}>
          <Code lines={CODE} start={T.code + 4} cps={5} size={30} />
        </div>
      </PaperPiece>
    </Plate>
    <Plate depth={0.7}>
      <PrintShape src="torn_tan_strip.png" x={460} y={1440} w={1000} h={640} rotate={-3} start={T.steve - 2} />
      <Cutout name="steve" x={460} y={1420} h={720} start={T.steve} outline={CREAM} />
    </Plate>
    <Plate depth={1.15}>
      <Headline text="Expert dev" y={930} x={540} size={140} start={T.title} rotate={-3} color="#f6f3eb" />
      <Tag text="STEVE · WEB + APPS" x={540} y={1790} start={T.tag} />
    </Plate>
  </>
);
// a slow sideways move past the layers
const camA = (f: number) => ({
  x: drift(f, 16, T.cut1, -60, 60),
  y: drift(f, 16, T.cut1, 0, 10) + accelInto(f, T.cut1, L, 100),
  s: drift(f, 16, T.cut1, 1.02, 1.04) + accelInto(f, T.cut1, L, 0.4),
  focus: rack(f, [
    [0, 0.3],
    [T.steve + 10, 0.7],
    [T.title - 2, 1.15],
  ]),
});

const ShotB: React.FC = () => (
  <>
    <Plate depth={0} content={false} maxBlur={3}>
      <BgSwap srcs={['bg/halftone_gradient.jpg', 'bg/gritty_white_specks.jpg']} filters={['contrast(1.05)', 'contrast(1.1)']} offset={5} />
    </Plate>
    <Plate depth={0.55}>
      <Piece x={430} y={820} w={620} h={1040} rotate={-2} start={T.site} bg="#fbfaf6" height={1}>
        <div style={{position: 'absolute', left: 0, top: 0, width: 760, height: 1280, transform: 'scale(0.816)', transformOrigin: '0 0'}}>
          <NewSite hero={<Img src={staticFile('img/backyard.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover'}} />} button={T.press} />
        </div>
      </Piece>
      <Counter x={850} y={440} start={T.count[0]} end={T.count[1]} to={37} label="ENQUIRIES" size={170} />
    </Plate>
    <Plate depth={1.2}>
      <Slip i={4} x={760} y={1060} start={T.slips[0]} rotate={4} from={[300, 120]} w={340} />
      <Slip i={5} x={720} y={1200} start={T.slips[1]} rotate={-3} from={[320, 60]} w={340} />
      <Slip i={6} x={780} y={1340} start={T.slips[2]} rotate={2} from={[300, -40]} w={340} />
      <Slip i={7} x={700} y={1470} start={T.slips[3]} rotate={-5} from={[320, -80]} w={340} />
      <Slip i={0} x={770} y={1600} start={T.slips[4]} rotate={3} from={[300, -120]} w={340} />
      <Slip i={1} x={720} y={1730} start={T.slips[5]} rotate={-2} from={[320, -160]} w={340} />
    </Plate>
  </>
);
const camB = (f: number) => ({
  x: drift(f, T.cut1, 188, 0, 30),
  y: drift(f, T.cut1, 188, 0, 30),
  s: 1 + decelFrom(f, T.cut1, L, 0.26) + drift(f, T.cut1 + 14, 188, 0, 0.05),
  focus: rack(f, [
    [0, 0.55],
    [T.slips[0], 1.2],
  ]),
});

export const Scene5: React.FC = () => (
  <SceneShell
    frames={S5_FRAMES}
    slideIn={T.slideIn}
    slideOut={T.slideOut}
    moves={[0, T.slideIn[1], T.steve + 6, T.cut1, T.press + 2, ...T.slideOut]}
    hunts={[60]}
    dust="overlays/s05_dust.mp4"
    leak="overlays/s05_leak.mp4"
    leakOpacity={0.26}
    lensSplit={8}
    lensSoft={3}
  >
    <Shot from={0} to={T.cut1} cam={camA} cuts={[[T.cut1, 'zoom']]}>
      <ShotA />
    </Shot>
    <Shot from={T.cut1} to={S5_FRAMES} cam={camB} cuts={[[T.cut1, 'zoom']]}>
      <ShotB />
    </Shot>
  </SceneShell>
);
