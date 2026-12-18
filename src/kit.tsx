// The collage kit: photo cut-outs, printed accent shapes, misregistration,
// a camera that keeps moving (parallax + depth of field), cutting the curve,
// lens character, printed backgrounds that swap, and the type test.
import React, {createContext, useContext, useMemo} from 'react';
import {
  AbsoluteFill,
  continueRender,
  delayRender,
  Easing,
  Freeze,
  Img,
  interpolate,
  OffthreadVideo,
  staticFile,
  useCurrentFrame,
} from 'remotion';
import {clamp, FilmGrain, Filters, focusHunt, H, INK, keyed, rnd, STEP, W, wobble} from './shared';

export const ACCENT = '#38C3DC';
export const CONTENT_SCALE = 0.64; // keeps all type inside the social text-safe guides (x 170-910, y 220-1700)
export const BRAND_RED = '#EE1D45';
export const DAVE_RED = '#b3241c';
export const PAPER_WHITE = '#f6f3eb';
export const CREAM = '#efe6d2';

const serifHandle = delayRender('serif');
new FontFace('DMSerif', `url(${staticFile('dmserif400.woff2')})`)
  .load()
  .then((f) => {
    document.fonts.add(f);
    continueRender(serifHandle);
  });

// ---------- camera ----------
export type Cam = {x: number; y: number; s: number; focus: number};
const CamCtx = createContext<Cam>({x: 0, y: 0, s: 1, focus: 1});

const p01 = (v: number) => Math.min(1, Math.max(0, v));
// cutting the curve: accelerate into the cut, come out of it at the same speed and decelerate
export const accelInto = (f: number, cut: number, len: number, d: number) => (f <= cut - len ? 0 : d * Math.pow(p01((f - (cut - len)) / len), 3));
export const decelFrom = (f: number, cut: number, len: number, d: number) => (f >= cut + len ? 0 : -d * Math.pow(1 - p01((f - cut) / len), 3));
// a slow drift with soft ends
export const drift = (f: number, a: number, b: number, v0: number, v1: number) =>
  interpolate(f, [a, b], [v0, v1], {...clamp, easing: Easing.inOut(Easing.sin)});
// focus racks: [[frame, depth], ...] with a short eased pull between stops
export const rack = (f: number, stops: [number, number][], dur = 10) => {
  let v = stops[0][1];
  for (let i = 1; i < stops.length; i++) {
    const [s, d] = stops[i];
    v = interpolate(f, [s, s + dur], [v, d], {...clamp, easing: Easing.inOut(Easing.cubic)});
  }
  return v;
};
// short blur spike centred on a cut
export const cutBlur = (f: number, cuts: number[]) => {
  let b = 0;
  for (const c of cuts) b = Math.max(b, interpolate(f, [c - 4, c - 1, c + 1, c + 4], [0, 1, 0.7, 0], clamp));
  return b;
};

const DOF = 3.2; // px of blur per unit of depth away from focus
// one depth layer: moves and scales with the camera by its depth, and goes soft away from focus
export const Plate: React.FC<{depth: number; content?: boolean; maxBlur?: number; children: React.ReactNode}> = ({depth, content = true, maxBlur = 5, children}) => {
  const c = useContext(CamCtx);
  const k = 0.3 + 0.7 * depth;
  const s = 1 + (c.s - 1) * (0.35 + 0.65 * depth);
  const blur = Math.min(maxBlur, Math.abs(depth - c.focus) * DOF);
  return (
    <AbsoluteFill
      style={{
        transform: `translate(${(-c.x * k).toFixed(2)}px, ${(-c.y * k).toFixed(2)}px) scale(${s.toFixed(4)})`,
        transformOrigin: '540px 960px',
        filter: blur > 0.15 ? `blur(${blur.toFixed(2)}px)` : undefined,
      }}
    >
      {content ? <div style={{position: 'absolute', inset: 0, transform: `scale(${CONTENT_SCALE})`, transformOrigin: '540px 960px'}}>{children}</div> : children}
    </AbsoluteFill>
  );
};

