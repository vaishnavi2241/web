import React, { lazy, Suspense, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, A11y } from 'swiper/modules';
import type { Swiper as SwiperType } from 'swiper';
import 'swiper/css';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Compass,
  Home,
  Landmark,
  MapPin,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Users,
} from 'lucide-react';
import { BRAND } from '@/config/brand';
import { POPULAR_CITIES, POPULAR_LOCALITIES } from '@/data/locations';
import { SAMPLE_PROJECTS } from '@/data/projects';
import { INSIGHTS_ARTICLES } from '@/data/insights';
import { useMarketplace } from '@/context/MarketplaceContext';
import { formatIndianPrice } from '@/lib/utils';
import { HeroSearchPanel } from '@/components/search/HeroSearchPanel';
import { PropertyCard } from '@/components/property/PropertyCard';
import { HeroVillaCard } from '@/components/property/HeroVillaCard';
import { AnimatedCounter } from '@/components/common/AnimatedCounter';
import { MagneticLink } from '@/components/common/MagneticButton';
import { gsap, MOTION_DURATION, MOTION_EASE, prefersReducedMotion, useGSAP } from '@/lib/motion';

const HERO_HEADING_LINES = ['Find a place', 'that feels like yours.'];

const Architectural3DScene = lazy(() =>
  import('@/components/3d/Architectural3DScene').then((m) => ({
    default: m.Architectural3DScene,
  }))
);

const CATEGORIES = [
  { name: 'Apartment', label: 'Apartments', count: '140+ Demo', icon: Building2, query: 'category=Apartment' },
  { name: 'Independent House', label: 'Independent Houses', count: '65+ Demo', icon: Home, query: 'category=Independent+House' },
  { name: 'Villa', label: 'Luxury Villas', count: '48+ Demo', icon: Landmark, query: 'category=Villa' },
  { name: 'Plot / Land', label: 'Plots & Land', count: '55+ Demo', icon: Compass, query: 'type=Plots+%2F+Land' },
  { name: 'Commercial Space', label: 'Commercial Spaces', count: '40+ Demo', icon: Building2, query: 'category=Commercial+Space' },
  { name: 'Office Space', label: 'Office Spaces', count: '35+ Demo', icon: Building2, query: 'category=Office+Space' },
  { name: 'PG / Co-living', label: 'PG & Co-living', count: '90+ Demo', icon: Users, query: 'type=PG+%2F+Co-living' },
];

