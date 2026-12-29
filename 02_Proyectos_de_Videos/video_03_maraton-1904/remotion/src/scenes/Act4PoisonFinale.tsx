import React from 'react';
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { DepthLayer, Stage25D } from '../engine/Camera25D';
import { ParticlesCanvas } from '../engine/ParticlesCanvas';
import { Stickman25D } from '../components/Stickman25D';
import { BrandyBottle, GoldMedal1904, StrychnineBottle } from '../components/Props1904';
import { FONT_DISPLAY, PALETTE } from '../theme';

/* --------------------------------------------------------------------------
 * SCENE 12 (1287 - 1485f | 42.90s - 49.50s): HICKS HALLUCINATING + NO WATER
 * -------------------------------------------------------------------------- */
export const Scene12HicksHallucinating: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Disorienting Dutch tilt sway during hallucination
  const sway = Math.sin(frame * 0.085) * 3.8;
  const zoom = interpolate(frame, [0, 198], [1.0, 1.12]);
  // Trainers block water around frame 132 ("Sus entrenadores se negaron a darle agua")
  const showNoWater = frame >= 126;
  const trainerIn = spring({
    frame: Math.max(0, frame - 126),
    fps,
    config: { damping: 14, stiffness: 180 },
  });

  return (
    <Stage25D mood="toxic_delirium" rotate={sway} zoom={zoom}>
      {/* Z-0: Hypnotic hallucination rings */}
      <DepthLayer depth={0}>
        <svg width="1080" height="1920" viewBox="0 0 1080 1920">
          {[1, 2, 3, 4, 5].map((i) => {
            const r = ((frame * 3 + i * 160) % 780) + 90;
            return (
              <circle
                key={i}
                cx="540"
                cy="860"
                r={r}
                fill="none"
                stroke="#8EE03E"
                strokeWidth="8"
                opacity={Math.max(0, 0.35 - r / 2300)}
              />
            );
          })}
        </svg>
        <ParticlesCanvas mode="toxic" count={48} seed="delirium-bg" opacity={0.7} />
      </DepthLayer>

      {/* Z-1: Warped dark track */}
      <DepthLayer depth={1}>
        <svg width="1080" height="1920" viewBox="0 0 1080 1920">
          <rect x="-150" y="1180" width="1380" height="800" fill="#1F2E1A" />
          <polygon points="360,1180 720,1180 1080,1920 0,1920" fill="#324729" opacity="0.65" />
        </svg>
      </DepthLayer>

      {/* Z-2: Stumbling Hicks + Trainers blocking water */}
      <DepthLayer depth={2}>
        <svg width="1080" height="1920" viewBox="0 0 1080 1920">
          <Stickman25D
            role="hicks"
            pose="stumble"
            expression="dizzy_spiral"
            x={showNoWater ? 340 : 540}
            y={1400}
            scale={1.24}
          />
          {showNoWater && (
            <g transform={`translate(${interpolate(trainerIn, [0, 1], [320, 0])}, 0)`}>
              <Stickman25D
                role="trainer"
                pose="reject_water"
                expression="deadpan"
                x={770}
                y={1410}
                scale={1.18}
                flipX
                rightHandProp="water_x"
              />
            </g>
          )}
        </svg>
      </DepthLayer>

      {/* Z-3: Blurred toxic spores foreground */}
      <DepthLayer depth={3} blur={3.5}>
        <ParticlesCanvas mode="toxic" count={26} seed="delirium-fg" opacity={0.65} foreground />
      </DepthLayer>
    </Stage25D>
  );
};

/* --------------------------------------------------------------------------
 * SCENE 13 (1485 - 1656f | 49.50s - 55.20s): HERO 2.5D MACRO — DEADLY COCKTAIL
 * -------------------------------------------------------------------------- */
