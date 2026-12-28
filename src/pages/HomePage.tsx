import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useMarketplace } from '@/context/MarketplaceContext';
import { SAMPLE_PROJECTS } from '@/data/projects';
import type { Property } from '@/types';
import { PropertyCard } from '@/components/property/PropertyCard';
import { PropertyDetailsModal } from '@/components/property/PropertyDetailsModal';
import { formatIndianPrice, cn } from '@/lib/utils';
import { projectToProperty } from '@/utils/projectToProperty';

const LOCALITY_TILES = [
  {
    name: 'Indiranagar',
    city: 'Bengaluru',
    line: 'Tree-lined avenues, independent villas, and metro access.',
    image: '/images/prop-blr-01.webp',
  },
  {
    name: 'Bandra West',
    city: 'Mumbai',
    line: 'Refined residences and quiet lanes off Carter Road.',
    image: '/images/prop-mum-02.webp',
  },
  {
    name: 'Golf Course Road',
    city: 'Delhi NCR',
    line: 'High-rise apartments overlooking manicured greens.',
    image: '/images/prop-del-01.webp',
  },
  {
    name: 'Jubilee Hills',
    city: 'Hyderabad',
    line: 'Elevated stone homes near KBR National Park.',
    image: '/images/prop-hyd-01.webp',
  },
];

const STORY_CHAPTERS = [
  {
    key: 'Exterior',
    title: 'Composed proportions in stone, timber, and shade',
    detail:
      'Deep overhangs, recessed balconies, and natural materials designed for Indian sunlight and monsoon seasons.',
    meta: 'Facade · Courtyard orientation',
    image: '/images/prop-villa-udr-01.webp',
  },
  {
    key: 'Interiors',
    title: 'Daylight-filled rooms built for quiet living',
    detail:
      'Cross-ventilated living bays, generous ceiling heights, and warm timber joinery without visual clutter.',
    meta: 'Interiors · Natural cross-ventilation',
    image: '/images/prop-mum-01-1.webp',
  },
  {
    key: 'Amenities',
    title: 'Shared spaces that extend your home outdoors',
    detail:
      'Lap pools, shaded walkways, reading lounges, and EV-ready parking planned around daily routines.',
    meta: 'Amenities · Lap pool & gardens',
    image: '/images/prop-villa-lon-01.webp',
  },
  {
    key: 'Neighbourhood',
    title: 'Walkable streets, parks, and city connectivity',
    detail:
      'Neighbourhoods chosen for proximity to metro corridors, parks, schools, and local cafes.',
    meta: 'Neighbourhood · Transit & green cover',
    image: '/images/prop-mys-01.webp',
  },
];

const WHY_POINTS = [
  {
    title: 'Pan-India breadth',
    body: 'Search residential, commercial, PG & co-living, and plots across major metros and emerging cities.',
  },
  {
    title: 'Clear property facts',
    body: 'Carpet area, built-up area, furnishing, RERA reference, and EMI estimates presented plainly.',
  },
  {
    title: 'Verified property facts',
    body: 'Carpet area, built-up area, RERA references, and EMI estimates presented with complete clarity.',
  },
];

function RevealBlock({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      data-visible={visible ? 'true' : 'false'}
      className={cn('reveal-calm', className)}
    >
      {children}
    </div>
  );
}

