import React from 'react';
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { DepthLayer, Stage25D } from '../engine/Camera25D';
import { ParticlesCanvas } from '../engine/ParticlesCanvas';
import { Stickman25D } from '../components/Stickman25D';
import { GoldMedal1904, StrychnineBottle, WaterWell1904 } from '../components/Props1904';
import { FONT_DISPLAY, PALETTE } from '../theme';

/* --------------------------------------------------------------------------
 * SCENE 01 (0 - 120f | 0.00s - 4.00s): HOOK POSTER — "ORO CON VENENO"
 * -------------------------------------------------------------------------- */
export const Scene01Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const zoom = interpolate(frame, [0, 120], [1.0, 1.09], {
    easing: Easing.out(Easing.cubic),
  });
  const camX = interpolate(frame, [0, 120], [-18, 22]);
  const hitPoison = frame >= 70 && frame <= 84;
  const shake = hitPoison ? interpolate(frame, [70, 84], [1.0, 0]) : 0;
  const flashOpacity = hitPoison ? interpolate(frame, [70, 76, 84], [0.45, 0.2, 0]) : 0;

  const badgeSpring = spring({ frame, fps, config: { damping: 12, stiffness: 180 } });
  const medalFloat = Math.sin(frame * 0.1) * 14;
  const bottleFloat = Math.cos(frame * 0.11) * 16;

  return (
    <Stage25D
      mood="hook"
      camX={camX}
      zoom={zoom}
      rotate={interpolate(frame, [0, 120], [-1.2, 1.2])}
      shake={shake}
      flashOpacity={flashOpacity}
      flashColor="#B8FF52"
    >
      {/* Z-0: Distant 1904 Stadium arches silhouette */}
      <DepthLayer depth={0}>
        <svg width="1080" height="1920" viewBox="0 0 1080 1920">
          <circle cx="540" cy="640" r="390" fill="rgba(242, 193, 78, 0.14)" />
          <path
            d="M -60,1180 L -60,860 Q 120,760 300,860 Q 540,730 780,860 Q 960,760 1140,860 L 1140,1180 Z"
            fill="#241914"
            stroke="#120C09"
            strokeWidth="8"
          />
          {/* Stadium arch cutouts */}
          {[90, 290, 490, 690, 890].map((ax) => (
            <path
              key={ax}
              d={`M ${ax},1150 L ${ax},960 Q ${ax + 50},900 ${ax + 100},960 L ${ax + 100},1150 Z`}
              fill="#3B2618"
            />
          ))}
        </svg>
      </DepthLayer>

      {/* Z-1: Dusty track horizon + ambient particles */}
      <DepthLayer depth={1}>
        <svg width="1080" height="1920" viewBox="0 0 1080 1920">
          <rect x="-120" y="1140" width="1320" height="820" fill="#2A1C13" />
          <polygon points="300,1140 780,1140 1120,1920 -40,1920" fill="#5E3C23" opacity="0.65" />
          <line x1="540" y1="1140" x2="540" y2="1920" stroke="#F2C14E" strokeWidth="6" strokeDasharray="24 28" opacity="0.3" />
        </svg>
        <ParticlesCanvas mode="toxic" count={36} seed="hook-tox" opacity={0.7} />
      </DepthLayer>

      {/* Z-2: Hero — Staggering Hicks + Gold Medal left + Poison Bottle right */}
      <DepthLayer depth={2}>
        <svg width="1080" height="1920" viewBox="0 0 1080 1920">
          <GoldMedal1904 x={225} y={760 + medalFloat} scale={0.82} tilt={-14} />
          <Stickman25D role="hicks" pose="stumble" expression="dizzy_spiral" x={540} y={1360} scale={1.16} />
          <StrychnineBottle x={855} y={840 + bottleFloat} scale={0.86} tilt={13} />
        </svg>
      </DepthLayer>

      {/* Z-3: Foreground blurred framing particles + Top Hook Headline (0-3s silent retention) */}
      <DepthLayer depth={3} blur={3}>
        <ParticlesCanvas mode="dust" count={24} seed="hook-fg" opacity={0.45} foreground />
      </DepthLayer>

      <div
        style={{
          position: 'absolute',
          top: 175,
          left: 0,
          right: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          transform: `scale(${interpolate(badgeSpring, [0, 1], [0.75, 1])})`,
          pointerEvents: 'none',
        }}
      >
        <div
          style={{
            background: '#C83E2B',
            color: '#FFF8E7',
            fontFamily: FONT_DISPLAY,
            fontSize: 30,
            padding: '8px 28px',
            borderRadius: 999,
            border: `5px solid ${PALETTE.ink}`,
            letterSpacing: '2px',
            boxShadow: '0 8px 0 rgba(18,12,16,0.85)',
            marginBottom: 14,
          }}
        >
          JUEGOS OLÍMPICOS · 1904
        </div>
        <div
          style={{
            fontFamily: FONT_DISPLAY,
            fontSize: 84,
            lineHeight: 0.98,
            textAlign: 'center',
            color: '#FFD859',
            WebkitTextStroke: `14px ${PALETTE.ink}`,
            paintOrder: 'stroke fill',
            textShadow: '0 10px 0 rgba(16,10,20,0.9)',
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

/* --------------------------------------------------------------------------
 * SCENE 02 (120 - 273f | 4.00s - 9.10s): ST. LOUIS 1904 + ORGANIZER IDEA
 * -------------------------------------------------------------------------- */
export const Scene02Organizer: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const camX = interpolate(frame, [0, 153], [-95, 55], { easing: Easing.inOut(Easing.quad) });
  const zoom = interpolate(frame, [0, 153], [1.0, 1.12]);
  // Lightbulb pops on "tuvo una idea brillante" (~frame 98)
  const bulbPop = spring({
    frame: Math.max(0, frame - 95),
    fps,
    config: { damping: 10, stiffness: 220 },
  });
  const showBulb = frame >= 95;

  return (
    <Stage25D mood="day_sepia" camX={camX} zoom={zoom}>
      {/* Z-0: Distant clouds & blazing sun */}
      <DepthLayer depth={0}>
        <svg width="1080" height="1920" viewBox="0 0 1080 1920">
          <circle cx="840" cy="360" r="145" fill="#FFF1C2" opacity="0.9" />
          <ellipse cx="260" cy="420" rx="220" ry="62" fill="#F5E5C6" opacity="0.45" />
          <ellipse cx="760" cy="540" rx="260" ry="70" fill="#F5E5C6" opacity="0.35" />
        </svg>
      </DepthLayer>

      {/* Z-1: St. Louis 1904 Wooden Grandstand & Arch */}
      <DepthLayer depth={1}>
        <svg width="1080" height="1920" viewBox="0 0 1080 1920">
          <rect x="-180" y="1060" width="1440" height="900" fill="#B58352" />
          {/* Grandstand roof & columns */}
          <polygon points="-80,760 540,630 1160,760 1160,820 -80,820" fill="#6E4427" stroke={PALETTE.ink} strokeWidth="10" />
          <rect x="-60" y="820" width="1200" height="250" fill="#8C5D38" stroke={PALETTE.ink} strokeWidth="9" />
          {/* Banner */}
          <rect x="250" y="690" width="580" height="96" rx="14" fill="#F6EBD7" stroke={PALETTE.ink} strokeWidth="9" />
          <text
            x="540"
            y="756"
            textAnchor="middle"
            fontFamily={FONT_DISPLAY}
            fontSize="48"
            fill="#7D2B22"
          >
            SAN LUIS · 1904
          </text>
          {/* Tiered seats */}
          {[870, 920, 970, 1020].map((sy) => (
            <line key={sy} x1="-60" y1={sy} x2="1140" y2={sy} stroke="#4A2D18" strokeWidth="10" />
          ))}
        </svg>
      </DepthLayer>

      {/* Z-2: Hero — Organizer James Sullivan with clipboard & lightbulb */}
      <DepthLayer depth={2}>
        <svg width="1080" height="1920" viewBox="0 0 1080 1920">
          <Stickman25D
            role="sullivan"
            pose={showBulb ? 'point_up' : 'idle'}
            expression="smirk"
            x={540}
            y={1410}
            scale={1.25}
            rightHandProp="clipboard"
          />

          {/* Sarcastic "Brilliant Idea" glowing lightbulb (cleanly offset from banner) */}
          {showBulb && (
            <g transform={`translate(765, 650) scale(${bulbPop})`}>
              <circle cx="0" cy="0" r="110" fill="rgba(255, 224, 92, 0.35)" />
              {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
                <line
                  key={deg}
                  x1="0"
                  y1="-88"
                  x2="0"
                  y2="-122"
                  stroke="#FFE66D"
                  strokeWidth="10"
                  strokeLinecap="round"
                  transform={`rotate(${deg})`}
                />
              ))}
              <path
                d="M -46,-10 C -46,-64 46,-64 46,-10 C 46,24 24,38 22,58 L -22,58 C -24,38 -46,24 -46,-10 Z"
                fill="#FFE46B"
                stroke={PALETTE.ink}
                strokeWidth="10"
              />
              <rect x="-20" y="58" width="40" height="24" rx="6" fill="#8C8B94" stroke={PALETTE.ink} strokeWidth="8" />
              <path d="M -14,6 L -6,-18 L 6,-18 L 14,6" fill="none" stroke="#C83E2B" strokeWidth="6" strokeLinecap="round" />
            </g>
          )}
        </svg>
      </DepthLayer>

      {/* Z-3: Foreground blurred vintage bunting pennants passing fast */}
      <DepthLayer depth={3} blur={2.5}>
        <svg width="1080" height="1920" viewBox="0 0 1080 1920">
          <path d="M -180,210 Q 540,360 1260,210" fill="none" stroke={PALETTE.ink} strokeWidth="9" />
          {[0, 1, 2, 3, 4, 5, 6].map((i) => {
            const px = -40 + i * 195;
            const colors = ['#C83E2B', '#F6EBD7', '#2B5294'];
            return (
              <polygon
                key={i}
                points={`${px},252 ${px + 92},268 ${px + 42},385`}
                fill={colors[i % 3]}
                stroke={PALETTE.ink}
                strokeWidth="7"
              />
            );
          })}
        </svg>
      </DepthLayer>
    </Stage25D>
  );
};

