import React from 'react';
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { DepthLayer, Stage25D } from '../engine/Camera25D';
import { ParticlesCanvas } from '../engine/ParticlesCanvas';
import { Stickman25D } from '../components/Stickman25D';
import { GoldMedal1904, VintageCar1904 } from '../components/Props1904';
import { FONT_DISPLAY, PALETTE } from '../theme';

/* --------------------------------------------------------------------------
 * SCENE 08 (894 - 1011f | 29.80s - 33.70s): FRED LORZ TRIUMPHANT ENTRANCE
 * -------------------------------------------------------------------------- */
export const Scene08LorzTriumph: React.FC = () => {
  const frame = useCurrentFrame();
  const zoom = interpolate(frame, [0, 117], [1.0, 1.1]);
  const camY = interpolate(frame, [0, 117], [30, -35]);

  return (
    <Stage25D mood="stadium_gold" camY={camY} zoom={zoom}>
      {/* Z-0: Stadium crowd silhouettes cheering */}
      <DepthLayer depth={0}>
        <svg width="1080" height="1920" viewBox="0 0 1080 1920">
          <rect x="-100" y="760" width="1280" height="440" fill="#322820" />
          {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => {
            const hop = Math.abs(Math.sin(frame * 0.22 + i * 1.1)) * 18;
            return (
              <g key={i} transform={`translate(${45 + i * 92}, ${960 - hop})`}>
                <circle cx="0" cy="-42" r="24" fill="#1C1614" />
                <rect x="-26" y="-14" width="52" height="72" rx="18" fill="#1C1614" />
              </g>
            );
          })}
        </svg>
      </DepthLayer>

      {/* Z-1: Golden stadium track + snapped finish ribbon */}
      <DepthLayer depth={1}>
        <svg width="1080" height="1920" viewBox="0 0 1080 1920">
          <rect x="-120" y="1140" width="1320" height="820" fill="#C49354" />
          <line x1="-120" y1="1350" x2="1200" y2="1350" stroke="#FFFDF5" strokeWidth="16" opacity="0.85" />
        </svg>
        <ParticlesCanvas mode="confetti" count={58} seed="lorz-conf" opacity={0.9} />
      </DepthLayer>

      {/* Z-2: Spotless Fred Lorz celebrating with comic sparkles */}
      <DepthLayer depth={2}>
        <svg width="1080" height="1920" viewBox="0 0 1080 1920">
          <Stickman25D role="lorz" pose="celebrate" expression="happy" x={540} y={1395} scale={1.26} />
          {/* Pristine "fresh & clean" comic sparkles */}
          {[
            { x: 350, y: 820, s: 1.0 },
            { x: 745, y: 785, s: 0.85 },
            { x: 710, y: 1090, s: 0.7 },
          ].map((sp, i) => {
            const p = 0.65 + Math.sin(frame * 0.25 + i * 2) * 0.35;
            return (
              <g key={i} transform={`translate(${sp.x}, ${sp.y}) scale(${sp.s * p})`}>
                <path
                  d="M 0,-36 L 9,-9 L 36,0 L 9,9 L 0,36 L -9,9 L -36,0 L -9,-9 Z"
                  fill="#FFF8C4"
                  stroke={PALETTE.ink}
                  strokeWidth="5"
                />
              </g>
            );
          })}
        </svg>
      </DepthLayer>

      {/* Z-3: Foreground blurred confetti */}
      <DepthLayer depth={3} blur={2.5}>
        <ParticlesCanvas mode="confetti" count={22} seed="lorz-conf-fg" opacity={0.7} foreground />
      </DepthLayer>
    </Stage25D>
  );
};

/* --------------------------------------------------------------------------
 * SCENE 09 (1011 - 1092f | 33.70s - 36.40s): ALMOST RECEIVING GOLD — CONFESS
 * -------------------------------------------------------------------------- */
export const Scene09GoldConfess: React.FC = () => {
  const frame = useCurrentFrame();
  const zoom = interpolate(frame, [0, 81], [1.03, 1.14]);
  const medalY = interpolate(frame, [0, 35, 81], [580, 740, 725], {
    easing: Easing.out(Easing.cubic),
  });

  return (
    <Stage25D mood="stadium_gold" zoom={zoom}>
      <DepthLayer depth={1}>
        <svg width="1080" height="1920" viewBox="0 0 1080 1920">
          <rect x="-120" y="1210" width="1320" height="750" fill="#8C6438" />
        </svg>
      </DepthLayer>

      <DepthLayer depth={2}>
        <svg width="1080" height="1920" viewBox="0 0 1080 1920">
          {/* Gold medal descending from top-left */}
          <GoldMedal1904 x={305} y={medalY} scale={0.96} tilt={Math.sin(frame * 0.12) * 6} />
          {/* Fred Lorz scratching his head nervously before confessing */}
          <Stickman25D role="lorz" pose="confess" expression="panic" x={675} y={1420} scale={1.25} flipX />
        </svg>
      </DepthLayer>
    </Stage25D>
  );
};

/* --------------------------------------------------------------------------
 * SCENE 10 (1092 - 1245f | 36.40s - 41.50s): SEPIA REWIND CAR FLASHBACK
 * -------------------------------------------------------------------------- */