export function HomePage() {
  const { properties, addSiteVisit } = useMarketplace();
  const [modalProperty, setModalProperty] = useState<Property | null>(null);
  const [modalContextTitle, setModalContextTitle] = useState<string | undefined>(undefined);
  const [modalRelated, setModalRelated] = useState<Property[] | undefined>(undefined);

  const openSingleModal = (prop: Property, label?: string) => {
    setModalContextTitle(label);
    setModalRelated(undefined);
    setModalProperty(prop);
  };

  const openLocalityModal = (localityName: string, cityName: string) => {
    const matches = properties.filter(
      (p) =>
        p.locality.toLowerCase().includes(localityName.toLowerCase()) ||
        p.city.toLowerCase() === cityName.toLowerCase()
    );
    if (matches.length > 0) {
      setModalContextTitle(`${localityName}, ${cityName}`);
      setModalRelated(matches.slice(0, 5));
      setModalProperty(matches[0]);
    }
  };

  const closeModal = () => {
    setModalProperty(null);
    setModalContextTitle(undefined);
    setModalRelated(undefined);
  };

  // Deduplicated 3-4 property recommendations per section (no duplicate IDs or repeated images)
  const usedIds = new Set<string>();
  const takeUnique = (filterFn: (p: Property) => boolean, limit: number): Property[] => {
    const out: Property[] = [];
    for (const p of properties) {
      if (out.length >= limit) break;
      if (!usedIds.has(p.id) && filterFn(p)) {
        usedIds.add(p.id);
        out.push(p);
      }
    }
    return out;
  };

  const buyRecommendations = takeUnique((p) => p.listingType === 'Buy', 4);
  const rentRecommendations = takeUnique((p) => p.listingType === 'Rent', 3);
  const pgRecommendations = takeUnique((p) => p.listingType === 'PG / Co-living', 3);
  const commercialRecommendations = takeUnique(
    (p) => p.listingType === 'Commercial' || p.listingType === 'Plots / Land',
    4
  );

  // Pinned Story scroll tracking
  const [activeChapter, setActiveChapter] = useState(0);
  const chapterRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const els = chapterRefs.current.filter(Boolean) as HTMLDivElement[];
    if (els.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute('data-chapter-index'));
            if (!Number.isNaN(idx)) setActiveChapter(idx);
          }
        });
      },
      { rootMargin: '-35% 0px -45% 0px', threshold: 0.1 }
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Book a site visit form
  const [visitName, setVisitName] = useState('');
  const [visitPhone, setVisitPhone] = useState('');
  const [visitCity, setVisitCity] = useState('Bengaluru');
  const [visitDate, setVisitDate] = useState('');
  const [visitSent, setVisitSent] = useState(false);
  const [visitError, setVisitError] = useState('');

  const handleBookVisit = (e: React.FormEvent) => {
    e.preventDefault();
    setVisitError('');
    if (visitName.trim().length < 2 || visitPhone.replace(/\D/g, '').length < 10 || !visitDate) {
      setVisitError('Please enter your name, a 10-digit phone number, and a preferred date.');
      return;
    }
    addSiteVisit({
      propertyId: buyRecommendations[0]?.id || 'prop-blr-01',
      propertyTitle: buyRecommendations[0]?.title || 'Featured Property',
      propertyCity: visitCity,
      name: visitName.trim(),
      phone: visitPhone.trim(),
      date: visitDate,
      timeSlot: '11:00 AM - 12:00 PM',
      mode: 'In-Person',
    });
    setVisitSent(true);
    setVisitName('');
    setVisitPhone('');
    setVisitDate('');
  };

  return (
    <div>
      {/* 1. FULL-SCREEN HERO */}
      <section className="relative flex min-h-[calc(100svh-4rem)] flex-col justify-end overflow-hidden bg-[#141414]">
        <img
          src="/images/hero.webp"
          alt="Contemporary Indian residence surrounded by trees"
          className="animate-ken-burns-calm absolute inset-0 h-full w-full object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20"
        />

        <div className="relative mx-auto w-full max-w-[1200px] px-4 pb-14 pt-28 sm:pb-20 space-y-5">
          <div className="max-w-2xl space-y-3">
            <h1 className="font-serif-editorial text-[36px] sm:text-[52px] lg:text-[62px] font-medium text-white leading-[1.08]">
              Spaces across India, chosen with care.
            </h1>
            <p className="max-w-xl text-[16px] sm:text-[18px] text-white/85 leading-relaxed">
              Discover curated residences, commercial spaces, and land parcels across India&apos;s most distinguished neighbourhoods.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href="#buy"
              className="inline-flex h-12 items-center gap-2 rounded-[4px] bg-[var(--pv-accent)] px-6 text-[15px] font-medium text-[var(--pv-accent-text)] hover:bg-[var(--pv-accent-hover)] transition-colors"
            >
              Explore Homes <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#projects"
              className="inline-flex h-12 items-center rounded-[4px] border border-white/40 bg-black/25 px-6 text-[15px] font-medium text-white backdrop-blur-xs hover:bg-black/40 transition-colors"
            >
              New Projects
            </a>
          </div>
        </div>
      </section>

      {/* 2. BUY RECOMMENDATIONS (4 PROPERTIES) */}
      <section id="buy" className="scroll-mt-20 mx-auto max-w-[1200px] px-4 py-16 sm:py-20 space-y-8">
        <RevealBlock className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h2 className="font-serif-editorial text-[28px] sm:text-[36px] font-medium text-[var(--pv-text)]">
              Homes to buy
            </h2>
            <p className="mt-1 text-[15px] text-[var(--pv-muted)]">
              Recommended apartments, villas, and independent homes for sale.
            </p>
          </div>
          <Link
            to="/properties?type=Buy"
            className="inline-flex min-h-[44px] sm:min-h-0 items-center gap-1.5 text-[15px] font-medium text-[var(--pv-accent)] hover:underline"
          >
            View all for sale <ArrowRight className="h-4 w-4" />
          </Link>
        </RevealBlock>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {buyRecommendations.map((property) => (
            <PropertyCard key={property.id} property={property} onSelect={(p) => openSingleModal(p)} />
          ))}
        </div>
      </section>

      {/* 3. RENT RECOMMENDATIONS (3 PROPERTIES) */}
      <section id="rent" className="scroll-mt-20 bg-[var(--pv-subtle)] py-16 sm:py-20">
        <div className="mx-auto max-w-[1200px] px-4 space-y-8">
          <RevealBlock className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h2 className="font-serif-editorial text-[28px] sm:text-[36px] font-medium text-[var(--pv-text)]">
                Homes for rent
              </h2>
              <p className="mt-1 text-[15px] text-[var(--pv-muted)]">
                Ready-to-move apartments and independent floors across major cities.
              </p>
            </div>
            <Link
              to="/properties?type=Rent"
              className="inline-flex min-h-[44px] sm:min-h-0 items-center gap-1.5 text-[15px] font-medium text-[var(--pv-accent)] hover:underline"
            >
              View all rentals <ArrowRight className="h-4 w-4" />
            </Link>
          </RevealBlock>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {rentRecommendations.map((property) => (
              <PropertyCard key={property.id} property={property} onSelect={(p) => openSingleModal(p)} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. PG & CO-LIVING (3 PROPERTIES) */}
      <section id="pg" className="scroll-mt-20 mx-auto max-w-[1200px] px-4 py-16 sm:py-20 space-y-8">
        <RevealBlock className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h2 className="font-serif-editorial text-[28px] sm:text-[36px] font-medium text-[var(--pv-text)]">
              PG &amp; Co-living
            </h2>
            <p className="mt-1 text-[15px] text-[var(--pv-muted)]">
              Managed private and shared suites near tech parks and transit corridors.
            </p>
          </div>
          <Link
            to="/properties?type=PG+%2F+Co-living"
            className="inline-flex min-h-[44px] sm:min-h-0 items-center gap-1.5 text-[15px] font-medium text-[var(--pv-accent)] hover:underline"
          >
            View all PG spaces <ArrowRight className="h-4 w-4" />
          </Link>
        </RevealBlock>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {pgRecommendations.map((property) => (
            <PropertyCard key={property.id} property={property} onSelect={(p) => openSingleModal(p)} />
          ))}
        </div>
      </section>

      {/* 5. COMMERCIAL & PLOTS (4 PROPERTIES) */}
      <section id="commercial" className="scroll-mt-20 bg-[var(--pv-subtle)] py-16 sm:py-20">
        <div className="mx-auto max-w-[1200px] px-4 space-y-8">
          <RevealBlock className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h2 className="font-serif-editorial text-[28px] sm:text-[36px] font-medium text-[var(--pv-text)]">
                Commercial &amp; Plots
              </h2>
              <p className="mt-1 text-[15px] text-[var(--pv-muted)]">
                Offices, showrooms, retail shops, and residential land parcels.
              </p>
            </div>
            <Link
              to="/properties?type=Commercial"
              className="inline-flex min-h-[44px] sm:min-h-0 items-center gap-1.5 text-[15px] font-medium text-[var(--pv-accent)] hover:underline"
            >
              View all commercial <ArrowRight className="h-4 w-4" />
            </Link>
          </RevealBlock>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {commercialRecommendations.map((property) => (
              <PropertyCard key={property.id} property={property} onSelect={(p) => openSingleModal(p)} />
            ))}
          </div>
        </div>
      </section>

      {/* 6. NEW PROJECTS (3 PROJECTS) */}
      <section id="projects" className="scroll-mt-20 mx-auto max-w-[1200px] px-4 py-16 sm:py-20 space-y-8">
        <RevealBlock className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h2 className="font-serif-editorial text-[28px] sm:text-[36px] font-medium text-[var(--pv-text)]">
              New projects
            </h2>
            <p className="mt-1 text-[15px] text-[var(--pv-muted)]">
              Upcoming and newly launched residential developments.
            </p>
          </div>
          <Link
            to="/projects"
            className="inline-flex min-h-[44px] sm:min-h-0 items-center gap-1.5 text-[15px] font-medium text-[var(--pv-accent)] hover:underline"
          >
            View all projects <ArrowRight className="h-4 w-4" />
          </Link>
        </RevealBlock>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SAMPLE_PROJECTS.slice(0, 3).map((proj) => (
            <article
              key={proj.id}
              role="button"
              tabIndex={0}
              onClick={() => openSingleModal(projectToProperty(proj), 'New Project')}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  openSingleModal(projectToProperty(proj), 'New Project');
                }
              }}
              className="group flex flex-col cursor-pointer overflow-hidden rounded-[8px] border border-[var(--pv-border)] bg-[var(--pv-surface)] transition-all duration-300 hover:-translate-y-1 hover:border-[var(--pv-muted)]"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-[var(--pv-subtle)]">
                <img
                  src={proj.images[0]}
                  alt={`${proj.name} in ${proj.locality}, ${proj.city}`}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                />
              </div>
              <div className="p-4 space-y-1">
                <p className="text-[13px] text-[var(--pv-muted)]">
                  {proj.status} · {proj.builder}
                </p>
                <h3 className="text-[18px] font-semibold text-[var(--pv-text)] group-hover:text-[var(--pv-accent)] transition-colors">
                  {proj.name}
                </h3>
                <p className="text-[13px] text-[var(--pv-muted)]">
                  {proj.locality}, {proj.city}
                </p>
                <div className="flex items-center justify-between pt-2">
                  <p className="text-[15px] font-semibold text-[var(--pv-text)]">
                    From {formatIndianPrice(proj.startingPrice, 'Buy')}
                  </p>
                  <span className="text-[13px] font-medium text-[var(--pv-accent)] group-hover:underline">
                    View Details
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 7. EXPLORE BY LOCALITY */}
      <section className="bg-[var(--pv-subtle)] py-16 sm:py-20">
        <div className="mx-auto max-w-[1200px] px-4 space-y-8">
          <RevealBlock>
            <h2 className="font-serif-editorial text-[28px] sm:text-[36px] font-medium text-[var(--pv-text)]">
              Explore by locality
            </h2>
            <p className="mt-1 text-[15px] text-[var(--pv-muted)]">
              Distinct neighbourhoods across India&apos;s residential corridors.
            </p>
          </RevealBlock>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {LOCALITY_TILES.map((loc) => (
              <RevealBlock key={loc.name}>
                <article
                  role="button"
                  tabIndex={0}
                  onClick={() => openLocalityModal(loc.name, loc.city)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      openLocalityModal(loc.name, loc.city);
                    }
                  }}
                  className="group block cursor-pointer space-y-3"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden rounded-[8px] bg-[var(--pv-surface)]">
                    <img
                      src={loc.image}
                      alt={`${loc.name}, ${loc.city}`}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                  </div>
                  <div>
                    <h3 className="text-[18px] font-semibold text-[var(--pv-text)] group-hover:text-[var(--pv-accent)] transition-colors">
                      {loc.name}, {loc.city}
                    </h3>
                    <p className="mt-0.5 text-[14px] text-[var(--pv-muted)]">{loc.line}</p>
                  </div>
                </article>
              </RevealBlock>
            ))}
          </div>
        </div>
      </section>

      {/* 8. PROPERTY STORY (PINNED SCROLL SECTION) */}
      <section className="mx-auto max-w-[1200px] px-4 py-16 sm:py-20">
        <RevealBlock className="mb-10">
          <h2 className="font-serif-editorial text-[28px] sm:text-[36px] font-medium text-[var(--pv-text)]">
            Inside a residence
          </h2>
          <p className="mt-1 text-[15px] text-[var(--pv-muted)]">
            Scroll through the four layers that define a home.
          </p>
        </RevealBlock>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7 lg:sticky lg:top-24">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[8px] bg-[var(--pv-subtle)]">
              {STORY_CHAPTERS.map((chap, idx) => (
                <img
                  key={chap.key}
                  src={chap.image}
                  alt={chap.title}
                  className={cn(
                    'absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ease-out',
                    activeChapter === idx ? 'opacity-100' : 'opacity-0'
                  )}
                />
              ))}
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
              <p className="text-[13px] font-medium text-[var(--pv-muted)]">
                {STORY_CHAPTERS[activeChapter].meta}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {STORY_CHAPTERS.map((chap, idx) => (
                  <button
                    key={chap.key}
                    type="button"
                    onClick={() => {
                      setActiveChapter(idx);
                      chapterRefs.current[idx]?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    }}
                    className={cn(
                      'min-h-[36px] rounded-[4px] px-2.5 text-[13px] font-medium transition-colors cursor-pointer',
                      activeChapter === idx
                        ? 'bg-[var(--pv-accent)] text-[var(--pv-accent-text)]'
                        : 'text-[var(--pv-muted)] hover:text-[var(--pv-text)]'
                    )}
                  >
                    {chap.key}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-10 lg:space-y-24 lg:py-8">
            {STORY_CHAPTERS.map((chap, idx) => (
              <div
                key={chap.key}
                ref={(el) => {
                  chapterRefs.current[idx] = el;
                }}
                data-chapter-index={idx}
                className={cn(
                  'border-l-2 pl-5 transition-colors duration-500',
                  activeChapter === idx
                    ? 'border-[var(--pv-accent)]'
                    : 'border-[var(--pv-border)] opacity-65'
                )}
              >
                <p className="text-[13px] font-medium text-[var(--pv-accent)]">
                  0{idx + 1} · {chap.key}
                </p>
                <h3 className="mt-1 font-serif-editorial text-[24px] font-medium text-[var(--pv-text)] leading-snug">
                  {chap.title}
                </h3>
                <p className="mt-2 text-[15px] text-[var(--pv-muted)] leading-relaxed">
                  {chap.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. WHY PROPVERSE */}
      <section className="border-y border-[var(--pv-border)] bg-[var(--pv-surface)] py-16 sm:py-20">
        <div className="mx-auto max-w-[1200px] px-4 space-y-10">
          <RevealBlock>
            <h2 className="font-serif-editorial text-[28px] sm:text-[36px] font-medium text-[var(--pv-text)]">
              Why PROPVERSE
            </h2>
          </RevealBlock>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {WHY_POINTS.map((pt, idx) => (
              <RevealBlock key={pt.title} className="space-y-2">
                <p className="text-[13px] font-medium text-[var(--pv-accent)]">0{idx + 1}</p>
                <h3 className="text-[18px] font-semibold text-[var(--pv-text)]">{pt.title}</h3>
                <p className="text-[15px] text-[var(--pv-muted)] leading-relaxed">{pt.body}</p>
              </RevealBlock>
            ))}
          </div>
        </div>
      </section>

      {/* 10. BOOK A SITE VISIT */}
      <section className="mx-auto max-w-[1200px] px-4 py-16 sm:py-20">
        <RevealBlock className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5 space-y-3">
            <h2 className="font-serif-editorial text-[28px] sm:text-[36px] font-medium text-[var(--pv-text)]">
              Book a site visit
            </h2>
            <p className="text-[15px] text-[var(--pv-muted)] leading-relaxed">
              Choose a city and preferred date to schedule a private walkthrough with our property advisor.
            </p>
          </div>

          <div className="lg:col-span-7">
            {visitSent ? (
              <div className="rounded-[8px] border border-[var(--pv-border)] bg-[var(--pv-surface)] p-6 space-y-2">
                <p className="text-[18px] font-semibold text-[var(--pv-text)]">
                  Site visit request confirmed
                </p>
                <p className="text-[15px] text-[var(--pv-muted)]">
                  Thank you. Our advisor will connect with you to confirm your walkthrough schedule.
                </p>
                <button
                  type="button"
                  onClick={() => setVisitSent(false)}
                  className="mt-2 text-[15px] font-medium text-[var(--pv-accent)] hover:underline cursor-pointer"
                >
                  Schedule another visit
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleBookVisit}
                className="rounded-[8px] border border-[var(--pv-border)] bg-[var(--pv-surface)] p-6 space-y-4"
              >
                {visitError && (
                  <p role="alert" className="text-[13px] font-medium text-[var(--pv-accent)]">
                    {visitError}
                  </p>
                )}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="visit-name" className="block text-[13px] font-medium text-[var(--pv-muted)]">
                      Your name
                    </label>
                    <input
                      id="visit-name"
                      type="text"
                      value={visitName}
                      onChange={(e) => setVisitName(e.target.value)}
                      placeholder="Full name"
                      className="mt-1 h-12 w-full rounded-[4px] border border-[var(--pv-border)] bg-[var(--pv-page)] px-3 text-[15px] text-[var(--pv-text)]"
                    />
                  </div>
                  <div>
                    <label htmlFor="visit-phone" className="block text-[13px] font-medium text-[var(--pv-muted)]">
                      Phone number
                    </label>
                    <input
                      id="visit-phone"
                      type="tel"
                      value={visitPhone}
                      onChange={(e) => setVisitPhone(e.target.value)}
                      placeholder="+91 98..."
                      className="mt-1 h-12 w-full rounded-[4px] border border-[var(--pv-border)] bg-[var(--pv-page)] px-3 text-[15px] text-[var(--pv-text)]"
                    />
                  </div>
                  <div>
                    <label htmlFor="visit-city" className="block text-[13px] font-medium text-[var(--pv-muted)]">
                      City
                    </label>
                    <select
                      id="visit-city"
                      value={visitCity}
                      onChange={(e) => setVisitCity(e.target.value)}
                      className="mt-1 h-12 w-full rounded-[4px] border border-[var(--pv-border)] bg-[var(--pv-page)] px-3 text-[15px] text-[var(--pv-text)]"
                    >
                      <option value="Bengaluru">Bengaluru</option>
                      <option value="Mumbai">Mumbai</option>
                      <option value="Delhi NCR">Delhi NCR</option>
                      <option value="Hyderabad">Hyderabad</option>
                      <option value="Pune">Pune</option>
                      <option value="Chennai">Chennai</option>
                      <option value="Jaipur">Jaipur</option>
                      <option value="Kochi">Kochi</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="visit-date" className="block text-[13px] font-medium text-[var(--pv-muted)]">
                      Preferred date
                    </label>
                    <input
                      id="visit-date"
                      type="date"
                      value={visitDate}
                      onChange={(e) => setVisitDate(e.target.value)}
                      className="mt-1 h-12 w-full rounded-[4px] border border-[var(--pv-border)] bg-[var(--pv-page)] px-3 text-[15px] text-[var(--pv-text)]"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="h-12 rounded-[4px] bg-[var(--pv-accent)] px-6 text-[15px] font-medium text-[var(--pv-accent-text)] hover:bg-[var(--pv-accent-hover)] cursor-pointer"
                >
                  Book a site visit
                </button>
              </form>
            )}
          </div>
        </RevealBlock>
      </section>

      {/* Property Details Modal */}
      <PropertyDetailsModal
        property={modalProperty}
        onClose={closeModal}
        contextTitle={modalContextTitle}
        relatedProperties={modalRelated}
        onSelectProperty={(p) => setModalProperty(p)}
      />
    </div>
  );
}
