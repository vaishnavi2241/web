import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  ChevronLeft,
  ChevronRight,
  List,
  Map as MapIcon,
  SearchX,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { useMarketplace } from '@/context/MarketplaceContext';
import type { ListingType, PropertyCategory, PropertyFilters, PropertySector } from '@/types';
import { FilterSidebar } from '@/components/filters/FilterSidebar';
import { PropertyCard } from '@/components/property/PropertyCard';
import { LocationAutocomplete } from '@/components/search/LocationAutocomplete';
import { InteractiveMap } from '@/components/map/InteractiveMap';
import { parseNaturalSearchQuery } from '@/utils/parseSearchQuery';
import { Flip, gsap, MOTION_DURATION, MOTION_EASE, prefersReducedMotion } from '@/lib/motion';
import { cn } from '@/lib/utils';

const INITIAL_FILTERS: PropertyFilters = {
  query: '',
  sector: 'All',
  listingType: 'All',
  categories: [],
  minPrice: undefined,
  maxPrice: undefined,
  bhk: [],
  minArea: undefined,
  maxArea: undefined,
  areaUnit: '',
  furnishing: [],
  constructionStatus: [],
  postedBy: [],
  amenities: [],
  city: '',
  possession: '',
  sortBy: 'relevance',
  minBathrooms: undefined,
  minBalconies: undefined,
  facing: '',
  gatedCommunity: undefined,
  ageOfProperty: '',
  villaTypes: [],
  privateGarden: undefined,
  privatePool: undefined,
  privateTerrace: undefined,
  servantRoom: undefined,
  mainRoadFacing: undefined,
  powerBackup: undefined,
  businessZone: '',
  cornerPlot: undefined,
  boundaryWall: undefined,
  waterElectricity: undefined,
  landUse: '',
  developmentStatus: '',
};

const PAGE_SIZE = 9;

function inferSectorFromParams(
  type: ListingType | null,
  category: PropertyCategory | null
): PropertySector {
  if (type === 'Commercial') return 'Commercial';
  if (type === 'Plots / Land') return 'Land';
  if (type === 'PG / Co-living') return 'PG / Co-living';
  if (category === 'Plot / Land' || category === 'Residential Plot' || category === 'Commercial Plot') {
    return 'Land';
  }
  if (
    category === 'Commercial Space' ||
    category === 'Office Space' ||
    category === 'Retail Shop' ||
    category === 'Showroom' ||
    category === 'Co-working Space'
  ) {
    return 'Commercial';
  }
  return 'All';
}

