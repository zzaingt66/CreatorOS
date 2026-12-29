import React from 'react';
import { useCurrentFrame } from 'remotion';
import { PALETTE } from '../theme';

export const VintageCar1904: React.FC<{
  x?: number;
  y?: number;
  scale?: number;
  flipX?: boolean;
  speed?: number;
  showPassengerWave?: boolean;
}> = ({ x = 540, y = 1220, scale = 1, flipX = false, speed = 1, showPassengerWave = false }) => {
  const frame = useCurrentFrame();
  const bounce = Math.sin(frame * 0.65 * speed) * 4.5;
  const wheelRot = frame * 16 * speed;

  const renderWheel = (wx: number) => (
    <g transform={`translate(${wx}, 12) rotate(${wheelRot})`}>
      <circle r="48" fill="#221E24" stroke={PALETTE.ink} strokeWidth="9" />
      <circle r="32" fill="#C98A4B" stroke={PALETTE.ink} strokeWidth="6" />
      {[0, 45, 90, 135].map((deg) => (
        <line
          key={deg}
          x1="-30"
          y1="0"
          x2="30"
          y2="0"
          stroke={PALETTE.ink}
          strokeWidth="5"
          transform={`rotate(${deg})`}
        />
      ))}
      <circle r="10" fill={PALETTE.gold} stroke={PALETTE.ink} strokeWidth="4" />
    </g>
  );

  return (
    <g transform={`translate(${x}, ${y}) scale(${flipX ? -scale : scale}, ${scale})`}>
      {/* Cast ground shadow */}
      <ellipse cx="0" cy="60" rx="210" ry="26" fill="rgba(18, 12, 10, 0.62)" />

      {/* Exhaust puffs behind rear */}
      {[0, 1, 2].map((i) => {
        const p = ((frame * 0.08 + i * 0.33) % 1);
        return (
          <circle
            key={i}
            cx={-215 - p * 120}
            cy={12 - p * 55}
            r={14 + p * 34}
            fill="rgba(218, 185, 140, 0.55)"
            opacity={1 - p}
          />
        );
      })}

      {/* Chassis body with vibration bounce */}
      <g transform={`translate(0, ${bounce})`}>
        {/* Headlight cone */}
        <polygon points="195,-44 430,-115 430,30" fill="rgba(255, 232, 150, 0.24)" />

        {/* Rear cabin / seat */}
        <path
          d="M -185,-12 L -185,-98 Q -185,-120 -155,-120 L -45,-120 L -20,-60 L 165,-60 L 185,-12 Z"
          fill="#7D2B22"
          stroke={PALETTE.ink}
          strokeWidth="11"
          strokeLinejoin="round"
        />
        {/* Brass trim & engine hood */}
        <rect x="45" y="-58" width="128" height="46" rx="8" fill="#A63B2D" stroke={PALETTE.ink} strokeWidth="9" />
        <line x1="72" y1="-48" x2="72" y2="-22" stroke={PALETTE.ink} strokeWidth="5" />
        <line x1="94" y1="-48" x2="94" y2="-22" stroke={PALETTE.ink} strokeWidth="5" />
        <line x1="116" y1="-48" x2="116" y2="-22" stroke={PALETTE.ink} strokeWidth="5" />

        {/* Radiator grille + brass lamp */}
        <rect x="166" y="-66" width="22" height="58" rx="6" fill={PALETTE.gold} stroke={PALETTE.ink} strokeWidth="8" />
        <circle cx="192" cy="-42" r="16" fill="#FFF3B0" stroke={PALETTE.ink} strokeWidth="7" />

        {/* Steering column */}
        <line x1="25" y1="-60" x2="-10" y2="-118" stroke={PALETTE.ink} strokeWidth="8" strokeLinecap="round" />
        <ellipse cx="-14" cy="-120" rx="22" ry="7" fill="none" stroke={PALETTE.ink} strokeWidth="7" transform="rotate(-24 -14 -120)" />

        {/* Driver silhouette */}
        <circle cx="-18" cy="-152" r="32" fill={PALETTE.face} stroke={PALETTE.ink} strokeWidth="9" />
        <rect x="-46" y="-182" width="56" height="16" rx="6" fill="#2A2630" stroke={PALETTE.ink} strokeWidth="6" />

        {/* Optional passenger (Fred Lorz waving!) */}
        {showPassengerWave && (
          <g transform="translate(-112, -108)">
            <rect x="-32" y="-36" width="64" height="58" rx="24" fill="#EEF2F7" stroke={PALETTE.ink} strokeWidth="8" />
            <rect x="-28" y="-12" width="56" height="14" fill="#2D5DA8" />
            <circle cx="0" cy="-70" r="42" fill={PALETTE.face} stroke={PALETTE.ink} strokeWidth="9" />
            {/* Happy eyes & grin */}
            <path d="M -20,-74 Q -12,-84 -4,-74" fill="none" stroke={PALETTE.ink} strokeWidth="5.5" strokeLinecap="round" />
            <path d="M 6,-74 Q 14,-84 22,-74" fill="none" stroke={PALETTE.ink} strokeWidth="5.5" strokeLinecap="round" />
            <path d="M -16,-54 Q 2,-38 20,-54" fill="none" stroke={PALETTE.ink} strokeWidth="6" strokeLinecap="round" />
            {/* Waving arm */}
            <path
              d={`M 24,-22 Q 60,-64 ${70 + Math.sin(frame * 0.45) * 20},${-110 + Math.cos(frame * 0.45) * 12}`}
              fill="none"
              stroke={PALETTE.ink}
              strokeWidth="12"
              strokeLinecap="round"
            />
          </g>
        )}

        {/* Fenders */}
        <path d="M -195,8 Q -135,-42 -75,8" fill="none" stroke={PALETTE.ink} strokeWidth="14" strokeLinecap="round" />
        <path d="M 65,8 Q 125,-42 185,8" fill="none" stroke={PALETTE.ink} strokeWidth="14" strokeLinecap="round" />
      </g>

      {renderWheel(-135)}
      {renderWheel(125)}
    </g>
  );
};

