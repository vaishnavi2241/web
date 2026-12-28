import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bookmark, Sunset, Moon, ArrowUpRight, Menu } from 'lucide-react';
import { BrandMark } from './BrandMark';

interface FloatingDockProps {
  activeSection: string;
  ambientMode: 'nocturne' | 'dusk';
  shortlistCount: number;
  onToggleAmbient: () => void;
  onOpenShortlist: () => void;
  onOpenBooking: () => void;
  onNavigate: (sectionId: string) => void;
}

const NAV_ITEMS = [
  { id: 'overview', label: 'Overview' },
  { id: 'residences', label: 'Residences' },
  { id: 'spaces', label: 'Spaces' },
  { id: 'floorplan', label: 'Floorplan' },
  { id: 'atelier', label: 'Atelier' },
];

export function FloatingDock({
  activeSection,
  ambientMode,
  shortlistCount,
  onToggleAmbient,
  onOpenShortlist,
  onOpenBooking,
  onNavigate,
}: FloatingDockProps) {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      if (currentY > 360 && currentY > lastScrollY.current + 8) {
        setIsCollapsed(true);
      } else if (currentY < lastScrollY.current - 6 || currentY < 160) {
        setIsCollapsed(false);
      }
      lastScrollY.current = currentY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const expanded = !isCollapsed || isHovered;

  return (
    <div
      className="fixed bottom-5 left-1/2 -translate-x-1/2 z-[80] w-auto max-w-[calc(100vw-24px)]"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <motion.nav
        layout
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="glass-refract flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-2 rounded-full"
        aria-label="Primary navigation dock"
      >
        {/* Maison Solis Architectural Monolith Emblem */}
        <button
          onClick={() => onNavigate('overview')}
          className="flex items-center gap-2.5 pl-1 pr-2.5 py-0.5 whitespace-nowrap cursor-pointer transition-opacity hover:opacity-90"
          style={{ color: '#F2EFE9' }}
          aria-label="Maison Solis — Return to Overview"
        >
          <BrandMark compact />
          <span className="hidden sm:inline font-editorial text-[11.5px] font-normal uppercase tracking-[0.24em] text-[#F2EFE9]">
            Maison Solis
          </span>
        </button>

        <AnimatePresence mode="wait" initial={false}>
          {expanded ? (
            <motion.div
              key="dock-expanded"
              initial={{ opacity: 0, width: 0 }}
              animate={{ opacity: 1, width: 'auto' }}
              exit={{ opacity: 0, width: 0 }}
              transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
              className="hidden md:flex items-center gap-0.5 px-1.5 border-x overflow-hidden"
              style={{ borderColor: 'var(--border-hairline)' }}
            >
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => onNavigate(item.id)}
                    className="relative px-3.5 py-1.5 text-[11px] tracking-[0.06em] transition-colors whitespace-nowrap cursor-pointer"
                    style={{
                      color: isActive ? 'var(--text-primary)' : 'var(--text-muted)',
                    }}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="dock-active-pill"
                        transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                        className="absolute inset-0 rounded-full -z-10"
                        style={{
                          backgroundColor: 'var(--bg-surface-elevated)',
                          border: '1px solid var(--border-hairline)',
                        }}
                      />
                    )}
                    {item.label}
                  </button>
                );
              })}
            </motion.div>
          ) : (
            <motion.button
              key="dock-collapsed-hint"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsHovered(true)}
              className="hidden md:flex items-center gap-2 px-3 py-1.5 text-[10px] tracking-[0.16em] uppercase border-x cursor-pointer whitespace-nowrap"
              style={{
                borderColor: 'var(--border-hairline)',
                color: 'var(--text-secondary)',
              }}
            >
              <Menu className="w-3.5 h-3.5" strokeWidth={1.25} />
              <span>{NAV_ITEMS.find((i) => i.id === activeSection)?.label || 'Menu'}</span>
            </motion.button>
          )}
        </AnimatePresence>

        {/* Two-state ambient switch + Shortlist + CTA */}
        <div className="flex items-center gap-1 sm:gap-1.5 pl-1">
          <button
            onClick={onToggleAmbient}
            className="h-8 px-2.5 sm:px-3 flex items-center gap-1.5 rounded-full border transition-colors hover:border-[var(--accent-bronze)] cursor-pointer whitespace-nowrap"
            style={{
              borderColor: 'var(--border-hairline)',
              color: 'var(--text-secondary)',
            }}
            aria-label={
              ambientMode === 'nocturne'
                ? 'Switch to Dusk Slate ambient mode'
                : 'Switch to Nocturne Obsidian ambient mode'
            }
            title={
              ambientMode === 'nocturne'
                ? 'Nocturne Obsidian — Click for Dusk Slate'
                : 'Dusk Slate — Click for Nocturne Obsidian'
            }
          >
            {ambientMode === 'nocturne' ? (
              <Moon className="w-3.5 h-3.5" style={{ color: 'var(--accent-bronze)' }} strokeWidth={1.25} />
            ) : (
              <Sunset className="w-3.5 h-3.5" style={{ color: 'var(--accent-bronze)' }} strokeWidth={1.25} />
            )}
            <span className="hidden lg:inline text-[10px] tracking-[0.12em] uppercase" style={{ color: 'var(--text-primary)' }}>
              {ambientMode === 'nocturne' ? 'Nocturne' : 'Dusk Slate'}
            </span>
          </button>

          <button
            onClick={onOpenShortlist}
            className="relative h-8 px-2.5 flex items-center gap-1.5 rounded-full border transition-colors hover:border-[var(--accent-bronze)] cursor-pointer"
            style={{
              borderColor: 'var(--border-hairline)',
              color: 'var(--text-secondary)',
            }}
            aria-label="Open saved shortlist"
          >
            <Bookmark className="w-3.5 h-3.5" strokeWidth={1.25} />
            <span className="text-[10px] font-medium tabular-nums" style={{ color: 'var(--text-primary)' }}>
              {shortlistCount}
            </span>
          </button>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onOpenBooking}
            className="shimmer-btn h-8 px-3.5 sm:px-4 flex items-center gap-1.5 rounded-full text-[11px] font-medium tracking-[0.06em] whitespace-nowrap cursor-pointer"
            style={{
              backgroundColor: 'var(--inverted-bg)',
              color: 'var(--inverted-text)',
            }}
          >
            <span>Book Viewing</span>
            <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.25} />
          </motion.button>
        </div>
      </motion.nav>
    </div>
  );
}
