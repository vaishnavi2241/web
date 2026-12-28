import { useEffect, useState } from 'react';
import { AmbientArchitecture } from './components/AmbientArchitecture';
import { BrandMark } from './components/BrandMark';
import { FloatingDock } from './components/FloatingDock';
import { HeroSection } from './components/HeroSection';
import { ResidencesGallery } from './components/ResidencesGallery';
import { SpatialShowcase } from './components/SpatialShowcase';
import { FloorplanSection } from './components/FloorplanSection';
import { MaterialAtelierSection } from './components/MaterialAtelierSection';
import {
  BookingModal,
  QuickViewModal,
  ShortlistDrawer,
} from './components/ModalsAndDrawers';
import { Residence } from './data/residences';

const SECTION_IDS = ['overview', 'residences', 'spaces', 'floorplan', 'atelier'];

export default function App() {
  const [ambientMode, setAmbientMode] = useState<'nocturne' | 'dusk'>('nocturne');
  const [activeSection, setActiveSection] = useState('overview');
  const [shortlistIds, setShortlistIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('maison_solis_shortlist');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [quickViewResidence, setQuickViewResidence] = useState<Residence | null>(null);
  const [isShortlistOpen, setIsShortlistOpen] = useState(false);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [bookingResidenceId, setBookingResidenceId] = useState<string | undefined>(undefined);

  useEffect(() => {
    document.documentElement.classList.toggle('theme-dusk', ambientMode === 'dusk');
  }, [ambientMode]);

  useEffect(() => {
    try {
      localStorage.setItem('maison_solis_shortlist', JSON.stringify(shortlistIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [shortlistIds]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0 && visible[0].target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -35% 0px',
        threshold: [0.1, 0.35, 0.6],
      }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleToggleShortlist = (id: string) => {
    setShortlistIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleNavigate = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleOpenBooking = (residenceId?: string) => {
    setBookingResidenceId(residenceId);
    setQuickViewResidence(null);
    setIsBookingOpen(true);
  };

  return (
    <div
      className="relative min-h-screen w-full transition-colors duration-700"
      style={{
        backgroundColor: 'var(--bg-canvas)',
        color: 'var(--text-primary)',
      }}
    >
      {/* Multi-layered atmospheric background: grain, grid, vignette, glows, wireframes */}
      <AmbientArchitecture />

      {/* Minimal static top-left brand emblem & serif wordmark */}
      <header className="fixed top-6 left-6 sm:left-10 lg:left-14 z-[70] pointer-events-none select-none">
        <a
          href="#overview"
          onClick={(e) => {
            e.preventDefault();
            handleNavigate('overview');
          }}
          className="pointer-events-auto inline-flex items-center transition-opacity hover:opacity-85"
          style={{ color: '#F2EFE9' }}
        >
          <BrandMark showSubtitle />
        </a>
      </header>

      {/* Single continuous architectural scroll canvas */}
      <main className="relative z-10">
        <HeroSection
          onExplore={() => handleNavigate('residences')}
          onOpenBooking={() => handleOpenBooking()}
        />

        <ResidencesGallery
          shortlistIds={shortlistIds}
          onToggleShortlist={handleToggleShortlist}
          onQuickView={(residence) => setQuickViewResidence(residence)}
        />

        <SpatialShowcase />

        <FloorplanSection />

        <MaterialAtelierSection />
      </main>

      {/* Quiet luxury editorial footer */}
      <footer
        className="relative z-10 border-t pt-16 pb-32 px-6 sm:px-10 lg:px-16"
        style={{ borderColor: 'var(--border-hairline)' }}
      >
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
          <div className="md:col-span-5">
            <div style={{ color: '#F2EFE9' }}>
              <BrandMark showSubtitle />
            </div>
            <p
              className="mt-4 text-[12.5px] leading-relaxed max-w-sm"
              style={{ color: 'var(--text-secondary)' }}
            >
              A low-density collection of 24 full-floor residences overlooking the
              Arabian Sea at Worli Sea Face, Mumbai.
            </p>
          </div>

          <div className="md:col-span-4 space-y-2 text-[12px]" style={{ color: 'var(--text-secondary)' }}>
            <p
              className="text-[10px] tracking-[0.22em] uppercase mb-3"
              style={{ color: 'var(--accent-bronze)' }}
            >
              Viewing Pavilion
            </p>
            <p>18 Annie Besant Road, Worli Sea Face</p>
            <p>Mumbai 400030, Maharashtra</p>
            <p className="pt-1 tabular-nums">+91 22 4890 1200</p>
            <p>concierge@maisonsolis.in</p>
          </div>

          <div className="md:col-span-3 md:text-right space-y-2 text-[11px]" style={{ color: 'var(--text-muted)' }}>
            <p
              className="text-[10px] tracking-[0.22em] uppercase mb-3"
              style={{ color: 'var(--accent-bronze)' }}
            >
              Regulatory
            </p>
            <p className="tabular-nums">MahaRERA No. P51900048219</p>
            <p>maharera.mahaonline.gov.in</p>
            <p className="pt-4">© {new Date().getFullYear()} Maison Solis</p>
          </div>
        </div>
      </footer>

      {/* Floating bottom-center architectural dock */}
      <FloatingDock
        activeSection={activeSection}
        ambientMode={ambientMode}
        shortlistCount={shortlistIds.length}
        onToggleAmbient={() =>
          setAmbientMode((prev) => (prev === 'nocturne' ? 'dusk' : 'nocturne'))
        }
        onOpenShortlist={() => setIsShortlistOpen(true)}
        onOpenBooking={() => handleOpenBooking()}
        onNavigate={handleNavigate}
      />

      {/* In-page Modals & Slide-Over Drawers */}
      <QuickViewModal
        residence={quickViewResidence}
        isShortlisted={
          quickViewResidence ? shortlistIds.includes(quickViewResidence.id) : false
        }
        onClose={() => setQuickViewResidence(null)}
        onToggleShortlist={handleToggleShortlist}
        onBookViewing={(id) => handleOpenBooking(id)}
      />

      <ShortlistDrawer
        isOpen={isShortlistOpen}
        shortlistIds={shortlistIds}
        onClose={() => setIsShortlistOpen(false)}
        onRemove={handleToggleShortlist}
        onSelectResidence={(residence) => setQuickViewResidence(residence)}
        onOpenBooking={() => handleOpenBooking()}
      />

      <BookingModal
        isOpen={isBookingOpen}
        defaultResidenceId={bookingResidenceId}
        onClose={() => setIsBookingOpen(false)}
      />
    </div>
  );
}
