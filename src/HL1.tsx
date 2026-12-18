// HL01 Front end, your way. (Nathan, Wix Headless)
// "The short version is you build the front end yourself, however you want, in whatever you want. You're not designing around an editor anymore."
import React from 'react';
import {Img, staticFile} from 'remotion';
import {DrawLine, Piece} from './shared';
import {accelInto, ACCENT, BgSwap, CREAM, decelFrom, drift, Headline, PaperPiece, Plate, PrintShape, rack, SceneShell, Shot, SvgLayer, Tag} from './kit';
import {Code, DAVE_RED, NewSite} from './eco';
import {EditorPage, Wireframe} from './wix';

export const HL1_FRAMES = 245;
const L = 14;
const T = {
  slideIn: [0, 16] as [number, number],
  title: 22,
  code: 44,
  wire: 83,
  site: 120,
  cut1: 150,
  editor: 148,
  x: 182,
  title2: 190,
  slideOut: [227, 243] as [number, number],
};

const CODE = ['export default function Home() {', '  return <Hero />', '}', '// your stack, your rules'];

const ShotA: React.FC = () => (
  <>
    <Plate depth={0} content={false} maxBlur={4}>
      <BgSwap srcs={['bg/halftone_gradient.jpg', 'bg/gritty_white_specks.jpg']} filters={['contrast(1.05)', 'contrast(1.1)']} />
    </Plate>
    <Plate depth={0.4}>
      <PrintShape src="torn_white_scrap.png" x={540} y={1150} w={1000} h={1100} rotate={-4} start={T.code - 2} />
      <PaperPiece x={360} y={900} w={600} h={300} rotate={-6} start={T.code} bg="#fdfcf8">
        <div style={{position: 'absolute', inset: 0, padding: 26}}>
          <Code lines={CODE} start={T.code + 2} cps={5} size={24} />
        </div>
      </PaperPiece>
    </Plate>
    <Plate depth={0.85}>
      <Piece x={720} y={1180} w={480} h={560} rotate={5} start={T.wire} bg="#fbfaf6" height={1}>
        <Wireframe />
      </Piece>
    </Plate>
    <Plate depth={1.35}>
      <Piece x={400} y={1440} w={420} h={700} rotate={-3} start={T.site} bg="#fbfaf6" height={1.2}>
        <div style={{position: 'absolute', left: 0, top: 0, width: 760, height: 1260, transform: 'scale(0.553)', transformOrigin: '0 0'}}>
          <NewSite hero={<Img src={staticFile('img/backyard.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover'}} />} />
        </div>
      </Piece>
      <Headline text="Your front end" y={380} size={140} start={T.title} />
      <Tag text="HOWEVER YOU WANT" x={760} y={700} start={T.wire} rotate={3} />
      <Tag text="WHATEVER YOU BUILD IN" x={700} y={1780} start={T.site + 4} rotate={-2} bg={CREAM} />
    </Plate>
  </>
);
// deep parallax: big spread between the code at the back and the site at the front
const camA = (f: number) => ({
  x: drift(f, 16, T.cut1, 40, -50),
  y: drift(f, 16, T.cut1, 0, 30) + accelInto(f, T.cut1, L, 900),
  s: drift(f, 16, T.cut1, 1, 1.06),
  focus: rack(f, [
    [0, 1.35],
    [T.code, 0.4],
    [T.wire, 0.85],
    [T.site, 1.35],
  ]),
});

const ShotB: React.FC = () => (
  <>
    <Plate depth={0} content={false} maxBlur={4}>
      <BgSwap srcs={['bg/dark_grid_distressed.jpg', 'bg/dark_grid_distressed.jpg']} filters={['brightness(1.1)', 'brightness(1) contrast(1.08)']} offset={4} />
    </Plate>
    <Plate depth={0.7}>
      <Piece x={540} y={1050} w={720} h={800} rotate={2} start={T.editor} bg="#eceae4" height={1}>
        <EditorPage />
      </Piece>
      <SvgLayer>
        <DrawLine d="M200 660 L880 1440 M880 660 L200 1440" len={2200} start={T.x} dur={10} color={DAVE_RED} width={16} />
      </SvgLayer>
    </Plate>
    <Plate depth={1.1}>
      <Headline text="No editor" y={420} size={170} start={T.title2} color="#f6f3eb" fringe={ACCENT} />
    </Plate>
  </>
);
const camB = (f: number) => ({
  x: decelFrom(f, T.cut1, L, 900) + drift(f, T.cut1 + 14, 226, 0, 20),
  y: drift(f, T.cut1, 226, 0, -20),
  s: drift(f, T.cut1, 226, 1, 1.05),
  focus: rack(f, [
    [0, 0.7],
    [T.title2 - 2, 1.1],
  ]),
});

export const HL1: React.FC = () => (
  <SceneShell frames={HL1_FRAMES} slideIn={T.slideIn} slideOut={T.slideOut} moves={[0, T.slideIn[1], T.site, T.cut1, T.x + 4, ...T.slideOut]} hunts={[60]} dust="overlays/hl1_dust.mp4" leak="overlays/hl1_leak.mp4" leakOpacity={0.26} lensSplit={11} lensSoft={4}>
    <Shot from={0} to={T.cut1} cam={camA} cuts={[[T.cut1, 'x']]}>
      <ShotA />
    </Shot>
    <Shot from={T.cut1} to={HL1_FRAMES} cam={camB} cuts={[[T.cut1, 'x']]}>
      <ShotB />
    </Shot>
  </SceneShell>
);
