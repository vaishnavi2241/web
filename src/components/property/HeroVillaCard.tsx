import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { prefersReducedMotion } from '@/lib/motion';

export function HeroVillaCard() {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, hovering: false });
  const [canTilt, setCanTilt] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    setCanTilt(finePointer && !prefersReducedMotion());
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!canTilt) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const cx = (e.clientX - rect.left) / rect.width - 0.5;
    const cy = (e.clientY - rect.top) / rect.height - 0.5;
    // Max 6 degrees on both axes
    setTilt({
      rx: Number((-cy * 12).toFixed(2)),
      ry: Number((cx * 12).toFixed(2)),
      hovering: true,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0, hovering: false });
  };

  return (
    <div
      className="perspective-1200 w-full select-none"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div
        style={{
          transform: canTilt
            ? `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`
            : 'none',
          transition: tilt.hovering
            ? 'transform 160ms var(--motion-ease)'
            : 'transform 450ms var(--motion-ease)',
        }}
        className="preserve-3d relative rounded-3xl border border-white/18 bg-white/10 p-3.5 shadow-[0_28px_64px_rgba(0,0,0,0.42)] backdrop-blur-md"
      >
        {/* Layered Photo */}
        <div className="translate-z-12 relative h-44 sm:h-48 lg:h-52 overflow-hidden rounded-2xl shadow-lg">
          <img
            src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1000&q=80"
            alt="Indiranagar Courtyard Villa"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#142B35]/75 via-transparent to-transparent" />
        </div>

        {/* Layered Top Label */}
        <div className="translate-z-24 pointer-events-none absolute top-6 left-6 rounded-full border border-[#D7B98E]/50 bg-[#142B35]/90 px-3 py-1 text-[11px] font-semibold tracking-wide text-[#D7B98E] shadow-md backdrop-blur-sm">
          Featured Villa &bull; Demo
        </div>

        {/* Layered Bottom Price Card */}
        <Link
          to="/property/prop-blr-01"
          className="translate-z-36 group mt-3 flex items-center justify-between gap-3 rounded-2xl bg-white/95 px-4 py-3 text-[#142B35] shadow-xl hover:bg-white transition-colors"
        >
          <div className="min-w-0">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-[#77968B]">
              4 BHK Courtyard Villa &bull; 3,400 sq.ft.
            </p>
            <p className="font-display text-base font-bold truncate">
              Indiranagar, Bengaluru
            </p>
            <p className="flex items-center gap-1 text-xs font-semibold text-[#142B35]">
              <MapPin className="h-3.5 w-3.5 text-[#D7B98E] shrink-0" />
              ₹6.2 Cr
            </p>
          </div>
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#142B35] text-[#D7B98E] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </Link>
      </div>
    </div>
  );
}
