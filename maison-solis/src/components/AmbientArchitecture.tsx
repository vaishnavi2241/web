import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

export function AmbientArchitecture() {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    restDelta: 0.001,
  });

  const frameY1 = useTransform(scrollYProgress, [0, 1], [0, -180]);
  const frameY2 = useTransform(scrollYProgress, [0, 1], [0, 210]);
  const frameY3 = useTransform(scrollYProgress, [0, 1], [40, -120]);
  const frameRotate = useTransform(scrollYProgress, [0, 1], [-1.2, 2.2]);
  const glowY = useTransform(scrollYProgress, [0, 1], ['-8%', '32%']);

  return (
    <>
      {/* Film-grain architectural SVG noise overlay (opacity 0.04) */}
      <div className="architectural-noise" aria-hidden="true" />

      {/* 1px brushed champagne-bronze horizontal scroll progress hairline */}
      <div className="fixed top-0 left-0 right-0 z-[95] h-[1.5px] bg-transparent pointer-events-none">
        <motion.div
          className="h-full origin-left"
          style={{
            scaleX: smoothProgress,
            backgroundColor: 'var(--accent-bronze)',
          }}
        />
      </div>

      {/* Right-edge ultra-thin vertical reading depth hairline + elevation ticks */}
      <div
        className="hidden lg:flex fixed right-5 top-1/2 -translate-y-1/2 z-[60] flex-col items-center gap-3 pointer-events-none"
        aria-hidden="true"
      >
        <span
          className="text-[8.5px] tracking-[0.22em] uppercase [writing-mode:vertical-rl] opacity-55"
          style={{ color: 'var(--accent-bronze)' }}
        >
          EL. +42.8M
        </span>
        <div
          className="w-[1px] h-28"
          style={{ backgroundColor: 'var(--border-hairline)' }}
        >
          <motion.div
            className="w-full h-full origin-top"
            style={{
              scaleY: smoothProgress,
              backgroundColor: 'var(--accent-bronze)',
            }}
          />
        </div>
        <span
          className="text-[8.5px] tracking-[0.22em] uppercase tabular-nums opacity-45"
          style={{ color: 'var(--text-muted)' }}
        >
          01/05
        </span>
      </div>

      {/* Multi-layered atmospheric canvas: grid + vignette + radial glows + parallax wireframes */}
      <div
        className="fixed inset-0 z-0 overflow-hidden pointer-events-none"
        aria-hidden="true"
      >
        {/* Ultra-fine 1px orthogonal & diagonal blueprint grid hairlines */}
        <div className="absolute inset-0 blueprint-grid-overlay opacity-90" />

        {/* Deep radial vignette lighting */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 85% 75% at 50% 42%, transparent 25%, var(--vignette-edge) 100%)',
          }}
        />

        {/* Diffused warm bronze/amber radial glow behind hero & upper canvas */}
        <motion.div
          style={{ y: glowY }}
          className="absolute -top-44 right-[6%] w-[640px] h-[640px] rounded-full blur-[140px]"
          animate={{ x: [0, -32, 0] }}
          transition={{ duration: 24, repeat: Infinity, ease: 'easeInOut' }}
        >
          <div
            className="w-full h-full rounded-full"
            style={{ backgroundColor: 'var(--ambient-glow)' }}
          />
        </motion.div>

        {/* Secondary warm ambient glow behind Material Atelier & lower canvas */}
        <motion.div
          style={{ y: frameY2 }}
          className="absolute bottom-[-180px] left-[-100px] w-[580px] h-[580px] rounded-full blur-[150px]"
        >
          <div
            className="w-full h-full rounded-full"
            style={{ backgroundColor: 'var(--ambient-glow-secondary)' }}
          />
        </motion.div>

        {/* Oversized scroll-linked architectural wireframe frame (left) */}
        <motion.svg
          style={{ y: frameY1, rotate: frameRotate }}
          className="absolute top-[16%] -left-12 w-[560px] h-[680px] opacity-85"
          viewBox="0 0 560 680"
          fill="none"
        >
          <rect
            x="40"
            y="40"
            width="420"
            height="560"
            stroke="var(--wireframe-stroke)"
            strokeWidth="1"
          />
          <rect
            x="92"
            y="92"
            width="368"
            height="456"
            stroke="var(--wireframe-stroke)"
            strokeWidth="0.75"
            strokeDasharray="4 7"
          />
          <line
            x1="0"
            y1="620"
            x2="540"
            y2="20"
            stroke="var(--wireframe-stroke)"
            strokeWidth="0.75"
          />
          {/* Corner drafting brackets */}
          <path d="M28 56V28H56" stroke="var(--accent-bronze)" strokeOpacity="0.35" strokeWidth="1" />
          <path d="M472 584V612H444" stroke="var(--accent-bronze)" strokeOpacity="0.35" strokeWidth="1" />
          {/* Elevation tick label */}
          <text
            x="98"
            y="84"
            fill="var(--accent-bronze)"
            fillOpacity="0.34"
            fontSize="8"
            letterSpacing="2.4"
            fontFamily="'Plus Jakarta Sans', sans-serif"
          >
            EL. +42.8M · SECTION 01 / 05
          </text>
          <circle
            cx="460"
            cy="92"
            r="3"
            stroke="var(--accent-bronze)"
            strokeOpacity="0.38"
            strokeWidth="1"
          />
        </motion.svg>

        {/* Floating elevation frame & scale ticks (right) */}
        <motion.svg
          style={{ y: frameY2 }}
          className="hidden md:block absolute top-[48%] -right-16 w-[500px] h-[540px] opacity-85"
          viewBox="0 0 500 540"
          fill="none"
        >
          <rect
            x="60"
            y="40"
            width="380"
            height="400"
            stroke="var(--wireframe-stroke)"
            strokeWidth="1"
          />
          <line
            x1="60"
            y1="240"
            x2="440"
            y2="240"
            stroke="var(--wireframe-stroke)"
            strokeWidth="0.75"
          />
          <line
            x1="250"
            y1="0"
            x2="250"
            y2="500"
            stroke="var(--wireframe-stroke)"
            strokeWidth="0.75"
          />
          <line
            x1="60"
            y1="440"
            x2="440"
            y2="40"
            stroke="var(--wireframe-stroke)"
            strokeWidth="0.75"
            strokeDasharray="3 8"
          />
          {/* Corner brackets */}
          <path d="M440 68V40H412" stroke="var(--accent-bronze)" strokeOpacity="0.35" strokeWidth="1" />
          <path d="M60 412V440H88" stroke="var(--accent-bronze)" strokeOpacity="0.35" strokeWidth="1" />
          {/* Degree / scale tick marks */}
          {[0, 1, 2, 3, 4, 5, 6].map((tick) => (
            <line
              key={tick}
              x1={100 + tick * 48}
              y1="452"
              x2={100 + tick * 48}
              y2={tick % 2 === 0 ? '464' : '458'}
              stroke="var(--accent-bronze)"
              strokeOpacity="0.28"
              strokeWidth="0.75"
            />
          ))}
          <text
            x="100"
            y="482"
            fill="var(--accent-bronze)"
            fillOpacity="0.32"
            fontSize="8"
            letterSpacing="2.2"
            fontFamily="'Plus Jakarta Sans', sans-serif"
          >
            GRID 19°00&apos;N · 72°48&apos;E
          </text>
        </motion.svg>

        {/* Subtle mid-canvas vertical datum line */}
        <motion.div
          style={{ y: frameY3, backgroundColor: 'var(--wireframe-stroke)' }}
          className="hidden xl:block absolute top-[35%] left-[12%] w-[1px] h-72 opacity-50"
        />
      </div>
    </>
  );
}
