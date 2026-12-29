import React from 'react';
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { DepthLayer, Stage25D } from '../engine/Camera25D';
import { ParticlesCanvas } from '../engine/ParticlesCanvas';
import { Stickman25D } from '../components/Stickman25D';
import { VintageCar1904, WildDog } from '../components/Props1904';
import { FONT_DISPLAY, PALETTE } from '../theme';

/* --------------------------------------------------------------------------
 * SCENE 05 (510 - 594f | 17.00s - 19.80s): JUDGES' CARS WALLS OF DUST
 * -------------------------------------------------------------------------- */
export const Scene05DustWall: React.FC = () => {
  const frame = useCurrentFrame();

  const camX = interpolate(frame, [0, 84], [-110, 125]);
  const carX = interpolate(frame, [0, 84], [520, 960]);
  const fenceShift = -(frame * 26) % 240;

  return (
    <Stage25D mood="dust_chaos" camX={camX} zoom={1.05} shake={0.28}>
      {/* Z-0: Hazy ochre sky & distant hills */}
      <DepthLayer depth={0}>
        <svg width="1080" height="1920" viewBox="0 0 1080 1920">
          <path d="M -200,980 Q 220,760 600,880 Q 980,760 1320,940 L 1320,1260 L -200,1260 Z" fill="#8C582B" />
        </svg>
      </DepthLayer>

      {/* Z-1: Wooden roadside fence zooming past + background dust */}
      <DepthLayer depth={1}>
        <svg width="1080" height="1920" viewBox="0 0 1080 1920">
          <rect x="-200" y="1060" width="1480" height="900" fill="#B57B43" />
          <line x1="-200" y1="1010" x2="1280" y2="1010" stroke="#5A3619" strokeWidth="14" />
          <line x1="-200" y1="1065" x2="1280" y2="1065" stroke="#5A3619" strokeWidth="14" />
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
            <rect
              key={i}
              x={fenceShift + i * 240 - 120}
              y="960"
              width="24"
              height="145"
              rx="4"
              fill="#5A3619"
              stroke={PALETTE.ink}
              strokeWidth="5"
            />
          ))}
        </svg>
        <ParticlesCanvas mode="heavy_dust" count={65} seed="dust-bg" opacity={0.8} />
      </DepthLayer>

      {/* Z-2: Judges' 1904 Vintage Car kicking dust onto coughing runners */}
      <DepthLayer depth={2}>
        <svg width="1080" height="1920" viewBox="0 0 1080 1920">
          <Stickman25D role="garcia" pose="run" expression="cough" x={165} y={1365} scale={0.94} phase={1} />
          <Stickman25D role="hicks" pose="run" expression="cough" x={335} y={1390} scale={0.92} phase={3} />
          <VintageCar1904 x={carX} y={1295} scale={1.15} speed={1.5} />
        </svg>
      </DepthLayer>

      {/* Z-3: Dense foreground blurred dust wall rolling across camera */}
      <DepthLayer depth={3} blur={5}>
        <ParticlesCanvas mode="heavy_dust" count={52} seed="dust-fg" opacity={0.95} foreground />
      </DepthLayer>
    </Stage25D>
  );
};

/* --------------------------------------------------------------------------
 * SCENE 06 (594 - 711f | 19.80s - 23.70s): WILLIAM GARCIA COLLAPSE
 * -------------------------------------------------------------------------- */
export const Scene06Collapse: React.FC = () => {
  const frame = useCurrentFrame();

  // Collapse hit right on "colapsó" (~frame 46)
  const isCollapsed = frame >= 46;
  const hitWindow = frame >= 46 && frame <= 62;
  const shake = hitWindow ? interpolate(frame, [46, 62], [1.2, 0]) : 0;
  const flashOpacity = hitWindow ? interpolate(frame, [46, 51, 62], [0.42, 0.16, 0]) : 0;
  const zoom = interpolate(frame, [0, 46, 117], [1.0, 1.08, 1.18], { easing: Easing.out(Easing.cubic) });

  // Pulsing internal hemorrhage warning aura
  const dangerPulse = isCollapsed ? 0.55 + Math.sin(frame * 0.35) * 0.35 : 0;

  return (
    <Stage25D
      mood="danger"
      zoom={zoom}
      rotate={isCollapsed ? -2.2 : 1.0}
      shake={shake}
      flashOpacity={flashOpacity}
      flashColor="#FF5240"
    >
      <DepthLayer depth={0}>
        <svg width="1080" height="1920" viewBox="0 0 1080 1920">
          <circle cx="540" cy="960" r="460" fill="rgba(226, 61, 45, 0.18)" />
        </svg>
        <ParticlesCanvas mode="heavy_dust" count={48} seed="col-dust" opacity={0.65} />
      </DepthLayer>

      <DepthLayer depth={1}>
        <svg width="1080" height="1920" viewBox="0 0 1080 1920">
          <rect x="-120" y="1190" width="1320" height="780" fill="#4A1F16" />
          <ellipse cx="540" cy="1340" rx="410" ry="62" fill="#2A0E0A" opacity="0.65" />
        </svg>
      </DepthLayer>

      <DepthLayer depth={2}>
        <svg width="1080" height="1920" viewBox="0 0 1080 1920">
          {/* Comic dust cloud inhaled */}
          {!isCollapsed && (
            <g opacity={0.8}>
              <circle cx="660" cy="910" r="78" fill="#C98A4B" />
              <circle cx="745" cy="870" r="64" fill="#B5753C" />
              <circle cx="620" cy="850" r="52" fill="#D99B58" />
            </g>
          )}

          <Stickman25D
            role="garcia"
            pose={isCollapsed ? 'collapse' : 'stumble'}
            expression={isCollapsed ? 'exhausted' : 'cough'}
            x={510}
            y={1355}
            scale={1.32}
          />

          {/* Internal red pulse radar on torso once collapsed */}
          {isCollapsed && (
            <g transform="translate(555, 1185)">
              <circle r={42 + dangerPulse * 48} fill="none" stroke="#FF4A3D" strokeWidth="10" opacity={dangerPulse} />
              <circle r={22 + dangerPulse * 26} fill="rgba(255, 74, 61, 0.35)" />
            </g>
          )}
        </svg>
      </DepthLayer>

      <DepthLayer depth={3} blur={4}>
        <ParticlesCanvas mode="dust" count={32} seed="col-fg" opacity={0.5} foreground />
      </DepthLayer>
    </Stage25D>
  );
};

