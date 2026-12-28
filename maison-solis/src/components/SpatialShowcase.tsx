import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowUpRight } from 'lucide-react';
import { SPATIAL_HOTSPOTS, SPATIAL_SHOWCASE_IMAGE } from '../data/residences';

export function SpatialShowcase() {
  const [activeId, setActiveId] = useState<string | null>('glazing');

  return (
    <section
      id="spaces"
      className="relative z-10 py-24 sm:py-32 px-6 sm:px-10 lg:px-16 max-w-[1400px] mx-auto"
    >
      {/* Editorial section header */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12 sm:mb-16">
        <div className="lg:col-span-7">
          <div className="flex items-center gap-3 mb-4">
            <span
              className="h-[1px] w-8"
              style={{ backgroundColor: 'var(--accent-bronze)' }}
            />
            <span
              className="text-[10px] tracking-[0.26em] uppercase"
              style={{ color: 'var(--accent-bronze)' }}
            >
              Materiality &amp; Craft
            </span>
          </div>
          <h2
            className="font-editorial font-light text-[clamp(2.25rem,4.5vw,3.85rem)] leading-[1.04] tracking-[-0.02em]"
            style={{ color: 'var(--text-primary)' }}
          >
            Every plane conceived as a quiet dialogue between{' '}
            <span className="italic">stone, glass, and air</span>.
          </h2>
        </div>

        <div className="lg:col-span-5 lg:text-right">
          <p
            className="text-[13px] sm:text-[14px] leading-relaxed max-w-md lg:ml-auto"
            style={{ color: 'var(--text-secondary)' }}
          >
            Inspect the three bronze architectural markers below to examine the tactile
            specifications engineered into each residence.
          </p>
        </div>
      </div>

      {/* Wide interactive spatial image canvas */}
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full aspect-[16/10] sm:aspect-[16/9] overflow-hidden border"
        style={{
          borderColor: 'var(--border-hairline)',
          backgroundColor: 'var(--bg-surface)',
        }}
      >
        <img
          src={SPATIAL_SHOWCASE_IMAGE}
          alt="Maison Solis formal living salon with honed travertine flooring and acoustic low-iron glazing"
          className="w-full h-full object-cover"
        />

        {/* Subtle warm vignette */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(180deg, rgba(22,22,20,0.08) 0%, transparent 45%, rgba(22,22,20,0.28) 100%)',
          }}
        />

        {/* Pulsing bronze hotspot pins */}
        {SPATIAL_HOTSPOTS.map((spot) => {
          const isOpen = activeId === spot.id;
          const placeLeft = spot.x > 55;
          const placeAbove = spot.y > 55;

          return (
            <div
              key={spot.id}
              className="absolute z-20"
              style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
              onMouseEnter={() => setActiveId(spot.id)}
            >
              <button
                onClick={() => setActiveId(isOpen ? null : spot.id)}
                className="relative -translate-x-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center cursor-pointer group"
                aria-label={`Inspect ${spot.title}`}
                aria-expanded={isOpen}
              >
                <span
                  className="animate-hotspot-pulse absolute inset-0 rounded-full border"
                  style={{ borderColor: '#C4A87E' }}
                />
                <span
                  className="relative w-3.5 h-3.5 rounded-full border border-[#F7F5F0]/80 transition-transform duration-300 group-hover:scale-125"
                  style={{
                    backgroundColor: isOpen ? '#F7F5F0' : '#A68A64',
                  }}
                />
              </button>

              {/* Frosted glass popover card anchored beside pin (desktop) */}
              <AnimatePresence>
                {isOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.96 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    className={`hidden sm:block glass-panel absolute w-[300px] p-5 z-30 ${
                      placeLeft ? 'right-6' : 'left-6'
                    } ${placeAbove ? 'bottom-6' : 'top-4'}`}
                  >
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <span
                        className="text-[10px] tracking-[0.22em] uppercase"
                        style={{ color: 'var(--accent-bronze)' }}
                      >
                        Spec {spot.indexLabel} · {spot.origin}
                      </span>
                      <button
                        onClick={() => setActiveId(null)}
                        className="p-0.5 opacity-60 hover:opacity-100 cursor-pointer"
                        style={{ color: 'var(--text-primary)' }}
                        aria-label="Close specification popover"
                      >
                        <X className="w-3.5 h-3.5" strokeWidth={1.25} />
                      </button>
                    </div>
                    <h3
                      className="font-editorial text-[22px] leading-tight mb-1"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {spot.title}
                    </h3>
                    <p
                      className="text-[11px] font-medium tracking-[0.04em] mb-2.5"
                      style={{ color: 'var(--accent-bronze)' }}
                    >
                      {spot.material}
                    </p>
                    <p
                      className="text-[12px] leading-relaxed"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      {spot.specification}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}

        {/* Mobile specification strip fallback */}
        <div
          className="sm:hidden absolute bottom-3 left-3 right-3 p-4 border backdrop-blur-xl z-30"
          style={{
            backgroundColor: 'var(--bg-glass-strong)',
            borderColor: 'var(--border-hairline)',
          }}
        >
          {SPATIAL_HOTSPOTS.filter((s) => s.id === (activeId || 'glazing')).map((spot) => (
            <div key={spot.id}>
              <p
                className="text-[9px] tracking-[0.2em] uppercase mb-1"
                style={{ color: 'var(--accent-bronze)' }}
              >
                Spec {spot.indexLabel} · {spot.origin}
              </p>
              <h3
                className="font-editorial text-lg leading-tight"
                style={{ color: 'var(--text-primary)' }}
              >
                {spot.title}
              </h3>
              <p className="text-[11px] mt-1" style={{ color: 'var(--text-secondary)' }}>
                {spot.material}
              </p>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Spec selector index bar beneath image */}
      <div
        className="grid grid-cols-1 md:grid-cols-3 border-x border-b divide-y md:divide-y-0 md:divide-x"
        style={{
          borderColor: 'var(--border-hairline)',
          backgroundColor: 'var(--bg-surface)',
        }}
      >
        {SPATIAL_HOTSPOTS.map((spot) => {
          const isSelected = activeId === spot.id;
          return (
            <button
              key={spot.id}
              onClick={() => setActiveId(spot.id)}
              className="group p-5 sm:p-6 text-left transition-colors cursor-pointer flex items-start justify-between gap-4"
              style={{
                borderColor: 'var(--border-hairline)',
                backgroundColor: isSelected ? 'var(--bg-surface-elevated)' : 'transparent',
              }}
            >
              <div>
                <span
                  className="text-[10px] tracking-[0.22em] uppercase block mb-1.5"
                  style={{
                    color: isSelected ? 'var(--accent-bronze)' : 'var(--text-muted)',
                  }}
                >
                  {spot.indexLabel} · {spot.origin}
                </span>
                <p
                  className="font-editorial text-[20px] leading-snug"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {spot.title}
                </p>
              </div>
              <ArrowUpRight
                className={`w-4 h-4 mt-1 shrink-0 transition-transform duration-300 ${
                  isSelected ? 'translate-x-0.5 -translate-y-0.5' : 'opacity-40 group-hover:opacity-90'
                }`}
                style={{ color: isSelected ? 'var(--accent-bronze)' : 'var(--text-primary)' }}
                strokeWidth={1.25}
              />
            </button>
          );
        })}
      </div>
    </section>
  );
}
