import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Check, Package, Shield, MapPin, Layers } from 'lucide-react';
import { MATERIAL_LIBRARY } from '../data/residences';

export function MaterialAtelierSection() {
  const [selectedId, setSelectedId] = useState<string>(MATERIAL_LIBRARY[0].id);
  const [hoveredZone, setHoveredZone] = useState<string | null>(null);
  const [showRequestPopover, setShowRequestPopover] = useState(false);

  const activeMaterial =
    MATERIAL_LIBRARY.find((m) => m.id === selectedId) || MATERIAL_LIBRARY[0];

  return (
    <section
      id="atelier"
      className="relative z-10 py-24 sm:py-32 border-t overflow-hidden"
      style={{ borderColor: 'var(--border-hairline)' }}
    >
      {/* Warm radial glow softly diffused behind the Material Atelier */}
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[780px] h-[480px] rounded-full blur-[160px]"
        style={{ backgroundColor: 'var(--ambient-glow)' }}
        aria-hidden="true"
      />

      <div className="relative max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-16">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-14">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-4">
              <span
                className="h-[1px] w-8"
                style={{ backgroundColor: 'var(--accent-bronze)' }}
              />
              <span
                className="text-[10px] tracking-[0.26em] uppercase"
                style={{ color: 'var(--accent-bronze)' }}
              >
                Curated Finishes &amp; Spatial Atmosphere
              </span>
            </div>
            <h2
              className="font-editorial font-light text-[clamp(2.25rem,4.5vw,3.85rem)] leading-[1.04] tracking-[-0.02em]"
              style={{ color: 'var(--text-primary)' }}
            >
              Architectural Atelier &amp;{' '}
              <span className="italic">Material Library</span>
            </h2>
          </div>

          <div className="relative">
            <button
              onClick={() => setShowRequestPopover((prev) => !prev)}
              className="shimmer-btn group inline-flex items-center gap-2.5 px-6 py-3 border text-[11px] font-medium tracking-[0.14em] uppercase transition-colors hover:border-[var(--accent-bronze)] cursor-pointer"
              style={{
                borderColor: 'var(--border-strong)',
                color: 'var(--text-primary)',
                backgroundColor: 'var(--bg-surface)',
              }}
            >
              <Package className="w-3.5 h-3.5" style={{ color: 'var(--accent-bronze)' }} strokeWidth={1.25} />
              <span>Request Material Box</span>
              <ArrowUpRight
                className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                strokeWidth={1.25}
              />
            </button>

            {/* Sleek confirmation popover */}
            <AnimatePresence>
              {showRequestPopover && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.97 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="glass-panel absolute right-0 mt-3 w-[310px] p-5 z-30"
                >
                  <div className="flex items-start gap-3">
                    <span
                      className="w-6 h-6 rounded-full border shrink-0 flex items-center justify-center mt-0.5"
                      style={{
                        borderColor: 'var(--accent-bronze)',
                        color: 'var(--accent-bronze)',
                      }}
                    >
                      <Check className="w-3.5 h-3.5" strokeWidth={1.5} />
                    </span>
                    <div>
                      <p
                        className="text-[10px] tracking-[0.2em] uppercase mb-1"
                        style={{ color: 'var(--accent-bronze)' }}
                      >
                        Sample Case Reserved
                      </p>
                      <p
                        className="text-[12px] leading-relaxed"
                        style={{ color: 'var(--text-secondary)' }}
                      >
                        A bespoke walnut case featuring {activeMaterial.name} and our
                        core stone palette is reserved for private dispatch.
                      </p>
                      <button
                        onClick={() => setShowRequestPopover(false)}
                        className="mt-3 text-[10px] tracking-[0.18em] uppercase border-b pb-0.5 cursor-pointer"
                        style={{
                          color: 'var(--text-primary)',
                          borderColor: 'var(--accent-bronze)',
                        }}
                      >
                        Dismiss
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* 4-Column Interactive Material Selector */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {MATERIAL_LIBRARY.map((material) => {
            const isSelected = activeMaterial.id === material.id;
            return (
              <button
                key={material.id}
                onClick={() => setSelectedId(material.id)}
                onMouseEnter={() => setSelectedId(material.id)}
                className="group relative p-5 text-left border transition-all duration-400 cursor-pointer flex flex-col justify-between min-h-[168px]"
                style={{
                  borderColor: isSelected
                    ? 'var(--accent-bronze)'
                    : 'var(--border-hairline)',
                  backgroundColor: isSelected
                    ? 'var(--bg-surface-elevated)'
                    : 'var(--bg-surface)',
                  boxShadow: isSelected
                    ? 'inset 0 1px 0 0 var(--border-inner-highlight)'
                    : 'none',
                }}
              >
                <div className="flex items-start justify-between gap-3">
                  <span
                    className="text-[10px] tracking-[0.22em] uppercase tabular-nums"
                    style={{
                      color: isSelected
                        ? 'var(--accent-bronze)'
                        : 'var(--text-muted)',
                    }}
                  >
                    {material.index}
                  </span>
                  <span
                    className="w-8 h-8 rounded-full border shrink-0 transition-transform duration-500 group-hover:scale-110"
                    style={{
                      background: material.swatchGradient,
                      borderColor: isSelected
                        ? 'var(--accent-bronze)'
                        : 'var(--border-strong)',
                    }}
                    aria-hidden="true"
                  />
                </div>

                <div className="mt-6">
                  <h3
                    className="font-editorial text-[24px] leading-tight"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {material.name}
                  </h3>
                  <p
                    className="mt-1.5 text-[11px] leading-snug"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    {material.subtitle}
                  </p>
                </div>

                {/* Active hairline indicator */}
                <span
                  className="absolute bottom-0 left-0 right-0 h-[1.5px] transition-opacity duration-300"
                  style={{
                    backgroundColor: 'var(--accent-bronze)',
                    opacity: isSelected ? 1 : 0,
                  }}
                />
              </button>
            );
          })}
        </div>

        {/* Live Frosted-Glass Preview Panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeMaterial.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="glass-panel grid grid-cols-1 lg:grid-cols-12 overflow-hidden"
          >
            {/* Left: High-Res Macro Texture Visual */}
            <div className="lg:col-span-6 relative min-h-[300px] sm:min-h-[380px] overflow-hidden bg-[#111110]">
              <img
                src={activeMaterial.textureImage}
                alt={activeMaterial.name}
                className="w-full h-full object-cover transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.04]"
              />
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(14,14,13,0.18) 0%, transparent 50%, rgba(14,14,13,0.68) 100%)',
                }}
              />
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
                <div>
                  <p className="text-[10px] tracking-[0.22em] uppercase text-[#D2B892]">
                    Material Specimen {activeMaterial.index}
                  </p>
                  <p className="font-editorial text-2xl sm:text-3xl text-[#F2EFE9] leading-none mt-1">
                    {activeMaterial.name}
                  </p>
                </div>
                <span
                  className="w-10 h-10 rounded-full border shrink-0"
                  style={{
                    background: activeMaterial.swatchGradient,
                    borderColor: 'rgba(242,239,233,0.35)',
                  }}
                />
              </div>
            </div>

            {/* Right: Specifications, Origin & Hover-Linked Room Zones */}
            <div className="lg:col-span-6 p-7 sm:p-10 flex flex-col justify-between">
              <div>
                <p
                  className="text-[10px] tracking-[0.24em] uppercase"
                  style={{ color: 'var(--accent-bronze)' }}
                >
                  {activeMaterial.subtitle}
                </p>
                <p
                  className="mt-4 text-[14px] leading-relaxed"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {activeMaterial.description}
                </p>

                <div
                  className="mt-7 pt-6 border-t space-y-4 text-[12.5px]"
                  style={{ borderColor: 'var(--border-hairline)' }}
                >
                  <div className="flex items-start gap-3">
                    <MapPin
                      className="w-4 h-4 mt-0.5 shrink-0"
                      style={{ color: 'var(--accent-bronze)' }}
                      strokeWidth={1.25}
                    />
                    <div>
                      <span
                        className="block text-[9.5px] tracking-[0.2em] uppercase"
                        style={{ color: 'var(--text-muted)' }}
                      >
                        Origin Quarry / Studio
                      </span>
                      <span style={{ color: 'var(--text-primary)' }}>
                        {activeMaterial.origin}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Layers
                      className="w-4 h-4 mt-0.5 shrink-0"
                      style={{ color: 'var(--accent-bronze)' }}
                      strokeWidth={1.25}
                    />
                    <div>
                      <span
                        className="block text-[9.5px] tracking-[0.2em] uppercase"
                        style={{ color: 'var(--text-muted)' }}
                      >
                        {activeMaterial.ratingLabel}
                      </span>
                      <span style={{ color: 'var(--text-primary)' }}>
                        {activeMaterial.ratingValue}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Shield
                      className="w-4 h-4 mt-0.5 shrink-0"
                      style={{ color: 'var(--accent-bronze)' }}
                      strokeWidth={1.25}
                    />
                    <div>
                      <span
                        className="block text-[9.5px] tracking-[0.2em] uppercase"
                        style={{ color: 'var(--text-muted)' }}
                      >
                        Maintenance Profile
                      </span>
                      <span style={{ color: 'var(--text-primary)' }}>
                        {activeMaterial.maintenance}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Hover-linked Room Zone Tags */}
              <div
                className="mt-8 pt-6 border-t"
                style={{ borderColor: 'var(--border-hairline)' }}
              >
                <p
                  className="text-[10px] tracking-[0.22em] uppercase mb-3"
                  style={{ color: 'var(--text-muted)' }}
                >
                  Featured Room Zones
                </p>
                <div className="flex flex-wrap items-center gap-2.5">
                  {activeMaterial.zones.map((zone) => {
                    const isZoneHovered = hoveredZone === zone;
                    return (
                      <span
                        key={zone}
                        onMouseEnter={() => setHoveredZone(zone)}
                        onMouseLeave={() => setHoveredZone(null)}
                        className="px-3.5 py-1.5 text-[11px] tracking-[0.06em] border transition-colors duration-300 cursor-default"
                        style={{
                          borderColor: isZoneHovered
                            ? 'var(--accent-bronze)'
                            : 'var(--border-hairline)',
                          color: isZoneHovered
                            ? 'var(--text-primary)'
                            : 'var(--text-secondary)',
                          backgroundColor: isZoneHovered
                            ? 'rgba(184, 155, 114, 0.14)'
                            : 'transparent',
                        }}
                      >
                        {zone}
                      </span>
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