export function HomePage() {
  const { properties } = useMarketplace();
  const featuredSwiperRef = useRef<SwiperType | null>(null);
  const heroRef = useRef<HTMLElement>(null);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubmitted, setNewsletterSubmitted] = useState(false);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const tl = gsap.timeline({
        defaults: { ease: MOTION_EASE.main, clearProps: 'transform,opacity' },
      });
      tl.from('.hero-line', {
        y: 26,
        opacity: 0,
        duration: MOTION_DURATION.hero,
        stagger: 0.1,
      })
        .from(
          '.hero-copy',
          { y: 16, opacity: 0, duration: MOTION_DURATION.ui },
          '-=0.45'
        )
        .from(
          '.hero-ctas',
          { y: 14, opacity: 0, duration: MOTION_DURATION.ui },
          '-=0.25'
        )
        .from(
          '.hero-villa',
          { y: 20, opacity: 0, duration: MOTION_DURATION.hero },
          0.12
        )
        .from(
          '.hero-search',
          { y: 18, opacity: 0, duration: MOTION_DURATION.ui },
          '-=0.35'
        );
    },
    { scope: heroRef }
  );

  const featuredProperties = properties.filter((p) => p.isFeatured);
  const premiumProperties = properties.filter((p) => p.isPremium).slice(0, 3);
  const recentProperties = properties.slice(0, 4);

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim() || !newsletterEmail.includes('@')) return;
    setNewsletterSubmitted(true);
    setNewsletterEmail('');
  };

  return (
    <div className="overflow-x-hidden">
      {/* SECTION B & C: HERO + SEARCH PANEL (Fits first screen at 1366x768 & 1920x1080) */}
      <section ref={heroRef} className="relative bg-[#142B35] pt-6 pb-8 sm:pt-8 sm:pb-10 overflow-hidden">
        {/* Background Architecture Photo */}
        <div className="absolute inset-0 overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1800&q=80"
            alt="Contemporary Indian luxury residence"
            className="h-full w-full object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#142B35]/80 via-[#142B35]/70 to-[#142B35]" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#D7B98E]/40 bg-[#142B35]/70 px-3.5 py-1 text-xs font-medium text-[#D7B98E] backdrop-blur-sm">
                <Sparkles className="h-3.5 w-3.5" />
                Pan-India Real Estate Marketplace • Metros, Tier 1 &amp; Tier 2
              </div>

              <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl leading-[1.1]">
                {HERO_HEADING_LINES.map((line) => (
                  <span key={line} className="hero-line block">
                    {line}
                  </span>
                ))}
              </h1>

              <p className="hero-copy mt-3 max-w-xl text-sm text-white/80 sm:text-base leading-relaxed">
                Discover curated residential, commercial, and land properties across India&apos;s most sought-after neighbourhoods.
              </p>

              <div className="hero-ctas mt-4 flex flex-wrap gap-3">
                <MagneticLink
                  to="/properties"
                  className="rounded-xl bg-[#D7B98E] px-5 py-2.5 text-sm font-semibold text-[#142B35] shadow-md hover:bg-[#e3c89f]"
                >
                  Explore Properties
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </MagneticLink>
                <MagneticLink
                  to="/map"
                  className="rounded-xl border border-white/25 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white backdrop-blur-sm hover:bg-white/20"
                >
                  Interactive India Map
                </MagneticLink>
              </div>
            </div>

            {/* Layered Cursor-Tilt Featured Villa Card */}
            <div className="hero-villa lg:col-span-5">
              <HeroVillaCard />
            </div>
          </div>

          {/* Search Panel */}
          <div className="hero-search mt-5 sm:mt-6">
            <HeroSearchPanel />
          </div>
        </div>
      </section>

      {/* MARKETPLACE COVERAGE BAR */}
      <section className="bg-[#142B35] border-t border-white/10 py-6 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
          <div>
            <p className="font-display text-2xl sm:text-3xl font-bold text-[#D7B98E]">
              <AnimatedCounter target={19} suffix="+" />
            </p>
            <p className="text-xs text-white/75 mt-0.5">Featured Indian Cities</p>
          </div>
          <div>
            <p className="font-display text-2xl sm:text-3xl font-bold text-[#D7B98E]">
              <AnimatedCounter target={properties.length} suffix="+" />
            </p>
            <p className="text-xs text-white/75 mt-0.5">Curated Demo Listings</p>
          </div>
          <div>
            <p className="font-display text-2xl sm:text-3xl font-bold text-[#D7B98E]">
              <AnimatedCounter target={36} suffix="" />
            </p>
            <p className="text-xs text-white/75 mt-0.5">States &amp; UTs in Post-Property</p>
          </div>
          <div>
            <p className="font-display text-2xl sm:text-3xl font-bold text-[#D7B98E]">
              <AnimatedCounter target={SAMPLE_PROJECTS.length} suffix="" />
            </p>
            <p className="text-xs text-white/75 mt-0.5">Landmark New Projects</p>
          </div>
        </div>
      </section>

      {/* SECTION D: POPULAR LOCATIONS */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-[#77968B]">
              Pan-India Exploration
            </span>
            <h2 className="mt-1.5 font-display text-3xl font-semibold text-[#142B35]">
              Popular Cities Across India
            </h2>
          </div>
          <Link
            to="/map"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#142B35] hover:text-[#77968B]"
          >
            Explore Interactive India Map
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {POPULAR_CITIES.map((city) => (
            <Link
              key={city.name}
              to={`/properties?city=${encodeURIComponent(city.name)}`}
              className="group relative overflow-hidden rounded-2xl border border-[#142B35]/10 bg-white shadow-sm hover:shadow-xl transition-all duration-300"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={city.image}
                  alt={`${city.name}, ${city.state}`}
                  loading="lazy"
                  onError={(e) => {
                    e.currentTarget.src =
                      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80';
                  }}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#142B35]/85 via-[#142B35]/20 to-transparent" />
                <div className="absolute bottom-3 left-4 right-4 text-white">
                  <p className="text-[11px] uppercase tracking-wider text-[#D7B98E]">{city.state}</p>
                  <h3 className="font-display text-xl font-semibold">{city.name}</h3>
                </div>
              </div>
              <div className="p-4">
                <p className="text-xs text-[#263B43]/75 line-clamp-2 leading-relaxed">
                  {city.description}
                </p>
                <div className="mt-3 flex items-center justify-between border-t border-[#142B35]/8 pt-3">
                  <span className="text-xs font-medium text-[#77968B]">
                    {city.demoCount}+ Demo Listings
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#142B35] group-hover:translate-x-0.5 transition-transform">
                    Explore <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* SECTION E: FEATURED PROPERTIES CAROUSEL */}
      <section className="relative py-16 border-y border-[#142B35]/8 overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between gap-4">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-[#77968B]">
                Curated Selection
              </span>
              <h2 className="mt-1.5 font-display text-3xl font-semibold text-[#142B35]">
                Featured Properties
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => featuredSwiperRef.current?.slidePrev()}
                aria-label="Previous featured properties"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#142B35]/15 bg-[#F7F6F2] text-[#142B35] hover:bg-[#142B35] hover:text-white transition-colors cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => featuredSwiperRef.current?.slideNext()}
                aria-label="Next featured properties"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#142B35]/15 bg-[#F7F6F2] text-[#142B35] hover:bg-[#142B35] hover:text-white transition-colors cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>

          <div className="mt-8">
            <Swiper
              modules={[Navigation, A11y]}
              onSwiper={(swiper) => {
                featuredSwiperRef.current = swiper;
              }}
              spaceBetween={20}
              slidesPerView={1}
              breakpoints={{
                640: { slidesPerView: 2 },
                1024: { slidesPerView: 3 },
              }}
            >
              {featuredProperties.map((property) => (
                <SwiperSlide key={property.id} className="!h-auto pb-2">
                  <PropertyCard property={property} />
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </section>

      {/* SECTION F: PROPERTY CATEGORIES */}
      <section className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#77968B]">
            Spaces For Every Purpose
          </span>
          <h2 className="mt-1.5 font-display text-3xl font-semibold text-[#142B35]">
            Browse by Property Category
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-7">
          {CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            return (
              <Link
                key={cat.name}
                to={`/properties?${cat.query}`}
                className="group flex flex-col items-center rounded-2xl border border-[#142B35]/10 bg-white p-5 text-center shadow-sm hover:border-[#D7B98E] hover:shadow-md transition-all"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F7F6F2] text-[#142B35] group-hover:bg-[#142B35] group-hover:text-[#D7B98E] transition-colors">
                  <Icon className="h-5 w-5" />
                </div>
                <p className="mt-3 text-sm font-semibold text-[#142B35]">{cat.label}</p>
                <p className="mt-1 text-[11px] text-[#77968B]">{cat.count}</p>
              </Link>
            );
          })}
        </div>
      </section>

      {/* SECTION G: NEW PROJECTS */}
      <section className="relative bg-[#142B35] py-16 text-white overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-[#D7B98E]">
                Landmark Developments
              </span>
              <h2 className="mt-1.5 font-display text-3xl font-semibold text-white">
                New &amp; Upcoming Projects
              </h2>
            </div>
            <Link
              to="/projects"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#D7B98E] hover:underline"
            >
              View All Projects <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SAMPLE_PROJECTS.slice(0, 3).map((project) => (
              <div
                key={project.id}
                className="group overflow-hidden rounded-2xl border border-white/12 bg-white/5 backdrop-blur-sm hover:bg-white/10 transition-all"
              >
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={project.images[0]}
                    alt={project.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 rounded-full bg-[#D7B98E] px-3 py-1 text-[11px] font-semibold text-[#142B35]">
                    {project.status}
                  </span>
                </div>
                <div className="p-5">
                  <p className="text-xs text-[#D7B98E] font-medium">{project.builder}</p>
                  <h3 className="mt-1 font-display text-xl font-semibold text-white">
                    {project.name}
                  </h3>
                  <p className="mt-1 flex items-center gap-1 text-xs text-white/70">
                    <MapPin className="h-3.5 w-3.5 text-[#D7B98E]" />
                    {project.locality}, {project.city}
                  </p>
                  <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-4 text-xs">
                    <div>
                      <p className="text-white/60">Starting from</p>
                      <p className="text-base font-bold text-white">
                        {formatIndianPrice(project.startingPrice, 'Buy')}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-white/60">Configurations</p>
                      <p className="font-medium text-white">{project.configurations.join(', ')}</p>
                    </div>
                  </div>
                  <Link
                    to={`/projects/${project.id}`}
                    className="mt-4 flex w-full items-center justify-center gap-1.5 rounded-xl bg-white py-2.5 text-xs font-semibold text-[#142B35] hover:bg-[#D7B98E] transition-colors"
                  >
                    Explore Project <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION H1: 3D ARCHITECTURAL SHOWCASE & PREMIUM LISTINGS */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#77968B]">
              Interactive Spatial Preview
            </span>
            <h2 className="mt-2 font-display text-3xl font-semibold text-[#142B35]">
              Experience Architecture in 3D
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#263B43]/80">
              Inspect modern cantilevered massing, courtyard orientation, and spatial proportions directly in your browser.
              Our lightweight WebGL viewer pauses automatically when off-screen and respects reduced-motion settings.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/properties?sort=price-desc"
                className="inline-flex items-center gap-2 rounded-xl bg-[#142B35] px-5 py-3 text-sm font-semibold text-white hover:bg-[#1e3d4b]"
              >
                Explore Premium Homes
                <ArrowRight className="h-4 w-4 text-[#D7B98E]" />
              </Link>
              <Link
                to="/property/prop-blr-01"
                className="inline-flex items-center gap-2 rounded-xl border border-[#142B35]/20 bg-white px-5 py-3 text-sm font-semibold text-[#142B35] hover:bg-[#F7F6F2]"
              >
                Inspect 3D Villa Demo
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <Suspense
              fallback={
                <div className="h-[340px] rounded-2xl bg-[#142B35]/10 animate-pulse flex items-center justify-center text-sm text-[#263B43]/60">
                  Loading 3D Showcase...
                </div>
              }
            >
              <Architectural3DScene />
            </Suspense>
          </div>
        </div>

        {/* Premium Residences Row */}
        <div className="mt-14">
          <div className="flex items-end justify-between">
            <h3 className="font-display text-2xl font-semibold text-[#142B35]">
              Signature Premium Residences
            </h3>
            <Link to="/properties?sort=price-desc" className="text-sm font-semibold text-[#142B35] hover:text-[#77968B]">
              View all &rarr;
            </Link>
          </div>
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
            {premiumProperties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION H2: RECENTLY ADDED & POPULAR LOCALITIES */}
      <section className="py-16 border-y border-[#142B35]/8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-[#77968B]">
                Fresh on {BRAND.name}
              </span>
              <h2 className="mt-1.5 font-display text-3xl font-semibold text-[#142B35]">
                Recently Added Listings
              </h2>
            </div>
            <Link to="/properties?sort=newest" className="text-sm font-semibold text-[#142B35] hover:text-[#77968B]">
              See all listings &rarr;
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {recentProperties.map((property) => (
              <PropertyCard key={property.id} property={property} compact />
            ))}
          </div>

          {/* Popular Localities */}
          <div className="mt-16">
            <h3 className="font-display text-2xl font-semibold text-[#142B35]">
              Popular Localities &amp; Rate Trends (Sample)
            </h3>
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {POPULAR_LOCALITIES.map((loc) => (
                <Link
                  key={loc.name}
                  to={`/properties?q=${encodeURIComponent(loc.name)}`}
                  className="flex items-center justify-between rounded-2xl border border-[#142B35]/10 bg-[#F7F6F2]/70 p-4 hover:border-[#D7B98E] hover:bg-white transition-all"
                >
                  <div>
                    <p className="font-semibold text-[#142B35]">{loc.name}</p>
                    <p className="text-xs text-[#263B43]/70">{loc.city}</p>
                    <p className="mt-1.5 text-xs font-medium text-[#142B35]">{loc.avgRate}</p>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#77968B]/15 px-2.5 py-1 text-xs font-semibold text-[#142B35]">
                    <TrendingUp className="h-3 w-3 text-[#77968B]" />
                    {loc.trend}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION H3: WHY CHOOSE PROPVERSE + INSIGHTS */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#77968B]">
            The {BRAND.name} Standard
          </span>
          <h2 className="mt-1.5 font-display text-3xl font-semibold text-[#142B35]">
            Why Choose {BRAND.name}?
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {[
            {
              icon: ShieldCheck,
              title: 'Transparent Demo Data',
              desc: 'Every sample listing clearly distinguishes demo data, carpet vs. built-up areas, and RERA context.',
            },
            {
              icon: MapPin,
              title: 'All-India Neighbourhood Depth',
              desc: 'Search by state, metro, Tier-2/3 city, micro-locality, or 6-digit Indian PIN code.',
            },
            {
              icon: Compass,
              title: 'Spatial & Map Intelligence',
              desc: 'Interactive MapLibre geography paired with 3D architectural massing and floor plan clarity.',
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-2xl border border-[#142B35]/10 bg-white p-6 shadow-sm"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#142B35] text-[#D7B98E]">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-display text-xl font-semibold text-[#142B35]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#263B43]/75">{item.desc}</p>
              </div>
            );
          })}
        </div>

        {/* Real Estate Insights */}
        <div className="mt-16">
          <div className="flex items-end justify-between">
            <h2 className="font-display text-3xl font-semibold text-[#142B35]">
              Real Estate Insights
            </h2>
            <Link to="/help" className="text-sm font-semibold text-[#142B35] hover:text-[#77968B]">
              Buyer Guides &rarr;
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {INSIGHTS_ARTICLES.map((art) => (
              <article
                key={art.id}
                className="overflow-hidden rounded-2xl border border-[#142B35]/10 bg-white shadow-sm"
              >
                <img
                  src={art.image}
                  alt={art.title}
                  loading="lazy"
                  className="h-44 w-full object-cover"
                />
                <div className="p-5">
                  <div className="flex items-center justify-between text-xs text-[#77968B] font-medium">
                    <span>{art.category}</span>
                    <span>{art.readTime}</span>
                  </div>
                  <h3 className="mt-2 font-display text-lg font-semibold text-[#142B35] leading-snug">
                    {art.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#263B43]/75">{art.summary}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION H4: OWNER & AGENT BANNER + NEWSLETTER */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8 space-y-10">
        <div className="relative overflow-hidden rounded-3xl bg-[#142B35] p-8 sm:p-12 text-white">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <span className="text-xs font-semibold uppercase tracking-widest text-[#D7B98E]">
                For Owners, Agents &amp; Builders
              </span>
              <h2 className="mt-2 font-display text-3xl font-semibold sm:text-4xl">
                List Your Property with Editorial Precision
              </h2>
              <p className="mt-3 max-w-2xl text-sm text-white/80 leading-relaxed">
                Publish residential, commercial, or land listings across any Indian city in minutes.
                Manage inquiries, site visits, and shortlists from your personal dashboard.
              </p>
            </div>
            <div className="lg:col-span-4 flex lg:justify-end">
              <Link
                to="/post-property"
                className="inline-flex items-center gap-2 rounded-xl bg-[#D7B98E] px-6 py-3.5 text-sm font-semibold text-[#142B35] shadow-md hover:bg-[#c9a878] transition-colors"
              >
                Post Property Now <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>

        {/* Newsletter */}
        <div className="rounded-3xl border border-[#142B35]/10 bg-white p-8 sm:p-10">
          <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <h3 className="font-display text-2xl font-semibold text-[#142B35]">
                Receive Curated Market Briefings
              </h3>
              <p className="mt-1.5 text-sm text-[#263B43]/75">
                Monthly architectural highlights, RERA updates, and emerging Indian neighbourhood reports.
              </p>
            </div>
            <div className="lg:col-span-6">
              {newsletterSubmitted ? (
                <div className="flex items-center gap-2.5 rounded-xl bg-[#77968B]/15 px-4 py-3 text-sm font-medium text-[#142B35]">
                  <CheckCircle2 className="h-5 w-5 text-[#77968B]" />
                  Thank you! You are subscribed to {BRAND.name} demo briefings.
                </div>
              ) : (
                <form onSubmit={handleNewsletter} className="flex flex-col sm:flex-row gap-3">
                  <input
                    type="email"
                    required
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="Enter your email address"
                    aria-label="Email address for newsletter"
                    className="h-12 flex-1 rounded-xl border border-[#142B35]/15 bg-[#F7F6F2] px-4 text-sm text-[#142B35] focus:border-[#142B35] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="h-12 rounded-xl bg-[#142B35] px-6 text-sm font-semibold text-white hover:bg-[#1e3d4b] transition-colors cursor-pointer"
                  >
                    Subscribe
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