/* --------------------------------------------------------------------------
 * SCENE 03 (273 - 345f | 9.10s - 11.50s): DEHYDRATION EXPERIMENT
 * -------------------------------------------------------------------------- */
export const Scene03Dehydration: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const zoom = interpolate(frame, [0, 72], [1.02, 1.15]);
  const cardSpring = spring({ frame, fps, config: { damping: 14, stiffness: 200 } });
  const xProgress = spring({ frame: Math.max(0, frame - 18), fps, config: { damping: 12, stiffness: 240 } });

  return (
    <Stage25D mood="heat" zoom={zoom} rotate={interpolate(frame, [0, 72], [1.5, -1.5])}>
      <DepthLayer depth={0}>
        <svg width="1080" height="1920" viewBox="0 0 1080 1920">
          <circle cx="540" cy="480" r="340" fill="rgba(255, 232, 140, 0.25)" />
        </svg>
        <ParticlesCanvas mode="heat" count={42} seed="heat-03" opacity={0.75} />
      </DepthLayer>

      <DepthLayer depth={2}>
        <svg width="1080" height="1920" viewBox="0 0 1080 1920">
          {/* Vintage Experiment Clipboard Card */}
          <g transform={`translate(540, 780) scale(${interpolate(cardSpring, [0, 1], [0.7, 1])}) rotate(-3)`}>
            <rect x="-345" y="-360" width="690" height="720" rx="34" fill="#6E4223" stroke={PALETTE.ink} strokeWidth="14" />
            <rect x="-305" y="-305" width="610" height="610" rx="18" fill="#F8EED8" stroke={PALETTE.ink} strokeWidth="9" />
            <rect x="-120" y="-395" width="240" height="84" rx="16" fill="#D9A74A" stroke={PALETTE.ink} strokeWidth="10" />
            <text x="0" y="-212" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="36" fill="#7D2B22">
              EXPERIMENTO OFICIAL
            </text>
            <text x="0" y="-145" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="48" fill={PALETTE.ink}>
              DESHIDRATACIÓN
            </text>
            {/* Big blue water droplet */}
            <path
              d="M 0,-60 C 90,52 108,162 0,192 C -108,162 -90,52 0,-60 Z"
              fill="#3CC6F4"
              stroke={PALETTE.ink}
              strokeWidth="12"
            />
            <path d="M -32,68 C -42,102 -26,138 -6,152" fill="none" stroke="rgba(255,255,255,0.55)" strokeWidth="12" strokeLinecap="round" />
            {/* Giant Red Cross slamming over water */}
            <g transform={`scale(${xProgress})`} opacity={xProgress}>
              <line x1="-130" y1="-48" x2="130" y2="205" stroke="#E23D2D" strokeWidth="32" strokeLinecap="round" />
              <line x1="130" y1="-48" x2="-130" y2="205" stroke="#E23D2D" strokeWidth="32" strokeLinecap="round" />
            </g>
          </g>
        </svg>
      </DepthLayer>

      <DepthLayer depth={3} blur={2}>
        <ParticlesCanvas mode="heat" count={22} seed="heat-03-fg" opacity={0.55} foreground />
      </DepthLayer>
    </Stage25D>
  );
};

