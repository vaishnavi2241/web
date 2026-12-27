import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { List, Map as MapIcon, MapPin, ArrowUpRight } from 'lucide-react';
import { useMarketplace } from '@/context/MarketplaceContext';
import { InteractiveMap } from '@/components/map/InteractiveMap';
import { LocationAutocomplete } from '@/components/search/LocationAutocomplete';
import { PropertyCard } from '@/components/property/PropertyCard';
import { formatIndianPrice, cn } from '@/lib/utils';

const QUICK_CITIES = ['All India', 'Mumbai', 'Bengaluru', 'Delhi NCR', 'Hyderabad', 'Pune', 'Jaipur', 'Kochi'];

export function MapPage() {
  const { properties } = useMarketplace();
  const [cityQuery, setCityQuery] = useState('');
  const [selectedId, setSelectedId] = useState<string | null>(properties[0]?.id || null);
  const [mobileMode, setMobileMode] = useState<'map' | 'list'>('map');

  const filtered = useMemo(() => {
    const q = cityQuery.trim().toLowerCase();
    if (!q || q === 'all india') return properties;
    return properties.filter((p) =>
      `${p.city} ${p.state} ${p.locality} ${p.pinCode}`.toLowerCase().includes(q)
    );
  }, [properties, cityQuery]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-end justify-between">
        <div>
          <span className="text-xs font-semibold uppercase tracking-widest text-[#77968B]">
            Geographic Explorer
          </span>
          <h1 className="mt-1 font-display text-3xl font-semibold text-[#142B35]">
            Interactive India Property Map
          </h1>
          <p className="mt-1 text-sm text-[#263B43]/75">
            Click any price marker to preview the property, or jump to a city below.
          </p>
        </div>

        <div className="flex items-center gap-2.5 w-full md:w-auto">
          <div className="flex-1 min-w-0 sm:w-80 sm:flex-initial">
            <LocationAutocomplete
              value={cityQuery}
              onChange={setCityQuery}
              placeholder="Jump to city or PIN code..."
            />
          </div>
          <div className="lg:hidden inline-flex rounded-xl border border-[#142B35]/15 bg-white p-1">
            <button
              type="button"
              onClick={() => setMobileMode('map')}
              className={cn(
                'flex h-11 w-11 items-center justify-center rounded-lg text-xs font-semibold cursor-pointer',
                mobileMode === 'map' ? 'bg-[#142B35] text-white' : 'text-[#263B43]'
              )}
              aria-label="Map view"
            >
              <MapIcon className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setMobileMode('list')}
              className={cn(
                'flex h-11 w-11 items-center justify-center rounded-lg text-xs font-semibold cursor-pointer',
                mobileMode === 'list' ? 'bg-[#142B35] text-white' : 'text-[#263B43]'
              )}
              aria-label="List view"
            >
              <List className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Quick City Pills */}
      <div className="mt-4 flex flex-wrap gap-2">
        {QUICK_CITIES.map((c) => {
          const active = (c === 'All India' && !cityQuery) || cityQuery.toLowerCase() === c.toLowerCase();
          return (
            <button
              key={c}
              type="button"
              onClick={() => setCityQuery(c === 'All India' ? '' : c)}
              className={cn(
                'rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer',
                active
                  ? 'bg-[#142B35] text-white'
                  : 'border border-[#142B35]/12 bg-white text-[#263B43] hover:border-[#142B35]'
              )}
            >
              {c}
            </button>
          );
        })}
      </div>

      {/* Split Map & Nearby List */}
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className={cn('lg:col-span-8', mobileMode === 'list' && 'hidden lg:block')}>
          <InteractiveMap
            properties={filtered}
            selectedId={selectedId}
            onSelectProperty={(p) => setSelectedId(p.id)}
            heightClass="h-[70dvh] lg:h-[580px]"
          />
        </div>

        <div className={cn('lg:col-span-4', mobileMode === 'map' && 'hidden lg:block')}>
          <div className="rounded-2xl border border-[#142B35]/10 bg-white p-4 shadow-sm h-[580px] flex flex-col">
            <div className="flex items-center justify-between border-b border-[#142B35]/10 pb-3 mb-3">
              <h2 className="font-display text-lg font-semibold text-[#142B35]">
                Nearby Properties ({filtered.length})
              </h2>
            </div>

            <div className="flex-1 space-y-3 overflow-y-auto pr-1">
              {filtered.map((p) => (
                <div
                  key={p.id}
                  onClick={() => setSelectedId(p.id)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') setSelectedId(p.id);
                  }}
                  className={cn(
                    'flex gap-3 rounded-xl border p-2.5 transition-all cursor-pointer',
                    selectedId === p.id
                      ? 'border-[#142B35] bg-[#F7F6F2]'
                      : 'border-[#142B35]/10 bg-white hover:bg-[#F7F6F2]/60'
                  )}
                >
                  <img
                    src={p.images[0]}
                    alt={p.title}
                    className="h-20 w-20 rounded-lg object-cover shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-[10px] font-semibold uppercase text-[#77968B]">
                      {p.listingType} &bull; {p.category}
                    </p>
                    <h3 className="font-display text-sm font-semibold text-[#142B35] truncate">
                      {p.title}
                    </h3>
                    <p className="flex items-center gap-1 text-[11px] text-[#263B43]/70 truncate">
                      <MapPin className="h-3 w-3 text-[#D7B98E] shrink-0" />
                      {p.locality}, {p.city}
                    </p>
                    <div className="mt-1.5 flex items-center justify-between">
                      <span className="text-xs font-bold text-[#142B35]">
                        {formatIndianPrice(p.price, p.listingType)}
                      </span>
                      <Link
                        to={`/property/${p.id}`}
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-0.5 text-[11px] font-semibold text-[#142B35] hover:underline"
                      >
                        Details <ArrowUpRight className="h-3 w-3" />
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile List Fallback */}
      {mobileMode === 'list' && (
        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:hidden">
          {filtered.map((p) => (
            <PropertyCard key={p.id} property={p} compact />
          ))}
        </div>
      )}
    </div>
  );
}
