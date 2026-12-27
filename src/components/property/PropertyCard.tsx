import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { BedDouble, Heart, MapPin, Maximize2, ArrowUpRight } from 'lucide-react';
import type { Property } from '@/types';
import { formatIndianPrice, cn } from '@/lib/utils';
import { useMarketplace } from '@/context/MarketplaceContext';
import { DemoBadge } from '@/components/common/DemoBadge';
import { gsap, MOTION_DURATION, prefersReducedMotion } from '@/lib/motion';

interface PropertyCardProps {
  property: Property;
  compact?: boolean;
}

const FALLBACK_IMAGE =
  'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80';

export function PropertyCard({ property, compact = false }: PropertyCardProps) {
  const { isWishlisted, toggleWishlist } = useMarketplace();
  const saved = isWishlisted(property.id);
  const heartRef = useRef<HTMLButtonElement>(null);

  const handleToggleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    toggleWishlist(property.id);
    if (heartRef.current && !prefersReducedMotion()) {
      gsap.fromTo(
        heartRef.current,
        { scale: 0.75 },
        { scale: 1, duration: MOTION_DURATION.feedback, ease: 'back.out(2.4)', clearProps: 'transform' }
      );
    }
  };

  return (
    <article
      data-flip-id={property.id}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-[#142B35]/10 bg-white shadow-sm transition-[transform,box-shadow] duration-[var(--motion-ui)] ease-[var(--motion-ease)] hover:-translate-y-1 hover:shadow-xl"
    >
      {/* Image */}
      <div className={cn('relative overflow-hidden bg-[#263B43]/10', compact ? 'h-48' : 'h-56')}>
        <Link to={`/property/${property.id}`} className="block h-full w-full">
          <img
            src={property.images[0] || FALLBACK_IMAGE}
            alt={property.title}
            loading="lazy"
            onError={(e) => {
              const target = e.currentTarget;
              if (target.src !== FALLBACK_IMAGE) target.src = FALLBACK_IMAGE;
            }}
            className="h-full w-full object-cover transition-transform duration-[var(--motion-ui)] ease-[var(--motion-ease)] group-hover:scale-105"
          />
        </Link>

        {/* Top badges */}
        <div className="absolute top-3 left-3 flex flex-wrap items-center gap-1.5">
          <span className="rounded-full bg-[#142B35]/90 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-sm shadow-sm">
            {property.listingType}
          </span>
          {property.isUserSubmitted ? (
            <span className="rounded-full bg-[#D7B98E] px-2.5 py-1 text-[11px] font-semibold text-[#142B35] shadow-sm">
              Your Listing
            </span>
          ) : (
            <DemoBadge label="Demo Data" />
          )}
        </div>

        {/* Wishlist button */}
        <button
          ref={heartRef}
          type="button"
          onClick={handleToggleWishlist}
          aria-label={saved ? `Remove ${property.title} from wishlist` : `Save ${property.title} to wishlist`}
          aria-pressed={saved}
          className={cn(
            'absolute top-3 right-3 flex h-11 w-11 sm:h-9 sm:w-9 items-center justify-center rounded-full border backdrop-blur-md transition-colors duration-[var(--motion-feedback)] cursor-pointer shadow-sm',
            saved
              ? 'border-[#D7B98E] bg-[#142B35] text-[#D7B98E]'
              : 'border-white/40 bg-white/85 text-[#142B35] hover:bg-white'
          )}
        >
          <Heart className={cn('h-4 w-4', saved && 'fill-current')} />
        </button>

        {/* Price tag overlay bottom-left */}
        <div className="absolute bottom-3 left-3 rounded-xl bg-white/95 px-3 py-1.5 shadow-md backdrop-blur-sm">
          <p className="text-base font-bold text-[#142B35] leading-tight">
            {formatIndianPrice(property.price, property.listingType)}
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-4 sm:p-5 bg-white">
        <div className="flex items-center justify-between gap-2 text-xs text-[#77968B] font-medium">
          <span className="truncate">{property.category}</span>
          <span className="shrink-0">Posted by {property.postedBy}</span>
        </div>

        <Link
          to={`/property/${property.id}`}
          className="mt-1.5 font-display text-lg font-semibold text-[#142B35] line-clamp-2 min-h-[3.25rem] leading-snug hover:text-[#77968B] transition-colors"
        >
          {property.title}
        </Link>

        <p className="mt-1 flex items-center gap-1 text-xs text-[#263B43]/70 line-clamp-1">
          <MapPin className="h-3.5 w-3.5 shrink-0 text-[#D7B98E]" />
          {property.locality}, {property.city} ({property.pinCode})
        </p>

        {/* Specs */}
        <div className="mt-auto pt-4">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 border-t border-[#142B35]/8 pt-3 text-xs text-[#263B43]/80">
            {property.bhk ? (
              <span className="flex items-center gap-1 font-medium whitespace-nowrap shrink-0">
                <BedDouble className="h-3.5 w-3.5 text-[#77968B]" />
                {property.bhk} BHK
              </span>
            ) : null}
            <span className="flex items-center gap-1 font-medium whitespace-nowrap shrink-0">
              <Maximize2 className="h-3.5 w-3.5 text-[#77968B]" />
              {property.builtUpArea.toLocaleString('en-IN')} {property.areaUnit}
            </span>
            <span className="ml-auto text-[11px] text-[#263B43]/60 whitespace-nowrap shrink-0">
              {property.furnishing}
            </span>
          </div>

          {/* Footer CTA */}
          <div className="mt-3 flex items-center justify-between gap-2">
            <span className="text-[11px] text-[#263B43]/60 truncate">
              {property.constructionStatus}
            </span>
            <Link
              to={`/property/${property.id}`}
              className="group/btn inline-flex min-h-[44px] sm:min-h-0 items-center gap-1 rounded-xl bg-[#F7F6F2] px-3.5 py-2 sm:px-3 sm:py-1.5 text-xs font-semibold text-[#142B35] hover:bg-[#142B35] hover:text-white transition-colors shrink-0"
            >
              View Details
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-[var(--motion-feedback)] group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
