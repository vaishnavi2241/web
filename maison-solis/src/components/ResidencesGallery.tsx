import { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, Eye, Heart, Compass, Maximize2 } from 'lucide-react';
import { Residence, ResidenceCategory, RESIDENCES } from '../data/residences';

interface ResidencesGalleryProps {
  shortlistIds: string[];
  onToggleShortlist: (id: string) => void;
  onQuickView: (residence: Residence) => void;
}

const CATEGORIES: ResidenceCategory[] = [
  'All',
  'Sky Villas',
  'Garden Duplexes',
  'Penthouses',
];

export function ResidencesGallery({
  shortlistIds,
  onToggleShortlist,
  onQuickView,
}: ResidencesGalleryProps) {
  const [activeCategory, setActiveCategory] = useState<ResidenceCategory>('All');
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const filteredResidences =
    activeCategory === 'All'
      ? RESIDENCES
      : RESIDENCES.filter((item) => item.category === activeCategory);

  const handleScroll = (direction: 'left' | 'right') => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const distance = Math.min(el.clientWidth * 0.78, 480);
    el.scrollBy({
      left: direction === 'right' ? distance : -distance,
      behavior: 'smooth',
    });
  };

  return (
    <section
      id="residences"
      className="relative z-10 py-24 sm:py-32 border-t"
      style={{ borderColor: 'var(--border-hairline)' }}
    >
      <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-16">
        {/* Header & Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-12">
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
                The Collection
              </span>
            </div>
            <h2
              className="font-editorial font-light text-[clamp(2.25rem,4.5vw,3.85rem)] leading-[1.04] tracking-[-0.02em]"
              style={{ color: 'var(--text-primary)' }}
            >
              Curated <span className="italic">Residences</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center justify-between lg:justify-end gap-6">
            {/* Minimal underline filter tabs */}
            <div
              className="flex items-center gap-6 overflow-x-auto no-scrollbar border-b"
              style={{ borderColor: 'var(--border-hairline)' }}
            >
              {CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    onClick={() => {
                      setActiveCategory(category);
                      if (scrollContainerRef.current) {
                        scrollContainerRef.current.scrollTo({ left: 0, behavior: 'smooth' });
                      }
                    }}
                    className="relative pb-3 text-[12px] tracking-[0.06em] whitespace-nowrap transition-colors cursor-pointer"
                    style={{
                      color: isActive ? 'var(--text-primary)' : 'var(--text-muted)',
                    }}
                  >
                    {category}
                    {isActive && (
                      <motion.span
                        layoutId="residence-filter-underline"
                        transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                        className="absolute left-0 right-0 bottom-[-1px] h-[1.5px]"
                        style={{ backgroundColor: 'var(--accent-bronze)' }}
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Horizontal scroll controls */}
            <div className="hidden sm:flex items-center gap-2">
              <button
                onClick={() => handleScroll('left')}
                className="w-10 h-10 flex items-center justify-center rounded-full border transition-colors hover:border-[var(--accent-bronze)] cursor-pointer"
                style={{
                  borderColor: 'var(--border-hairline)',
                  color: 'var(--text-primary)',
                }}
                aria-label="Scroll residences left"
              >
                <ArrowLeft className="w-4 h-4" strokeWidth={1.25} />
              </button>
              <button
                onClick={() => handleScroll('right')}
                className="w-10 h-10 flex items-center justify-center rounded-full border transition-colors hover:border-[var(--accent-bronze)] cursor-pointer"
                style={{
                  borderColor: 'var(--border-hairline)',
                  color: 'var(--text-primary)',
                }}
                aria-label="Scroll residences right"
              >
                <ArrowRight className="w-4 h-4" strokeWidth={1.25} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Horizontal editorial gallery track */}
      <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-16">
        <div
          ref={scrollContainerRef}
          className="flex gap-6 overflow-x-auto no-scrollbar pb-6 snap-x snap-mandatory scroll-smooth"
        >
          <AnimatePresence mode="popLayout">
            {filteredResidences.map((residence, idx) => {
              const isShortlisted = shortlistIds.includes(residence.id);
              return (
                <motion.article
                  key={residence.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{
                    duration: 0.55,
                    delay: idx * 0.05,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="group snap-start shrink-0 w-[86vw] sm:w-[400px] lg:w-[430px] border transition-colors duration-500 hover:border-[var(--accent-bronze)] flex flex-col"
                  style={{
                    borderColor: 'var(--border-hairline)',
                    backgroundColor: 'var(--bg-surface)',
                  }}
                >
                  {/* Image Container with zoom & floating glass hover buttons */}
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#1A1917]">
                    <img
                      src={residence.heroImage}
                      alt={residence.name}
                      className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.045]"
                      loading="lazy"
                    />
                    <div
                      className="absolute inset-0 pointer-events-none transition-opacity duration-500 opacity-50 group-hover:opacity-75"
                      style={{
                        background:
                          'linear-gradient(180deg, rgba(16,15,13,0.28) 0%, transparent 45%, rgba(16,15,13,0.58) 100%)',
                      }}
                    />

                    {/* Subtle status & category eyebrow */}
                    <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                      <span className="px-2.5 py-1 text-[9px] tracking-[0.2em] uppercase backdrop-blur-md bg-[#161614]/55 text-[#F7F5F0] border border-[#F7F5F0]/15">
                        {residence.category}
                      </span>
                      <span className="px-2.5 py-1 text-[9px] tracking-[0.18em] uppercase backdrop-blur-md bg-[#161614]/55 text-[#E3D3B8] border border-[#C4A87E]/30">
                        {residence.status}
                      </span>
                    </div>

                    {/* Two floating glass hover action buttons */}
                    <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-2.5 opacity-100 sm:opacity-0 sm:translate-y-2 transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:opacity-100 group-hover:translate-y-0">
                      <button
                        onClick={() => onQuickView(residence)}
                        className="flex-1 h-10 px-4 flex items-center justify-center gap-2 text-[11px] tracking-[0.1em] uppercase backdrop-blur-xl bg-[#F7F5F0]/86 text-[#161614] border border-[#F7F5F0]/60 transition-colors hover:bg-[#F7F5F0] cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5" strokeWidth={1.25} />
                        <span>Quick View</span>
                      </button>

                      <button
                        onClick={() => onToggleShortlist(residence.id)}
                        className="h-10 px-3.5 flex items-center justify-center gap-1.5 text-[11px] tracking-[0.08em] uppercase backdrop-blur-xl border transition-colors cursor-pointer"
                        style={{
                          backgroundColor: isShortlisted
                            ? 'rgba(166, 138, 100, 0.92)'
                            : 'rgba(22, 22, 20, 0.62)',
                          borderColor: isShortlisted
                            ? 'rgba(196, 168, 126, 0.9)'
                            : 'rgba(247, 245, 240, 0.25)',
                          color: '#F7F5F0',
                        }}
                        aria-label={isShortlisted ? 'Remove from shortlist' : 'Add to shortlist'}
                      >
                        <Heart
                          className="w-3.5 h-3.5"
                          strokeWidth={1.25}
                          fill={isShortlisted ? '#F7F5F0' : 'none'}
                        />
                        <span className="hidden sm:inline">
                          {isShortlisted ? 'Saved' : 'Shortlist'}
                        </span>
                      </button>
                    </div>
                  </div>

                  {/* Metadata & Specs */}
                  <div className="p-6 flex flex-col flex-1 justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <p
                            className="text-[10px] tracking-[0.18em] uppercase mb-1.5"
                            style={{ color: 'var(--text-muted)' }}
                          >
                            {residence.wing}
                          </p>
                          <h3
                            className="font-editorial text-[26px] leading-[1.08] tracking-[-0.01em]"
                            style={{ color: 'var(--text-primary)' }}
                          >
                            {residence.name}
                          </h3>
                        </div>
                        <p
                          className="font-editorial text-[23px] leading-none whitespace-nowrap pt-1"
                          style={{ color: 'var(--accent-bronze)' }}
                        >
                          {residence.priceDisplay}
                        </p>
                      </div>

                      <p
                        className="mt-3.5 text-[12.5px] leading-relaxed line-clamp-2"
                        style={{ color: 'var(--text-secondary)' }}
                      >
                        {residence.summary}
                      </p>
                    </div>

                    <div
                      className="mt-6 pt-4 border-t grid grid-cols-2 gap-3 text-[11px]"
                      style={{
                        borderColor: 'var(--border-hairline)',
                        color: 'var(--text-secondary)',
                      }}
                    >
                      <div className="flex items-center gap-2">
                        <Maximize2
                          className="w-3.5 h-3.5 shrink-0"
                          style={{ color: 'var(--accent-bronze)' }}
                          strokeWidth={1.25}
                        />
                        <span className="truncate">{residence.carpetArea}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Compass
                          className="w-3.5 h-3.5 shrink-0"
                          style={{ color: 'var(--accent-bronze)' }}
                          strokeWidth={1.25}
                        />
                        <span className="truncate">{residence.facing}</span>
                      </div>
                      <div className="col-span-2 flex items-center justify-between pt-1 text-[10px] tracking-[0.12em] uppercase"
                        style={{ color: 'var(--text-muted)' }}
                      >
                        <span>{residence.bedrooms}</span>
                        <span className="tabular-nums">RERA · {residence.reraId}</span>
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
