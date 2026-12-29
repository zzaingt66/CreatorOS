import React, { createContext, useContext } from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { MOODS, SceneMood } from '../theme';

interface CameraState {
  camX: number;
  camY: number;
  zoom: number;
  rotate: number;
  mood: SceneMood;
}

const CameraContext = createContext<CameraState>({
  camX: 0,
  camY: 0,
  zoom: 1,
  rotate: 0,
  mood: MOODS.day_sepia,
});

export const useCamera25D = () => useContext(CameraContext);

interface Stage25DProps {
  mood: keyof typeof MOODS;
  camX?: number;
  camY?: number;
  zoom?: number;
  rotate?: number;
  shake?: number;
  flashOpacity?: number;
  flashColor?: string;
  children: React.ReactNode;
}

export const Stage25D: React.FC<Stage25DProps> = ({
  mood: moodKey,
  camX = 0,
  camY = 0,
  zoom = 1,
  rotate = 0,
  shake = 0,
  flashOpacity = 0,
  flashColor = '#FFF8E7',
  children,
}) => {
  const frame = useCurrentFrame();
  const mood = MOODS[moodKey] ?? MOODS.day_sepia;

  // Deterministic high-frequency micro-shake when shake > 0
  const shakeX = shake > 0 ? Math.sin(frame * 17.3) * shake * 18 : 0;
  const shakeY = shake > 0 ? Math.cos(frame * 23.7) * shake * 14 : 0;
  const shakeRot = shake > 0 ? Math.sin(frame * 13.1) * shake * 1.4 : 0;

  return (
    <CameraContext.Provider
      value={{
        camX: camX + shakeX,
        camY: camY + shakeY,
        zoom,
        rotate: rotate + shakeRot,
        mood,
      }}
    >
      <AbsoluteFill
        style={{
          overflow: 'hidden',
          background: `linear-gradient(180deg, ${mood.bgTop} 0%, ${mood.bgMid} 54%, ${mood.bgBottom} 100%)`,
          filter: mood.gradeFilter,
          perspective: '1200px',
        }}
      >
        {/* Main 2.5D scene layers */}
        <AbsoluteFill
          style={{
            transform: `scale(${zoom}) rotate(${rotate + shakeRot}deg)`,
            transformOrigin: '50% 50%',
          }}
        >
          {children}
        </AbsoluteFill>

        {/* Directional volumetric light rays (screen blend) */}
        <AbsoluteFill
          style={{
            pointerEvents: 'none',
            mixBlendMode: 'screen',
            opacity: mood.lightOpacity,
          }}
        >
          <svg
            width="1080"
            height="1920"
            viewBox="0 0 1080 1920"
            style={{ width: '100%', height: '100%' }}
          >
            <defs>
              <linearGradient
                id={`lightRay-${moodKey}`}
                x1="0%"
                y1="0%"
                x2="0%"
                y2="100%"
              >
                <stop offset="0%" stopColor={mood.lightColor} stopOpacity="0.95" />
                <stop offset="55%" stopColor={mood.lightColor} stopOpacity="0.32" />
                <stop offset="100%" stopColor={mood.lightColor} stopOpacity="0" />
              </linearGradient>
              <radialGradient id={`spotGlow-${moodKey}`} cx="50%" cy="22%" r="65%">
                <stop offset="0%" stopColor={mood.lightColor} stopOpacity="0.55" />
                <stop offset="100%" stopColor={mood.lightColor} stopOpacity="0" />
              </radialGradient>
            </defs>
            <rect width="1080" height="1920" fill={`url(#spotGlow-${moodKey})`} />
            <g transform={`rotate(${mood.lightAngleDeg} 540 0)`}>
              <polygon
                points="140,-120 460,-120 740,1880 -40,1880"
                fill={`url(#lightRay-${moodKey})`}
              />
              <polygon
                points="580,-120 860,-120 1240,1880 760,1880"
                fill={`url(#lightRay-${moodKey})`}
                opacity="0.55"
              />
            </g>
          </svg>
        </AbsoluteFill>

        {/* Atmospheric edge vignette */}
        <AbsoluteFill
          style={{
            pointerEvents: 'none',
            background: `radial-gradient(ellipse at 50% 44%, rgba(0,0,0,0) 38%, rgba(8,5,10,${mood.vignetteOpacity}) 100%)`,
          }}
        />

        {/* Subtle animated 1904 vintage grain / vignette texture */}
        <AbsoluteFill
          style={{
            pointerEvents: 'none',
            opacity: mood.grainOpacity,
            backgroundImage: `radial-gradient(rgba(255,244,214,0.35) 1px, transparent 0)`,
            backgroundSize: '6px 6px',
            transform: `translate(${(frame % 3) * 2}px, ${((frame * 2) % 3) * 2}px)`,
          }}
        />

        {/* Impact / Transition Flash */}
        {flashOpacity > 0.005 && (
          <AbsoluteFill
            style={{
              pointerEvents: 'none',
              backgroundColor: flashColor,
              opacity: Math.min(1, flashOpacity),
              mixBlendMode: 'screen',
            }}
          />
        )}
      </AbsoluteFill>
    </CameraContext.Provider>
  );
};

interface DepthLayerProps {
  /**
   * 0 = distant sky/horizon (0.15x parallax)
   * 1 = midground architecture/hills (0.55x parallax)
   * 2 = hero action plane (1.0x parallax)
   * 3 = foreground framing elements (1.65x parallax + optional depth blur)
   */
  depth: 0 | 1 | 2 | 3;
  blur?: number;
  offsetX?: number;
  offsetY?: number;
  scale?: number;
  opacity?: number;
  style?: React.CSSProperties;
  children: React.ReactNode;
}

const PARALLAX_FACTORS: Record<0 | 1 | 2 | 3, number> = {
  0: 0.16,
  1: 0.54,
  2: 1.0,
  3: 1.68,
};

export const DepthLayer: React.FC<DepthLayerProps> = ({
  depth,
  blur = 0,
  offsetX = 0,
  offsetY = 0,
  scale = 1,
  opacity = 1,
  style,
  children,
}) => {
  const { camX, camY } = useCamera25D();
  const factor = PARALLAX_FACTORS[depth];
  const tx = -camX * factor + offsetX;
  const ty = -camY * factor + offsetY;

  return (
    <AbsoluteFill
      style={{
        transform: `translate3d(${tx}px, ${ty}px, 0) scale(${scale})`,
        filter: blur > 0 ? `blur(${blur}px)` : undefined,
        opacity,
        pointerEvents: 'none',
        ...style,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};