// one shot inside the scene, with its own camera
export type Cut = [number, 'x' | 'zoom'];
export const Shot: React.FC<{from: number; to: number; cam: (f: number) => Cam; cuts?: Cut[]; children: React.ReactNode}> = ({from, to, cam, cuts = [], children}) => {
  // cam is driven by the real frame (smooth), the content below steps on twos
  const real = useContext(RealFrame);
  if (real < from || real >= to) return null;
  const c = cam(real);
  let filter: string | undefined;
  for (const [c, axis] of cuts) {
    const mb = cutBlur(real, [c]);
    if (mb > 0.02) filter = axis === 'x' ? `url(#mbx${Math.max(1, Math.round(mb * 4))})` : `blur(${(mb * 7).toFixed(2)}px)`;
  }
  return (
    <CamCtx.Provider value={c}>
      <AbsoluteFill style={{filter}}>{children}</AbsoluteFill>
    </CamCtx.Provider>
  );
};

const RealFrame = createContext(0);

// ---------- printed backgrounds that swap every second or so ----------
export const BgSwap: React.FC<{srcs: string[]; every?: number; filters?: string[]; tint?: string; offset?: number}> = ({srcs, every = 30, filters = [], tint, offset = 0}) => {
  const f = useCurrentFrame();
  const i = Math.floor((f + offset) / every);
  const src = srcs[i % srcs.length];
  const flip = i % 2 ? 'scale(-1, -1)' : 'scale(1, 1)';
  const ox = (rnd(i * 3 + 1) - 0.5) * 160;
  const oy = (rnd(i * 5 + 2) - 0.5) * 160;
  return (
    <div style={{position: 'absolute', left: -260, top: -260, width: W + 520, height: H + 520, overflow: 'hidden'}}>
      <Img
        src={staticFile(src)}
        style={{
          position: 'absolute',
          left: ox - 40,
          top: oy - 40,
          width: W + 600,
          height: H + 600,
          objectFit: 'cover',
          transform: flip,
          filter: filters[i % srcs.length] ?? filters[0],
        }}
      />
      {tint && <div style={{position: 'absolute', inset: 0, background: tint, mixBlendMode: 'color'}} />}
    </div>
  );
};

// ---------- photo cut-outs ----------
import DIMS_JSON from './cutouts.json';
const DIMS = DIMS_JSON as Record<string, [number, number]>;

export const cutoutSize = (name: string, h: number) => [(h * DIMS[name][0]) / DIMS[name][1], h];

export const Cutout: React.FC<{
  name: string;
  x: number;
  y: number;
  h: number;
  rotate?: number;
  start: number;
  outline?: string; // printed outline colour around the cut edge
  fringe?: boolean; // colour layers slightly out of line
  flip?: boolean;
  lift?: number; // how far it sits off the page
  opacity?: number;
}> = ({name, x, y, h, rotate = 0, start, outline, fringe = true, flip = false, lift = 1, opacity = 1}) => {
  const f = useCurrentFrame();
  if (f < start) return null;
  const [w] = cutoutSize(name, h);
  const t = f - start;
  const sc = interpolate(t, [0, 6], [1.1, 1], {...clamp, easing: Easing.out(Easing.cubic)});
  const op = interpolate(t, [0, 2], [0, 1], clamp) * opacity;
  const up = interpolate(t, [0, 6], [1, 0], clamp);
  const jr = up > 0.02 ? (rnd(start * 19 + f) - 0.5) * 1.6 * up : 0;
  const sh = `drop-shadow(${(5 + up * 14) * lift}px ${(8 + up * 20) * lift}px ${(10 + up * 22) * lift}px rgba(10,8,6,${0.34 - up * 0.1}))`;
  const mask = (file: string): React.CSSProperties => ({
    position: 'absolute',
    inset: 0,
    WebkitMaskImage: `url(${staticFile(file)})`,
    WebkitMaskSize: '100% 100%',
  });
  // misregistration drifts a pixel or so with the step, like a loose print run
  const k = Math.floor(f / STEP);
  const mx = 3 + (rnd(k + start) - 0.5) * 1.2;
  const my = -2 + (rnd(k + start + 9) - 0.5) * 1.2;
  return (
    <div
      style={{
        position: 'absolute',
        left: x - w / 2,
        top: y - h / 2,
        width: w,
        height: h,
        transform: `rotate(${rotate + jr}deg) scale(${sc}) ${flip ? 'scaleX(-1)' : ''}`,
        opacity: op,
        filter: sh,
      }}
    >
      {outline && <div style={{...mask(`cutouts/${name}_rim.png`), background: outline, transform: `translate(${mx * 0.6}px, ${-my * 0.8}px)`}} />}
      {fringe && (
        <>
          <div style={{...mask(`cutouts/${name}.png`), background: ACCENT, opacity: 0.9, transform: `translate(${-mx}px, ${-my}px)`}} />
          <div style={{...mask(`cutouts/${name}.png`), background: BRAND_RED, opacity: 0.45, transform: `translate(${mx * 0.8}px, ${my}px)`}} />
        </>
      )}
      <Img src={staticFile(`cutouts/${name}.png`)} style={{position: 'absolute', inset: 0, width: '100%', height: '100%'}} />
    </div>
  );
};

