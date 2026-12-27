import { useEffect, useRef } from 'react';

export type AnimatedBgTheme = 'light' | 'dark' | 'coast';

interface Palette {
  top: string;
  bottom: string;
  far: string;
  near: string;
}

const PALETTES: Record<AnimatedBgTheme, Palette> = {
  light: {
    top: '#fbf8f2',
    bottom: '#eef2f1',
    far: 'rgba(44,74,90,.07)',
    near: 'rgba(44,74,90,.12)',
  },
  dark: {
    top: '#0b141b',
    bottom: '#15252f',
    far: '#172a36',
    near: '#1d3341',
  },
  coast: {
    top: '#eef4f3',
    bottom: '#d8e7e4',
    far: 'rgba(44,74,90,.08)',
    near: 'rgba(44,74,90,.13)',
  },
};

interface BuildingWindow {
  x: number;
  y: number;
  p: number;
}

interface Building {
  x: number;
  w: number;
  h: number;
  windows: BuildingWindow[];
  roof: boolean;
}

interface Star {
  x: number;
  y: number;
  r: number;
  p: number;
}

// Seeded random so the skyline stays the same between renders and resizes
function seeded(seed: number): () => number {
  return () => (seed = (seed * 16807) % 2147483647) / 2147483647;
}

function makeSkyline(width: number, seed: number, minH: number, maxH: number): Building[] {
  const rnd = seeded(seed);
  const list: Building[] = [];
  for (let x = 0; x < width; ) {
    const w = 40 + rnd() * 60;
    const h = minH + rnd() * (maxH - minH);
    const windows: BuildingWindow[] = [];
    for (let wx = 8; wx < w - 10; wx += 14) {
      for (let wy = 12; wy < h - 10; wy += 18) {
        if (rnd() < 0.3) windows.push({ x: wx, y: wy, p: rnd() * 6.28 });
      }
    }
    list.push({ x, w, h, windows, roof: rnd() < 0.25 });
    x += w + 4;
  }
  return list;
}

export default function AnimatedBackground({ theme = 'light' }: { theme?: AnimatedBgTheme }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const pal = PALETTES[theme] || PALETTES.light;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let W = 0;
    let H = 0;
    let far: Building[] = [];
    let near: Building[] = [];
    let stars: Star[] = [];
    let frame = 0;
    let last = 0;

    const glow = (x: number, y: number, r: number, color: string) => {
      const g = ctx.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, color);
      g.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = g;
      ctx.fillRect(x - r, y - r, r * 2, r * 2);
    };

    const skyline = (list: Building[], color: string, t: number, lit: boolean) => {
      for (const b of list) {
        const top = H - b.h;
        ctx.fillStyle = color;
        ctx.fillRect(b.x, top, b.w, b.h);
        if (b.roof) ctx.fillRect(b.x + b.w * 0.3, top - 14, b.w * 0.4, 14);
        if (!lit) continue;
        for (const win of b.windows) {
          const a = Math.max(0, Math.sin(t * 0.4 + win.p)) * 0.75;
          ctx.fillStyle = `rgba(232,196,128,${a})`;
          ctx.fillRect(b.x + win.x, top + win.y, 5, 7);
        }
      }
    };

    const cloud = (x: number, y: number, s: number) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(2.4, 1);
      glow(0, 0, s, 'rgba(255,255,255,.95)');
      ctx.restore();
    };

    const wave = (t: number, level: number, amp: number, speed: number, color: string) => {
      ctx.beginPath();
      ctx.moveTo(0, H);
      for (let x = 0; x <= W + 10; x += 10) {
        const y =
          H -
          level +
          Math.sin(x * 0.006 + t * speed) * amp +
          Math.sin(x * 0.013 - t * speed * 0.6) * amp * 0.4;
        ctx.lineTo(x, y);
      }
      ctx.lineTo(W, H);
      ctx.fillStyle = color;
      ctx.fill();
    };

    function draw(t: number) {
      if (!ctx || !W || !H) return;
      const sky = ctx.createLinearGradient(0, 0, 0, H);
      sky.addColorStop(0, pal.top);
      sky.addColorStop(1, pal.bottom);
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, W, H);

      if (theme === 'dark') {
        for (const s of stars) {
          ctx.fillStyle = `rgba(220,235,240,${0.35 + 0.35 * Math.sin(t + s.p)})`;
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.r, 0, 6.28);
          ctx.fill();
        }
        glow(W * 0.85, H * 0.18, 180, 'rgba(157,195,183,.22)');
        skyline(far, pal.far, t, false);
        skyline(near, pal.near, t, true);
        return;
      }

      glow(
        W * 0.85,
        H * 0.15,
        320 + Math.sin(t * 0.3) * 30,
        theme === 'coast' ? 'rgba(201,174,132,.30)' : 'rgba(240,196,120,.40)'
      );
      for (let i = 0; i < 4; i++) {
        const x = ((i * W) / 3 + t * (8 + i * 3)) % (W + 500) - 250;
        cloud(x, H * (0.12 + i * 0.13), 70 + i * 8);
      }
      skyline(far, pal.far, t, false);

      if (theme === 'coast') {
        wave(t, H * 0.16, 14, 0.6, 'rgba(157,195,183,.40)');
        wave(t, H * 0.11, 12, 0.9, 'rgba(94,143,140,.32)');
        wave(t, H * 0.06, 10, 1.2, 'rgba(44,74,90,.22)');
      } else {
        skyline(near, pal.near, t, false);
      }
    }

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = canvas.clientWidth || window.innerWidth;
      H = canvas.clientHeight || window.innerHeight;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      far = makeSkyline(W, 11, H * 0.12, H * 0.32);
      near = makeSkyline(W, 29, H * 0.06, H * 0.2);
      const rnd = seeded(7);
      const starCount = W < 768 ? 60 : 120;
      stars = Array.from({ length: starCount }, () => ({
        x: rnd() * W,
        y: rnd() * H * 0.7,
        r: 0.4 + rnd() * 1.1,
        p: rnd() * 6.28,
      }));
      if (still) draw(0);
    };

    const loop = (ms: number) => {
      frame = requestAnimationFrame(loop);
      if (ms - last < 33) return; // about 30 fps
      last = ms;
      draw(ms / 1000);
    };

    resize();
    window.addEventListener('resize', resize);
    if (!still) frame = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
    };
  }, [theme]);

  return <canvas key={theme} ref={ref} aria-hidden="true" className="pv-bg" />;
}