export const StrychnineBottle: React.FC<{ x?: number; y?: number; scale?: number; tilt?: number }> = ({
  x = 540,
  y = 920,
  scale = 1,
  tilt = 0,
}) => {
  const frame = useCurrentFrame();
  const pulse = 0.72 + Math.sin(frame * 0.16) * 0.25;

  return (
    <g transform={`translate(${x}, ${y}) rotate(${tilt}) scale(${scale})`}>
      {/* Toxic back glow */}
      <circle cx="0" cy="20" r="175" fill={`rgba(142, 224, 62, ${0.26 * pulse})`} />

      {/* Cork stopper */}
      <path d="M -30,-230 L 30,-230 L 24,-180 L -24,-180 Z" fill="#A67244" stroke={PALETTE.ink} strokeWidth="10" />

      {/* Bottle neck */}
      <rect x="-36" y="-185" width="72" height="65" rx="10" fill="#2A5E22" stroke={PALETTE.ink} strokeWidth="11" />

      {/* Faceted apothecary bottle body */}
      <path
        d="M -42,-120 L 42,-120 L 106,-60 L 106,155 Q 106,182 78,182 L -78,182 Q -106,182 -106,155 L -106,-60 Z"
        fill="#1F4A1A"
        stroke={PALETTE.ink}
        strokeWidth="13"
        strokeLinejoin="round"
      />

      {/* Glowing toxic liquid inside */}
      <path
        d={`M -92,${-12 + Math.sin(frame * 0.14) * 6} Q 0,${-28 - Math.sin(frame * 0.14) * 6} 92,${-12 + Math.sin(frame * 0.14) * 6} L 92,152 Q 92,168 74,168 L -74,168 Q -92,168 -92,152 Z`}
        fill="#8EE03E"
        opacity="0.92"
      />

      {/* Rising liquid bubbles */}
      {[0, 1, 2, 3].map((i) => {
        const bp = ((frame * 0.03 + i * 0.25) % 1);
        return (
          <circle
            key={i}
            cx={-48 + i * 32}
            cy={148 - bp * 150}
            r={6 + (i % 2) * 5}
            fill="#DCFF9E"
            opacity={1 - bp}
          />
        );
      })}

      {/* Vintage parchment poison label */}
      <rect x="-78" y="-18" width="156" height="134" rx="10" fill="#F4E7C8" stroke={PALETTE.ink} strokeWidth="8" />
      {/* Mini skull icon */}
      <circle cx="0" cy="26" r="24" fill={PALETTE.ink} />
      <rect x="-13" y="42" width="26" height="14" rx="4" fill={PALETTE.ink} />
      <circle cx="-9" cy="24" r="6" fill="#F4E7C8" />
      <circle cx="9" cy="24" r="6" fill="#F4E7C8" />
      <line x1="-38" y1="68" x2="38" y2="52" stroke="#C83E2B" strokeWidth="7" strokeLinecap="round" />
      <line x1="-38" y1="52" x2="38" y2="68" stroke="#C83E2B" strokeWidth="7" strokeLinecap="round" />
      <text
        x="0"
        y="102"
        textAnchor="middle"
        fontFamily="Arial Black, sans-serif"
        fontSize="20"
        fontWeight="900"
        fill={PALETTE.ink}
      >
        VENENO
      </text>

      {/* Glass specular highlights */}
      <path d="M -78,-48 L -78,136" stroke="rgba(255,255,255,0.36)" strokeWidth="14" strokeLinecap="round" />
      <path d="M 76,-42 L 76,30" stroke="rgba(199,255,107,0.42)" strokeWidth="8" strokeLinecap="round" />
    </g>
  );
};

