interface BrandMarkProps {
  compact?: boolean;
  showSubtitle?: boolean;
  className?: string;
}

export function BrandMark({
  compact = false,
  showSubtitle = false,
  className = '',
}: BrandMarkProps) {
  const size = compact ? 28 : 34;

  return (
    <span className={`group inline-flex items-center gap-3.5 select-none ${className}`}>
      {/* Custom inline SVG architectural monolith emblem:
          tall slender frame + horizontal slab + diagonal sun-angle sightline forming an abstract M / doorway */}
      <svg
        width={size}
        height={size}
        viewBox="0 0 36 36"
        fill="none"
        className="shrink-0 overflow-visible"
        aria-hidden="true"
      >
        <defs>
          <filter id="solisSightlineGlow" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="1.4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Tall slender vertical residence monolith frame */}
        <rect
          x="8"
          y="3"
          width="20"
          height="30"
          stroke="var(--accent-bronze)"
          strokeWidth="1.1"
          strokeOpacity="0.88"
          className="transition-all duration-500 group-hover:stroke-opacity-100"
        />

        {/* Minimal horizontal floor-slab datum line */}
        <line
          x1="8"
          y1="21.5"
          x2="28"
          y2="21.5"
          stroke="var(--accent-bronze)"
          strokeWidth="1"
          strokeOpacity="0.45"
          className="transition-opacity duration-500 group-hover:stroke-opacity-80"
        />

        {/* Abstract stylized M / inner doorway jambs */}
        <path
          d="M12.5 33V11.5L18 18.5L23.5 11.5V33"
          stroke="currentColor"
          strokeWidth="1"
          strokeOpacity="0.72"
          strokeLinecap="square"
          strokeLinejoin="miter"
          className="transition-opacity duration-500 group-hover:stroke-opacity-100"
        />

        {/* Diagonal sun-angle sightline intersecting the monolith */}
        <line
          x1="4.5"
          y1="28.5"
          x2="31.5"
          y2="6.5"
          stroke="var(--accent-bronze-deep)"
          strokeWidth="1.15"
          strokeOpacity="0.58"
          className="transition-all duration-500 group-hover:stroke-opacity-100 group-hover:[filter:url(#solisSightlineGlow)]"
        />
      </svg>

      {!compact && (
        <span className="flex flex-col leading-none">
          <span
            className="font-editorial text-[14px] sm:text-[15px] font-normal uppercase whitespace-nowrap tracking-[0.24em]"
            style={{ color: '#F2EFE9' }}
          >
            Maison Solis
          </span>
          {showSubtitle && (
            <span
              className="font-sans-ui mt-1.5 text-[8.5px] font-normal uppercase whitespace-nowrap tracking-[0.28em]"
              style={{ color: 'var(--accent-bronze)' }}
            >
              Private Residences
            </span>
          )}
        </span>
      )}
    </span>
  );
}
