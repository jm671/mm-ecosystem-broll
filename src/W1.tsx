// W01 Stuck re-prompting. (Nathan, Wix Studio 2)
// "You build a site in Claude, it looks great. And then you want to change one heading, and you're stuck re-prompting every little thing. Not anymore."
import React from 'react';
import {Img, staticFile} from 'remotion';
import {DrawLine, Piece, Stamp, STAMP_NAVY} from './shared';
import {accelInto, BgSwap, CREAM, decelFrom, drift, Headline, Plate, PrintShape, rack, SceneShell, Shot, SvgLayer, Tag} from './kit';
import {DAVE_RED, NewSite} from './eco';
import {Chat} from './wix';

export const W1_FRAMES = 250;
const L = 14;
const T = {slideIn: [0, 16] as [number, number], site: 14, title: 38, tag: 22, cut1: 80, circle: 90, chat: [112, 128, 144, 160, 176, 192], stamp: 216, slideOut: [232, 248] as [number, number]};

const hero = <Img src={staticFile('img/backyard.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover'}} />;
const Site: React.FC<{start: number; x: number; y: number; s: number; rotate?: number}> = ({start, x, y, s, rotate = 0}) => (
  <Piece x={x} y={y} w={760 * s} h={1260 * s} rotate={rotate} start={start} bg="#fbfaf6" height={1}>
    <div style={{position: 'absolute', left: 0, top: 0, width: 760, height: 1260, transform: `scale(${s})`, transformOrigin: '0 0'}}>
      <NewSite hero={hero} />
    </div>
  </Piece>
);

const ShotA: React.FC = () => (
  <>
    <Plate depth={0} content={false} maxBlur={3}>
      <BgSwap srcs={['bg/blue_tile_grid.jpg', 'bg/blue_tile_grid.jpg']} filters={['grayscale(1) brightness(1.2)', 'grayscale(1) brightness(1.1)']} tint="#38C3DC" />
    </Plate>
    <Plate depth={0.6}>
      <Site start={T.site} x={540} y={1150} s={0.8} rotate={-2} />
    </Plate>
    <Plate depth={1.1}>
      <Headline text="Looks great" y={360} size={150} start={T.title} />
      <Tag text="BUILT IN CLAUDE" x={540} y={1800} start={T.tag} bg={CREAM} />
    </Plate>
  </>
);
const camA = (f: number) => ({
  x: drift(f, 16, T.cut1, 0, -14),
  y: drift(f, 16, T.cut1, 0, 20) + accelInto(f, T.cut1, L, -160),
  s: drift(f, 16, T.cut1, 1, 1.04) + accelInto(f, T.cut1, L, 0.4),
  focus: rack(f, [[0, 0.6], [T.title - 2, 1.1]]),
});

const ShotB: React.FC = () => (
  <>
    <Plate depth={0} content={false} maxBlur={3}>
      <BgSwap srcs={['bg/gritty_white_specks.jpg', 'bg/crumpled_lined_paper.jpg']} filters={['contrast(1.1)', 'contrast(1.05)']} offset={6} />
    </Plate>
    <Plate depth={0.45}>
      <Site start={T.cut1 - 2} x={330} y={760} s={0.62} rotate={-3} />
      <SvgLayer>
        <DrawLine d="M120 900 C 120 840, 520 830, 560 880 C 600 940, 160 980, 110 930" len={1100} start={T.circle} dur={10} color={DAVE_RED} width={8} />
      </SvgLayer>
    </Plate>
    <Plate depth={0.95}>
      <PrintShape src="torn_tan_strip.png" x={720} y={1340} w={760} h={900} rotate={4} start={T.chat[0] - 4} color={DAVE_RED} opacity={0.85} />
      <Piece x={720} y={1330} w={640} h={820} rotate={3} start={T.chat[0] - 2} bg="#f4f1ea" height={1}>
        <Chat
          size={27}
          msgs={[
            ['Make the main heading smaller', T.chat[0], 'me'],
            ['Done! I updated the layout.', T.chat[1], 'ai'],
            ['Why did the button move?', T.chat[2], 'me'],
            ['Undo that. Just the heading.', T.chat[3], 'me'],
            ['Now the photo changed...', T.chat[4], 'me'],
            ['Put it back!!', T.chat[5], 'me'],
          ]}
        />
      </Piece>
    </Plate>
    <Plate depth={1.2}>
      <Stamp label="NOT ANYMORE" start={T.stamp} color={STAMP_NAVY} x={540} y={420} rotate={-6} width={760} height={210} size={100} letterSpacing={5} />
    </Plate>
  </>
);
const camB = (f: number) => ({
  x: drift(f, T.cut1, 230, 0, 30),
  y: decelFrom(f, T.cut1, L, -160) + drift(f, T.cut1 + 14, 230, 0, 40),
  s: 1 + decelFrom(f, T.cut1, L, 0.26) + drift(f, T.cut1 + 14, 230, 0, 0.05),
  focus: rack(f, [[0, 0.45], [T.chat[0], 0.95], [T.stamp - 2, 1.2]]),
});

export const W1: React.FC = () => (
  <SceneShell frames={W1_FRAMES} slideIn={T.slideIn} slideOut={T.slideOut} moves={[0, T.slideIn[1], T.cut1, T.stamp + 4, ...T.slideOut]} hunts={[150]} dust="overlays/w1_dust.mp4" leak="overlays/w1_leak.mp4" leakOpacity={0.26} lensSplit={12} lensSoft={3.4}>
    <Shot from={0} to={T.cut1} cam={camA} cuts={[[T.cut1, 'zoom']]}>
      <ShotA />
    </Shot>
    <Shot from={T.cut1} to={W1_FRAMES} cam={camB} cuts={[[T.cut1, 'zoom']]}>
      <ShotB />
    </Shot>
  </SceneShell>
);
