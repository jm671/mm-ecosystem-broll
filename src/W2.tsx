// W02 Round trip. (Nathan, Wix Studio 2)
// "And it works the other way too. Export the whole site as real code, take it back into Claude and keep building, then bring it back in."
import React from 'react';
import {DrawLine, PENCIL_BLUE, Piece} from './shared';
import {BgSwap, CREAM, drift, Headline, Plate, PrintShape, rack, SceneShell, Shot, SvgLayer, Tag} from './kit';
import {Code} from './eco';
import {Chat, Node} from './wix';

export const W2_FRAMES = 272;
const T = {slideIn: [0, 16] as [number, number], title: 18, studio: 24, code: 46, a1: 60, claude: 137, a2: 150, a3: 235, tag: 240, slideOut: [254, 270] as [number, number]};
const CODE = ['<header class="hero">', '  <h1>Backyards</h1>', '</header>', '<section id="work">'];

const Arrow: React.FC<{d: string; head: string; start: number}> = ({d, head, start}) => (
  <>
    <DrawLine d={d} len={900} start={start} dur={14} color={PENCIL_BLUE} width={8} />
    <DrawLine d={head} len={200} start={start + 12} dur={4} color={PENCIL_BLUE} width={8} />
  </>
);

const ShotA: React.FC = () => (
  <>
    <Plate depth={0} content={false} maxBlur={3}>
      <BgSwap srcs={['bg/halftone_gradient.jpg', 'bg/gritty_white_specks.jpg']} filters={['contrast(1.05)', 'contrast(1.1)']} />
    </Plate>
    <Plate depth={0.5}>
      <PrintShape src="torn_aged_round.png" x={540} y={1180} w={980} h={980} start={T.studio - 2} color={CREAM} />
      <SvgLayer>
        <Arrow d="M640 860 C 820 900, 900 1000, 880 1120" head="M845 1090 L880 1125 L905 1085" start={T.a1} />
        <Arrow d="M760 1500 C 640 1620, 440 1620, 330 1520" head="M370 1515 L330 1520 L340 1480" start={T.a2} />
        <Arrow d="M200 1240 C 180 1080, 260 900, 400 850" head="M360 840 L400 850 L380 885" start={T.a3} />
      </SvgLayer>
    </Plate>
    <Plate depth={0.85}>
      <Node x={520} y={760} w={420} h={220} label="WIX STUDIO 2" sub="THE CANVAS" start={T.studio} rotate={-2} />
      <Piece x={820} y={1330} w={420} h={300} rotate={4} start={T.code} bg="#fdfcf8" height={1}>
        <div style={{position: 'absolute', inset: 0, padding: 22}}>
          <div style={{fontFamily: 'PlexMono', fontSize: 18, letterSpacing: 3, color: '#888', marginBottom: 8}}>REAL CODE</div>
          <Code lines={CODE} start={T.code + 2} cps={5} size={21} />
        </div>
      </Piece>
      <Piece x={250} y={1400} w={400} h={360} rotate={-4} start={T.claude} bg="#f4f1ea" height={1}>
        <Chat size={22} msgs={[['Add a reviews section', T.claude + 4, 'me'], ['Added. Code updated.', T.claude + 16, 'ai']]} />
      </Piece>
    </Plate>
    <Plate depth={1.2}>
      <Headline text="Round trip" y={360} size={160} start={T.title} />
      <Tag text="EXPORT · BUILD · BRING BACK" x={540} y={1800} start={T.tag} />
    </Plate>
  </>
);
// one long shot: the camera travels the loop, racking to each stop
const cam = (f: number) => ({
  x: drift(f, 16, 120, 0, 60) + drift(f, 120, 220, 0, -120) + drift(f, 220, 252, 0, 60),
  y: drift(f, 16, 120, 0, 60) + drift(f, 120, 220, 0, 40) + drift(f, 220, 252, 0, -90),
  s: drift(f, 16, 252, 1, 1.07),
  focus: rack(f, [[0, 1.2], [T.studio, 0.85], [T.a1, 0.5], [T.claude, 0.85]]),
});

export const W2: React.FC = () => (
  <SceneShell frames={W2_FRAMES} slideIn={T.slideIn} slideOut={T.slideOut} moves={[0, T.slideIn[1], T.code, T.claude, T.a3, ...T.slideOut]} hunts={[110]} dust="overlays/w2_dust.mp4" leak="overlays/w2_leak.mp4" leakOpacity={0.24} lensSplit={6} lensSoft={4.4}>
    <Shot from={0} to={W2_FRAMES} cam={cam}>
      <ShotA />
    </Shot>
  </SceneShell>
);
