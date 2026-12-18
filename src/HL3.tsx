// HL03 Too complex? Built. (Nathan, Wix Headless)
// "Stuff we would have talked a client out of because it was too complex. Now we just build it."
import React from 'react';
import {interpolate} from 'remotion';
import {clamp, DrawLine, Stamp, STAMP_NAVY} from './shared';
import {BgSwap, drift, Headline, PaperPiece, Plate, PrintShape, rack, SceneShell, Shot, SvgLayer} from './kit';
import {DAVE_RED} from './eco';

export const HL3_FRAMES = 145;
const T = {slideIn: [0, 16] as [number, number], brief: 14, title: 20, complex: 40, strike: 78, built: 102, slideOut: [127, 143] as [number, number]};

const ITEMS = ['Member portal', 'Online bookings', 'Store + stock sync', 'Custom quote tool'];

const ShotA: React.FC = () => (
  <>
    <Plate depth={0} content={false} maxBlur={3}>
      <BgSwap srcs={['bg/crumpled_lined_paper.jpg', 'bg/gritty_white_specks.jpg']} filters={['contrast(1.05)', 'contrast(1.1)']} />
    </Plate>
    <Plate depth={0.5}>
      <PrintShape src="torn_tan_strip.png" x={540} y={1120} w={1000} h={900} rotate={3} start={T.brief - 2} />
      <PaperPiece x={540} y={1100} w={760} h={760} rotate={-2} start={T.brief} bg="#fdfcf8">
        <div style={{position: 'absolute', inset: 0, padding: 46, fontFamily: 'Inter'}}>
          <div style={{fontFamily: 'PlexMono', fontSize: 24, letterSpacing: 4, color: '#666'}}>CLIENT WISH LIST</div>
          {ITEMS.map((t) => (
            <div key={t} style={{fontSize: 44, fontWeight: 600, color: '#1e1e21', marginTop: 34, display: 'flex', gap: 18, alignItems: 'center'}}>
              <div style={{width: 30, height: 30, border: '4px solid #1e1e21'}} />
              {t}
            </div>
          ))}
        </div>
      </PaperPiece>
    </Plate>
    <Plate depth={0.9}>
      <Stamp label="TOO COMPLEX" start={T.complex} color={DAVE_RED} x={540} y={1120} rotate={-9} width={760} height={220} size={100} letterSpacing={5} />
      <SvgLayer>
        <DrawLine d="M170 1110 C 400 1090, 700 1150, 910 1100" len={900} start={T.strike} dur={8} color="#1e1e21" width={14} />
      </SvgLayer>
      <Stamp label="BUILT" start={T.built} color={STAMP_NAVY} x={560} y={1500} rotate={6} width={520} height={220} size={150} letterSpacing={10} />
    </Plate>
    <Plate depth={1.2}>
      <Headline text="Too complex?" y={380} size={150} start={T.title} />
    </Plate>
  </>
);
const cam = (f: number) => ({
  x: drift(f, 16, 126, 0, 16),
  y: drift(f, 16, 126, 0, 30) + interpolate(f, [T.built, T.built + 4, T.built + 12], [0, 22, 0], clamp),
  s: drift(f, 16, 126, 1, 1.06),
  focus: rack(f, [[0, 0.5], [T.complex - 4, 0.9]]),
});

export const HL3: React.FC = () => (
  <SceneShell frames={HL3_FRAMES} slideIn={T.slideIn} slideOut={T.slideOut} moves={[0, T.slideIn[1], T.complex + 4, T.built + 4, ...T.slideOut]} hunts={[60]} dust="overlays/hl3_dust.mp4" leak="overlays/hl3_leak.mp4" leakOpacity={0.24} lensSplit={9} lensSoft={3.2}>
    <Shot from={0} to={HL3_FRAMES} cam={cam}>
      <ShotA />
    </Shot>
  </SceneShell>
);
