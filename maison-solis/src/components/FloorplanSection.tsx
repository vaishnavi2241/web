import { useState } from 'react';
import { motion } from 'framer-motion';
import { Sunset, Moon } from 'lucide-react';
import {
  LIGHTING_PREVIEW_IMAGE,
  LightingMode,
  FLOORPLAN_ZONES,
} from '../data/residences';

const LIGHTING_PRESETS: Record<
  LightingMode,
  {
    label: string;
    time: string;
    kelvin: string;
    filter: string;
    overlay: string;
    ambient: string;
  }
> = {
  dusk: {
    label: 'Dusk Slate',
    time: '06:20 PM',
    kelvin: '3000K · Golden Horizon',
    filter: 'brightness(0.86) contrast(1.06) saturate(1.05) sepia(0.16)',
    overlay: 'linear-gradient(135deg, rgba(166,110,64,0.28) 0%, rgba(22,18,16,0.38) 100%)',
    ambient: 'rgba(196, 140, 84, 0.2)',
  },
  night: {
    label: 'Nocturne Lighting',
    time: '09:45 PM',
    kelvin: '2400K · Recessed Cove Glow',
    filter: 'brightness(0.54) contrast(1.18) saturate(0.84)',
    overlay: 'linear-gradient(180deg, rgba(10,11,14,0.5) 0%, rgba(18,16,12,0.62) 100%)',
    ambient: 'rgba(116, 98, 66, 0.14)',
  },
};

