import React from 'react';
import { useCurrentFrame } from 'remotion';
import { PALETTE } from '../theme';
import { useCamera25D } from '../engine/Camera25D';

export type Expression =
  | 'deadpan'
  | 'smirk'
  | 'happy'
  | 'amazed'
  | 'shock'
  | 'panic'
  | 'cough'
  | 'dizzy_spiral'
  | 'exhausted';

export type Pose =
  | 'idle'
  | 'run'
  | 'sprint'
  | 'stumble'
  | 'collapse'
  | 'celebrate'
  | 'carried'
  | 'sit_wave'
  | 'confess'
  | 'point_up'
  | 'reject_water';

export type CharacterRole = 'hicks' | 'sullivan' | 'garcia' | 'taunyane' | 'lorz' | 'trainer';

interface Stickman25DProps {
  role: CharacterRole;
  pose?: Pose;
  expression?: Expression;
  x?: number;
  y?: number;
  scale?: number;
  flipX?: boolean;
  /** Optional phase offset for asynchronous movement */
  phase?: number;
  /** Hide cast ground shadow when character is airborne or inside a car */
  hideShadow?: boolean;
  /** Optional prop mounted directly in right hand socket */
  rightHandProp?: 'clipboard' | 'brandy' | 'poison' | 'water_x' | 'none';
}

const ROLE_STYLE: Record<
  CharacterRole,
  { torso: string; stripe: string; bib?: string; hat: 'bowler' | 'flatcap' | 'headband' | 'slick' | 'messy' | 'none' }
> = {
  hicks: { torso: '#E8E2D5', stripe: '#C83E2B', bib: '20', hat: 'messy' },
  sullivan: { torso: '#262938', stripe: '#D9A74A', hat: 'bowler' },
  garcia: { torso: '#D8CDB8', stripe: '#2B4E72', bib: '7', hat: 'headband' },
  taunyane: { torso: '#2D6B48', stripe: '#F2C14E', bib: '35', hat: 'none' },
  lorz: { torso: '#EEF2F7', stripe: '#2D5DA8', bib: '31', hat: 'slick' },
  trainer: { torso: '#5B4636', stripe: '#C99B63', hat: 'flatcap' },
};