// a flat printed shape in the accent colour, torn or painted
export const PrintShape: React.FC<{
  src: string;
  x: number;
  y: number;
  w: number;
  h: number;
  rotate?: number;
  start: number;
  color?: string;
  opacity?: number;
}> = ({src, x, y, w, h, rotate = 0, start, color = ACCENT, opacity = 1}) => {
  const f = useCurrentFrame();
  if (f < start) return null;
  const t = f - start;
  const sc = interpolate(t, [0, 4], [1.06, 1], clamp);
  return (
    <div
      style={{
        position: 'absolute',
        left: x - w / 2,
        top: y - h / 2,
        width: w,
        height: h,
        transform: `rotate(${rotate}deg) scale(${sc})`,
        opacity: interpolate(t, [0, 2], [0, opacity], clamp),
        filter: 'drop-shadow(3px 5px 6px rgba(10,8,6,0.22))',
      }}
    >
      <div style={{position: 'absolute', inset: 0, background: color, WebkitMaskImage: `url(${staticFile(src)})`, WebkitMaskSize: '100% 100%', filter: 'url(#ink)'}}>
        {/* ink sitting unevenly in the paper */}
        <Img src={staticFile('cartridge_03.jpg')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', mixBlendMode: 'multiply', opacity: 0.45}} />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: 'radial-gradient(rgba(10,40,60,0.55) 1px, transparent 1.7px)',
            backgroundSize: '7px 7px',
            mixBlendMode: 'multiply',
            opacity: 0.35,
          }}
        />
      </div>
    </div>
  );
};

// ---------- type ----------
// headline: letters snap on one by one, then the word settles. Serif or Barlow per the type test.
export const Headline: React.FC<{
  text: string;
  x?: number;
  y: number;
  size: number;
  start: number;
  color?: string;
  fringe?: string;
  rotate?: number;
  dur?: number;
}> = ({text, x = 540, y, size, start, color = INK, fringe = ACCENT, rotate = 0, dur = 12}) => {
  const f = useCurrentFrame();
  if (f < start) return null;
  const chars = text.split('');
  const step = Math.min(dur / chars.length, 1.6);
  const settle = interpolate(f, [start, start + chars.length * step + 8], [1.05, 1], {...clamp, easing: Easing.out(Easing.cubic)});
  return (
    <div
      style={{
        position: 'absolute',
        left: x - 1000,
        top: y - size,
        width: 2000,
        height: size * 2,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        transform: `rotate(${rotate}deg) scale(${settle})`,
        fontFamily: 'DMSerif',
        fontSize: size,
        letterSpacing: -size * 0.015,
        lineHeight: 1,
        color,
        // misregistered colour plate under the black
        textShadow: `${-3}px ${2}px 0 ${fringe}`,
        filter: 'url(#ink)',
        whiteSpace: 'pre',
      }}
    >
      {chars.map((c, i) => (
        <span key={i} style={{opacity: f >= start + i * step ? 1 : 0}}>
          {c}
        </span>
      ))}
    </div>
  );
};

