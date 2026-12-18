// W03 Tweaks last. (Nathan, Wix Studio 2)
// "One thing to know before you try it. When you import it, it replaces the site. So anything you changed in the editor
//  after you exported gets wiped. So do your editor tweaks last."
import React from 'react';
import {Img, staticFile} from 'remotion';
import {DrawLine, GRAPHITE, HandText, Piece, Stamp} from './shared';
import {accelInto, BgSwap, CREAM, decelFrom, drift, Headline, Plate, PrintShape, rack, SceneShell, Shot, SvgLayer, Tag} from './kit';
import {DAVE_RED, NewSite} from './eco';

export const W3_FRAMES = 270;
const L = 14;
const T = {slideIn: [0, 16] as [number, number], site: 14, notes: [26, 40, 54], tag: 20, cut1: 90, cover: 104, wiped: 190, cut2: 210, title: 214, list: [222, 230, 238], tick: 246, slideOut: [252, 268] as [number, number]};

const hero = <Img src={staticFile('img/backyard.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover'}} />;
const Site: React.FC<{start: number; x: number; y: number; s: number; rotate?: number; from?: [number, number]}> = ({start, x, y, s, rotate = 0, from}) => (
  <Piece x={x} y={y} w={760 * s} h={1260 * s} rotate={rotate} start={start} bg="#fbfaf6" height={1} from={from} dur={16}>
    <div style={{position: 'absolute', left: 0, top: 0, width: 760, height: 1260, transform: `scale(${s})`, transformOrigin: '0 0'}}>
      <NewSite hero={hero} />
    </div>
  </Piece>
);
const Edits: React.FC = () => (
  <SvgLayer>
    <HandText text="bigger!" x={820} y={720} size={70} width={220} start={T.notes[0]} dur={10} color={GRAPHITE} rotate={-6} />
    <DrawLine d="M700 720 L560 780" len={200} start={T.notes[0] + 8} dur={6} color={GRAPHITE} width={5} />
    <HandText text="new photo" x={820} y={1000} size={64} width={260} start={T.notes[1]} dur={10} color={GRAPHITE} rotate={4} />
    <HandText text="move up" x={250} y={1500} size={64} width={220} start={T.notes[2]} dur={10} color={GRAPHITE} rotate={-3} />
  </SvgLayer>
);

const ShotA: React.FC = () => (
  <>
    <Plate depth={0} content={false} maxBlur={3}>
      <BgSwap srcs={['bg/gritty_white_specks.jpg', 'bg/halftone_gradient.jpg']} filters={['contrast(1.1)', 'contrast(1.05)']} />
    </Plate>
    <Plate depth={0.6}>
      <Site start={T.site} x={520} y={1060} s={0.72} rotate={-2} />
      <Edits />
    </Plate>
    <Plate depth={1.1}>
      <Tag text="YOUR EDITOR TWEAKS" x={540} y={1800} start={T.tag} bg={CREAM} />
    </Plate>
  </>
);
const camA = (f: number) => ({
  x: drift(f, 16, T.cut1, 0, 20) + accelInto(f, T.cut1, L, 900),
  y: drift(f, 16, T.cut1, 0, -20),
  s: drift(f, 16, T.cut1, 1, 1.05),
  focus: rack(f, [[0, 0.6], [T.notes[0] - 2, 0.6]]),
});

