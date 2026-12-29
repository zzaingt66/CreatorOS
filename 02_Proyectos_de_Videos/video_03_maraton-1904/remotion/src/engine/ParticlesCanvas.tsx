import React, { useEffect, useRef } from 'react';
import { AbsoluteFill, random, useCurrentFrame } from 'remotion';

type ParticleMode = 'dust' | 'heavy_dust' | 'heat' | 'toxic' | 'confetti' | 'speedlines';

interface ParticlesCanvasProps {
  mode: ParticleMode;
  count?: number;
  seed?: string;
  opacity?: number;
  foreground?: boolean;
}

export const ParticlesCanvas: React.FC<ParticlesCanvasProps> = ({
  mode,
  count = 55,
  seed = 'p1904',
  opacity = 0.85,
  foreground = false,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const frame = useCurrentFrame();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const W = 1080;
    const H = 1920;
    ctx.clearRect(0, 0, W, H);
    ctx.save();
    ctx.globalAlpha = opacity;

    if (mode === 'speedlines') {
      ctx.strokeStyle = 'rgba(255, 245, 215, 0.38)';
      for (let i = 0; i < count; i++) {
        const y = random(`${seed}-sy-${i}`) * H;
        const len = 180 + random(`${seed}-sl-${i}`) * 420;
        const spd = 48 + random(`${seed}-ss-${i}`) * 46;
        const x0 = ((random(`${seed}-sx-${i}`) * (W + len) - frame * spd) % (W + len) + (W + len)) % (W + len) - len;
        ctx.lineWidth = foreground ? 4 + random(`${seed}-sw-${i}`) * 5 : 2 + random(`${seed}-sw-${i}`) * 2.5;
        ctx.beginPath();
        ctx.moveTo(x0, y);
        ctx.lineTo(x0 + len, y);
        ctx.stroke();
      }
      ctx.restore();
      return;
    }

    for (let i = 0; i < count; i++) {
      const r0 = random(`${seed}-x-${i}`);
      const r1 = random(`${seed}-y-${i}`);
      const r2 = random(`${seed}-s-${i}`);
      const r3 = random(`${seed}-v-${i}`);

      if (mode === 'dust' || mode === 'heavy_dust') {
        const speedX = mode === 'heavy_dust' ? -(14 + r3 * 22) : -(3 + r3 * 6);
        const speedY = -(0.6 + r2 * 2.4);
        const radius =
          (mode === 'heavy_dust' ? 28 + r2 * 95 : 8 + r2 * 26) *
          (foreground ? 1.55 : 0.85);
        const x = ((r0 * (W + 300) + frame * speedX) % (W + 300) + (W + 300)) % (W + 300) - 150;
        const y =
          mode === 'heavy_dust'
            ? 620 + ((r1 * 1100 + frame * speedY) % 1100 + 1100) % 1100
            : ((r1 * H + frame * speedY) % H + H) % H;
        const grad = ctx.createRadialGradient(x, y, radius * 0.1, x, y, radius);
        const alpha = mode === 'heavy_dust' ? (foreground ? 0.24 : 0.32) : foreground ? 0.18 : 0.22;
        grad.addColorStop(0, `rgba(224, 174, 114, ${alpha})`);
        grad.addColorStop(0.6, `rgba(182, 122, 66, ${alpha * 0.55})`);
        grad.addColorStop(1, 'rgba(158, 102, 52, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);
        ctx.fill();
      } else if (mode === 'heat') {
        const y = ((r1 * H - frame * (2.5 + r3 * 5)) % H + H) % H;
        const x = r0 * W + Math.sin(frame * 0.08 + i) * 18;
        const rad = (2.5 + r2 * 5.5) * (foreground ? 1.5 : 1);
        ctx.fillStyle = `rgba(255, 224, 130, ${0.22 + r2 * 0.35})`;
        ctx.beginPath();
        ctx.arc(x, y, rad, 0, Math.PI * 2);
        ctx.fill();
      } else if (mode === 'toxic') {
        const y = ((r1 * H - frame * (2 + r3 * 4.5)) % H + H) % H;
        const x = r0 * W + Math.sin(frame * 0.06 + i * 1.7) * 28;
        const rad = (5 + r2 * 18) * (foreground ? 1.6 : 0.9);
        const grad = ctx.createRadialGradient(x, y, 1, x, y, rad);
        grad.addColorStop(0, 'rgba(199, 255, 107, 0.72)');
        grad.addColorStop(0.5, 'rgba(122, 206, 46, 0.28)');
        grad.addColorStop(1, 'rgba(80, 140, 20, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(x, y, rad, 0, Math.PI * 2);
        ctx.fill();
      } else if (mode === 'confetti') {
        const y = ((r1 * H + frame * (6 + r3 * 9)) % (H + 100)) - 50;
        const x = r0 * W + Math.sin(frame * 0.1 + i) * 24;
        const rot = frame * (0.08 + r2 * 0.12) + i;
        const colors = ['#F2C14E', '#FFE9A8', '#E23D2D', '#F6EBD7', '#4D94D4'];
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(rot);
        ctx.fillStyle = colors[i % colors.length];
        ctx.fillRect(-9, -5, 18, 10);
        ctx.restore();
      }
    }

    ctx.restore();
  }, [frame, mode, count, seed, opacity, foreground]);

  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      <canvas
        ref={canvasRef}
        width={1080}
        height={1920}
        style={{ width: '100%', height: '100%' }}
      />
    </AbsoluteFill>
  );
};
