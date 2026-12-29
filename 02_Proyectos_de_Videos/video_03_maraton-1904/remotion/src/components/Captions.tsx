import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import timings from '../data/timings.json';
import { FONT_DISPLAY, PALETTE } from '../theme';

interface CaptionBlock {
  text: string;
  s: number;
  e: number;
  tone: string;
}

const TONE_COLOR: Record<string, string> = {
  white: '#FFFFFF',
  gold: '#FFD859',
  toxic: '#B8FF52',
  red: '#FF5747',
  blue: '#62D6FF',
};

export const Captions: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const blocks = timings.blocks as CaptionBlock[];
  const active = blocks.find((b) => t >= b.s - 0.02 && t <= b.e + 0.04);

  if (!active) return null;

  const localFrame = Math.max(0, Math.round((t - active.s) * fps));
  const pop = spring({
    frame: localFrame,
    fps,
    config: { damping: 14, stiffness: 320, mass: 0.55 },
  });
  const scale = interpolate(pop, [0, 1], [0.82, 1.0]);
  const color = TONE_COLOR[active.tone] ?? '#FFFFFF';

  return (
    <AbsoluteFill
      style={{
        pointerEvents: 'none',
        justifyContent: 'flex-end',
        alignItems: 'center',
        paddingBottom: 445, // Clean 9:16 safe zone (~23.2% from bottom)
      }}
    >
      <div
        style={{
          transform: `scale(${scale})`,
          fontFamily: FONT_DISPLAY,
          fontSize: active.text.length > 12 ? 68 : 78,
          fontWeight: 900,
          letterSpacing: '-0.5px',
          textAlign: 'center',
          textTransform: 'uppercase',
          color,
          WebkitTextStroke: `15px ${PALETTE.ink}`,
          paintOrder: 'stroke fill',
          textShadow: '0 8px 0 rgba(16, 10, 20, 0.92), 0 14px 28px rgba(0, 0, 0, 0.55)',
          padding: '0 44px',
          lineHeight: 1.08,
        }}
      >
        {active.text}
      </div>
    </AbsoluteFill>
  );
};
