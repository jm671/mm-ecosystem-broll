// Shared printed props for the "More Leads" (ecosystem) video.
// All names, suburbs, figures and the business are made up: flagged to JM.
import React from 'react';
import {Easing, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {clamp, Halftone, INK, Piece, rnd} from './shared';
import {ACCENT, DAVE_RED} from './kit';

export const BIZ = 'Greenline Landscapes';
export const ENQ = [
  ['Sarah M.', 'Joondalup'],
  ['Mike T.', 'Currambine'],
  ['Priya K.', 'Ocean Reef'],
  ['Dan W.', 'Mullaloo'],
  ['Leanne R.', 'Kinross'],
  ['Tom B.', 'Iluka'],
  ['Hannah P.', 'Woodvale'],
  ['Josh L.', 'Edgewater'],
];

// the landscaper's video ad, as a printed phone screen
export const AdScreen: React.FC<{offer?: 'clear' | 'none'; play?: number}> = ({offer = 'none', play = 0}) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [play, play + 120], [0.08, 0.86], clamp);
  return (
    <div style={{position: 'absolute', inset: 0, background: '#111'}}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 70, padding: '0 22px', display: 'flex', alignItems: 'center', gap: 12}}>
        <div style={{width: 46, height: 46, borderRadius: 23, background: '#2f6b3a', color: '#fff', fontWeight: 700, fontSize: 22, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>G</div>
        <div style={{color: '#fff', fontSize: 21, fontWeight: 600}}>
          {BIZ}
          <div style={{fontSize: 16, color: '#aaa', fontWeight: 400}}>Sponsored</div>
        </div>
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 140, bottom: offer === 'clear' ? 200 : 110, overflow: 'hidden'}}>
        <Img src={staticFile('img/backyard.jpg')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', filter: 'grayscale(0.25)'}} />
        <Img src={staticFile('img/landscaper_colour.png')} style={{position: 'absolute', left: '8%', bottom: -40, height: '92%'}} />
        <div style={{position: 'absolute', left: '50%', top: '42%', width: 84, height: 84, marginLeft: -42, borderRadius: 42, background: 'rgba(0,0,0,0.45)', border: '3px solid #fff'}}>
          <div style={{position: 'absolute', left: 32, top: 22, borderLeft: '30px solid #fff', borderTop: '20px solid transparent', borderBottom: '20px solid transparent'}} />
        </div>
        <div style={{position: 'absolute', left: 0, bottom: 0, height: 7, width: `${p * 100}%`, background: ACCENT}} />
      </div>
      {offer === 'clear' && (
        <div style={{position: 'absolute', left: 20, right: 20, bottom: 40, height: 136, borderRadius: 16, background: '#fff', padding: '18px 20px'}}>
          <div style={{fontSize: 26, fontWeight: 700, color: INK}}>Free backyard design quote</div>
          <div style={{fontSize: 18, color: '#666', marginTop: 4}}>Northern suburbs · booked this month</div>
          <div style={{position: 'absolute', right: 18, bottom: 16, padding: '8px 16px', borderRadius: 10, background: '#1f6feb', color: '#fff', fontSize: 18, fontWeight: 600}}>Get quote</div>
        </div>
      )}
      {offer === 'none' && <div style={{position: 'absolute', left: 22, bottom: 40, color: '#ddd', fontSize: 20}}>Learn more ›</div>}
    </div>
  );
};

// a small printed enquiry slip
export const Slip: React.FC<{i: number; x: number; y: number; start: number; rotate?: number; from?: [number, number]; w?: number}> = ({i, x, y, start, rotate = 0, from, w = 380}) => {
  const [n, s] = ENQ[i % ENQ.length];
  return (
    <Piece x={x} y={y} w={w} h={w * 0.36} rotate={rotate} start={start} from={from} dur={10} bg="#fdfcf8" height={0.8}>
      <div style={{position: 'absolute', inset: 0, padding: `${w * 0.05}px ${w * 0.06}px`, fontFamily: 'Inter'}}>
        <div style={{display: 'flex', alignItems: 'center', gap: w * 0.03}}>
          <div style={{width: w * 0.035, height: w * 0.035, borderRadius: 20, background: ACCENT}} />
          <div style={{fontFamily: 'PlexMono', fontSize: w * 0.045, letterSpacing: 2, color: '#666'}}>NEW ENQUIRY</div>
        </div>
        <div style={{fontSize: w * 0.075, fontWeight: 700, color: INK, marginTop: w * 0.02}}>{n}</div>
        <div style={{fontSize: w * 0.05, color: '#555'}}>{s} · backyard makeover</div>
      </div>
    </Piece>
  );
};

// a counter printed in Barlow, ticking up
export const Counter: React.FC<{x: number; y: number; start: number; end: number; from?: number; to: number; label: string; size?: number; color?: string}> = ({x, y, start, end, from = 0, to, label, size = 150, color = INK}) => {
  const f = useCurrentFrame();
  if (f < start) return null;
  const v = Math.round(interpolate(f, [start, end], [from, to], {...clamp, easing: Easing.out(Easing.quad)}));
  const bump = interpolate((f - start) % 6, [0, 2, 6], [1.04, 1, 1], clamp);
  return (
    <div style={{position: 'absolute', left: x - 300, top: y - size, width: 600, textAlign: 'center', filter: 'url(#ink)'}}>
      <div style={{fontFamily: 'Inter', fontWeight: 700, fontSize: size * 0.17, letterSpacing: size * 0.04, color}}>{label}</div>
      <div style={{fontFamily: 'Barlow800', fontSize: size, lineHeight: 1, color, transform: `scale(${f < end ? bump : 1})`, textShadow: `-3px 2px 0 ${ACCENT}`}}>{v}</div>
    </div>
  );
};