export const BrandyBottle: React.FC<{ x?: number; y?: number; scale?: number; tilt?: number }> = ({
  x = 540,
  y = 920,
  scale = 1,
  tilt = 0,
}) => (
  <g transform={`translate(${x}, ${y}) rotate(${tilt}) scale(${scale})`}>
    <circle cx="0" cy="30" r="150" fill="rgba(242, 165, 62, 0.22)" />
    {/* Gold foil top */}
    <rect x="-26" y="-235" width="52" height="58" rx="6" fill={PALETTE.gold} stroke={PALETTE.ink} strokeWidth="9" />
    {/* Long slender French bottle neck */}
    <path d="M -26,-180 L 26,-180 L 34,-95 L -34,-95 Z" fill="#592612" stroke={PALETTE.ink} strokeWidth="10" />
    {/* Rounded cognac shoulders + body */}
    <path
      d="M -34,-98 C -88,-82 -96,-32 -96,24 L -96,158 Q -96,184 -68,184 L 68,184 Q 96,184 96,158 L 96,24 C 96,-32 88,-82 34,-98 Z"
      fill="#8A3A14"
      stroke={PALETTE.ink}
      strokeWidth="12"
    />
    {/* Rich amber liquid inner glow */}
    <rect x="-78" y="4" width="156" height="162" rx="18" fill="#D47420" opacity="0.82" />
    {/* Cream French label */}
    <rect x="-68" y="12" width="136" height="96" rx="8" fill="#F8EDD6" stroke={PALETTE.ink} strokeWidth="7" />
    <text x="0" y="54" textAnchor="middle" fontFamily="Georgia, serif" fontSize="25" fontWeight="900" fill="#7D2B22">
      BRANDY
    </text>
    <text x="0" y="84" textAnchor="middle" fontFamily="Arial Black, sans-serif" fontSize="17" fill={PALETTE.ink}>
      FRANCÉS
    </text>
    {/* Specular gleam */}
    <path d="M -68,-26 L -68,140" stroke="rgba(255,240,205,0.34)" strokeWidth="12" strokeLinecap="round" />
  </g>
);

export const GoldMedal1904: React.FC<{ x?: number; y?: number; scale?: number; tilt?: number }> = ({
  x = 540,
  y = 860,
  scale = 1,
  tilt = 0,
}) => {
  const frame = useCurrentFrame();
  const sheenX = ((frame * 9) % 360) - 180;

  return (
    <g transform={`translate(${x}, ${y}) rotate(${tilt}) scale(${scale})`}>
      <defs>
        <clipPath id="medalClip">
          <circle cx="0" cy="40" r="126" />
        </clipPath>
      </defs>
      {/* Back halo glow */}
      <circle cx="0" cy="40" r="190" fill="rgba(255, 218, 92, 0.28)" />
      {/* Ribbon */}
      <polygon points="-76,-250 -16,-250 18,-74 -48,-74" fill="#C83E2B" stroke={PALETTE.ink} strokeWidth="10" />
      <polygon points="76,-250 16,-250 -18,-74 48,-74" fill="#2B5294" stroke={PALETTE.ink} strokeWidth="10" />
      <rect x="-46" y="-88" width="92" height="24" rx="8" fill={PALETTE.gold} stroke={PALETTE.ink} strokeWidth="9" />
      {/* Medallion */}
      <circle cx="0" cy="40" r="132" fill="#D99B26" stroke={PALETTE.ink} strokeWidth="14" />
      <circle cx="0" cy="40" r="106" fill={PALETTE.gold} stroke="#9E6A12" strokeWidth="8" />
      <text x="0" y="34" textAnchor="middle" fontFamily="Arial Black, sans-serif" fontSize="48" fontWeight="900" fill="#6E4406">
        1904
      </text>
      <text x="0" y="76" textAnchor="middle" fontFamily="Arial Black, sans-serif" fontSize="26" fontWeight="900" fill="#6E4406">
        ORO
      </text>
      {/* Moving specular sheen */}
      <g clipPath="url(#medalClip)">
        <rect
          x={sheenX}
          y="-120"
          width="46"
          height="340"
          fill="rgba(255, 255, 235, 0.55)"
          transform="rotate(22 0 40)"
        />
      </g>
    </g>
  );
};