export function PropertiesPage() {
  const [searchParams] = useSearchParams();
  const { properties } = useMarketplace();
  const [viewMode, setViewMode] = useState<'list' | 'map'>('list');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [page, setPage] = useState(1);
  const [selectedMapId, setSelectedMapId] = useState<string | null>(null);
  const gridContainerRef = useRef<HTMLDivElement>(null);
  const flipStateRef = useRef<Flip.FlipState | null>(null);

  const buildFiltersFromSearchParams = (): PropertyFilters => {
    const type = searchParams.get('type') as ListingType | null;
    const category = searchParams.get('category') as PropertyCategory | null;
    const q = searchParams.get('q') || searchParams.get('city') || '';
    const maxPrice = searchParams.get('maxPrice');
    const bhkParam = searchParams.get('bhk');
    const sort = searchParams.get('sort') as PropertyFilters['sortBy'] | null;

    return {
      ...INITIAL_FILTERS,
      sector: inferSectorFromParams(type, category),
      listingType: type || 'All',
      categories: category ? [category] : [],
      query: q,
      bhk: bhkParam ? [Number(bhkParam)] : [],
      maxPrice: maxPrice ? Number(maxPrice) : undefined,
      sortBy: sort || 'relevance',
    };
  };

  const [filters, setFilters] = useState<PropertyFilters>(buildFiltersFromSearchParams);

  useEffect(() => {
    setFilters(buildFiltersFromSearchParams());
    setPage(1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileFiltersOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const captureFlipState = () => {
    if (prefersReducedMotion() || !gridContainerRef.current) return;
    const targets = gridContainerRef.current.querySelectorAll('[data-flip-id]');
    if (targets.length > 0) {
      flipStateRef.current = Flip.getState(targets);
    }
  };

  const updateFilters = (updated: Partial<PropertyFilters>) => {
    captureFlipState();
    setFilters((prev) => ({ ...prev, ...updated }));
    setPage(1);
  };

  const resetFilters = () => {
    captureFlipState();
    setFilters(INITIAL_FILTERS);
    setPage(1);
  };

  const filteredProperties = useMemo(() => {
    const parsedQuery = parseNaturalSearchQuery(filters.query);
    const effectiveQuery = parsedQuery.cleanedQuery.toLowerCase();

    const list = properties.filter((p) => {
      if (filters.listingType !== 'All' && p.listingType !== filters.listingType) return false;

      if (filters.sector !== 'All') {
        const pSector =
          p.sector ||
          (p.listingType === 'Commercial'
            ? 'Commercial'
            : p.listingType === 'Plots / Land'
            ? 'Land'
            : p.listingType === 'PG / Co-living'
            ? 'PG / Co-living'
            : 'Residential');
        if (pSector !== filters.sector) return false;
      }

      if (effectiveQuery) {
        const hay = `${p.title} ${p.city} ${p.state} ${p.locality} ${p.pinCode} ${p.category} ${p.villaType || ''} ${p.description}`.toLowerCase();
        const tokens = effectiveQuery.split(/[,\s]+/).filter(Boolean);
        const matchesAll = tokens.every((t) => hay.includes(t));
        if (!matchesAll) return false;
      }

      if (filters.categories.length > 0) {
        // Treat Apartment and Flat interchangeably if user picks either, unless exact match exists
        const matchesCat = filters.categories.some((c) => {
          if (c === 'Flat' && (p.category === 'Flat' || p.category === 'Apartment')) return true;
          if (c === 'Apartment' && (p.category === 'Apartment' || p.category === 'Flat')) return true;
          return p.category === c;
        });
        if (!matchesCat) return false;
      }

      if (filters.minPrice !== undefined && p.price < filters.minPrice) return false;
      if (filters.maxPrice !== undefined && p.price > filters.maxPrice) return false;

      if (filters.bhk.length > 0) {
        if (!p.bhk) return false;
        const matchesBhk = filters.bhk.some((b) => (b >= 6 ? (p.bhk ?? 0) >= 6 : p.bhk === b));
        if (!matchesBhk) return false;
      }

      if (filters.minArea !== undefined && p.builtUpArea < filters.minArea) return false;
      if (filters.maxArea !== undefined && p.builtUpArea > filters.maxArea) return false;
      if (filters.areaUnit && p.areaUnit !== filters.areaUnit) return false;

      if (filters.furnishing.length > 0 && !filters.furnishing.includes(p.furnishing)) return false;
      if (
        filters.constructionStatus.length > 0 &&
        !filters.constructionStatus.includes(p.constructionStatus)
      ) {
        return false;
      }
      if (filters.postedBy.length > 0 && !filters.postedBy.includes(p.postedBy)) return false;

      if (filters.minBathrooms !== undefined && (p.bathrooms ?? 0) < filters.minBathrooms) return false;
      if (filters.facing && p.facing !== filters.facing && !p.specifications?.Facing?.includes(filters.facing)) {
        return false;
      }
      if (filters.gatedCommunity && !p.gatedCommunity && !p.amenities.includes('Gated Community')) {
        return false;
      }

      // Villa-specific
      if (filters.villaTypes.length > 0 && (!p.villaType || !filters.villaTypes.includes(p.villaType))) {
        return false;
      }
      if (filters.privateGarden && !p.privateGarden) return false;
      if (filters.privatePool && !p.privatePool) return false;
      if (filters.privateTerrace && !p.privateTerrace) return false;
      if (filters.servantRoom && !p.servantRoom) return false;

      // Commercial-specific
      if (filters.businessZone && p.businessZone !== filters.businessZone) return false;
      if (filters.mainRoadFacing && !p.mainRoadFacing) return false;
      if (filters.powerBackup && !p.powerBackup && !p.amenities.includes('Power Backup')) return false;

      // Land-specific
      if (filters.landUse && p.landUse !== filters.landUse && !p.specifications?.Zoning?.includes(filters.landUse)) {
        return false;
      }
      if (filters.cornerPlot && !p.cornerPlot && !p.title.toLowerCase().includes('corner')) return false;
      if (filters.boundaryWall && !p.boundaryWall) return false;

      if (
        filters.amenities.length > 0 &&
        !filters.amenities.every((am) => p.amenities.includes(am))
      ) {
        return false;
      }

      return true;
    });

    if (filters.sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (filters.sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.price - a.price);
    }
    if (filters.sortBy === 'newest') {
      return [...list].sort(
        (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
    }
    return list;
  }, [properties, filters]);

  const totalPages = Math.max(1, Math.ceil(filteredProperties.length / PAGE_SIZE));
  const paginated = filteredProperties.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  useLayoutEffect(() => {
    if (!flipStateRef.current || !gridContainerRef.current || prefersReducedMotion()) {
      flipStateRef.current = null;
      return;
    }
    const state = flipStateRef.current;
    flipStateRef.current = null;

    Flip.from(state, {
      duration: MOTION_DURATION.ui,
      ease: MOTION_EASE.main,
      stagger: 0.02,
      absolute: true,
      onEnter: (elements) =>
        gsap.fromTo(
          elements,
          { opacity: 0, scale: 0.96 },
          { opacity: 1, scale: 1, duration: MOTION_DURATION.ui, ease: MOTION_EASE.main, clearProps: 'transform,opacity' }
        ),
      onLeave: (elements) =>
        gsap.to(elements, {
          opacity: 0,
          scale: 0.96,
          duration: MOTION_DURATION.feedback,
          ease: MOTION_EASE.main,
        }),
    });
  }, [filteredProperties, viewMode, page]);

  // Active Filter Chips
  const activeChips: { label: string; onRemove: () => void }[] = [];
  if (filters.sector !== 'All') {
    activeChips.push({
      label: `Sector: ${filters.sector}`,
      onRemove: () => updateFilters({ sector: 'All', categories: [] }),
    });
  }
  if (filters.listingType !== 'All') {
    activeChips.push({
      label: `Intent: ${filters.listingType}`,
      onRemove: () => updateFilters({ listingType: 'All' }),
    });
  }
  if (filters.query) {
    activeChips.push({
      label: `Search: "${filters.query}"`,
      onRemove: () => updateFilters({ query: '' }),
    });
  }
  filters.categories.forEach((c) =>
    activeChips.push({
      label: c,
      onRemove: () =>
        updateFilters({ categories: filters.categories.filter((item) => item !== c) }),
    })
  );
  filters.villaTypes.forEach((vt) =>
    activeChips.push({
      label: vt,
      onRemove: () =>
        updateFilters({ villaTypes: filters.villaTypes.filter((item) => item !== vt) }),
    })
  );
  filters.bhk.forEach((b) =>
    activeChips.push({
      label: b >= 6 ? '6+ BHK' : `${b} BHK`,
      onRemove: () => updateFilters({ bhk: filters.bhk.filter((item) => item !== b) }),
    })
  );
  if (filters.maxPrice !== undefined) {
    activeChips.push({
      label: `Max ₹${filters.maxPrice.toLocaleString('en-IN')}`,
      onRemove: () => updateFilters({ maxPrice: undefined }),
    });
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Top Search & Controls Bar */}
      <div className="rounded-2xl border border-[#142B35]/10 bg-white p-4 shadow-sm">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex-1 max-w-xl">
            <LocationAutocomplete
              value={filters.query}
              onChange={(val) => updateFilters({ query: val })}
              placeholder="Search city, locality, keyword, or PIN code..."
            />
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {/* Mobile Filter Button */}
            <button
              type="button"
              onClick={() => setMobileFiltersOpen(true)}
              className="lg:hidden inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#142B35]/15 bg-[#F7F6F2] px-4 py-2.5 text-xs font-semibold text-[#142B35] cursor-pointer"
            >
              <SlidersHorizontal className="h-4 w-4" />
              Filters
            </button>

            {/* Sort */}
            <select
              aria-label="Sort properties"
              value={filters.sortBy}
              onChange={(e) =>
                updateFilters({ sortBy: e.target.value as PropertyFilters['sortBy'] })
              }
              className="h-11 lg:h-10 rounded-xl border border-[#142B35]/15 bg-white px-3 text-xs font-medium text-[#142B35]"
            >
              <option value="relevance">Sort: Relevance</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="newest">Newest First</option>
            </select>

            {/* Map / List Toggle */}
            <div className="inline-flex rounded-xl border border-[#142B35]/15 bg-[#F7F6F2] p-1">
              <button
                type="button"
                onClick={() => {
                  captureFlipState();
                  setViewMode('list');
                }}
                aria-pressed={viewMode === 'list'}
                className={cn(
                  'inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer',
                  viewMode === 'list' ? 'bg-[#142B35] text-white' : 'text-[#263B43]'
                )}
              >
                <List className="h-3.5 w-3.5" />
                List
              </button>
              <button
                type="button"
                onClick={() => {
                  captureFlipState();
                  setViewMode('map');
                }}
                aria-pressed={viewMode === 'map'}
                className={cn(
                  'inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer',
                  viewMode === 'map' ? 'bg-[#142B35] text-white' : 'text-[#263B43]'
                )}
              >
                <MapIcon className="h-3.5 w-3.5" />
                Map
              </button>
            </div>
          </div>
        </div>

        {/* Active Filter Chips & Result Count */}
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#142B35]/8 pt-3">
          <p className="text-xs font-medium text-[#263B43]/80">
            Showing <span className="font-bold text-[#142B35]">{filteredProperties.length}</span>{' '}
            {filteredProperties.length === 1 ? 'property' : 'properties'} across India (Demo Data)
          </p>

          {activeChips.length > 0 && (
            <div className="flex flex-wrap items-center gap-1.5">
              {activeChips.map((chip) => (
                <button
                  key={chip.label}
                  type="button"
                  onClick={chip.onRemove}
                  className="inline-flex items-center gap-1 rounded-full bg-[#142B35]/8 px-2.5 py-1 text-[11px] font-medium text-[#142B35] hover:bg-[#142B35]/15 cursor-pointer"
                >
                  {chip.label}
                  <X className="h-3 w-3" />
                </button>
              ))}
              <button
                type="button"
                onClick={resetFilters}
                className="text-[11px] font-semibold text-[#77968B] hover:text-[#142B35] ml-1 cursor-pointer"
              >
                Clear all
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Main Content */}
      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Desktop Sidebar (sticky, no nested scrollbar) */}
        <aside className="hidden lg:block lg:col-span-3">
          <div className="sticky top-20 rounded-2xl border border-[#142B35]/10 bg-white p-5 shadow-sm">
            <FilterSidebar filters={filters} onChange={updateFilters} onReset={resetFilters} />
          </div>
        </aside>

        {/* Results Area */}
        <div ref={gridContainerRef} className="lg:col-span-9">
          {filteredProperties.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#142B35]/20 bg-white p-12 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#F7F6F2] text-[#77968B]">
                <SearchX className="h-7 w-7" />
              </div>
              <h3 className="mt-4 font-display text-2xl font-semibold text-[#142B35]">
                No matching properties found
              </h3>
              <p className="mt-2 max-w-md text-sm text-[#263B43]/75">
                Try broadening your budget, removing a few category or amenity filters, or searching another Indian city or PIN code.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-6 rounded-xl bg-[#142B35] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1e3d4b] cursor-pointer"
              >
                Clear All Filters
              </button>
            </div>
          ) : viewMode === 'map' ? (
            <div className="space-y-6">
              <InteractiveMap
                properties={filteredProperties}
                selectedId={selectedMapId}
                onSelectProperty={(p) => setSelectedMapId(p.id)}
                heightClass="h-[70dvh] lg:h-[520px]"
              />
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {paginated.map((p) => (
                  <PropertyCard key={p.id} property={p} compact />
                ))}
              </div>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {paginated.map((property) => (
                  <PropertyCard key={property.id} property={property} />
                ))}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="mt-10 flex items-center justify-center gap-2">
                  <button
                    type="button"
                    disabled={page === 1}
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                    aria-label="Previous page"
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#142B35]/15 bg-white text-[#142B35] disabled:opacity-40 cursor-pointer"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => setPage(num)}
                      className={cn(
                        'h-10 w-10 rounded-xl text-xs font-semibold transition-colors cursor-pointer',
                        page === num
                          ? 'bg-[#142B35] text-white'
                          : 'border border-[#142B35]/15 bg-white text-[#142B35] hover:bg-[#F7F6F2]'
                      )}
                    >
                      {num}
                    </button>
                  ))}
                  <button
                    type="button"
                    disabled={page === totalPages}
                    onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                    aria-label="Next page"
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#142B35]/15 bg-white text-[#142B35] disabled:opacity-40 cursor-pointer"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* Mobile Filter Bottom Sheet */}
      {mobileFiltersOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Property filters"
        >
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-xs"
            onClick={() => setMobileFiltersOpen(false)}
          />
          <div className="relative z-10 flex max-h-[85dvh] w-full flex-col rounded-t-3xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#142B35]/10 px-5 py-4">
              <span className="font-display text-lg font-semibold text-[#142B35]">
                Refine Results
              </span>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                aria-label="Close filters"
                className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F7F6F2] text-[#142B35] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto px-5 py-4">
              <FilterSidebar
                filters={filters}
                onChange={updateFilters}
                onReset={resetFilters}
              />
            </div>
            <div className="flex items-center gap-3 border-t border-[#142B35]/10 bg-white px-5 pt-3 pb-[max(1rem,env(safe-area-inset-bottom))]">
              <button
                type="button"
                onClick={resetFilters}
                className="min-h-[44px] rounded-xl border border-[#142B35]/20 px-4 py-2.5 text-xs font-semibold text-[#142B35] cursor-pointer"
              >
                Clear All
              </button>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="min-h-[44px] flex-1 rounded-xl bg-[#142B35] py-2.5 text-xs font-semibold text-white cursor-pointer"
              >
                Show {filteredProperties.length} Properties
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
