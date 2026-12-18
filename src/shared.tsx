// Low-level pieces used by the collage kit (kit.tsx) and the scenes: fonts, ink filters,
// line work, stamps, handwriting, paper pieces, phone, grain and camera wobble.
import React from 'react';
import {
  continueRender,
  delayRender,
  Easing,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
} from 'remotion';

// ---------- fonts ----------
const fontHandle = delayRender('fonts');
Promise.all([
  new FontFace('Barlow800', `url(${staticFile('barlow800.woff2')})`).load(),
  new FontFace('PlexMono', `url(${staticFile('plexmono500.woff2')})`).load(),
  new FontFace('Caveat', `url(${staticFile('caveat600.woff2')})`).load(),
  new FontFace('Inter', `url(${staticFile('inter400.woff2')})`, {weight: '400'}).load(),
  new FontFace('Inter', `url(${staticFile('inter600.woff2')})`, {weight: '600'}).load(),
  new FontFace('Inter', `url(${staticFile('inter700.woff2')})`, {weight: '700'}).load(),
]).then((fonts) => {
  fonts.forEach((f) => document.fonts.add(f));
  continueRender(fontHandle);
});

export const W = 1080;
export const H = 1920;
export const INK = '#1e1e21';
export const PENCIL_BLUE = '#2f5f9e';
export const STAMP_RED = '#b3241c';
export const STAMP_NAVY = '#1d2f55';

export const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
export const paperEase = Easing.bezier(0.7, 0, 0.18, 1);

// keyframed value: [[frame, value], ...] with paper easing between stops
export const keyed = (frame: number, stops: [number, number][]) => {
  if (frame <= stops[0][0]) return stops[0][1];
  for (let i = 0; i < stops.length - 1; i++) {
    const [f0, v0] = stops[i];
    const [f1, v1] = stops[i + 1];
    if (frame <= f1) {
      return interpolate(frame, [f0, f1], [v0, v1], {...clamp, easing: paperEase});
    }
  }
  return stops[stops.length - 1][1];
};

// ---------- global SVG filters ----------
export const Filters: React.FC<{seed?: number}> = ({seed = 7}) => (
  <svg width={0} height={0} style={{position: 'absolute'}}>
    <defs>
      {/* rough ink edge, like ink sitting in paper fibre */}
      <filter id="ink" filterUnits="userSpaceOnUse" x="-3000" y="-3000" width="9000" height="9000">
        <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed={seed} result="t" />
        <feDisplacementMap in="SourceGraphic" in2="t" scale="3" xChannelSelector="R" yChannelSelector="G" />
      </filter>
      {/* rubber stamp: rough edge plus speckled gaps where ink didn't take */}
      <filter id="distress" filterUnits="userSpaceOnUse" x="-3000" y="-3000" width="9000" height="9000">
        <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="11" result="t" />
        <feDisplacementMap in="SourceGraphic" in2="t" scale="5" xChannelSelector="R" yChannelSelector="G" result="rough" />
        <feTurbulence type="fractalNoise" baseFrequency="0.55" numOctaves="3" seed="4" result="n" />
        <feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  9 0 0 0 -5.4" result="holes" />
        <feComposite in="rough" in2="holes" operator="out" />
      </filter>
    </defs>
  </svg>
);

// ---------- labels, pencil lines, dimension lines and stamps ----------
export const TypeLabel: React.FC<{text: string; x?: number; y: number; size?: number; start: number; color?: string; cps?: number}> = ({
  text,
  x = 540,
  y,
  size = 38,
  start,
  color = PENCIL_BLUE,
  cps = 1.2,
}) => {
  const frame = useCurrentFrame();
  const n = Math.floor(Math.max(0, frame - start) * cps);
  if (frame < start) return null;
  return (
    <text x={x} y={y} textAnchor="middle" dominantBaseline="central" fontFamily="PlexMono" fontSize={size} fill={color} letterSpacing={4} style={{filter: 'url(#ink)'}}>
      {text.slice(0, n)}
    </text>
  );
};

// a line that draws itself
export const DrawLine: React.FC<{
  d: string;
  start: number;
  dur?: number;
  len?: number;
  color?: string;
  width?: number;
  opacity?: number;
}> = ({d, start, dur = 14, len = 1200, color = PENCIL_BLUE, width = 3, opacity = 0.9}) => {
  const frame = useCurrentFrame();
  const off = interpolate(frame, [start, start + dur], [len, 0], {...clamp, easing: Easing.inOut(Easing.quad)});
  if (frame < start) return null;
  return (
    <path d={d} fill="none" stroke={color} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={len} strokeDashoffset={off} opacity={opacity} style={{filter: 'url(#ink)'}} />
  );
};