// small spaced sans label on a coloured tag, typed on
export const Tag: React.FC<{
  text: string;
  x: number;
  y: number;
  start: number;
  bg?: string;
  color?: string;
  size?: number;
  rotate?: number;
  cps?: number;
  dot?: string; // blinking dot before the text
}> = ({text, x, y, start, bg = ACCENT, color = INK, size = 25, rotate = 0, cps = 1.3, dot}) => {
  const f = useCurrentFrame();
  if (f < start) return null;
  const t = f - start;
  const n = Math.floor(Math.max(0, t - 2) * cps);
  const sc = interpolate(t, [0, 4], [1.12, 1], {...clamp, easing: Easing.out(Easing.cubic)});
  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        transform: `translate(-50%, -50%) rotate(${rotate}deg) scale(${sc})`,
        filter: 'drop-shadow(2px 3px 3px rgba(10,8,6,0.28))',
      }}
    >
      <div
        style={{
          position: 'relative',
          background: bg,
          padding: `${size * 0.42}px ${size * 0.75}px`,
          fontFamily: 'Inter',
          fontWeight: 700,
          fontSize: size,
          letterSpacing: size * 0.2,
          color,
          whiteSpace: 'pre',
          display: 'flex',
          alignItems: 'center',
          filter: 'url(#ink)',
        }}
      >
        {dot && <span style={{width: size * 0.62, height: size * 0.62, borderRadius: size, background: dot, marginRight: size * 0.6, opacity: Math.floor(f / 10) % 2 ? 0.35 : 1}} />}
        {/* the tag keeps its full width while the letters type on */}
        <span>{text.slice(0, n)}</span>
        <span style={{opacity: 0}}>{text.slice(n)}</span>
        <Img src={staticFile('cartridge_03.jpg')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', mixBlendMode: 'multiply', opacity: 0.4}} />
      </div>
    </div>
  );
};

