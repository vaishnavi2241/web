import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Heart } from 'lucide-react';
import type { Property } from '@/types';
import { formatIndianPrice, cn } from '@/lib/utils';
import { useMarketplace } from '@/context/MarketplaceContext';

interface PropertyCardProps {
  property: Property;
  onSelect?: (property: Property) => void;
}

const FALLBACK_IMAGE = '/images/prop-mum-01.webp';

export function PropertyCard({ property, onSelect }: PropertyCardProps) {
  const { isWishlisted, toggleWishlist } = useMarketplace();
  const saved = isWishlisted(property.id);
  const navigate = useNavigate();

  const openDetails = () => {
    if (onSelect) {
      onSelect(property);
    } else {
      navigate(`/property/${property.id}`);
    }
  };

  const handleCardKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openDetails();
    }
  };

  const handleHeartClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    e.preventDefault();
    toggleWishlist(property.id);
  };

  const isLandOrCommercial =
    property.category === 'Plot / Land' ||
    property.listingType === 'Plots / Land' ||
    property.listingType === 'Commercial' ||
    property.category === 'Office Space' ||
    property.category === 'Commercial Building' ||
    property.category === 'Showroom' ||
    property.category === 'Retail Shop';

  const specParts: string[] = [];
  if (!isLandOrCommercial && property.bhk) {
    specParts.push(`${property.bhk} BHK`);
  }
  const areaLabel = property.areaUnit === 'sq.ft.' ? 'sq ft' : property.areaUnit;
  specParts.push(`${property.builtUpArea.toLocaleString('en-IN')} ${areaLabel}`);
  if (property.category !== 'Plot / Land' && property.listingType !== 'Plots / Land') {
    specParts.push(property.furnishing);
  }

  return (
    <article
      role="button"
      tabIndex={0}
      onClick={openDetails}
      onKeyDown={handleCardKeyDown}
      aria-label={`${property.title}, ${formatIndianPrice(property.price, property.listingType)}`}
      className="group flex h-full cursor-pointer flex-col overflow-hidden rounded-[8px] border border-[var(--pv-border)] bg-[var(--pv-surface)] transition-all duration-300 hover:-translate-y-1 hover:border-[var(--pv-muted)]"
    >
      {/* 4:3 Photo */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[var(--pv-subtle)]">
        <img
          src={property.images[0] || FALLBACK_IMAGE}
          alt={`${property.title} in ${property.locality}, ${property.city}`}
          loading="lazy"
          onError={(e) => {
            const target = e.currentTarget;
            if (!target.src.endsWith(FALLBACK_IMAGE)) target.src = FALLBACK_IMAGE;
          }}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        />

        {/* Top-right 36px square white heart button */}
        <button
          type="button"
          onClick={handleHeartClick}
          aria-label={saved ? `Remove ${property.title} from saved` : `Save ${property.title}`}
          aria-pressed={saved}
          className="absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-[4px] border border-[#E5E2DD] bg-white text-[#1C1C1C] transition-transform duration-150 hover:scale-105 cursor-pointer"
        >
          <Heart
            className={cn(
              'h-4 w-4',
              saved ? 'fill-[var(--pv-accent)] text-[var(--pv-accent)]' : 'text-[#1C1C1C]'
            )}
          />
        </button>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-baseline justify-between gap-2">
          <p className="text-[18px] font-semibold text-[var(--pv-text)] leading-snug">
            {formatIndianPrice(property.price, property.listingType)}
          </p>
          <span className="text-[12px] text-[var(--pv-muted)] shrink-0">
            {property.category === 'Plot / Land' ? 'Plots & Land' : property.category}
          </span>
        </div>

        <h3 className="mt-1 text-[15px] font-medium text-[var(--pv-text)] line-clamp-2 min-h-[2.75rem] leading-snug">
          {property.title}
        </h3>

        <p className="mt-1 text-[13px] text-[var(--pv-muted)] line-clamp-1">
          {property.locality}, {property.city}
        </p>

        <div className="mt-auto pt-3">
          <p className="text-[13px] text-[var(--pv-text)] line-clamp-1">
            {specParts.join(' · ')}
          </p>

          <div className="mt-3 flex items-center justify-between gap-2 border-t border-[var(--pv-border)] pt-3">
            <span className="text-[13px] text-[var(--pv-muted)] truncate">
              {property.postedBy} · {property.posterName}
            </span>
            <span className="text-[13px] font-medium text-[var(--pv-accent)] shrink-0 group-hover:underline">
              View Details
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}
