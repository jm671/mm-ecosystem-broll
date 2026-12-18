// Shared printed props for Nathan's Wix Headless and Wix Studio 2 videos.
import React from 'react';
import {Easing, interpolate, useCurrentFrame} from 'remotion';
import {clamp, Halftone, INK, Piece} from './shared';
import {ACCENT} from './kit';

// a printed chat thread: bubbles appear at their frames
export const Chat: React.FC<{msgs: [string, number, 'me' | 'ai'][]; title?: string; size?: number}> = ({msgs, title = 'Claude', size = 26}) => {
  const f = useCurrentFrame();
  return (
    <div style={{position: 'absolute', inset: 0, background: '#f4f1ea', fontFamily: 'Inter', padding: 28}}>
      <div style={{fontFamily: 'PlexMono', fontSize: size * 0.7, letterSpacing: 3, color: '#8a8a8f', marginBottom: 16}}>{title.toUpperCase()}</div>
      {msgs.map(([t, s, who], i) => {
        if (f < s) return null;
        const p = interpolate(f - s, [0, 5], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});
        return (
          <div key={i} style={{display: 'flex', justifyContent: who === 'me' ? 'flex-end' : 'flex-start', marginBottom: 12, opacity: p, transform: `translateY(${(1 - p) * 20}px)`}}>
            <div style={{maxWidth: '80%', padding: `${size * 0.5}px ${size * 0.7}px`, borderRadius: 18, background: who === 'me' ? '#e3ddd0' : '#fff', fontSize: size, color: INK, border: '2px solid #e0dbd0'}}>{t}</div>
          </div>
        );
      })}
    </div>
  );
};

// a rigid drag-and-drop editor template
export const EditorPage: React.FC = () => (
  <div style={{position: 'absolute', inset: 0, background: '#eceae4', fontFamily: 'Inter'}}>
    <div style={{height: 54, background: '#2b2b30', color: '#ddd', fontSize: 20, display: 'flex', alignItems: 'center', padding: '0 20px', gap: 20}}>
      <span>Add +</span><span>Sections</span><span>Themes</span><span style={{marginLeft: 'auto'}}>Publish</span>
    </div>
    {[0, 1, 2].map((r) => (
      <div key={r} style={{margin: 20, height: 190, border: '3px dashed #a9a6a0', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#8a877f', fontSize: 24}}>
        Drag a section here
      </div>
    ))}
  </div>
);

// a printed wireframe
export const Wireframe: React.FC = () => (
  <div style={{position: 'absolute', inset: 0, background: '#fbfaf6', padding: 24}}>
    <div style={{height: 26, width: '40%', background: '#1e1e21', borderRadius: 4}} />
    <div style={{marginTop: 20, height: 200, background: ACCENT, opacity: 0.55, borderRadius: 10}} />
    <div style={{marginTop: 18, display: 'flex', gap: 14}}>
      {[0, 1, 2].map((i) => (
        <div key={i} style={{flex: 1, height: 120, border: '3px solid #1e1e21', borderRadius: 8}} />
      ))}
    </div>
    <div style={{marginTop: 18, height: 14, width: '80%', background: '#bbb'}} />
    <div style={{marginTop: 10, height: 14, width: '60%', background: '#bbb'}} />
  </div>
);

// a printed box with a big label, used as a platform node
export const Node: React.FC<{x: number; y: number; w: number; h: number; label: string; sub?: string; start: number; rotate?: number; dark?: boolean}> = ({x, y, w, h, label, sub, start, rotate = 0, dark}) => (
  <Piece x={x} y={y} w={w} h={h} rotate={rotate} start={start} bg={dark ? '#1f1f24' : '#fdfcf8'} height={1}>
    <div style={{position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', fontFamily: 'Inter', color: dark ? '#f6f3eb' : INK}}>
      <div style={{fontWeight: 700, fontSize: h * 0.2, letterSpacing: h * 0.025}}>{label}</div>
      {sub && <div style={{fontFamily: 'PlexMono', fontSize: h * 0.09, marginTop: 8, opacity: 0.7, letterSpacing: 2}}>{sub}</div>}
    </div>
    <Halftone opacity={0.1} />
  </Piece>
);