// architectural dimension line, grows out from the centre
export const DimLine: React.FC<{cx?: number; y: number; width: number; start: number; dur?: number; color?: string}> = ({
  cx = 540,
  y,
  width,
  start,
  dur = 16,
  color = PENCIL_BLUE,
}) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [start, start + dur], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});
  const ext = interpolate(frame, [start + dur * 0.7, start + dur + 6], [0, 1], clamp);
  if (frame < start) return null;
  const half = (width / 2) * p;
  const l = cx - half;
  const r = cx + half;
  return (
    <g stroke={color} strokeWidth={3} strokeLinecap="round" style={{filter: 'url(#ink)'}} opacity={0.9}>
      <line x1={l} y1={y} x2={r} y2={y} />
      <g opacity={ext}>
        <line x1={l} y1={y - 34} x2={l} y2={y + 34} />
        <line x1={r} y1={y - 34} x2={r} y2={y + 34} />
        <line x1={l - 13} y1={y + 13} x2={l + 13} y2={y - 13} strokeWidth={4.5} />
        <line x1={r - 13} y1={y + 13} x2={r + 13} y2={y - 13} strokeWidth={4.5} />
      </g>
    </g>
  );
};

// rubber stamp that slams down
export const Stamp: React.FC<{label: string; start: number; color: string; x?: number; y?: number; rotate?: number; width?: number; height?: number; size?: number; letterSpacing?: number; labelDx?: number; children?: React.ReactNode}> = ({
  label,
  start,
  color,
  x = 540,
  y = 960,
  rotate = -4,
  width = 680,
  height = 330,
  size = 210,
  letterSpacing = 10,
  labelDx = 0,
  children,
}) => {
  const frame = useCurrentFrame();
  if (frame < start) return null;
  const t = frame - start;
  const scale = interpolate(t, [0, 5], [1.7, 1], {...clamp, easing: Easing.in(Easing.quad)});
  const op = interpolate(t, [0, 4], [0, 0.94], clamp);
  const blur = interpolate(t, [0, 5], [6, 0], clamp);
  return (
    <div
      style={{
        position: 'absolute',
        left: x - width / 2,
        top: y - height / 2,
        width,
        height,
        transform: `rotate(${rotate}deg) scale(${scale})`,
        opacity: op,
        filter: `blur(${blur}px)`,
        mixBlendMode: 'multiply',
      }}
    >
      {/* border from the stamp scan, tinted with a mask */}
      <div
        style={{
          position: 'absolute',
          left: (width - height) / 2,
          top: (height - width) / 2,
          width: height,
          height: width,
          transform: 'rotate(90deg)',
          backgroundColor: color,
          WebkitMaskImage: `url(${staticFile('stamp_rect.png')})`,
          WebkitMaskSize: '100% 100%',
        }}
      />
      <svg width={width} height={height} style={{position: 'absolute', inset: 0}}>
        <text
          x={width / 2 + labelDx}
          y={height / 2 + 6}
          textAnchor="middle"
          dominantBaseline="central"
          fontFamily="Barlow800"
          fontSize={size}
          letterSpacing={letterSpacing}
          fill={color}
          style={{filter: 'url(#distress)'}}
        >
          {label}
        </text>
        {children && <g style={{filter: 'url(#distress)'}}>{children}</g>}
      </svg>
    </div>
  );
};

// ---------- camera wobble, focus hunts, film grain ----------
// tiny damped wobble set off by each paper move, cut or stamp
export const wobble = (frame: number, events: number[]) => {
  let x = 0, y = 0, r = 0;
  events.forEach((e, i) => {
    const t = frame - e;
    if (t < 0 || t > 40) return;
    const d = Math.exp(-t / 7);
    const ph = i * 1.7;
    x += 1.5 * d * Math.sin(t * 0.95 + ph);
    y += 1.1 * d * Math.sin(t * 1.15 + ph + 1);
    r += 0.03 * d * Math.sin(t * 0.8 + ph + 2);
  });
  return {x, y, r};
};

// occasional focus hunt: goes soft, overshoots back, settles sharp
export const focusHunt = (frame: number, starts: number[]) => {
  let b = 0;
  for (const s of starts) {
    const t = frame - s;
    if (t >= 0 && t <= 22) b += interpolate(t, [0, 6, 11, 14, 19], [0, 2.8, 0.15, 0.9, 0], {...clamp, easing: Easing.inOut(Easing.sin)});
  }
  return b;
};

// ================= mixed media kit =================

// whole scene: desk, papers that move under a fixed tripod camera, wobble, focus hunts, night
// The paper world is animated on twos (stop-motion); the camera (wobble, focus, grain) runs at full rate.
export const STEP = 2;