// a 2009-era website
export const OldSite: React.FC = () => (
  <div style={{position: 'absolute', inset: 0, background: '#e9e9e2', fontFamily: 'Times New Roman, serif'}}>
    <div style={{height: 120, background: 'linear-gradient(#5a7f3a, #2c4a1b)', color: '#ffef7a', fontSize: 46, fontWeight: 700, textAlign: 'center', paddingTop: 30, letterSpacing: 1, textShadow: '3px 3px 0 #000'}}>{BIZ.toUpperCase()}</div>
    <div style={{display: 'flex', gap: 6, padding: '8px 10px', background: '#c8c8bd', fontSize: 22, color: '#1a33aa', textDecoration: 'underline'}}>
      <span>Home</span>|<span>About Us</span>|<span>Services</span>|<span>Contact</span>
    </div>
    <div style={{textAlign: 'center', fontSize: 38, color: '#b00', marginTop: 24, fontWeight: 700}}>Welcome to our Website!!!</div>
    <div style={{display: 'flex', margin: '24px 28px', gap: 22}}>
      <div style={{width: 220, height: 170, overflow: 'hidden', border: '4px ridge #999'}}>
        <Img src={staticFile('img/backyard.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', filter: 'saturate(1.6) contrast(1.3) blur(1.2px)'}} />
      </div>
      <div style={{fontSize: 22, color: '#222', lineHeight: 1.35}}>We do all types of landscaping. Please call for a quote. Best prices in town. Click <span style={{color: '#1a33aa', textDecoration: 'underline'}}>here</span> for more info.</div>
    </div>
    <div style={{margin: '10px 28px', height: 44, background: 'repeating-linear-gradient(45deg,#111 0 22px,#f2c500 22px 44px)'}} />
    <div style={{textAlign: 'center', fontSize: 24, fontWeight: 700, marginTop: 10}}>UNDER CONSTRUCTION</div>
    <div style={{textAlign: 'center', marginTop: 26, fontSize: 18, color: '#444'}}>You are visitor number</div>
    <div style={{margin: '6px auto', width: 230, background: '#000', color: '#3f3', fontFamily: 'PlexMono', fontSize: 34, textAlign: 'center', letterSpacing: 6}}>000417</div>
    <div style={{textAlign: 'center', fontSize: 16, color: '#777', marginTop: 16}}>Best viewed in Internet Explorer 6 at 800x600</div>
  </div>
);

// a modern site with a hero image slot
export const NewSite: React.FC<{hero: React.ReactNode; button?: number}> = ({hero, button}) => {
  const f = useCurrentFrame();
  const pressed = button !== undefined && f >= button && f < button + 6;
  const done = button !== undefined && f >= button + 6;
  return (
    <div style={{position: 'absolute', inset: 0, background: '#fbfaf6', fontFamily: 'Inter'}}>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '22px 30px'}}>
        <div style={{fontWeight: 700, fontSize: 26, color: '#2c4a1b'}}>greenline</div>
        <div style={{display: 'flex', gap: 22, fontSize: 18, color: '#555'}}><span>Work</span><span>Process</span><span>Reviews</span></div>
      </div>
      <div style={{position: 'relative', margin: '0 30px', height: 360, borderRadius: 18, overflow: 'hidden', background: '#ddd'}}>{hero}</div>
      <div style={{padding: '28px 30px 0', fontFamily: 'DMSerif', fontSize: 52, lineHeight: 1.05, color: INK}}>Backyards built for Perth summers</div>
      <div style={{padding: '14px 30px', fontSize: 20, color: '#666'}}>Design, build and planting across the northern suburbs.</div>
      <div
        style={{
          margin: '18px 30px',
          width: 300,
          height: 74,
          borderRadius: 37,
          background: done ? '#2f7d4f' : pressed ? '#0d3b33' : '#14524a',
          color: '#fff',
          fontSize: 24,
          fontWeight: 600,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transform: `scale(${pressed ? 0.94 : 1})`,
        }}
      >
        {done ? 'Request sent ✓' : 'Get a free quote'}
      </div>
    </div>
  );
};

// printed source code
export const Code: React.FC<{lines: string[]; start: number; cps?: number; size?: number}> = ({lines, start, cps = 2.2, size = 26}) => {
  const f = useCurrentFrame();
  const n = Math.floor(Math.max(0, f - start) * cps);
  let used = 0;
  return (
    <div style={{fontFamily: 'PlexMono', fontSize: size, lineHeight: 1.5, color: '#2b2b30', whiteSpace: 'pre'}}>
      {lines.map((l, i) => {
        const show = Math.max(0, Math.min(l.length, n - used));
        used += l.length;
        const col = l.trim().startsWith('//') ? '#8a8a8f' : l.includes('<') ? '#1d4f8f' : '#2b2b30';
        return (
          <div key={i} style={{color: col, opacity: show > 0 || i === 0 ? 1 : 0}}>
            {l.slice(0, show)}
          </div>
        );
      })}
    </div>
  );
};

// a printed card with a spaced label
export const Block: React.FC<{x: number; y: number; w: number; h: number; label: string; start: number; rotate?: number; color?: string}> = ({x, y, w, h, label, start, rotate = 0, color = '#fdfcf8'}) => (
  <Piece x={x} y={y} w={w} h={h} rotate={rotate} start={start} bg={color} height={0.9}>
    <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Inter', fontWeight: 700, fontSize: h * 0.32, letterSpacing: h * 0.05, color: INK}}>{label}</div>
    <Halftone opacity={0.1} />
  </Piece>
);

export const jitter = (seed: number, amp: number) => (rnd(seed) - 0.5) * amp;
export {DAVE_RED};
