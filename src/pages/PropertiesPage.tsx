import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useMarketplace } from '@/context/MarketplaceContext';
import type { ListingType, Property, PropertyCategory, PropertyFilters, PropertySector } from '@/types';
import { PropertyCard } from '@/components/property/PropertyCard';
import { PropertyDetailsModal } from '@/components/property/PropertyDetailsModal';
import { InteractiveMap } from '@/components/map/InteractiveMap';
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

export function PropertiesPage() {
  const [searchParams] = useSearchParams();
  const { properties } = useMarketplace();
  const [viewMode, setViewMode] = useState<'list' | 'map'>('list');
  const [page, setPage] = useState(1);
  const [selectedMapId, setSelectedMapId] = useState<string | null>(null);
  const [modalProperty, setModalProperty] = useState<Property | null>(null);

  const inferSector = (type: ListingType | null, cat: PropertyCategory | null): PropertySector => {
    if (type === 'Commercial') return 'Commercial';
    if (type === 'Plots / Land') return 'Land';
    if (type === 'PG / Co-living') return 'PG / Co-living';
    if (cat === 'Plot / Land') return 'Land';
    if (cat === 'Showroom' || cat === 'Office Space' || cat === 'Commercial Building' || cat === 'Retail Shop') {
      return 'Commercial';
    }
    return 'All';
  };

  const buildFromParams = (): PropertyFilters => {
    const type = searchParams.get('type') as ListingType | null;
    const category = searchParams.get('category') as PropertyCategory | null;
    const q = searchParams.get('q') || searchParams.get('city') || '';
    const maxPrice = searchParams.get('maxPrice');
    const bhk = searchParams.get('bhk');
    const sort = searchParams.get('sort') as PropertyFilters['sortBy'] | null;

    return {
      ...INITIAL_FILTERS,
      sector: inferSector(type, category),
      listingType: type || 'All',
      categories: category ? [category] : [],
      query: q,
      bhk: bhk ? [Number(bhk)] : [],
      maxPrice: maxPrice ? Number(maxPrice) : undefined,
      sortBy: sort || 'relevance',
    };
  };

  const [filters, setFilters] = useState<PropertyFilters>(buildFromParams);

  useEffect(() => {
    const next = buildFromParams();
    setFilters(next);
    setPage(1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  const updateFilters = (updated: Partial<PropertyFilters>) => {
    setFilters((prev) => ({ ...prev, ...updated }));
    setPage(1);
  };

  const resetFilters = () => {
    setFilters(INITIAL_FILTERS);
    setPage(1);
  };

  const filteredProperties = useMemo(() => {
    const q = filters.query.trim().toLowerCase();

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

      if (q) {
        const hay = `${p.title} ${p.city} ${p.state} ${p.locality} ${p.pinCode} ${p.category} ${p.description}`.toLowerCase();
        const tokens = q.split(/[,\s]+/).filter(Boolean);
        if (!tokens.every((t) => hay.includes(t))) return false;
      }

      if (filters.categories.length > 0 && !filters.categories.includes(p.category)) return false;
      if (filters.minPrice !== undefined && p.price < filters.minPrice) return false;
      if (filters.maxPrice !== undefined && p.price > filters.maxPrice) return false;

      if (filters.bhk.length > 0) {
        if (!p.bhk) return false;
        const matchesBhk = filters.bhk.some((b) => (b >= 5 ? (p.bhk ?? 0) >= 5 : p.bhk === b));
        if (!matchesBhk) return false;
      }

      if (filters.furnishing.length > 0 && !filters.furnishing.includes(p.furnishing)) return false;
      if (
        filters.constructionStatus.length > 0 &&
        !filters.constructionStatus.includes(p.constructionStatus)
      ) {
        return false;
      }

      return true;
    });

    if (filters.sortBy === 'price-asc') return [...list].sort((a, b) => a.price - b.price);
    if (filters.sortBy === 'price-desc') return [...list].sort((a, b) => b.price - a.price);
    if (filters.sortBy === 'newest') {
      return [...list].sort(
        (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
    }
    return list;
  }, [properties, filters]);

  const totalPages = Math.max(1, Math.ceil(filteredProperties.length / PAGE_SIZE));
  const paginated = filteredProperties.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-6">
      {/* Compact Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-[8px] border border-[var(--pv-border)] bg-[var(--pv-surface)] px-4 py-3">
        <p className="text-[14px] text-[var(--pv-muted)]">
          <span className="font-semibold text-[var(--pv-text)]">{filteredProperties.length}</span>{' '}
          {filteredProperties.length === 1 ? 'listing' : 'listings'}
          {filters.listingType !== 'All' ? ` · ${filters.listingType}` : ''}
          {filters.query ? ` · ${filters.query}` : ''}
        </p>

        <div className="flex flex-wrap items-center gap-2">
          <select
            aria-label="Sort properties"
            value={filters.sortBy}
            onChange={(e) =>
              updateFilters({ sortBy: e.target.value as PropertyFilters['sortBy'] })
            }
            className="h-11 lg:h-10 rounded-[4px] border border-[var(--pv-border)] bg-[var(--pv-surface)] px-3 text-[13px] font-medium text-[var(--pv-text)]"
          >
            <option value="relevance">Sort: Relevance</option>
            <option value="price-asc">Price: Low to high</option>
            <option value="price-desc">Price: High to low</option>
            <option value="newest">Newest first</option>
          </select>

          {/* List / Map Segmented Control */}
          <div
            role="group"
            aria-label="View mode"
            className="inline-flex rounded-[4px] border border-[var(--pv-border)] bg-[var(--pv-page)] p-0.5"
          >
            <button
              type="button"
              onClick={() => setViewMode('list')}
              aria-pressed={viewMode === 'list'}
              className={cn(
                'h-10 lg:h-9 rounded-[4px] px-3.5 text-[13px] font-medium transition-colors cursor-pointer',
                viewMode === 'list'
                  ? 'bg-[var(--pv-accent)] text-[var(--pv-accent-text)]'
                  : 'text-[var(--pv-text)]'
              )}
            >
              List
            </button>
            <button
              type="button"
              onClick={() => setViewMode('map')}
              aria-pressed={viewMode === 'map'}
              className={cn(
                'h-10 lg:h-9 rounded-[4px] px-3.5 text-[13px] font-medium transition-colors cursor-pointer',
                viewMode === 'map'
                  ? 'bg-[var(--pv-accent)] text-[var(--pv-accent-text)]'
                  : 'text-[var(--pv-text)]'
              )}
            >
              Map
            </button>
          </div>
        </div>
      </div>

      {/* Full-Width Listing Content */}
      <div className="mt-6">
        {filteredProperties.length === 0 ? (
          <div className="rounded-[8px] border border-[var(--pv-border)] bg-[var(--pv-surface)] p-10 text-center">
            <h2 className="text-[18px] font-semibold text-[var(--pv-text)]">
              No properties match your selection
            </h2>
            <p className="mt-2 text-[15px] text-[var(--pv-muted)]">
              Try resetting to view all available listings across India.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-5 h-10 rounded-[4px] bg-[var(--pv-accent)] px-5 text-[15px] font-medium text-[var(--pv-accent-text)] cursor-pointer"
            >
              Show all listings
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
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {paginated.map((p) => (
                <PropertyCard key={p.id} property={p} onSelect={setModalProperty} />
              ))}
            </div>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {paginated.map((property) => (
                <PropertyCard key={property.id} property={property} onSelect={setModalProperty} />
              ))}
            </div>

            {totalPages > 1 && (
              <div className="mt-8 flex items-center justify-center gap-2">
                <button
                  type="button"
                  disabled={page === 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  aria-label="Previous page"
                  className="flex h-10 w-10 items-center justify-center rounded-[4px] border border-[var(--pv-border)] bg-[var(--pv-surface)] text-[var(--pv-text)] disabled:opacity-40 cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => setPage(num)}
                    className={cn(
                      'h-10 w-10 rounded-[4px] text-[13px] font-medium cursor-pointer',
                      page === num
                        ? 'bg-[var(--pv-accent)] text-[var(--pv-accent-text)]'
                        : 'border border-[var(--pv-border)] bg-[var(--pv-surface)] text-[var(--pv-text)]'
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
                  className="flex h-10 w-10 items-center justify-center rounded-[4px] border border-[var(--pv-border)] bg-[var(--pv-surface)] text-[var(--pv-text)] disabled:opacity-40 cursor-pointer"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            )}
          </>
        )}
      </div>

      {/* Property Details Modal */}
      <PropertyDetailsModal property={modalProperty} onClose={() => setModalProperty(null)} />
    </div>
  );
}