export const Scene13DeadlyCocktail: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const zoom = interpolate(frame, [0, 171], [1.0, 1.1]);
  const poisonIn = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 13, stiffness: 170 } });
  const eggIn = spring({ frame: Math.max(0, frame - 74), fps, config: { damping: 14, stiffness: 190 } });
  const brandyIn = spring({ frame: Math.max(0, frame - 118), fps, config: { damping: 13, stiffness: 170 } });

  const liquidLevel = interpolate(frame, [24, 80, 130, 165], [15, 78, 118, 168], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const eggDropY = interpolate(frame, [74, 112], [580, 1150], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.in(Easing.quad),
  });

  return (
    <Stage25D mood="macro_poison" zoom={zoom} camY={interpolate(frame, [0, 171], [24, -18])}>
      {/* Z-0: Moody studio spotlight back glow */}
      <DepthLayer depth={0}>
        <svg width="1080" height="1920" viewBox="0 0 1080 1920">
          <ellipse cx="540" cy="1080" rx="460" ry="380" fill="rgba(142, 224, 62, 0.16)" />
        </svg>
        <ParticlesCanvas mode="toxic" count={42} seed="macro-bg" opacity={0.65} />
      </DepthLayer>

      {/* Z-1: Dark wooden apothecary table surface */}
      <DepthLayer depth={1}>
        <svg width="1080" height="1920" viewBox="0 0 1080 1920">
          <rect x="-120" y="1310" width="1320" height="650" fill="#2A1B12" stroke={PALETTE.ink} strokeWidth="10" />
          <ellipse cx="540" cy="1370" rx="340" ry="48" fill="rgba(0,0,0,0.68)" />
        </svg>
      </DepthLayer>

      {/* Z-2: Macro Glass Tumbler + Strychnine + Raw Egg + French Brandy */}
      <DepthLayer depth={2}>
        <svg width="1080" height="1920" viewBox="0 0 1080 1920">
          {/* 1. Strychnine bottle pouring toxic stream from mouth (x=405, y=602) into glass */}
          <g transform={`translate(${interpolate(poisonIn, [0, 1], [-240, 0])}, 0)`}>
            <StrychnineBottle x={245} y={760} scale={0.94} tilt={48} />
            {frame >= 20 && frame <= 85 && (
              <path
                d="M 405,612 Q 480,760 500,1245"
                fill="none"
                stroke="#A8F04A"
                strokeWidth="16"
                strokeLinecap="round"
                strokeDasharray="24 14"
                strokeDashoffset={-frame * 14}
              />
            )}
          </g>

          {/* 2. Raw Egg White + Yolk dropping from top center */}
          {frame >= 74 && (
            <g opacity={eggIn}>
              {/* Cracked top eggshell halves */}
              <g transform="translate(540, 480)">
                <path d="M -86,0 C -86,-72 -12,-92 0,-28 L -28,-8 L -52,-22 Z" fill="#F6EBD7" stroke={PALETTE.ink} strokeWidth="9" transform="rotate(-18)" />
                <path d="M 86,0 C 86,-72 12,-92 0,-28 L 28,-8 L 52,-22 Z" fill="#F6EBD7" stroke={PALETTE.ink} strokeWidth="9" transform="rotate(18)" />
              </g>
              {frame <= 116 && (
                <g transform={`translate(540, ${eggDropY})`}>
                  <ellipse cx="0" cy="0" rx="46" ry="62" fill="rgba(255, 250, 232, 0.85)" stroke={PALETTE.ink} strokeWidth="7" />
                  <circle cx="0" cy="14" r="24" fill="#F5A623" stroke={PALETTE.ink} strokeWidth="6" />
                </g>
              )}
            </g>
          )}

          {/* 3. French Brandy pouring amber stream from bottle mouth (x=678, y=622) into glass */}
          {frame >= 118 && (
            <g transform={`translate(${interpolate(brandyIn, [0, 1], [260, 0])}, 0)`}>
              <BrandyBottle x={835} y={770} scale={0.94} tilt={-48} />
              <path
                d="M 678,622 Q 605,780 582,1245"
                fill="none"
                stroke="#E88B2A"
                strokeWidth="16"
                strokeLinecap="round"
                strokeDasharray="28 12"
                strokeDashoffset={-frame * 16}
              />
            </g>
          )}

          {/* Central Hero Glass Tumbler filling with glowing toxic-amber cocktail */}
          <g transform="translate(540, 1210)">
            {/* Back rim */}
            <ellipse cx="0" cy="-120" rx="136" ry="26" fill="#233022" stroke={PALETTE.ink} strokeWidth="10" />
            {/* Glowing swirling mix */}
            <path
              d={`M -118,${128 - liquidLevel} Q 0,${116 - liquidLevel + Math.sin(frame * 0.2) * 8} 118,${128 - liquidLevel} L 106,136 Q 0,158 -106,136 Z`}
              fill={frame >= 128 ? '#B6A832' : '#8EE03E'}
              opacity="0.92"
            />
            {/* Glass body outline + specular strips */}
            <path
              d="M -136,-120 L -114,142 Q 0,174 114,142 L 136,-120"
              fill="rgba(255,255,255,0.08)"
              stroke={PALETTE.ink}
              strokeWidth="13"
              strokeLinejoin="round"
            />
            <path d="M -98,-76 L -84,110" stroke="rgba(255,255,255,0.42)" strokeWidth="14" strokeLinecap="round" />
            <ellipse cx="0" cy="-120" rx="136" ry="26" fill="none" stroke="#E8F5DC" strokeWidth="5" opacity="0.65" />
          </g>
        </svg>
      </DepthLayer>

      {/* Z-3: Foreground out-of-focus glowing mist */}
      <DepthLayer depth={3} blur={4}>
        <ParticlesCanvas mode="toxic" count={22} seed="macro-fg" opacity={0.55} foreground />
      </DepthLayer>
    </Stage25D>
  );
};

