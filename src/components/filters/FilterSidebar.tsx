import type {
  ConstructionStatus,
  FurnishingStatus,
  ListingType,
  PostedBy,
  PropertyCategory,
  PropertyFilters,
  PropertySector,
  VillaSubType,
} from '@/types';
import { ALL_AMENITIES } from '@/data/insights';
import { cn } from '@/lib/utils';
import { RotateCcw } from 'lucide-react';

interface FilterSidebarProps {
  filters: PropertyFilters;
  onChange: (updated: Partial<PropertyFilters>) => void;
  onReset: () => void;
  onApply?: () => void;
}

const SECTORS: { key: PropertySector; label: string }[] = [
  { key: 'All', label: 'All' },
  { key: 'Residential', label: 'Residential' },
  { key: 'Commercial', label: 'Commercial' },
  { key: 'Land', label: 'Land & Plots' },
  { key: 'PG / Co-living', label: 'PG / Co-living' },
];

const LISTING_TYPES: (ListingType | 'All')[] = ['All', 'Buy', 'Rent', 'PG / Co-living', 'Commercial', 'Plots / Land'];

const RESIDENTIAL_CATEGORIES: PropertyCategory[] = [
  'Apartment',
  'Flat',
  'Independent House',
  'Villa',
  'Farmhouse',
  'Row House',
];

const COMMERCIAL_CATEGORIES: PropertyCategory[] = [
  'Office Space',
  'Commercial Building',
  'Showroom',
  'Retail Shop',
];

const LAND_CATEGORIES: PropertyCategory[] = ['Plot / Land'];

const VILLA_SUBTYPES: VillaSubType[] = [
  'Independent Villa',
  'Gated Community Villa',
  'Duplex Villa',
  'Modern Villa',
  'Lake-view Villa',
  'Garden Villa',
  'Farm Villa',
  'Luxury Villa',
  'Affordable Villa',
];

const FURNISHING: FurnishingStatus[] = ['Furnished', 'Semi-Furnished', 'Unfurnished'];
const CONSTRUCTION: ConstructionStatus[] = ['Ready to Move', 'Under Construction', 'New Launch'];
const POSTED_BY: PostedBy[] = ['Owner', 'Agent', 'Builder'];
const FACING_OPTIONS = ['North', 'East', 'South', 'West', 'North-East', 'South-East'];

function toggleArrayItem<T>(arr: T[], item: T): T[] {
  return arr.includes(item) ? arr.filter((i) => i !== item) : [...arr, item];
}