export const rnd = (n: number) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

// fine film grain over everything, new pattern every frame
export const FilmGrain: React.FC<{seed: number; opacity?: number}> = ({seed, opacity = 0.14}) => (
  <svg width={W} height={H} style={{position: 'absolute', inset: 0, mixBlendMode: 'overlay', opacity, pointerEvents: 'none'}}>
    <filter id={`grain${seed % 12}`} x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="0.95" numOctaves="2" seed={seed % 97} stitchTiles="stitch" />
      <feColorMatrix type="saturate" values="0" />
      <feComponentTransfer>
        <feFuncA type="linear" slope="1" />
      </feComponentTransfer>
    </filter>
    <rect width={W} height={H} filter={`url(#grain${seed % 12})`} />
  </svg>
);

// printed halftone dot screen
// a fine printed dot screen over a piece
export const Halftone: React.FC<{opacity?: number; size?: number}> = ({opacity = 0.12, size = 5}) => (
  <div
    style={{
      position: 'absolute',
      inset: 0,
      backgroundImage: 'radial-gradient(rgba(20,20,30,0.9) 0.9px, transparent 1.5px)',
      backgroundSize: `${size}px ${size}px`,
      mixBlendMode: 'multiply',
      opacity,
      pointerEvents: 'none',
    }}
  />
);

export const HandText: React.FC<{
  text: string;
  x?: number;
  y: number;
  size: number;
  width: number;
  start: number;
  dur?: number;
  color?: string;
  rotate?: number;
}> = ({text, x = 540, y, size, width, start, dur = 20, color = GRAPHITE, rotate = 0}) => {
  const frame = useCurrentFrame();
  if (frame < start) return null;
  const p = interpolate(frame, [start, start + dur], [0, 1], clamp);
  const id = 'h' + Math.abs(hash(text + start + x + y));
  const left = x - width / 2 - 20;
  return (
    <g transform={`rotate(${rotate} ${x} ${y})`}>
      <defs>
        <clipPath id={id}>
          <rect x={left} y={y - size} width={(width + 40) * p} height={size * 2} />
        </clipPath>
      </defs>
      <text
        x={x}
        y={y}
        textAnchor="middle"
        dominantBaseline="central"
        fontFamily="Caveat"
        fontSize={size}
        textLength={width}
        lengthAdjust="spacingAndGlyphs"
        fill={color}
        clipPath={`url(#${id})`}
        style={{filter: 'url(#ink)'}}
      >
        {text}
      </text>
    </g>
  );
};

export const GRAPHITE = '#38363a';

const hash = (s: string) => {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
  return h;
};

// a paper cut-out that drops in or slides in
export const Piece: React.FC<{
  src?: string;
  x: number;
  y: number;
  w: number;
  h: number;
  rotate?: number;
  start: number;
  from?: [number, number]; // slide in from offset; omit for a drop
  dur?: number;
  exit?: number; // frame it slides away
  exitTo?: [number, number];
  bg?: string; // plain printed card instead of an image
  shadow?: boolean;
  z?: number;
  height?: number; // how far it sits off the paper: bigger, softer shadow
  children?: React.ReactNode;
}> = ({src, x, y, w, h, rotate = 0, start, from, dur = 14, exit, exitTo = [0, -1400], bg, shadow = true, z, height = 0.5, children}) => {
  const frame = useCurrentFrame();
  if (frame < start) return null;
  const t = frame - start;
  let dx = 0, dy = 0, sc = 1, op = 1, lift = 0;
  if (from) {
    const p = interpolate(t, [0, dur], [0, 1], {...clamp, easing: paperEase});
    dx = from[0] * (1 - p);
    dy = from[1] * (1 - p);
    lift = 1 - p;
  } else {
    sc = interpolate(t, [0, 8], [1.1, 1], {...clamp, easing: Easing.out(Easing.cubic)});
    op = interpolate(t, [0, 3], [0, 1], clamp);
    lift = interpolate(t, [0, 8], [1, 0], clamp);
  }
  let moving = from ? lift : 0;
  if (exit !== undefined && frame >= exit) {
    const p = interpolate(frame, [exit, exit + dur], [0, 1], {...clamp, easing: paperEase});
    dx += exitTo[0] * p;
    dy += exitTo[1] * p;
    moving = Math.max(moving, p > 0 && p < 1 ? 1 : 0);
    lift = Math.max(lift, Math.sin(p * Math.PI));
  }
  // hand-placed: each stepped frame of a move lands slightly off
  const jx = moving > 0.02 ? (rnd(start * 13 + frame) - 0.5) * 7 * moving : 0;
  const jy = moving > 0.02 ? (rnd(start * 17 + frame + 3) - 0.5) * 7 * moving : 0;
  const jr = moving > 0.02 ? (rnd(start * 19 + frame + 7) - 0.5) * 1.4 * moving : 0;
  dx += jx;
  dy += jy;
  const hh = 0.6 + height;
  const sh = shadow
    ? `drop-shadow(${(4 + lift * 14) * hh}px ${(6 + lift * 20) * hh}px ${(7 + lift * 24) * hh}px rgba(30,15,0,${0.3 - lift * 0.08}))`
    : 'none';
  return (
    <div
      style={{
        position: 'absolute',
        left: x - w / 2,
        top: y - h / 2,
        width: w,
        height: h,
        transform: `translate(${dx}px, ${dy}px) rotate(${rotate + jr}deg) scale(${sc})`,
        opacity: op,
        filter: sh,
        zIndex: z,
      }}
    >
      {src && <Img src={staticFile(src)} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'fill'}} />}
      {bg && (
        <div style={{position: 'absolute', inset: 0, background: bg, filter: 'url(#ink)'}}>
          <Img src={staticFile('cartridge_03.jpg')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', mixBlendMode: 'multiply', opacity: 0.55}} />
        </div>
      )}
      <div style={{position: 'absolute', inset: 0, filter: bg ? 'blur(0.3px)' : undefined}}>{children}</div>
      {bg && <Halftone opacity={0.1} />}
    </div>
  );
};