/* --------------------------------------------------------------------------
 * SCENE 14 (1656 - 1962f | 55.20s - 65.40s): CARRIED FINISH + 14/32 FINALE
 * -------------------------------------------------------------------------- */
export const Scene14Finale: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Part A (0-96f | 55.2-58.4s): Trainers carrying Hicks across finish tape in mid-air
  // Part B (96-192f | 58.4-61.6s): 32 -> 14 runner silhouette counter
  // Part C (192-306f | 61.6-65.4s): Solemn 1904 medal & marathon nearly erased
  const part = frame < 96 ? 'carry' : frame < 192 ? 'counter' : 'legacy';

  const zoom =
    part === 'carry'
      ? interpolate(frame, [0, 96], [1.02, 1.1])
      : part === 'counter'
        ? interpolate(frame, [96, 192], [1.0, 1.05])
        : interpolate(frame, [192, 306], [1.1, 1.0], { easing: Easing.out(Easing.cubic) });

  // How many of the 18 dropouts have faded out in Part B
  const droppedCount = Math.floor(
    interpolate(frame, [110, 168], [0, 18], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
  );

  const plaqueSpring = spring({
    frame: Math.max(0, frame - 200),
    fps,
    config: { damping: 16, stiffness: 150 },
  });

  return (
    <Stage25D mood="somber_finale" zoom={zoom}>
      {/* Z-0: Dusk sunset sky & stadium horizon */}
      <DepthLayer depth={0}>
        <svg width="1080" height="1920" viewBox="0 0 1080 1920">
          <circle cx="540" cy="780" r="320" fill="rgba(255, 178, 96, 0.25)" />
          <path d="M -80,1180 L -80,920 Q 240,840 540,910 Q 840,840 1160,920 L 1160,1180 Z" fill="#2A1C1E" />
        </svg>
        <ParticlesCanvas mode="dust" count={34} seed="fin-dust" opacity={0.55} />
      </DepthLayer>

      {/* Z-1: Sunset track */}
      <DepthLayer depth={1}>
        <svg width="1080" height="1920" viewBox="0 0 1080 1920">
          <rect x="-120" y="1160" width="1320" height="800" fill="#472B24" />
          <polygon points="340,1160 740,1160 1120,1920 -40,1920" fill="#7D4933" opacity="0.65" />
        </svg>
      </DepthLayer>

      {/* Z-2: Story Part A / B / C */}
      <DepthLayer depth={2}>
        {part === 'carry' && (
          <svg width="1080" height="1920" viewBox="0 0 1080 1920">
            {/* Finish line tape snapping */}
            <path
              d={`M 40,1160 Q 540,${1160 + Math.min(85, frame * 1.4)} 1040,1160`}
              fill="none"
              stroke="#FFF8E7"
              strokeWidth="18"
              strokeLinecap="round"
            />
            {/* Two trainers physically holding up Hicks in mid-air */}
            <Stickman25D role="trainer" pose="run" expression="panic" x={295} y={1435} scale={1.1} phase={1} />
            <Stickman25D role="trainer" pose="run" expression="panic" x={785} y={1435} scale={1.1} flipX phase={2} />
            <Stickman25D role="hicks" pose="carried" expression="exhausted" x={540} y={1315} scale={1.16} hideShadow />
          </svg>
        )}

        {part === 'counter' && (
          <svg width="1080" height="1920" viewBox="0 0 1080 1920">
            <rect x="90" y="420" width="900" height="840" rx="34" fill="rgba(22, 16, 22, 0.86)" stroke={PALETTE.gold} strokeWidth="8" />
            <text x="540" y="520" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="48" fill="#F6EBD7">
              RESULTADO OFICIAL
            </text>
            {/* 32 runner icons in 8x4 grid; last 18 turn dark red/crossed out -> 14 golden survivors remain */}
            {Array.from({ length: 32 }).map((_, idx) => {
              const col = idx % 8;
              const row = Math.floor(idx / 8);
              const ix = 185 + col * 100;
              const iy = 625 + row * 126;
              const isDropped = idx >= 32 - droppedCount;
              return (
                <g key={idx} transform={`translate(${ix}, ${iy})`} opacity={isDropped ? 0.24 : 1}>
                  <circle cx="0" cy="-28" r="17" fill={isDropped ? '#7A3530' : '#FFD859'} />
                  <rect x="-18" y="-6" width="36" height="44" rx="14" fill={isDropped ? '#7A3530' : '#FFD859'} />
                  {isDropped && (
                    <>
                      <line x1="-22" y1="-42" x2="22" y2="38" stroke="#FF4A3D" strokeWidth="7" strokeLinecap="round" />
                      <line x1="22" y1="-42" x2="-22" y2="38" stroke="#FF4A3D" strokeWidth="7" strokeLinecap="round" />
                    </>
                  )}
                </g>
              );
            })}
            <text x="540" y="1195" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="66" fill="#FFD859">
              {32 - droppedCount} <tspan fill="#A89B8C" fontSize="48">/ 32 LLEGARON</tspan>
            </text>
          </svg>
        )}

        {part === 'legacy' && (
          <svg width="1080" height="1920" viewBox="0 0 1080 1920">
            <GoldMedal1904 x={540} y={760} scale={1.25} tilt={Math.sin(frame * 0.06) * 4} />
            <g transform={`translate(540, 1140) scale(${plaqueSpring})`}>
              <rect x="-430" y="-92" width="860" height="184" rx="26" fill="rgba(20, 14, 18, 0.92)" stroke={PALETTE.gold} strokeWidth="9" />
              <text x="0" y="-12" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="58" fill="#FFD859">
                SAN LUIS · 1904
              </text>
              <text x="0" y="52" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="28" fill="#F6EBD7">
                EL MARATÓN MÁS CAÓTICO DE LA HISTORIA
              </text>
            </g>
          </svg>
        )}
      </DepthLayer>
    </Stage25D>
  );
};
