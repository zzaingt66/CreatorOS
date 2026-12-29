import React from 'react';
import { DepthLayer, Stage25D } from './engine/Camera25D';
import { ParticlesCanvas } from './engine/ParticlesCanvas';
import { Stickman25D } from './components/Stickman25D';
import { GoldMedal1904, StrychnineBottle } from './components/Props1904';
import { FONT_DISPLAY, PALETTE } from './theme';

export const ThumbnailMaraton1904: React.FC = () => {
  return (
    <Stage25D mood="hook" zoom={1.03}>
      <DepthLayer depth={0}>
        <svg width="1080" height="1920" viewBox="0 0 1080 1920">
          <circle cx="540" cy="860" r="460" fill="rgba(242, 193, 78, 0.22)" />
          <path
            d="M -60,1260 L -60,930 Q 120,830 300,930 Q 540,800 780,930 Q 960,830 1140,930 L 1140,1260 Z"
            fill="#241914"
          />
          <rect x="-100" y="1220" width="1280" height="720" fill="#2A1C13" />
        </svg>
        <ParticlesCanvas mode="toxic" count={42} seed="thumb-tox" opacity={0.85} />
      </DepthLayer>

      <DepthLayer depth={2}>
        <svg width="1080" height="1920" viewBox="0 0 1080 1920">
          <GoldMedal1904 x={220} y={1020} scale={1.0} tilt={-14} />
          <Stickman25D role="hicks" pose="stumble" expression="dizzy_spiral" x={540} y={1540} scale={1.42} />
          <StrychnineBottle x={860} y={1060} scale={1.04} tilt={14} />
        </svg>
      </DepthLayer>

      {/* Upper-third poster headline + extreme stat pill (bottom third kept clean for UI) */}
      <div
        style={{
          position: 'absolute',
          top: 180,
          left: 0,
          right: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        <div
          style={{
            background: '#E23D2D',
            color: '#FFFDF5',
            fontFamily: FONT_DISPLAY,
            fontSize: 38,
            padding: '12px 38px',
            borderRadius: 999,
            border: `7px solid ${PALETTE.ink}`,
            boxShadow: '0 10px 0 rgba(16,10,20,0.9)',
            marginBottom: 24,
          }}
        >
          14 DE 32 SOBREVIVIERON LA META
        </div>
        <div
          style={{
            fontFamily: FONT_DISPLAY,
            fontSize: 108,
            lineHeight: 0.94,
            textAlign: 'center',
            color: '#FFD859',
            WebkitTextStroke: `18px ${PALETTE.ink}`,
            paintOrder: 'stroke fill',
            textShadow: '0 14px 0 rgba(16,10,20,0.95)',
          }}
        >
          ORO CON
          <br />
          <span style={{ color: '#B8FF52' }}>VENENO</span>
        </div>
      </div>
    </Stage25D>
  );
};