/* --------------------------------------------------------------------------
 * SCENE 04 (345 - 510f | 11.50s - 17.00s): 2.5D TILTED 40KM ROAD + 1 WELL
 * -------------------------------------------------------------------------- */
export const Scene04SingleWell: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const camY = interpolate(frame, [0, 165], [90, -110], { easing: Easing.inOut(Easing.cubic) });
  const zoom = interpolate(frame, [0, 165], [1.0, 1.14]);
  const wellPop = spring({ frame: Math.max(0, frame - 18), fps, config: { damping: 12, stiffness: 190 } });
  const tempFill = interpolate(frame, [95, 145], [0.45, 0.94], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <Stage25D mood="heat" camY={camY} zoom={zoom}>
      {/* Z-0: Scorching sun & desert ridges */}
      <DepthLayer depth={0}>
        <svg width="1080" height="1920" viewBox="0 0 1080 1920">
          <circle cx="540" cy="430" r="215" fill="#FFE68C" />
          <circle cx="540" cy="430" r="285" fill="rgba(255, 224, 120, 0.28)" />
          <path d="M -80,840 Q 220,680 540,780 Q 860,670 1160,820 L 1160,1100 L -80,1100 Z" fill="#A65526" />
        </svg>
      </DepthLayer>

      {/* Z-1: 2.5D Perspective cracked dirt highway stretching 40 km */}
      <DepthLayer depth={1}>
        <svg width="1080" height="1920" viewBox="0 0 1080 1920">
          <rect x="-120" y="830" width="1320" height="1250" fill="#B86B32" />
          {/* Perspective dirt road */}
          <polygon points="455,830 625,830 1020,1920 60,1920" fill="#D99B58" stroke={PALETTE.ink} strokeWidth="10" />
          {/* Center dashed distance lines */}
          <line x1="540" y1="840" x2="540" y2="1920" stroke="#7A481E" strokeWidth="9" strokeDasharray="34 28" />
          {/* Cracked earth fissures */}
          <path d="M 140,1240 L 230,1290 L 195,1370 M 880,1180 L 810,1245 L 860,1325" stroke="#6E3916" strokeWidth="7" fill="none" strokeLinecap="round" />
          {/* Distance signposts */}
          <g transform="translate(215, 1140)">
            <rect x="-78" y="-42" width="156" height="62" rx="10" fill="#F6EBD7" stroke={PALETTE.ink} strokeWidth="7" />
            <text x="0" y="0" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="34" fill={PALETTE.ink}>
              40 KM
            </text>
          </g>
        </svg>
      </DepthLayer>

      {/* Z-2: Lone Glowing Water Well + 32°C Thermometer */}
      <DepthLayer depth={2}>
        <svg width="1080" height="1920" viewBox="0 0 1080 1920">
          <g transform={`translate(540, 1080) scale(${wellPop})`}>
            <WaterWell1904 x={0} y={0} scale={1.25} />
            <rect x="-220" y="75" width="440" height="66" rx="16" fill="#17131C" stroke="#62D6FF" strokeWidth="4" />
            <text x="0" y="119" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="30" fill="#62D6FF">
              1 SOLO POZO · KM 19
            </text>
          </g>

          {/* 32°C Thermometer graphic on right */}
          <g transform="translate(915, 760)">
            <rect x="-34" y="-210" width="68" height="330" rx="34" fill="#F8EED8" stroke={PALETTE.ink} strokeWidth="10" />
            <circle cx="0" cy="145" r="56" fill="#E23D2D" stroke={PALETTE.ink} strokeWidth="10" />
            <rect
              x="-16"
              y={115 - tempFill * 290}
              width="32"
              height={tempFill * 290 + 30}
              rx="14"
              fill="#E23D2D"
            />
            <text x="0" y="-235" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="48" fill="#FFE8A3" stroke={PALETTE.ink} strokeWidth="10" paintOrder="stroke">
              32°C
            </text>
          </g>
        </svg>
      </DepthLayer>

      {/* Z-3: Shimmering heat dust foreground */}
      <DepthLayer depth={3} blur={2}>
        <ParticlesCanvas mode="heat" count={45} seed="heat-04" opacity={0.7} foreground />
      </DepthLayer>
    </Stage25D>
  );
};