export const WaterWell1904: React.FC<{ x?: number; y?: number; scale?: number }> = ({
  x = 540,
  y = 1000,
  scale = 1,
}) => {
  const frame = useCurrentFrame();
  const beacon = 0.65 + Math.sin(frame * 0.2) * 0.35;

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* Glowing blue water beacon */}
      <circle cx="0" cy="-60" r={110 + beacon * 22} fill={`rgba(60, 198, 244, ${0.28 * beacon})`} />
      {/* Posts */}
      <rect x="-66" y="-145" width="16" height="125" fill="#6B4223" stroke={PALETTE.ink} strokeWidth="8" />
      <rect x="50" y="-145" width="16" height="125" fill="#6B4223" stroke={PALETTE.ink} strokeWidth="8" />
      {/* Pitched roof */}
      <polygon points="-102,-135 0,-212 102,-135" fill="#8C542B" stroke={PALETTE.ink} strokeWidth="10" strokeLinejoin="round" />
      {/* Hanging water bucket */}
      <line x1="0" y1="-145" x2="0" y2="-82" stroke={PALETTE.ink} strokeWidth="6" />
      <path d="M -22,-84 L 22,-84 L 16,-48 L -16,-48 Z" fill="#62D6FF" stroke={PALETTE.ink} strokeWidth="7" />
      {/* Stone well base */}
      <rect x="-78" y="-26" width="156" height="72" rx="12" fill="#8C8B94" stroke={PALETTE.ink} strokeWidth="10" />
      <ellipse cx="0" cy="-26" rx="78" ry="18" fill="#3CC6F4" stroke={PALETTE.ink} strokeWidth="9" />
    </g>
  );
};

export const WildDog: React.FC<{ x?: number; y?: number; scale?: number; flipX?: boolean }> = ({
  x = 300,
  y = 1280,
  scale = 1,
  flipX = false,
}) => {
  const frame = useCurrentFrame();
  const stride = Math.sin(frame * 0.72);
  const bounce = Math.abs(Math.cos(frame * 0.72)) * 22;

  return (
    <g transform={`translate(${x}, ${y - bounce}) scale(${flipX ? -scale : scale}, ${scale})`}>
      <ellipse cx="0" cy={42 + bounce} rx="98" ry="18" fill="rgba(22, 26, 14, 0.55)" />
      {/* Back legs */}
      <path d={`M -62,-8 Q ${-88 - stride * 34},18 ${-96 - stride * 44},38`} fill="none" stroke={PALETTE.ink} strokeWidth="14" strokeLinecap="round" />
      <path d={`M 56,-8 Q ${78 + stride * 34},18 ${92 + stride * 44},38`} fill="none" stroke={PALETTE.ink} strokeWidth="14" strokeLinecap="round" />
      {/* Tail */}
      <path d={`M -84,-34 Q -128,${-68 + stride * 18} -136,${-42 + stride * 14}`} fill="none" stroke="#4A3222" strokeWidth="13" strokeLinecap="round" />
      {/* Body */}
      <ellipse cx="-6" cy="-28" rx="88" ry="38" fill="#5E3E29" stroke={PALETTE.ink} strokeWidth="11" />
      {/* Front legs */}
      <path d={`M -42,-4 Q ${-32 + stride * 38},22 ${-22 + stride * 52},42`} fill="none" stroke={PALETTE.ink} strokeWidth="14" strokeLinecap="round" />
      <path d={`M 42,-4 Q ${32 - stride * 38},22 ${22 - stride * 52},42`} fill="none" stroke={PALETTE.ink} strokeWidth="14" strokeLinecap="round" />
      {/* Head + snarling jaw */}
      <g transform="translate(88, -58)">
        {/* Flapping ear */}
        <path d={`M -26,-26 Q -56,${-36 + stride * 12} -50,${-2 + stride * 10}`} fill="#3A2518" stroke={PALETTE.ink} strokeWidth="8" />
        <ellipse cx="0" cy="0" rx="44" ry="34" fill="#5E3E29" stroke={PALETTE.ink} strokeWidth="10" />
        {/* Snout */}
        <path d="M 24,-14 L 74,-8 L 68,14 L 24,10 Z" fill="#4A3222" stroke={PALETTE.ink} strokeWidth="9" />
        {/* Open barking jaw + sharp teeth */}
        <path d={`M 26,10 L 66,${26 + Math.abs(stride) * 10} L 22,26 Z`} fill="#C83E2B" stroke={PALETTE.ink} strokeWidth="7" />
        <polygon points="36,12 43,22 50,12" fill="#FFFFFF" />
        {/* Fierce eye */}
        <circle cx="14" cy="-10" r="8" fill="#FFE66D" stroke={PALETTE.ink} strokeWidth="4" />
        <circle cx="16" cy="-10" r="3.5" fill={PALETTE.ink} />
      </g>
    </g>
  );
};