export function FilterSidebar({ filters, onChange, onReset, onApply }: FilterSidebarProps) {
  const isVillaSelected = filters.categories.includes('Villa');
  const isCommercial =
    filters.sector === 'Commercial' ||
    filters.listingType === 'Commercial' ||
    filters.categories.some((c) => COMMERCIAL_CATEGORIES.includes(c));
  const isLand =
    filters.sector === 'Land' ||
    filters.listingType === 'Plots / Land' ||
    filters.categories.some((c) => LAND_CATEGORIES.includes(c));
  const isPG =
    filters.sector === 'PG / Co-living' ||
    filters.listingType === 'PG / Co-living' ||
    filters.categories.includes('PG / Co-living');
  const isResidential = !isCommercial && !isLand && !isPG;

  const visibleCategories: PropertyCategory[] =
    filters.sector === 'Residential'
      ? RESIDENTIAL_CATEGORIES
      : filters.sector === 'Commercial'
      ? COMMERCIAL_CATEGORIES
      : filters.sector === 'Land'
      ? LAND_CATEGORIES
      : [...RESIDENTIAL_CATEGORIES, ...COMMERCIAL_CATEGORIES, ...LAND_CATEGORIES];

  const budgetPresets =
    filters.listingType === 'Rent' || isPG
      ? [
          { label: '≤ ₹30K', max: 30000 },
          { label: '≤ ₹60K', max: 60000 },
          { label: '≤ ₹1.5L', max: 150000 },
        ]
      : [
          { label: '≤ ₹1 Cr', max: 10000000 },
          { label: '≤ ₹3 Cr', max: 30000000 },
          { label: '≤ ₹5 Cr', max: 50000000 },
        ];

  const bhkChoices = isVillaSelected ? [2, 3, 4, 5, 6] : [1, 2, 3, 4, 5, 6];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b border-[#142B35]/10 pb-3">
        <h2 className="font-display text-lg font-semibold text-[#142B35]">Filters</h2>
        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-1 text-xs font-semibold text-[#77968B] hover:text-[#142B35] cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Clear All
        </button>
      </div>

      {/* Sector Selector */}
      <div>
        <h3 className="text-xs font-semibold uppercase tracking-wider text-[#263B43]/70">
          Property Sector
        </h3>
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {SECTORS.map((sec) => (
            <button
              key={sec.key}
              type="button"
              onClick={() =>
                onChange({
                  sector: sec.key,
                  categories: [],
                  villaTypes: [],
                  listingType:
                    sec.key === 'Commercial'
                      ? 'Commercial'
                      : sec.key === 'Land'
                      ? 'Plots / Land'
                      : sec.key === 'PG / Co-living'
                      ? 'PG / Co-living'
                      : filters.listingType === 'Commercial' ||
                        filters.listingType === 'Plots / Land' ||
                        filters.listingType === 'PG / Co-living'
                      ? 'All'
                      : filters.listingType,
                })
              }
              className={cn(
                'rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer',
                filters.sector === sec.key
                  ? 'bg-[#142B35] text-white'
                  : 'bg-[#F7F6F2] text-[#263B43] hover:bg-[#142B35]/10'
              )}
            >
              {sec.label}
            </button>
          ))}
        </div>
      </div>

      {/* Listing Intent */}
      <div>
        <h3 className="text-xs font-semibold uppercase tracking-wider text-[#263B43]/70">
          Listing Intent
        </h3>
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {LISTING_TYPES.map((type) => (
            <button
              key={type}
              type="button"
              onClick={() =>
                onChange({
                  listingType: type,
                  sector:
                    type === 'Commercial'
                      ? 'Commercial'
                      : type === 'Plots / Land'
                      ? 'Land'
                      : type === 'PG / Co-living'
                      ? 'PG / Co-living'
                      : filters.sector,
                })
              }
              className={cn(
                'rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer',
                filters.listingType === type
                  ? 'bg-[#D7B98E] text-[#142B35] font-semibold'
                  : 'bg-[#F7F6F2] text-[#263B43] hover:bg-[#142B35]/10'
              )}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      {/* Dynamic Property Type (no nested scrollbar) */}
      <div>
        <h3 className="text-xs font-semibold uppercase tracking-wider text-[#263B43]/70">
          Property Type
        </h3>
        <div className="mt-2.5 space-y-1.5">
          {visibleCategories.map((cat) => (
            <label key={cat} className="flex items-center gap-2.5 text-xs text-[#263B43] cursor-pointer">
              <input
                type="checkbox"
                checked={filters.categories.includes(cat)}
                onChange={() =>
                  onChange({ categories: toggleArrayItem(filters.categories, cat) })
                }
                className="h-4 w-4 rounded border-[#142B35]/30 accent-[#142B35]"
              />
              {cat === 'Plot / Land' ? 'Plot & Land' : cat}
            </label>
          ))}
        </div>
      </div>

      {/* Budget Range */}
      <div>
        <h3 className="text-xs font-semibold uppercase tracking-wider text-[#263B43]/70">
          Budget (₹)
        </h3>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {budgetPresets.map((bp) => (
            <button
              key={bp.label}
              type="button"
              onClick={() => onChange({ maxPrice: bp.max })}
              className={cn(
                'rounded-md border px-2 py-1 text-[11px] font-medium cursor-pointer',
                filters.maxPrice === bp.max
                  ? 'border-[#142B35] bg-[#142B35] text-white'
                  : 'border-[#142B35]/15 bg-white text-[#263B43]'
              )}
            >
              {bp.label}
            </button>
          ))}
        </div>
        <div className="mt-2 grid grid-cols-2 gap-2">
          <input
            type="number"
            min={0}
            placeholder="Min ₹"
            aria-label="Minimum price"
            value={filters.minPrice ?? ''}
            onChange={(e) =>
              onChange({ minPrice: e.target.value ? Number(e.target.value) : undefined })
            }
            className="h-9 rounded-lg border border-[#142B35]/15 bg-white px-2.5 text-xs text-[#142B35]"
          />
          <input
            type="number"
            min={0}
            placeholder="Max ₹"
            aria-label="Maximum price"
            value={filters.maxPrice ?? ''}
            onChange={(e) =>
              onChange({ maxPrice: e.target.value ? Number(e.target.value) : undefined })
            }
            className="h-9 rounded-lg border border-[#142B35]/15 bg-white px-2.5 text-xs text-[#142B35]"
          />
        </div>
      </div>

      {/* RESIDENTIAL & VILLA FILTERS */}
      {isResidential && (
        <>
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#263B43]/70">
              BHK Configuration
            </h3>
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {bhkChoices.map((b) => {
                const active = filters.bhk.includes(b);
                return (
                  <button
                    key={b}
                    type="button"
                    onClick={() => onChange({ bhk: toggleArrayItem(filters.bhk, b) })}
                    className={cn(
                      'rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer',
                      active
                        ? 'border-[#142B35] bg-[#142B35] text-white'
                        : 'border-[#142B35]/15 bg-white text-[#263B43] hover:border-[#142B35]'
                    )}
                  >
                    {b === 6 ? '6+ BHK' : `${b} BHK`}
                  </button>
                );
              })}
            </div>
          </div>

          {isVillaSelected && (
            <div className="rounded-xl border border-[#D7B98E]/40 bg-[#F7F6F2]/70 p-3 space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#142B35]">
                Villa-Specific Filters
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {VILLA_SUBTYPES.map((vt) => (
                  <button
                    key={vt}
                    type="button"
                    onClick={() =>
                      onChange({ villaTypes: toggleArrayItem(filters.villaTypes, vt) })
                    }
                    className={cn(
                      'rounded-lg border px-2 py-1 text-[11px] font-medium cursor-pointer',
                      filters.villaTypes.includes(vt)
                        ? 'border-[#142B35] bg-[#142B35] text-white'
                        : 'border-[#142B35]/15 bg-white text-[#263B43]'
                    )}
                  >
                    {vt}
                  </button>
                ))}
              </div>
              <div className="space-y-1.5 text-xs text-[#263B43]">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={Boolean(filters.privateGarden)}
                    onChange={(e) => onChange({ privateGarden: e.target.checked || undefined })}
                    className="h-3.5 w-3.5 accent-[#142B35]"
                  />
                  Private Garden
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={Boolean(filters.privatePool)}
                    onChange={(e) => onChange({ privatePool: e.target.checked || undefined })}
                    className="h-3.5 w-3.5 accent-[#142B35]"
                  />
                  Private Swimming Pool
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={Boolean(filters.privateTerrace)}
                    onChange={(e) => onChange({ privateTerrace: e.target.checked || undefined })}
                    className="h-3.5 w-3.5 accent-[#142B35]"
                  />
                  Private Terrace
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={Boolean(filters.servantRoom)}
                    onChange={(e) => onChange({ servantRoom: e.target.checked || undefined })}
                    className="h-3.5 w-3.5 accent-[#142B35]"
                  />
                  Servant Room
                </label>
              </div>
            </div>
          )}

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="text-[11px] font-semibold text-[#263B43]/70">Min Bathrooms</label>
              <select
                value={filters.minBathrooms ?? ''}
                onChange={(e) =>
                  onChange({ minBathrooms: e.target.value ? Number(e.target.value) : undefined })
                }
                className="mt-1 h-9 w-full rounded-lg border border-[#142B35]/15 bg-white px-2 text-xs"
              >
                <option value="">Any</option>
                <option value="2">2+</option>
                <option value="3">3+</option>
                <option value="4">4+</option>
              </select>
            </div>
            <div>
              <label className="text-[11px] font-semibold text-[#263B43]/70">Facing</label>
              <select
                value={filters.facing}
                onChange={(e) => onChange({ facing: e.target.value })}
                className="mt-1 h-9 w-full rounded-lg border border-[#142B35]/15 bg-white px-2 text-xs"
              >
                <option value="">Any</option>
                {FACING_OPTIONS.map((f) => (
                  <option key={f} value={f}>
                    {f}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <label className="flex items-center gap-2 text-xs text-[#263B43] cursor-pointer">
            <input
              type="checkbox"
              checked={Boolean(filters.gatedCommunity)}
              onChange={(e) => onChange({ gatedCommunity: e.target.checked || undefined })}
              className="h-4 w-4 accent-[#142B35]"
            />
            Gated Community Only
          </label>
        </>
      )}

      {/* COMMERCIAL FILTERS */}
      {isCommercial && (
        <div className="rounded-xl border border-[#142B35]/12 bg-[#F7F6F2]/70 p-3 space-y-3">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-[#142B35]">
            Commercial Filters
          </h3>
          <div>
            <label className="text-[11px] font-semibold text-[#263B43]/70">Business Zone</label>
            <select
              value={filters.businessZone}
              onChange={(e) => onChange({ businessZone: e.target.value })}
              className="mt-1 h-9 w-full rounded-lg border border-[#142B35]/15 bg-white px-2 text-xs"
            >
              <option value="">Any Zone</option>
              <option value="IT / Tech Park">IT / Tech Park</option>
              <option value="CBD / Prime Retail">CBD / Prime Retail</option>
              <option value="High Street">High Street</option>
              <option value="Industrial / Logistics">Industrial / Logistics</option>
            </select>
          </div>
          <label className="flex items-center gap-2 text-xs text-[#263B43] cursor-pointer">
            <input
              type="checkbox"
              checked={Boolean(filters.mainRoadFacing)}
              onChange={(e) => onChange({ mainRoadFacing: e.target.checked || undefined })}
              className="h-3.5 w-3.5 accent-[#142B35]"
            />
            Main Road Facing
          </label>
          <label className="flex items-center gap-2 text-xs text-[#263B43] cursor-pointer">
            <input
              type="checkbox"
              checked={Boolean(filters.powerBackup)}
              onChange={(e) => onChange({ powerBackup: e.target.checked || undefined })}
              className="h-3.5 w-3.5 accent-[#142B35]"
            />
            100% Power Backup
          </label>
        </div>
      )}

      {/* LAND & PLOT FILTERS */}
      {isLand && (
        <div className="rounded-xl border border-[#77968B]/30 bg-[#F7F6F2]/70 p-3 space-y-3">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-[#142B35]">
            Land &amp; Plot Filters
          </h3>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="text-[11px] font-semibold text-[#263B43]/70">Area Unit</label>
              <select
                value={filters.areaUnit}
                onChange={(e) =>
                  onChange({ areaUnit: e.target.value as PropertyFilters['areaUnit'] })
                }
                className="mt-1 h-9 w-full rounded-lg border border-[#142B35]/15 bg-white px-2 text-xs"
              >
                <option value="">Any Unit</option>
                <option value="sq.ft.">sq.ft.</option>
                <option value="sq.yd.">sq.yd.</option>
                <option value="acres">acres</option>
                <option value="cents">cents</option>
              </select>
            </div>
            <div>
              <label className="text-[11px] font-semibold text-[#263B43]/70">Facing</label>
              <select
                value={filters.facing}
                onChange={(e) => onChange({ facing: e.target.value })}
                className="mt-1 h-9 w-full rounded-lg border border-[#142B35]/15 bg-white px-2 text-xs"
              >
                <option value="">Any</option>
                {FACING_OPTIONS.map((f) => (
                  <option key={f} value={f}>
                    {f}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div>
            <label className="text-[11px] font-semibold text-[#263B43]/70">Land Use</label>
            <select
              value={filters.landUse}
              onChange={(e) => onChange({ landUse: e.target.value })}
              className="mt-1 h-9 w-full rounded-lg border border-[#142B35]/15 bg-white px-2 text-xs"
            >
              <option value="">Any Land Use</option>
              <option value="Residential">Residential</option>
              <option value="Commercial">Commercial</option>
              <option value="Agricultural">Agricultural</option>
              <option value="Mixed-Use">Mixed-Use</option>
            </select>
          </div>
          <div className="space-y-1.5 text-xs text-[#263B43]">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={Boolean(filters.cornerPlot)}
                onChange={(e) => onChange({ cornerPlot: e.target.checked || undefined })}
                className="h-3.5 w-3.5 accent-[#142B35]"
              />
              Corner Plot
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={Boolean(filters.gatedCommunity)}
                onChange={(e) => onChange({ gatedCommunity: e.target.checked || undefined })}
                className="h-3.5 w-3.5 accent-[#142B35]"
              />
              Gated Community
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={Boolean(filters.boundaryWall)}
                onChange={(e) => onChange({ boundaryWall: e.target.checked || undefined })}
                className="h-3.5 w-3.5 accent-[#142B35]"
              />
              Boundary Wall
            </label>
          </div>
        </div>
      )}

      {/* Area */}
      <div>
        <h3 className="text-xs font-semibold uppercase tracking-wider text-[#263B43]/70">
          {isLand ? 'Plot Area' : 'Built-up Area (sq.ft.)'}
        </h3>
        <div className="mt-2.5 grid grid-cols-2 gap-2">
          <input
            type="number"
            min={0}
            placeholder="Min area"
            aria-label="Minimum area"
            value={filters.minArea ?? ''}
            onChange={(e) =>
              onChange({ minArea: e.target.value ? Number(e.target.value) : undefined })
            }
            className="h-9 rounded-lg border border-[#142B35]/15 bg-white px-2.5 text-xs text-[#142B35]"
          />
          <input
            type="number"
            min={0}
            placeholder="Max area"
            aria-label="Maximum area"
            value={filters.maxArea ?? ''}
            onChange={(e) =>
              onChange({ maxArea: e.target.value ? Number(e.target.value) : undefined })
            }
            className="h-9 rounded-lg border border-[#142B35]/15 bg-white px-2.5 text-xs text-[#142B35]"
          />
        </div>
      </div>

      {/* Furnishing & Construction (hidden for pure Land) */}
      {!isLand && (
        <>
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#263B43]/70">
              Furnishing
            </h3>
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {FURNISHING.map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => onChange({ furnishing: toggleArrayItem(filters.furnishing, f) })}
                  className={cn(
                    'rounded-lg border px-2.5 py-1.5 text-xs font-medium cursor-pointer',
                    filters.furnishing.includes(f)
                      ? 'border-[#142B35] bg-[#142B35] text-white'
                      : 'border-[#142B35]/15 bg-white text-[#263B43]'
                  )}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#263B43]/70">
              Construction Status
            </h3>
            <div className="mt-2.5 space-y-2">
              {CONSTRUCTION.map((c) => (
                <label key={c} className="flex items-center gap-2.5 text-xs text-[#263B43] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={filters.constructionStatus.includes(c)}
                    onChange={() =>
                      onChange({
                        constructionStatus: toggleArrayItem(filters.constructionStatus, c),
                      })
                    }
                    className="h-4 w-4 rounded accent-[#142B35]"
                  />
                  {c}
                </label>
              ))}
            </div>
          </div>
        </>
      )}

      {/* Posted By */}
      <div>
        <h3 className="text-xs font-semibold uppercase tracking-wider text-[#263B43]/70">
          Posted By
        </h3>
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {POSTED_BY.map((pb) => (
            <button
              key={pb}
              type="button"
              onClick={() => onChange({ postedBy: toggleArrayItem(filters.postedBy, pb) })}
              className={cn(
                'rounded-lg border px-3 py-1.5 text-xs font-medium cursor-pointer',
                filters.postedBy.includes(pb)
                  ? 'border-[#142B35] bg-[#142B35] text-white'
                  : 'border-[#142B35]/15 bg-white text-[#263B43]'
              )}
            >
              {pb}
            </button>
          ))}
        </div>
      </div>

      {/* Amenities */}
      <div>
        <h3 className="text-xs font-semibold uppercase tracking-wider text-[#263B43]/70">
          Amenities
        </h3>
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {ALL_AMENITIES.slice(0, 10).map((am) => (
            <button
              key={am}
              type="button"
              onClick={() => onChange({ amenities: toggleArrayItem(filters.amenities, am) })}
              className={cn(
                'rounded-full border px-2.5 py-1 text-[11px] font-medium cursor-pointer',
                filters.amenities.includes(am)
                  ? 'border-[#142B35] bg-[#142B35] text-white'
                  : 'border-[#142B35]/15 bg-white text-[#263B43]'
              )}
            >
              {am}
            </button>
          ))}
        </div>
      </div>

      {/* Apply & Reset Actions */}
      <div className="flex gap-2 pt-2 border-t border-[#142B35]/10">
        {onApply && (
          <button
            type="button"
            onClick={onApply}
            className="flex-1 rounded-xl bg-[#142B35] py-2.5 text-xs font-semibold text-white hover:bg-[#1e3d4b] cursor-pointer"
          >
            Apply Filters
          </button>
        )}
        <button
          type="button"
          onClick={onReset}
          className="rounded-xl border border-[#142B35]/20 px-4 py-2.5 text-xs font-semibold text-[#142B35] hover:bg-[#F7F6F2] cursor-pointer"
        >
          Clear All
        </button>
      </div>
    </div>
  );
}