export const Scene10CarFlashback: React.FC = () => {
  const frame = useCurrentFrame();

  // Sub-beat A (0-36f): Cramps on road -> Sub-beat B (36-153f): Riding 18 km in car waving
  const inCar = frame >= 34;
  const carX = interpolate(frame, [34, 153], [210, 820], { extrapolateLeft: 'clamp' });
  const bgScroll = -(frame * 24) % 320;

  return (
    <Stage25D mood="rewind_comic" camX={interpolate(frame, [0, 153], [-60, 80])} zoom={1.04}>
      <DepthLayer depth={0}>
        <svg width="1080" height="1920" viewBox="0 0 1080 1920">
          <path d="M -180,960 Q 320,810 740,910 Q 1040,830 1280,930 L 1280,1240 L -180,1240 Z" fill="#7D6644" />
        </svg>
      </DepthLayer>

      <DepthLayer depth={1}>
        <svg width="1080" height="1920" viewBox="0 0 1080 1920">
          <rect x="-180" y="1140" width="1440" height="820" fill="#B59B70" />
          {/* Passing wooden km milestones */}
          {[0, 1, 2, 3, 4].map((i) => (
            <rect
              key={i}
              x={bgScroll + i * 320 - 80}
              y="1080"
              width="28"
              height="90"
              rx="6"
              fill="#695335"
              stroke={PALETTE.ink}
              strokeWidth="5"
            />
          ))}
        </svg>
      </DepthLayer>

      <DepthLayer depth={2}>
        <svg width="1080" height="1920" viewBox="0 0 1080 1920">
          {!inCar ? (
            <Stickman25D role="lorz" pose="collapse" expression="panic" x={520} y={1365} scale={1.24} />
          ) : (
            <>
              {/* Exhausted rival runner left behind in the dust */}
              <Stickman25D role="hicks" pose="stumble" expression="cough" x={190} y={1360} scale={0.9} />
              {/* Lorz cruising effortlessly waving in the backseat! */}
              <VintageCar1904 x={carX} y={1300} scale={1.22} speed={1.4} showPassengerWave />
            </>
          )}
        </svg>
      </DepthLayer>

      {/* Vintage Film Flashback HUD Badge */}
      <div
        style={{
          position: 'absolute',
          top: 210,
          left: 0,
          right: 0,
          display: 'flex',
          justifyContent: 'center',
          pointerEvents: 'none',
        }}
      >
        <div
          style={{
            background: '#1C1612',
            color: '#F6E5C1',
            fontFamily: FONT_DISPLAY,
            fontSize: 38,
            padding: '12px 34px',
            borderRadius: 16,
            border: `6px solid #F6E5C1`,
            letterSpacing: '2px',
          }}
        >
          {inCar ? '🚗  18 KM EN COCHE' : '◀◀  FLASHBACK'}
        </div>
      </div>
    </Stage25D>
  );
};

/* --------------------------------------------------------------------------
 * SCENE 11 (1245 - 1287f | 41.50s - 42.90s): ¡DESCALIFICADO! STAMP HIT
 * -------------------------------------------------------------------------- */
export const Scene11Disqualified: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Hit-stop slam right on frame 4!
  const stampPop = spring({
    frame: Math.max(0, frame - 3),
    fps,
    config: { damping: 11, stiffness: 320, mass: 0.7 },
  });
  const stampScale = interpolate(stampPop, [0, 1], [2.4, 1.0]);
  const shake = frame >= 3 && frame <= 18 ? interpolate(frame, [3, 18], [1.45, 0]) : 0;
  const flashOpacity = frame >= 3 && frame <= 11 ? interpolate(frame, [3, 11], [0.55, 0]) : 0;

  return (
    <Stage25D mood="stamp_hit" zoom={1.06} shake={shake} flashOpacity={flashOpacity} flashColor="#FF4A3D">
      <DepthLayer depth={1}>
        <svg width="1080" height="1920" viewBox="0 0 1080 1920">
          {/* Comic radial impact burst */}
          {[0, 20, 40, 60, 80, 100, 120, 140, 160, 180, 200, 220, 240, 260, 280, 300, 320, 340].map((deg) => (
            <polygon
              key={deg}
              points="540,940 520,160 560,160"
              fill="rgba(255, 74, 61, 0.14)"
              transform={`rotate(${deg} 540 940)`}
            />
          ))}
        </svg>
      </DepthLayer>

      <DepthLayer depth={2}>
        <svg width="1080" height="1920" viewBox="0 0 1080 1920">
          <Stickman25D role="lorz" pose="idle" expression="shock" x={540} y={1425} scale={1.3} />
        </svg>
      </DepthLayer>

      {/* Colossal Red Disqualified Stamp — cleanly framed above Lorz's shocked eyes */}
      {frame >= 3 && (
        <div
          style={{
            position: 'absolute',
            top: 310,
            left: 0,
            right: 0,
            display: 'flex',
            justifyContent: 'center',
            pointerEvents: 'none',
          }}
        >
          <div
            style={{
              transform: `scale(${stampScale}) rotate(-9deg)`,
              border: '16px solid #FF3B30',
              borderRadius: 24,
              padding: '20px 40px',
              backgroundColor: 'rgba(26, 8, 10, 0.90)',
              color: '#FF3B30',
              fontFamily: FONT_DISPLAY,
              fontSize: 74,
              letterSpacing: '3px',
              boxShadow: '0 18px 40px rgba(0,0,0,0.75)',
              textShadow: '0 4px 0 #17131C',
            }}
          >
            DESCALIFICADO
          </div>
        </div>
      )}
    </Stage25D>
  );
};