/* --------------------------------------------------------------------------
 * SCENE 07 (711 - 894f | 23.70s - 29.80s): LEN TAUNYANE CHASED BY DOG + 9TH
 * -------------------------------------------------------------------------- */
export const Scene07DogChase: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const camX = interpolate(frame, [0, 183], [-120, 140]);
  const stalkScroll = -(frame * 34) % 260;
  const runnerX = interpolate(frame, [0, 125, 183], [590, 710, 680]);
  const dogX = interpolate(frame, [0, 125, 183], [210, 395, 365]);

  // "9.º LUGAR!" pop right on "¡y aun así terminó noveno!" (~frame 118)
  const showNinth = frame >= 118;
  const ninthPop = spring({
    frame: Math.max(0, frame - 118),
    fps,
    config: { damping: 10, stiffness: 230 },
  });

  return (
    <Stage25D mood="comic_action" camX={camX} zoom={1.06} rotate={-1.8}>
      {/* Z-0: Bright golden sky & rolling cornfield hills */}
      <DepthLayer depth={0}>
        <svg width="1080" height="1920" viewBox="0 0 1080 1920">
          <path d="M -200,980 Q 200,820 560,920 Q 920,800 1320,940 L 1320,1240 L -200,1240 Z" fill="#5D823D" />
        </svg>
      </DepthLayer>

      {/* Z-1: Rushing cornstalks + speedlines */}
      <DepthLayer depth={1}>
        <svg width="1080" height="1920" viewBox="0 0 1080 1920">
          <rect x="-200" y="1140" width="1480" height="840" fill="#B58E49" />
          {[0, 1, 2, 3, 4, 5, 6].map((i) => {
            const sx = stalkScroll + i * 260 - 120;
            return (
              <g key={i} transform={`translate(${sx}, 1150)`}>
                <path d="M 0,0 Q 16,-190 -8,-360" fill="none" stroke="#42692B" strokeWidth="20" strokeLinecap="round" />
                <path d="M 4,-140 Q 64,-180 90,-130" fill="none" stroke="#578A38" strokeWidth="16" strokeLinecap="round" />
                <path d="M 0,-230 Q -58,-270 -84,-210" fill="none" stroke="#578A38" strokeWidth="16" strokeLinecap="round" />
                <ellipse cx="14" cy="-265" rx="18" ry="38" fill="#F2C14E" stroke={PALETTE.ink} strokeWidth="6" />
              </g>
            );
          })}
        </svg>
        <ParticlesCanvas mode="speedlines" count={28} seed="chase-spd" opacity={0.65} />
      </DepthLayer>

      {/* Z-2: Wild Dog chasing sprinting Len Taunyane */}
      <DepthLayer depth={2}>
        <svg width="1080" height="1920" viewBox="0 0 1080 1920">
          <WildDog x={dogX} y={1330} scale={1.15} />
          <Stickman25D role="taunyane" pose="sprint" expression="panic" x={runnerX} y={1360} scale={1.16} />
          {/* Comic bark bursts */}
          <g transform={`translate(${dogX + 160}, 1165)`}>
            <polygon
              points="-24,-24 12,-50 18,-10 56,-18 28,16 48,46 8,30 -18,52 -16,12 -52,-2"
              fill="#FFE46B"
              stroke={PALETTE.ink}
              strokeWidth="7"
            />
          </g>
        </svg>
      </DepthLayer>

      {/* Z-3: Blurred foreground grass rushing fast */}
      <DepthLayer depth={3} blur={3.5}>
        <svg width="1080" height="1920" viewBox="0 0 1080 1920">
          {[0, 1, 2, 3, 4].map((i) => (
            <path
              key={i}
              d={`M ${((stalkScroll * 1.8 + i * 320) % 1400) - 140},1920 Q ${((stalkScroll * 1.8 + i * 320) % 1400) - 80},1560 ${((stalkScroll * 1.8 + i * 320) % 1400) - 180},1460`}
              fill="none"
              stroke="#243B16"
              strokeWidth="36"
              strokeLinecap="round"
            />
          ))}
        </svg>
      </DepthLayer>

      {/* Comic 9th Place Badge Pop-in */}
      {showNinth && (
        <div
          style={{
            position: 'absolute',
            top: 230,
            left: 0,
            right: 0,
            display: 'flex',
            justifyContent: 'center',
            transform: `scale(${ninthPop}) rotate(-4deg)`,
            pointerEvents: 'none',
          }}
        >
          <div
            style={{
              background: '#FFD859',
              color: PALETTE.ink,
              fontFamily: FONT_DISPLAY,
              fontSize: 72,
              padding: '16px 46px',
              borderRadius: 24,
              border: `10px solid ${PALETTE.ink}`,
              boxShadow: '0 14px 0 rgba(18,12,16,0.9)',
            }}
          >
            ¡9.º LUGAR!
          </div>
        </div>
      )}
    </Stage25D>
  );
};