// printed cut-out phone
export const Phone: React.FC<{
  x?: number;
  y: number;
  w?: number;
  h?: number;
  rotate?: number;
  start: number;
  from?: [number, number];
  exit?: number;
  exitTo?: [number, number];
  screenBg?: string;
  children?: React.ReactNode;
}> = ({x = 540, y, w = 440, h = 900, rotate = -2, start, from, exit, exitTo, screenBg = '#f6f5f2', children}) => (
  <Piece x={x} y={y} w={w + 28} h={h + 28} rotate={rotate} start={start} from={from} exit={exit} exitTo={exitTo} height={1}>
    {/* white scissor-cut margin */}
    <div style={{position: 'absolute', inset: 0, background: '#fbfaf7', borderRadius: 70, filter: 'url(#ink)'}} />
    <div style={{position: 'absolute', left: 14, top: 14, width: w, height: h, background: '#151517', borderRadius: 58}}>
      <div style={{position: 'absolute', left: 14, top: 14, right: 14, bottom: 14, background: screenBg, borderRadius: 46, overflow: 'hidden', fontFamily: 'Inter'}}>
        <div style={{position: 'absolute', top: 14, left: '50%', width: 110, height: 30, marginLeft: -55, borderRadius: 20, background: '#151517', zIndex: 5}} />
        {/* printed, not rendered: soften the screen and lay a halftone over it */}
        <div style={{position: 'absolute', inset: 0, filter: 'blur(0.4px) contrast(0.95) saturate(0.88)'}}>{children}</div>
        <Halftone opacity={0.16} />
      </div>
    </div>
    {/* printed-paper grain */}
    <Img src={staticFile('cartridge_03.jpg')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', mixBlendMode: 'multiply', opacity: 0.35, borderRadius: 70}} />
  </Piece>
);

// highlighter stroke drawn left to right
export const Highlight: React.FC<{x: number; y: number; w: number; h?: number; start: number; dur?: number}> = ({x, y, w, h = 46, start, dur = 12}) => {
  const frame = useCurrentFrame();
  if (frame < start) return null;
  const p = interpolate(frame, [start, start + dur], [0, 1], {...clamp, easing: Easing.inOut(Easing.quad)});
  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y - h / 2,
        width: w * p,
        height: h,
        background: '#ffd93b',
        opacity: 0.6,
        mixBlendMode: 'multiply',
        borderRadius: 6,
        filter: 'url(#ink)',
        transform: 'rotate(-0.6deg)',
      }}
    />
  );
};

// coffee ring stain
export const CoffeeRing: React.FC<{x: number; y: number; size: number; rotate?: number; src?: string; opacity?: number}> = ({x, y, size, rotate = 0, src = 'cupring_11.png', opacity = 0.55}) => (
  <div
    style={{
      position: 'absolute',
      left: x - size / 2,
      top: y - size / 2,
      width: size,
      height: size,
      transform: `rotate(${rotate}deg)`,
      backgroundColor: '#6b4321',
      opacity,
      mixBlendMode: 'multiply',
      WebkitMaskImage: `url(${staticFile(src)})`,
      WebkitMaskSize: '100% 100%',
    }}
  />
);

// full-frame svg layer