export function FloorplanSection() {
  const [lightMode, setLightMode] = useState<LightingMode>('dusk');
  const [hoveredZoneId, setHoveredZoneId] = useState<string>('formal-lounge');

  const activePreset = LIGHTING_PRESETS[lightMode];
  const activeZone =
    FLOORPLAN_ZONES.find((z) => z.id === hoveredZoneId) || FLOORPLAN_ZONES[0];

  return (
    <section
      id="floorplan"
      className="relative z-10 py-24 sm:py-32 border-t overflow-hidden"
      style={{ borderColor: 'var(--border-hairline)' }}
    >
      {/* Dynamic ambient glow responding to lighting mode */}
      <div
        className="pointer-events-none absolute top-1/2 right-0 -translate-y-1/2 w-[620px] h-[620px] rounded-full blur-[150px] transition-colors duration-1000"
        style={{ backgroundColor: activePreset.ambient }}
        aria-hidden="true"
      />

      <div className="relative max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-16">
        {/* Section header + Two-State Atmosphere Toggle */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-14">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span
                className="h-[1px] w-8"
                style={{ backgroundColor: 'var(--accent-bronze)' }}
              />
              <span
                className="text-[10px] tracking-[0.26em] uppercase"
                style={{ color: 'var(--accent-bronze)' }}
              >
                Spatial Geometry &amp; Atmosphere
              </span>
            </div>
            <h2
              className="font-editorial font-light text-[clamp(2.25rem,4.5vw,3.85rem)] leading-[1.04] tracking-[-0.02em]"
              style={{ color: 'var(--text-primary)' }}
            >
              Typical Floorplate &amp;{' '}
              <span className="italic">Evening Light Study</span>
            </h2>
          </div>

          <div
            className="inline-flex flex-wrap items-center gap-1 p-1 border self-start lg:self-auto glass-refract"
          >
            {(['dusk', 'night'] as LightingMode[]).map((mode) => {
              const isSelected = lightMode === mode;
              const Icon = mode === 'dusk' ? Sunset : Moon;
              return (
                <button
                  key={mode}
                  onClick={() => setLightMode(mode)}
                  className="relative px-4 py-2 flex items-center gap-2 text-[11px] tracking-[0.06em] transition-colors cursor-pointer"
                  style={{
                    color: isSelected
                      ? 'var(--text-primary)'
                      : 'var(--text-muted)',
                  }}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="lighting-active-bg"
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute inset-0 -z-0 border"
                      style={{
                        backgroundColor: 'var(--bg-canvas)',
                        borderColor: 'var(--border-hairline)',
                      }}
                    />
                  )}
                  <Icon
                    className="w-3.5 h-3.5 relative z-10"
                    strokeWidth={1.25}
                    style={{
                      color: isSelected
                        ? 'var(--accent-bronze)'
                        : 'var(--text-muted)',
                    }}
                  />
                  <span className="relative z-10">
                    {LIGHTING_PRESETS[mode].label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean Split Layout: Architectural SVG Blueprint + Evening Preview & Room Specs */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div
              className="relative border p-6 sm:p-8 transition-colors duration-700"
              style={{
                borderColor: 'var(--border-hairline)',
                backgroundColor: 'var(--blueprint-bg)',
                boxShadow: 'inset 0 1px 0 0 var(--border-inner-highlight)',
              }}
            >
              <div
                className="flex items-center justify-between mb-6 text-[10px] tracking-[0.2em] uppercase"
                style={{ color: 'var(--text-muted)' }}
              >
                <span>Plan · Sky Villa Plate A</span>
                <span>Scale 1 : 100 · West Elevation ↑</span>
              </div>

              <svg
                viewBox="0 0 660 325"
                className="w-full h-auto"
                role="img"
                aria-label="Interactive architectural floorplan schematic"
              >
                <rect
                  x="26"
                  y="26"
                  width="608"
                  height="273"
                  fill="none"
                  stroke="var(--blueprint-line)"
                  strokeWidth="1"
                  strokeDasharray="4 4"
                />
                <line
                  x1="40"
                  y1="16"
                  x2="620"
                  y2="16"
                  stroke="var(--blueprint-line)"
                  strokeWidth="0.75"
                />
                <text
                  x="330"
                  y="11"
                  textAnchor="middle"
                  fill="var(--text-muted)"
                  fontSize="9"
                  letterSpacing="2"
                >
                  68&apos;-0&quot; OVERALL SPAN
                </text>

                {FLOORPLAN_ZONES.map((zone) => {
                  const isActive = hoveredZoneId === zone.id;
                  const { x, y, width, height } = zone.svgRect;
                  return (
                    <g
                      key={zone.id}
                      className="cursor-pointer"
                      onMouseEnter={() => setHoveredZoneId(zone.id)}
                      onClick={() => setHoveredZoneId(zone.id)}
                    >
                      <rect
                        x={x}
                        y={y}
                        width={width}
                        height={height}
                        fill={
                          isActive
                            ? 'var(--blueprint-zone-active)'
                            : 'transparent'
                        }
                        stroke={
                          isActive
                            ? 'var(--accent-bronze)'
                            : 'var(--blueprint-line)'
                        }
                        strokeWidth={isActive ? '1.5' : '1'}
                        style={{ transition: 'all 0.35s cubic-bezier(0.22, 1, 0.36, 1)' }}
                      />
                      {isActive && (
                        <>
                          <line x1={x} y1={y} x2={x + 12} y2={y} stroke="var(--accent-bronze)" strokeWidth="2.5" />
                          <line x1={x} y1={y} x2={x} y2={y + 12} stroke="var(--accent-bronze)" strokeWidth="2.5" />
                        </>
                      )}
                      <text
                        x={x + width / 2}
                        y={y + height / 2 - 4}
                        textAnchor="middle"
                        fill={isActive ? 'var(--text-primary)' : 'var(--text-secondary)'}
                        fontSize="12"
                        fontFamily="'Cormorant Garamond', Georgia, serif"
                        style={{ transition: 'fill 0.3s ease' }}
                      >
                        {zone.name}
                      </text>
                      <text
                        x={x + width / 2}
                        y={y + height / 2 + 13}
                        textAnchor="middle"
                        fill={isActive ? 'var(--accent-bronze)' : 'var(--text-muted)'}
                        fontSize="9.5"
                        letterSpacing="1.2"
                      >
                        {zone.dimensions}
                      </text>
                    </g>
                  );
                })}
              </svg>

              <div
                className="mt-6 pt-5 border-t flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"
                style={{ borderColor: 'var(--border-hairline)' }}
              >
                <div>
                  <span
                    className="text-[10px] tracking-[0.2em] uppercase"
                    style={{ color: 'var(--accent-bronze)' }}
                  >
                    {activeZone.orientation} · {activeZone.areaSqFt}
                  </span>
                  <p
                    className="mt-1 text-[13px] max-w-lg"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {activeZone.description}
                  </p>
                </div>
                <span
                  className="font-editorial text-2xl sm:text-3xl whitespace-nowrap"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {activeZone.dimensions}
                </span>
              </div>
            </div>

            <div
              className="border divide-y"
              style={{
                borderColor: 'var(--border-hairline)',
                backgroundColor: 'var(--bg-surface)',
              }}
            >
              {FLOORPLAN_ZONES.map((zone) => {
                const isActive = hoveredZoneId === zone.id;
                return (
                  <button
                    key={zone.id}
                    onMouseEnter={() => setHoveredZoneId(zone.id)}
                    onClick={() => setHoveredZoneId(zone.id)}
                    className="w-full px-5 sm:px-6 py-4 flex items-center justify-between gap-4 text-left transition-colors cursor-pointer"
                    style={{
                      borderColor: 'var(--border-hairline)',
                      backgroundColor: isActive
                        ? 'var(--bg-surface-elevated)'
                        : 'transparent',
                    }}
                  >
                    <div className="flex items-center gap-4">
                      <span
                        className="w-1.5 h-1.5 rounded-full transition-colors"
                        style={{
                          backgroundColor: isActive
                            ? 'var(--accent-bronze)'
                            : 'var(--border-strong)',
                        }}
                      />
                      <span
                        className="font-editorial text-[21px] leading-none"
                        style={{ color: 'var(--text-primary)' }}
                      >
                        {zone.name}
                      </span>
                    </div>
                    <div className="flex items-center gap-6 text-[11px] tabular-nums">
                      <span
                        className="hidden sm:inline tracking-[0.08em] uppercase"
                        style={{ color: 'var(--text-muted)' }}
                      >
                        {zone.areaSqFt}
                      </span>
                      <span
                        className="font-medium tracking-[0.04em]"
                        style={{
                          color: isActive
                            ? 'var(--accent-bronze)'
                            : 'var(--text-secondary)',
                        }}
                      >
                        {zone.dimensions}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col">
            <div
              className="relative flex-1 min-h-[380px] overflow-hidden border"
              style={{ borderColor: 'var(--border-hairline)' }}
            >
              <img
                src={LIGHTING_PREVIEW_IMAGE}
                alt={`Architectural evening lighting study: ${activePreset.label}`}
                className="w-full h-full object-cover transition-all duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{ filter: activePreset.filter }}
              />
              <div
                className="absolute inset-0 transition-all duration-1000 pointer-events-none"
                style={{ background: activePreset.overlay }}
              />

              <div className="glass-refract absolute bottom-4 left-4 right-4 p-4">
                <div className="flex items-center justify-between text-[#F2EFE9]">
                  <div>
                    <p className="text-[10px] tracking-[0.22em] uppercase text-[#D2B892]">
                      {activePreset.label}
                    </p>
                    <p className="font-editorial text-xl mt-0.5">
                      {activePreset.kelvin}
                    </p>
                  </div>
                  <span className="text-[12px] tracking-[0.08em] text-[#EDE8DE]/80 tabular-nums">
                    {activePreset.time}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