const ShotB: React.FC = () => (
  <>
    <Plate depth={0} content={false} maxBlur={3}>
      <BgSwap srcs={['bg/dark_grid_distressed.jpg', 'bg/dark_grid_distressed.jpg']} filters={['brightness(1.1)', 'brightness(1) contrast(1.08)']} offset={8} />
    </Plate>
    <Plate depth={0.5}>
      <Site start={T.cut1 - 2} x={520} y={1060} s={0.72} rotate={-2} />
      <Edits />
    </Plate>
    <Plate depth={0.8}>
      <Site start={T.cover} x={540} y={1050} s={0.74} rotate={1.5} from={[0, -1700]} />
      <Tag text="IMPORT REPLACES THE SITE" x={540} y={1790} start={T.cover + 14} bg={DAVE_RED} color="#fff" />
    </Plate>
    <Plate depth={1.15}>
      <Stamp label="WIPED" start={T.wiped} color={DAVE_RED} x={540} y={420} rotate={-7} width={560} height={220} size={150} letterSpacing={10} />
    </Plate>
  </>
);
const camB = (f: number) => ({
  x: decelFrom(f, T.cut1, L, 900) + drift(f, T.cut1 + 14, T.cut2, 0, -20) + accelInto(f, T.cut2, L, 900),
  y: drift(f, T.cut1, T.cut2, 0, 24) + (f >= T.cover + 14 && f < T.cover + 22 ? 10 : 0),
  s: drift(f, T.cut1, T.cut2, 1, 1.05),
  focus: rack(f, [[0, 0.5], [T.cover, 0.8], [T.wiped - 2, 1.15]]),
});

const STEPS = ['Build in Claude', 'Import to Studio 2', 'Editor tweaks'];
const ShotC: React.FC = () => (
  <>
    <Plate depth={0} content={false} maxBlur={3}>
      <BgSwap srcs={['bg/blue_chalkboard.jpg', 'bg/blue_chalkboard.jpg']} filters={['grayscale(1) brightness(1.15)', 'grayscale(1) brightness(1.05)']} tint="#38C3DC" />
    </Plate>
    <Plate depth={0.7}>
      <PrintShape src="torn_white_scrap.png" x={540} y={1150} w={980} h={820} rotate={-3} start={T.cut2 - 2} color={CREAM} />
      {STEPS.map((s, i) => (
        <Piece key={s} x={540} y={960 + i * 190} w={780} h={150} rotate={i % 2 ? 1.5 : -1.5} start={T.list[i]} bg="#fdfcf8" height={0.8}>
          <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', padding: '0 34px', gap: 26, fontFamily: 'Inter', fontWeight: 700, fontSize: 52, color: '#1e1e21'}}>
            <span style={{fontFamily: 'Barlow800', fontSize: 72, color: i === 2 ? '#2f8fa3' : '#1e1e21'}}>{i + 1}</span>
            {s}
          </div>
        </Piece>
      ))}
      <SvgLayer>
        <DrawLine d="M880 1340 L910 1380 L980 1290" len={260} start={T.tick} dur={6} color="#1d2f55" width={12} />
      </SvgLayer>
    </Plate>
    <Plate depth={1.1}>
      <Headline text="Tweaks last" y={420} size={160} start={T.title} />
    </Plate>
  </>
);
const camC = (f: number) => ({
  x: decelFrom(f, T.cut2, L, 900),
  y: drift(f, T.cut2, 250, 0, -16),
  s: drift(f, T.cut2, 250, 1, 1.04),
  focus: rack(f, [[0, 0.7], [T.title - 2, 1.1], [T.list[1], 0.7]]),
});

export const W3: React.FC = () => (
  <SceneShell frames={W3_FRAMES} slideIn={T.slideIn} slideOut={T.slideOut} moves={[0, T.slideIn[1], T.cut1, T.cover + 14, T.wiped + 4, T.cut2, ...T.slideOut]} hunts={[150]} dust="overlays/w3_dust.mp4" leak="overlays/w3_leak.mp4" leakOpacity={0.26} lensSplit={9} lensSoft={3}>
    <Shot from={0} to={T.cut1} cam={camA} cuts={[[T.cut1, 'x']]}>
      <ShotA />
    </Shot>
    <Shot from={T.cut1} to={T.cut2} cam={camB} cuts={[[T.cut1, 'x'], [T.cut2, 'x']]}>
      <ShotB />
    </Shot>
    <Shot from={T.cut2} to={W3_FRAMES} cam={camC} cuts={[[T.cut2, 'x']]}>
      <ShotC />
    </Shot>
  </SceneShell>
);