// a torn piece of printed paper that drops in, with its own content
export const PaperPiece: React.FC<{
  x: number;
  y: number;
  w: number;
  h: number;
  rotate?: number;
  start: number;
  paper?: string;
  mask?: string;
  paperFilter?: string;
  bg?: string;
  children?: React.ReactNode;
}> = ({x, y, w, h, rotate = 0, start, paper, mask, paperFilter, bg = PAPER_WHITE, children}) => {
  const f = useCurrentFrame();
  if (f < start) return null;
  const t = f - start;
  const sc = interpolate(t, [0, 7], [1.1, 1], {...clamp, easing: Easing.out(Easing.cubic)});
  const up = interpolate(t, [0, 7], [1, 0], clamp);
  const jr = up > 0.02 ? (rnd(start * 23 + f) - 0.5) * 1.4 * up : 0;
  return (
    <div
      style={{
        position: 'absolute',
        left: x - w / 2,
        top: y - h / 2,
        width: w,
        height: h,
        transform: `rotate(${rotate + jr}deg) scale(${sc})`,
        opacity: interpolate(t, [0, 2], [0, 1], clamp),
        filter: `drop-shadow(${6 + up * 12}px ${9 + up * 18}px ${12 + up * 20}px rgba(10,8,6,${0.36 - up * 0.1}))`,
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: bg,
          overflow: 'hidden',
          ...(mask ? {WebkitMaskImage: `url(${staticFile(mask)})`, WebkitMaskSize: '100% 100%'} : {}),
        }}
      >
        {paper && <Img src={staticFile(paper)} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', filter: paperFilter}} />}
        {!paper && <Img src={staticFile('cartridge_03.jpg')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', mixBlendMode: 'multiply', opacity: 0.5}} />}
        <div style={{position: 'absolute', inset: 0}}>{children}</div>
      </div>
    </div>
  );
};

// ---------- lens character: slight RGB split and soft blur, only at the frame edges ----------
const useLensMaps = () =>
  useMemo(() => {
    const w = 216;
    const h = 384;
    const make = (fn: (nx: number, ny: number) => [number, number, number, number]) => {
      const c = document.createElement('canvas');
      c.width = w;
      c.height = h;
      const ctx = c.getContext('2d')!;
      const img = ctx.createImageData(w, h);
      for (let y = 0; y < h; y++)
        for (let x = 0; x < w; x++) {
          const nx = (x / (w - 1) - 0.5) * 2;
          const ny = (y / (h - 1) - 0.5) * 2;
          const [r, g, b, a] = fn(nx, ny);
          const i = (y * w + x) * 4;
          img.data[i] = r;
          img.data[i + 1] = g;
          img.data[i + 2] = b;
          img.data[i + 3] = a;
        }
      ctx.putImageData(img, 0, 0);
      return c.toDataURL('image/png');
    };
    const disp = make((nx, ny) => {
      const r2 = Math.min(1, (nx * nx + ny * ny) / 2);
      return [Math.round(127.5 + 127 * nx * r2), Math.round(127.5 + 127 * ny * r2), 128, 255];
    });
    const edge = make((nx, ny) => {
      const r = Math.sqrt((nx * nx + ny * ny) / 2);
      const a = p01((r - 0.5) / 0.45);
      return [255, 255, 255, Math.round(255 * a * a * (3 - 2 * a))];
    });
    return {disp, edge};
  }, []);

const LensFilter: React.FC<{split: number; soft: number}> = ({split, soft}) => {
  const {disp, edge} = useLensMaps();
  const ch = (r: number, g: number, b: number) => `${r} 0 0 0 0  0 ${g} 0 0 0  0 0 ${b} 0 0  0 0 0 1 0`;
  return (
    <svg width={0} height={0} style={{position: 'absolute'}}>
      <defs>
        <filter id="lens" filterUnits="userSpaceOnUse" x={0} y={0} width={W} height={H} colorInterpolationFilters="sRGB">
          <feImage href={disp} x={0} y={0} width={W} height={H} preserveAspectRatio="none" result="dm" />
          <feImage href={edge} x={0} y={0} width={W} height={H} preserveAspectRatio="none" result="em" />
          <feDisplacementMap in="SourceGraphic" in2="dm" scale={split} xChannelSelector="R" yChannelSelector="G" result="dR" />
          <feDisplacementMap in="SourceGraphic" in2="dm" scale={-split} xChannelSelector="R" yChannelSelector="G" result="dB" />
          <feColorMatrix in="dR" type="matrix" values={ch(1, 0, 0)} result="r" />
          <feColorMatrix in="SourceGraphic" type="matrix" values={ch(0, 1, 0)} result="g" />
          <feColorMatrix in="dB" type="matrix" values={ch(0, 0, 1)} result="b" />
          <feComposite in="r" in2="g" operator="arithmetic" k2={1} k3={1} result="rg" />
          <feComposite in="rg" in2="b" operator="arithmetic" k2={1} k3={1} result="rgb" />
          <feGaussianBlur in="rgb" stdDeviation={soft} result="soft" />
          <feComposite in="soft" in2="em" operator="in" result="softEdge" />
          <feMerge>
            <feMergeNode in="rgb" />
            <feMergeNode in="softEdge" />
          </feMerge>
        </filter>
        {[1, 2, 3, 4].map((i) => (
          <filter key={i} id={`mbx${i}`} filterUnits="userSpaceOnUse" x={-3000} y={-3000} width={9000} height={9000}>
            <feGaussianBlur stdDeviation={`${i * 9} 1`} />
          </filter>
        ))}
      </defs>
    </svg>
  );
};

// ---------- the scene shell ----------
// A sheet slides in at the start and out at the end (with holds). Inside it the
// shots run with their own moving cameras. Paper content steps on twos; the
// camera, focus, lens and film run at the full frame rate.
export const SceneShell: React.FC<{
  frames: number;
  slideIn: [number, number];
  slideOut: [number, number];
  moves: number[];
  hunts?: number[];
  dust?: string;
  leak?: string;
  dustOpacity?: number;
  leakOpacity?: number;
  lensSplit?: number; // per-scene lens character: RGB split at the edges
  lensSoft?: number; // and edge softness
  children: React.ReactNode;
}> = ({slideIn, slideOut, moves, hunts = [], dust, leak, dustOpacity = 0.4, leakOpacity = 0.4, lensSplit = 9, lensSoft = 3.2, children}) => {
  const f = useCurrentFrame();
  const sf = Math.floor(f / STEP) * STEP;
  const k = Math.floor(f / STEP);
  const stops: [number, number][] = [
    [slideIn[0], 2050],
    [slideIn[1], 0],
    [slideOut[0], 0],
    [slideOut[1], -2100],
  ];
  const sy0 = keyed(sf, stops);
  const moving = Math.abs(sy0 - keyed(sf - STEP, stops)) > 2;
  const sy = sy0 + (moving ? (rnd(k * 3 + 1) - 0.5) * 8 : 0);
  const sx = moving ? (rnd(k * 5 + 2) - 0.5) * 8 : 0;
  const pr = moving ? (rnd(k * 7 + 3) - 0.5) * 0.5 : 0;
  const wob = wobble(f, moves);
  const hunt = focusHunt(f, hunts);
  const boil = (k % 4) + 1;
  const flicker = 1 + (rnd(k * 11) - 0.5) * 0.025;
  return (
    <AbsoluteFill style={{backgroundColor: '#1d1c1b', overflow: 'hidden'}}>
      <Filters seed={boil * 7} />
      <LensFilter split={lensSplit} soft={lensSoft} />
      <RealFrame.Provider value={f}>
        <AbsoluteFill style={{filter: process.env.REMOTION_NOLENS ? undefined : 'url(#lens)'}}>
          <AbsoluteFill
            style={{
              transform: `translate(${wob.x}px, ${wob.y}px) rotate(${wob.r}deg) scale(${1.006 + hunt * 0.0012})`,
              filter: `${hunt > 0.01 ? `blur(${hunt}px) ` : ''}brightness(${flicker})`,
            }}
          >
            {/* the table under the sheet */}
            <AbsoluteFill style={{filter: 'blur(1.6px) brightness(0.55)'}}>
              <Img src={staticFile('bg/dark_grid_distressed.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', transform: 'rotate(90deg) scale(1.8)'}} />
            </AbsoluteFill>
            {/* the sheet everything is printed on */}
            <div
              style={{
                position: 'absolute',
                left: -50,
                top: -50,
                width: W + 100,
                height: H + 100,
                overflow: 'hidden',
                transform: `translate(${sx}px, ${sy}px) rotate(${0.6 + pr}deg)`,
                boxShadow: '14px 22px 46px rgba(0,0,0,0.5), 3px 4px 8px rgba(0,0,0,0.35)',
                background: PAPER_WHITE,
              }}
            >
              <div style={{position: 'absolute', left: 50, top: 50, width: W, height: H}}>
                <Freeze frame={sf}>{children}</Freeze>
              </div>
            </div>
            {/* boiling paper fibre */}
            <Img
              src={staticFile('cartridge_03.jpg')}
              style={{
                position: 'absolute',
                left: -60 + (boil % 2) * 23,
                top: -60 + Math.floor(boil / 2) * 19,
                width: W + 120,
                height: H + 120,
                objectFit: 'cover',
                mixBlendMode: 'multiply',
                opacity: 0.12,
                transform: `rotate(${boil * 90}deg) scale(1.8)`,
              }}
            />
            {/* one light source, top left */}
            <AbsoluteFill style={{mixBlendMode: 'multiply', background: 'linear-gradient(135deg, rgba(255,255,255,1) 30%, rgba(228,220,208,1) 100%)'}} />
            <AbsoluteFill style={{mixBlendMode: 'multiply', background: 'radial-gradient(ellipse 85% 70% at 42% 36%, rgba(255,255,255,1) 55%, rgba(196,186,172,1) 100%)'}} />
          </AbsoluteFill>
        </AbsoluteFill>
      </RealFrame.Provider>
      {dust && (
        <AbsoluteFill style={{mixBlendMode: 'screen', opacity: dustOpacity}}>
          <OffthreadVideo src={staticFile(dust)} muted style={{width: '100%', height: '100%'}} />
        </AbsoluteFill>
      )}
      {leak && (
        <AbsoluteFill
          style={{
            mixBlendMode: 'screen',
            opacity: leakOpacity,
            // keep the warm leak, lose the sprocket holes along the top
            WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, transparent 9%, black 20%)',
          }}
        >
          <OffthreadVideo src={staticFile(leak)} muted style={{width: '100%', height: '100%'}} />
        </AbsoluteFill>
      )}
      <FilmGrain seed={f} opacity={0.16} />
    </AbsoluteFill>
  );
};

// a full-frame svg layer inside a plate (for pencil and line work)
export const SvgLayer: React.FC<{children: React.ReactNode; w?: number; h?: number; blend?: boolean}> = ({children, w = W, h = H, blend = true}) => (
  <svg width={w} height={h} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', mixBlendMode: blend ? 'multiply' : 'normal'}}>
    {children}
  </svg>
);