export const Stickman25D: React.FC<Stickman25DProps> = ({
  role,
  pose = 'idle',
  expression = 'deadpan',
  x = 540,
  y = 1280,
  scale = 1,
  flipX = false,
  phase = 0,
  hideShadow = false,
  rightHandProp = 'none',
}) => {
  const frame = useCurrentFrame();
  const { mood } = useCamera25D();
  const style = ROLE_STYLE[role];

  const t = frame + phase * 17;
  // Subtle living breath
  const breath = pose === 'collapse' ? 0 : Math.sin(t * 0.14) * 0.022;
  const blink =
    expression === 'shock' || expression === 'dizzy_spiral' || expression === 'exhausted'
      ? false
      : t % 95 >= 91 && t % 95 <= 94;

  // Dynamic body kinematics by pose
  let bodyY = 0;
  let bodyLean = 0;
  let headBob = Math.sin(t * 0.14 - 0.5) * 3;
  let squashX = 1 - breath * 0.5;
  let squashY = 1 + breath;

  // Limb endpoints in local rig space (origin = feet center at 0,0; torso around y = -230, head y = -395)
  let lFoot = { x: -46, y: 0 };
  let rFoot = { x: 46, y: 0 };
  let lHand = { x: -112, y: -155 };
  let rHand = { x: 112, y: -155 };

  if (pose === 'run' || pose === 'sprint') {
    const freq = pose === 'sprint' ? 0.58 : 0.42;
    const amp = pose === 'sprint' ? 92 : 68;
    const s = Math.sin(t * freq);
    const c = Math.cos(t * freq);
    bodyY = -Math.abs(c) * (pose === 'sprint' ? 28 : 18);
    bodyLean = pose === 'sprint' ? 18 : 11;
    headBob = Math.sin(t * freq * 2 - 0.6) * 5;
    lFoot = { x: s * amp, y: Math.min(0, -c * 45) };
    rFoot = { x: -s * amp, y: Math.min(0, c * 45) };
    lHand = { x: -s * (amp * 0.85) - 20, y: -195 + c * 26 };
    rHand = { x: s * (amp * 0.85) + 20, y: -195 - c * 26 };
  } else if (pose === 'stumble') {
    const s = Math.sin(t * 0.22);
    bodyLean = 12 + Math.sin(t * 0.15) * 14;
    bodyY = Math.abs(s) * 10;
    headBob = Math.sin(t * 0.3) * 10;
    lFoot = { x: -48 + s * 42, y: Math.min(0, -Math.cos(t * 0.22) * 20) };
    rFoot = { x: 48 - s * 38, y: 0 };
    lHand = { x: -135 + Math.cos(t * 0.2) * 25, y: -230 + s * 32 };
    rHand = { x: 128 + Math.sin(t * 0.25) * 20, y: -215 - s * 28 };
  } else if (pose === 'collapse') {
    bodyY = 122;
    bodyLean = 32;
    squashX = 1.08;
    squashY = 0.92;
    lFoot = { x: -95, y: 0 };
    rFoot = { x: -20, y: 0 };
    lHand = { x: 42, y: -42 };
    rHand = { x: 96, y: -20 };
  } else if (pose === 'celebrate') {
    const bounce = Math.abs(Math.sin(t * 0.26)) * 22;
    bodyY = -bounce;
    lFoot = { x: -44, y: bounce * 0.2 };
    rFoot = { x: 44, y: bounce * 0.2 };
    lHand = { x: -135, y: -395 - Math.sin(t * 0.35) * 18 };
    rHand = { x: 135, y: -395 - Math.cos(t * 0.35) * 18 };
  } else if (pose === 'carried') {
    const ped = Math.sin(t * 0.45);
    bodyY = -65 + Math.sin(t * 0.16) * 8;
    bodyLean = 10;
    lFoot = { x: -28 + ped * 46, y: -24 + Math.cos(t * 0.45) * 22 };
    rFoot = { x: 28 - ped * 46, y: -24 - Math.cos(t * 0.45) * 22 };
    lHand = { x: -152, y: -285 };
    rHand = { x: 152, y: -285 };
  } else if (pose === 'sit_wave') {
    bodyY = 48;
    bodyLean = -6;
    lFoot = { x: -30, y: 0 };
    rFoot = { x: 35, y: 0 };
    lHand = { x: -92, y: -170 };
    rHand = { x: 132 + Math.sin(t * 0.35) * 26, y: -340 + Math.cos(t * 0.35) * 14 };
  } else if (pose === 'confess') {
    bodyLean = -5;
    lHand = { x: -92, y: -150 };
    rHand = { x: 58, y: -390 + Math.sin(t * 0.25) * 8 }; // Scratching back of head
  } else if (pose === 'point_up') {
    lHand = { x: -96, y: -165 };
    rHand = { x: 118, y: -368 + Math.sin(t * 0.2) * 8 };
  } else if (pose === 'reject_water') {
    lHand = { x: -130, y: -265 + Math.sin(t * 0.25) * 10 };
    rHand = { x: 135, y: -275 - Math.sin(t * 0.25) * 10 };
  } else {
    // idle micro-gestures
    lHand = { x: -102, y: -158 + Math.sin(t * 0.12) * 7 };
    rHand = { x: 102, y: -158 - Math.sin(t * 0.12) * 7 };
  }

  // Head spring lag
  const hatLag = Math.sin(t * 0.24 - 0.9) * (pose === 'run' || pose === 'sprint' ? 7 : 2.5);

  const renderFace = () => {
    const eyeY = -402 + headBob;
    const mouthY = -352 + headBob;

    return (
      <g>
        {/* Eyes */}
        {blink ? (
          <>
            <line x1="-46" y1={eyeY} x2="-14" y2={eyeY} stroke={PALETTE.ink} strokeWidth="9" strokeLinecap="round" />
            <line x1="14" y1={eyeY} x2="46" y2={eyeY} stroke={PALETTE.ink} strokeWidth="9" strokeLinecap="round" />
          </>
        ) : expression === 'dizzy_spiral' ? (
          <>
            {[-32, 32].map((ex, i) => (
              <g key={i} transform={`translate(${ex}, ${eyeY}) rotate(${t * (i === 0 ? 11 : -11)})`}>
                <circle r="24" fill="#E8FFBF" stroke={PALETTE.ink} strokeWidth="6" />
                <path
                  d="M 0,0 C 5,-6 12,-4 12,3 C 12,11 2,16 -6,12 C -15,8 -17,-5 -10,-14 C -2,-22 14,-20 20,-8"
                  fill="none"
                  stroke="#366E14"
                  strokeWidth="5.5"
                  strokeLinecap="round"
                />
              </g>
            ))}
          </>
        ) : expression === 'happy' ? (
          <>
            <path d={`M -48,${eyeY + 6} Q -30,${eyeY - 18} -12,${eyeY + 6}`} fill="none" stroke={PALETTE.ink} strokeWidth="9" strokeLinecap="round" />
            <path d={`M 12,${eyeY + 6} Q 30,${eyeY - 18} 48,${eyeY + 6}`} fill="none" stroke={PALETTE.ink} strokeWidth="9" strokeLinecap="round" />
          </>
        ) : expression === 'exhausted' ? (
          <>
            <path d={`M -48,${eyeY - 6} L -14,${eyeY + 8}`} stroke={PALETTE.ink} strokeWidth="8.5" strokeLinecap="round" />
            <path d={`M -48,${eyeY + 8} L -14,${eyeY - 6}`} stroke={PALETTE.ink} strokeWidth="8.5" strokeLinecap="round" />
            <path d={`M 14,${eyeY - 6} L 48,${eyeY + 8}`} stroke={PALETTE.ink} strokeWidth="8.5" strokeLinecap="round" />
            <path d={`M 14,${eyeY + 8} L 48,${eyeY - 6}`} stroke={PALETTE.ink} strokeWidth="8.5" strokeLinecap="round" />
          </>
        ) : (
          <>
            {/* Left & Right expressive white sclera + pupils */}
            {[-30, 30].map((ex, i) => {
              const rEye = expression === 'shock' || expression === 'panic' || expression === 'amazed' ? 23 : 19;
              const rPupil = expression === 'shock' || expression === 'panic' ? 6.5 : 9;
              const jitterX = expression === 'panic' ? Math.sin(t * 2.1 + i) * 3 : 3;
              return (
                <g key={i}>
                  <circle cx={ex} cy={eyeY} r={rEye} fill="#FFFFFF" stroke={PALETTE.ink} strokeWidth="6.5" />
                  <circle cx={ex + jitterX} cy={eyeY + 1} r={rPupil} fill={PALETTE.ink} />
                  <circle cx={ex + jitterX + 3} cy={eyeY - 3} r="2.8" fill="#FFFFFF" />
                </g>
              );
            })}
            {/* Eyebrows */}
            {expression === 'smirk' && (
              <>
                <path d={`M -52,${eyeY - 24} Q -30,${eyeY - 34} -10,${eyeY - 22}`} fill="none" stroke={PALETTE.ink} strokeWidth="7" strokeLinecap="round" />
                <path d={`M 10,${eyeY - 18} Q 32,${eyeY - 28} 54,${eyeY - 26}`} fill="none" stroke={PALETTE.ink} strokeWidth="7" strokeLinecap="round" />
              </>
            )}
            {expression === 'deadpan' && (
              <>
                <line x1="-50" y1={eyeY - 18} x2="-10" y2={eyeY - 18} stroke={PALETTE.ink} strokeWidth="8" strokeLinecap="round" />
                <line x1="10" y1={eyeY - 18} x2="50" y2={eyeY - 18} stroke={PALETTE.ink} strokeWidth="8" strokeLinecap="round" />
              </>
            )}
            {(expression === 'panic' || expression === 'cough') && (
              <>
                <path d={`M -52,${eyeY - 18} L -12,${eyeY - 30}`} stroke={PALETTE.ink} strokeWidth="7" strokeLinecap="round" />
                <path d={`M 52,${eyeY - 18} L 12,${eyeY - 30}`} stroke={PALETTE.ink} strokeWidth="7" strokeLinecap="round" />
              </>
            )}
          </>
        )}

        {/* Organizer spectacles + mustache */}
        {role === 'sullivan' && (
          <g>
            <circle cx="-30" cy={eyeY} r="26" fill="rgba(255,244,210,0.18)" stroke="#D9A74A" strokeWidth="5.5" />
            <circle cx="30" cy={eyeY} r="26" fill="rgba(255,244,210,0.18)" stroke="#D9A74A" strokeWidth="5.5" />
            <line x1="-4" y1={eyeY} x2="4" y2={eyeY} stroke="#D9A74A" strokeWidth="5.5" />
            {/* Handlebar mustache */}
            <path
              d={`M 0,${mouthY - 12} C -18,${mouthY - 24} -44,${mouthY - 12} -56,${mouthY - 22} C -46,${mouthY - 2} -18,${mouthY + 2} 0,${mouthY - 4} C 18,${mouthY + 2} 46,${mouthY - 2} 56,${mouthY - 22} C 44,${mouthY - 12} 18,${mouthY - 24} 0,${mouthY - 12} Z`}
              fill="#3B2A20"
              stroke={PALETTE.ink}
              strokeWidth="4"
            />
          </g>
        )}

        {/* Mouth */}
        {expression === 'happy' || expression === 'smirk' ? (
          <path
            d={
              expression === 'happy'
                ? `M -34,${mouthY - 4} Q 0,${mouthY + 34} 34,${mouthY - 4} Z`
                : `M -24,${mouthY + 2} Q 8,${mouthY + 22} 34,${mouthY - 6}`
            }
            fill={expression === 'happy' ? '#D64538' : 'none'}
            stroke={PALETTE.ink}
            strokeWidth="8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        ) : expression === 'shock' || expression === 'amazed' ? (
          <ellipse cx="0" cy={mouthY + 4} rx="18" ry="24" fill="#2A161D" stroke={PALETTE.ink} strokeWidth="7" />
        ) : expression === 'panic' || expression === 'cough' ? (
          <path
            d={`M -30,${mouthY + 12} Q -15,${mouthY - 6} 0,${mouthY + 8} Q 15,${mouthY - 6} 30,${mouthY + 12}`}
            fill="none"
            stroke={PALETTE.ink}
            strokeWidth="8.5"
            strokeLinecap="round"
          />
        ) : expression === 'dizzy_spiral' || expression === 'exhausted' ? (
          <g>
            <path
              d={`M -26,${mouthY + 4} Q 0,${mouthY - 10} 26,${mouthY + 4}`}
              fill="none"
              stroke={PALETTE.ink}
              strokeWidth="8"
              strokeLinecap="round"
            />
            {/* Hanging tongue */}
            <path
              d={`M 4,${mouthY + 1} C 4,${mouthY + 28} 26,${mouthY + 28} 24,${mouthY + 2}`}
              fill="#E56B6F"
              stroke={PALETTE.ink}
              strokeWidth="5.5"
            />
          </g>
        ) : (
          <line x1="-24" y1={mouthY + 4} x2="24" y2={mouthY + 4} stroke={PALETTE.ink} strokeWidth="8" strokeLinecap="round" />
        )}

        {/* Sweat drop on stress poses */}
        {(expression === 'panic' || expression === 'cough' || expression === 'shock' || pose === 'confess') && (
          <path
            d={`M 74,${eyeY - 48 + (t % 18) * 1.4} C 86,${eyeY - 26 + (t % 18) * 1.4} 90,${eyeY - 10 + (t % 18) * 1.4} 74,${eyeY - 8 + (t % 18) * 1.4} C 58,${eyeY - 10 + (t % 18) * 1.4} 62,${eyeY - 26 + (t % 18) * 1.4} 74,${eyeY - 48 + (t % 18) * 1.4} Z`}
            fill="#62D6FF"
            stroke={PALETTE.ink}
            strokeWidth="5"
          />
        )}
      </g>
    );
  };

  const renderHat = () => {
    const hy = -478 + headBob;
    if (style.hat === 'bowler') {
      return (
        <g transform={`translate(0, ${hy}) rotate(${hatLag * 0.8})`}>
          <path d="M -86,18 C -86,-66 86,-66 86,18 Z" fill="#1E1C26" stroke={PALETTE.ink} strokeWidth="10" />
          <rect x="-82" y="0" width="164" height="18" fill="#D9A74A" stroke={PALETTE.ink} strokeWidth="6" />
          <ellipse cx="0" cy="20" rx="116" ry="18" fill="#272432" stroke={PALETTE.ink} strokeWidth="10" />
          <path d="M -52,-22 C -32,-44 10,-46 38,-30" fill="none" stroke="rgba(255,255,255,0.28)" strokeWidth="8" strokeLinecap="round" />
        </g>
      );
    }
    if (style.hat === 'flatcap') {
      return (
        <g transform={`translate(0, ${hy + 12}) rotate(${hatLag})`}>
          <path d="M -92,14 C -82,-42 64,-44 104,6 C 118,16 86,28 40,22 L -92,14 Z" fill="#6E523A" stroke={PALETTE.ink} strokeWidth="10" />
          <path d="M 38,6 L 112,20" stroke={PALETTE.ink} strokeWidth="10" strokeLinecap="round" />
        </g>
      );
    }
    if (style.hat === 'headband') {
      return (
        <g transform={`translate(0, ${hy + 32})`}>
          <path d="M -94,8 Q 0,-12 94,8 L 90,30 Q 0,10 -90,30 Z" fill="#C83E2B" stroke={PALETTE.ink} strokeWidth="8" />
          <path d={`M -92,18 Q -132,${24 + hatLag * 2} -148,${48 + hatLag * 3}`} fill="none" stroke="#C83E2B" strokeWidth="14" strokeLinecap="round" />
        </g>
      );
    }
    if (style.hat === 'slick') {
      return (
        <g transform={`translate(0, ${hy + 22})`}>
          <path d="M -92,24 C -92,-38 86,-42 94,18 C 52,-4 -40,-6 -92,24 Z" fill="#2A1D16" stroke={PALETTE.ink} strokeWidth="9" />
          <path d="M -38,-14 Q 10,-22 50,-8" fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="6" strokeLinecap="round" />
        </g>
      );
    }
    if (style.hat === 'messy') {
      return (
        <g transform={`translate(0, ${hy + 18}) rotate(${hatLag * 0.6})`}>
          <path
            d="M -88,24 C -96,-14 -68,-44 -34,-26 C -22,-54 22,-54 34,-24 C 66,-44 96,-12 88,22 C 44,-2 -44,-2 -88,24 Z"
            fill="#5C3B24"
            stroke={PALETTE.ink}
            strokeWidth="9"
            strokeLinejoin="round"
          />
        </g>
      );
    }
    return null;
  };

  const renderRightHandProp = () => {
    if (rightHandProp === 'none') return null;
    if (rightHandProp === 'clipboard') {
      return (
        <g transform={`translate(${rHand.x + 12}, ${rHand.y - 24}) rotate(12)`}>
          <rect x="-36" y="-48" width="72" height="96" rx="10" fill="#8C5A32" stroke={PALETTE.ink} strokeWidth="8" />
          <rect x="-26" y="-34" width="52" height="72" rx="4" fill="#F8F1E1" />
          <rect x="-18" y="-56" width="36" height="18" rx="4" fill="#D9A74A" stroke={PALETTE.ink} strokeWidth="6" />
          <line x1="-16" y1="-12" x2="16" y2="-12" stroke={PALETTE.ink} strokeWidth="5" />
          <line x1="-16" y1="6" x2="18" y2="6" stroke={PALETTE.ink} strokeWidth="5" />
          <line x1="-16" y1="24" x2="8" y2="24" stroke="#C83E2B" strokeWidth="6" />
        </g>
      );
    }
    if (rightHandProp === 'poison') {
      return (
        <g transform={`translate(${rHand.x + 10}, ${rHand.y - 26}) rotate(-14)`}>
          <rect x="-22" y="-36" width="44" height="62" rx="10" fill="#6FD62E" stroke={PALETTE.ink} strokeWidth="7" />
          <rect x="-10" y="-52" width="20" height="18" rx="3" fill="#B2FF66" stroke={PALETTE.ink} strokeWidth="6" />
          <circle cx="0" cy="-6" r="10" fill="#FFFDF5" />
        </g>
      );
    }
    if (rightHandProp === 'brandy') {
      return (
        <g transform={`translate(${rHand.x + 12}, ${rHand.y - 34}) rotate(16)`}>
          <rect x="-20" y="-26" width="40" height="58" rx="12" fill="#B35318" stroke={PALETTE.ink} strokeWidth="7" />
          <rect x="-9" y="-58" width="18" height="34" rx="4" fill="#8A3C10" stroke={PALETTE.ink} strokeWidth="6" />
          <rect x="-14" y="-8" width="28" height="22" fill="#F5E5C0" />
        </g>
      );
    }
    if (rightHandProp === 'water_x') {
      return (
        <g transform={`translate(${rHand.x + 28}, ${rHand.y - 16})`}>
          <path d="M -22,-32 L 22,-32 L 16,28 L -16,28 Z" fill="#62D6FF" stroke={PALETTE.ink} strokeWidth="7" />
          <line x1="-32" y1="-34" x2="32" y2="32" stroke="#E23D2D" strokeWidth="12" strokeLinecap="round" />
          <line x1="32" y1="-34" x2="-32" y2="32" stroke="#E23D2D" strokeWidth="12" strokeLinecap="round" />
        </g>
      );
    }
    return null;
  };

  return (
    <g transform={`translate(${x}, ${y}) scale(${flipX ? -scale : scale}, ${scale})`}>
      {/* Cast ground shadow */}
      {!hideShadow && (
        <ellipse
          cx={bodyLean * 0.8}
          cy={8}
          rx={92 - Math.abs(bodyY) * 0.35}
          ry={22}
          fill={mood.shadowTint}
        />
      )}

      {/* Animated articulated rig */}
      <g transform={`translate(0, ${bodyY}) rotate(${bodyLean}, 0, -140) scale(${squashX}, ${squashY})`}>
        {/* Back leg (curved Bézier noodle limb) */}
        <path
          d={`M -26,-115 Q ${(-26 + lFoot.x) * 0.5 - 22},${-55 + lFoot.y * 0.5} ${lFoot.x},${lFoot.y}`}
          fill="none"
          stroke={PALETTE.ink}
          strokeWidth="17"
          strokeLinecap="round"
        />
        {/* Front leg */}
        <path
          d={`M 26,-115 Q ${(26 + rFoot.x) * 0.5 + 22},${-55 + rFoot.y * 0.5} ${rFoot.x},${rFoot.y}`}
          fill="none"
          stroke={PALETTE.ink}
          strokeWidth="17"
          strokeLinecap="round"
        />
        {/* Back arm */}
        <path
          d={`M -66,-255 Q ${(-66 + lHand.x) * 0.5 - 24},${(-255 + lHand.y) * 0.5 + 24} ${lHand.x},${lHand.y}`}
          fill="none"
          stroke={PALETTE.ink}
          strokeWidth="16"
          strokeLinecap="round"
        />

        {/* Capsule Torso with specular strip & shadow */}
        <g>
          <rect
            x="-76"
            y="-315"
            width="152"
            height="210"
            rx="68"
            fill={style.torso}
            stroke={PALETTE.ink}
            strokeWidth="13"
          />
          {/* Stripe / singlet sash */}
          <rect x="-70" y="-248" width="140" height="32" fill={style.stripe} opacity="0.92" />
          {/* Bib number (counter-flipped when flipX so digits always read cleanly) */}
          {style.bib && (
            <g transform={flipX ? 'scale(-1, 1)' : undefined}>
              <rect x="-34" y="-254" width="68" height="48" rx="6" fill="#FFFFFF" stroke={PALETTE.ink} strokeWidth="5" />
              <text
                x="0"
                y="-219"
                textAnchor="middle"
                fontFamily="Arial Black, sans-serif"
                fontSize="30"
                fontWeight="900"
                fill={PALETTE.ink}
              >
                {style.bib}
              </text>
            </g>
          )}
          {/* Suit bow tie for Sullivan */}
          {role === 'sullivan' && (
            <polygon points="-24,-296 0,-284 24,-296 24,-272 0,-284 -24,-272" fill="#C83E2B" stroke={PALETTE.ink} strokeWidth="4" />
          )}
          {/* Specular vertical highlight + rim */}
          <path d="M -48,-282 L -48,-142" stroke="rgba(255,255,255,0.24)" strokeWidth="18" strokeLinecap="round" />
          <path d="M -70,-260 L -70,-160" stroke={mood.rimColor} strokeWidth="5" strokeLinecap="round" opacity="0.7" />
        </g>

        {/* Front arm */}
        <path
          d={`M 66,-255 Q ${(66 + rHand.x) * 0.5 + 24},${(-255 + rHand.y) * 0.5 + 24} ${rHand.x},${rHand.y}`}
          fill="none"
          stroke={PALETTE.ink}
          strokeWidth="16"
          strokeLinecap="round"
        />
        {renderRightHandProp()}

        {/* Head (directly seated on torso — zero neck) */}
        <g>
          <ellipse
            cx="0"
            cy={-396 + headBob}
            rx="108"
            ry="98"
            fill={PALETTE.face}
            stroke={PALETTE.ink}
            strokeWidth="13"
          />
          {/* Face crescent shadow */}
          <path
            d={`M 42,${-485 + headBob} C 102,${-454 + headBob} 110,${-345 + headBob} 36,${-305 + headBob} C 82,${-348 + headBob} 80,${-442 + headBob} 42,${-485 + headBob} Z`}
            fill={PALETTE.faceShadow}
            opacity="0.78"
          />
          {/* Directional 2.5D rim light on illuminated side */}
          <path
            d={`M -72,${-464 + headBob} C -106,${-424 + headBob} -106,${-368 + headBob} -70,${-328 + headBob}`}
            fill="none"
            stroke={mood.rimColor}
            strokeWidth="7"
            strokeLinecap="round"
            opacity="0.82"
          />
          {renderFace()}
          {renderHat()}
        </g>
      </g>
    </g>
  );
};
