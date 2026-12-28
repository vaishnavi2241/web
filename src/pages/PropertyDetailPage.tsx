import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  ArrowLeft,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Expand,
  Heart,
  MapPin,
  Phone,
  Share2,
  X,
} from 'lucide-react';
import { useMarketplace } from '@/context/MarketplaceContext';
import { formatIndianPrice, cn } from '@/lib/utils';
import { PropertyCard } from '@/components/property/PropertyCard';

const inquirySchema = z.object({
  name: z.string().min(2, 'Please enter your name'),
  email: z.string().email('Enter a valid email'),
  phone: z.string().min(10, 'Enter a valid 10-digit phone number'),
  message: z.string().min(5, 'Please enter a brief message'),
});

type InquiryForm = z.infer<typeof inquirySchema>;

export function PropertyDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { properties, isWishlisted, toggleWishlist, addInquiry } = useMarketplace();
  const property = properties.find((p) => p.id === id);

  const [activeImage, setActiveImage] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [phoneRevealed, setPhoneRevealed] = useState(false);
  const [copied, setCopied] = useState(false);
  const [inquirySuccess, setInquirySuccess] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<InquiryForm>({
    resolver: zodResolver(inquirySchema),
    defaultValues: {
      message: property ? `I am interested in ${property.title}.` : '',
    },
  });

  useEffect(() => {
    setActiveImage(0);
    setPhoneRevealed(false);
    setInquirySuccess(false);
  }, [property?.id]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (!lightboxOpen || !property) return;
      if (e.key === 'Escape') setLightboxOpen(false);
      if (e.key === 'ArrowRight') setActiveImage((i) => (i + 1) % property.images.length);
      if (e.key === 'ArrowLeft')
        setActiveImage((i) => (i - 1 + property.images.length) % property.images.length);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxOpen, property]);

  if (!property) {
    return (
      <div className="mx-auto max-w-[1200px] px-4 py-16 text-center">
        <h1 className="text-[24px] font-semibold text-[var(--pv-text)]">Property not found</h1>
        <p className="mt-2 text-[15px] text-[var(--pv-muted)]">
          The listing may have been removed or the link is invalid.
        </p>
        <Link
          to="/properties"
          className="mt-6 inline-flex h-10 items-center gap-2 rounded-[4px] bg-[var(--pv-accent)] px-5 text-[15px] font-medium text-[var(--pv-accent-text)]"
        >
          <ArrowLeft className="h-4 w-4" /> Back to properties
        </Link>
      </div>
    );
  }

  const saved = isWishlisted(property.id);
  const similarProperties = properties
    .filter((p) => p.id !== property.id && (p.city === property.city || p.category === property.category))
    .slice(0, 3);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
    }
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: property.title,
          text: `${property.title} in ${property.locality}, ${property.city}`,
          url: window.location.href,
        });
      } catch {
        // cancelled
      }
    } else {
      handleCopyLink();
    }
  };

  const onSubmitInquiry = (data: InquiryForm) => {
    addInquiry({
      propertyId: property.id,
      propertyTitle: property.title,
      propertyCity: property.city,
      type: 'Contact',
      ...data,
    });
    setInquirySuccess(true);
    reset();
  };

  const isPlot = property.category === 'Plot / Land' || property.listingType === 'Plots / Land';

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-6 space-y-8">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          to="/properties"
          className="inline-flex min-h-[44px] sm:min-h-0 items-center gap-1.5 text-[15px] font-medium text-[var(--pv-accent)] hover:underline"
        >
          <ArrowLeft className="h-4 w-4" /> Back to listings
        </Link>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => toggleWishlist(property.id)}
            className={cn(
              'inline-flex min-h-[44px] sm:h-10 items-center gap-1.5 rounded-[4px] border px-3.5 text-[13px] font-medium cursor-pointer',
              saved
                ? 'border-[var(--pv-accent)] bg-[var(--pv-accent)] text-[var(--pv-accent-text)]'
                : 'border-[var(--pv-border)] bg-[var(--pv-surface)] text-[var(--pv-text)]'
            )}
          >
            <Heart className={cn('h-4 w-4', saved && 'fill-current')} />
            {saved ? 'Saved' : 'Save'}
          </button>

          <button
            type="button"
            onClick={handleShare}
            className="inline-flex min-h-[44px] sm:h-10 items-center gap-1.5 rounded-[4px] border border-[var(--pv-border)] bg-[var(--pv-surface)] px-3.5 text-[13px] font-medium text-[var(--pv-text)] cursor-pointer"
          >
            <Share2 className="h-4 w-4" /> Share
          </button>

          <button
            type="button"
            onClick={handleCopyLink}
            className="inline-flex min-h-[44px] sm:h-10 items-center gap-1.5 rounded-[4px] border border-[var(--pv-border)] bg-[var(--pv-surface)] px-3.5 text-[13px] font-medium text-[var(--pv-text)] cursor-pointer"
          >
            {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            {copied ? 'Copied' : 'Copy link'}
          </button>
        </div>
      </div>

      {/* Photo Gallery */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="relative lg:col-span-9 overflow-hidden rounded-[8px] border border-[var(--pv-border)] bg-[var(--pv-surface)] h-[260px] sm:h-[420px]">
          <img
            src={property.images[activeImage]}
            alt={`${property.title} photo ${activeImage + 1}`}
            onError={(e) => {
              e.currentTarget.src = '/images/prop-mum-01.webp';
            }}
            className="h-full w-full object-cover"
          />

          {property.images.length > 1 && (
            <>
              <button
                type="button"
                onClick={() =>
                  setActiveImage((i) => (i - 1 + property.images.length) % property.images.length)
                }
                aria-label="Previous photo"
                className="absolute left-3 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-[4px] border border-[var(--pv-border)] bg-[var(--pv-surface)] text-[var(--pv-text)] cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => setActiveImage((i) => (i + 1) % property.images.length)}
                aria-label="Next photo"
                className="absolute right-3 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-[4px] border border-[var(--pv-border)] bg-[var(--pv-surface)] text-[var(--pv-text)] cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}

          <button
            type="button"
            onClick={() => setLightboxOpen(true)}
            aria-label="Open full-screen photo"
            className="absolute bottom-3 right-3 inline-flex h-10 items-center gap-1.5 rounded-[4px] border border-[var(--pv-border)] bg-[var(--pv-surface)] px-3 text-[13px] font-medium text-[var(--pv-text)] cursor-pointer"
          >
            <Expand className="h-4 w-4" />
            {activeImage + 1} / {property.images.length}
          </button>
        </div>

        <div className="lg:col-span-3 flex lg:flex-col gap-3 overflow-x-auto lg:overflow-y-auto lg:max-h-[420px]">
          {property.images.map((img, idx) => (
            <button
              key={img + idx}
              type="button"
              onClick={() => setActiveImage(idx)}
              aria-label={`Select photo ${idx + 1}`}
              className={cn(
                'h-20 w-28 lg:h-28 lg:w-full shrink-0 overflow-hidden rounded-[4px] border cursor-pointer',
                activeImage === idx
                  ? 'border-[var(--pv-accent)] ring-2 ring-[var(--pv-accent)]'
                  : 'border-[var(--pv-border)] opacity-75 hover:opacity-100'
              )}
            >
              <img src={img} alt="" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      </div>

      {/* Details + Contact Form */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="lg:col-span-8 space-y-6">
          {/* Price & Title */}
          <div className="rounded-[8px] border border-[var(--pv-border)] bg-[var(--pv-surface)] p-6">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
              <div>
                <p className="text-[13px] text-[var(--pv-muted)]">
                  {property.listingType} · {property.category}
                </p>
                <h1 className="mt-1 text-[24px] font-semibold text-[var(--pv-text)] leading-snug">
                  {property.title}
                </h1>
                <p className="mt-1.5 flex items-center gap-1.5 text-[15px] text-[var(--pv-muted)]">
                  <MapPin className="h-4 w-4 text-[var(--pv-accent)] shrink-0" />
                  {property.locality}, {property.city}, {property.state} - {property.pinCode}
                </p>
              </div>
              <div className="sm:text-right shrink-0">
                <p className="text-[24px] font-semibold text-[var(--pv-text)]">
                  {formatIndianPrice(property.price, property.listingType)}
                </p>
                {property.pricePerSqFt && (
                  <p className="text-[13px] text-[var(--pv-muted)] mt-0.5">
                    ₹{property.pricePerSqFt.toLocaleString('en-IN')} / {property.areaUnit}
                  </p>
                )}
              </div>
            </div>

            {/* Facts Table */}
            <div className="mt-6 border-t border-[var(--pv-border)] pt-5">
              <h2 className="text-[18px] font-semibold text-[var(--pv-text)] mb-3">
                Property facts
              </h2>
              <dl className="grid grid-cols-2 sm:grid-cols-3 gap-y-4 gap-x-6 text-[15px]">
                {!isPlot && property.bhk && (
                  <div>
                    <dt className="text-[13px] text-[var(--pv-muted)]">Bedrooms</dt>
                    <dd className="font-medium text-[var(--pv-text)]">{property.bhk} BHK</dd>
                  </div>
                )}
                {!isPlot && property.bathrooms && (
                  <div>
                    <dt className="text-[13px] text-[var(--pv-muted)]">Bathrooms</dt>
                    <dd className="font-medium text-[var(--pv-text)]">{property.bathrooms}</dd>
                  </div>
                )}
                <div>
                  <dt className="text-[13px] text-[var(--pv-muted)]">Built-up area</dt>
                  <dd className="font-medium text-[var(--pv-text)]">
                    {property.builtUpArea.toLocaleString('en-IN')} {property.areaUnit}
                  </dd>
                </div>
                <div>
                  <dt className="text-[13px] text-[var(--pv-muted)]">Carpet area</dt>
                  <dd className="font-medium text-[var(--pv-text)]">
                    {property.carpetArea.toLocaleString('en-IN')} {property.areaUnit}
                  </dd>
                </div>
                {!isPlot && (
                  <div>
                    <dt className="text-[13px] text-[var(--pv-muted)]">Furnishing</dt>
                    <dd className="font-medium text-[var(--pv-text)]">{property.furnishing}</dd>
                  </div>
                )}
                <div>
                  <dt className="text-[13px] text-[var(--pv-muted)]">Status</dt>
                  <dd className="font-medium text-[var(--pv-text)]">{property.constructionStatus}</dd>
                </div>
                <div>
                  <dt className="text-[13px] text-[var(--pv-muted)]">Possession</dt>
                  <dd className="font-medium text-[var(--pv-text)]">{property.possession}</dd>
                </div>
                {property.floor && (
                  <div>
                    <dt className="text-[13px] text-[var(--pv-muted)]">Floor</dt>
                    <dd className="font-medium text-[var(--pv-text)]">{property.floor}</dd>
                  </div>
                )}
                <div>
                  <dt className="text-[13px] text-[var(--pv-muted)]">Posted by</dt>
                  <dd className="font-medium text-[var(--pv-text)]">{property.postedBy}</dd>
                </div>
              </dl>
            </div>
          </div>

          {/* Description */}
          <div className="rounded-[8px] border border-[var(--pv-border)] bg-[var(--pv-surface)] p-6 space-y-3">
            <h2 className="text-[18px] font-semibold text-[var(--pv-text)]">Description</h2>
            <p className="text-[15px] leading-relaxed text-[var(--pv-text)]">
              {property.description}
            </p>
          </div>

          {/* Amenities as Plain List */}
          <div className="rounded-[8px] border border-[var(--pv-border)] bg-[var(--pv-surface)] p-6">
            <h2 className="text-[18px] font-semibold text-[var(--pv-text)]">Amenities</h2>
            <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2 list-disc pl-5 text-[15px] text-[var(--pv-text)]">
              {property.amenities.map((am) => (
                <li key={am}>{am}</li>
              ))}
            </ul>
          </div>

          {/* Nearby Landmarks */}
          <div className="rounded-[8px] border border-[var(--pv-border)] bg-[var(--pv-surface)] p-6">
            <h2 className="text-[18px] font-semibold text-[var(--pv-text)]">Nearby landmarks</h2>
            <ul className="mt-3 divide-y divide-[var(--pv-border)] text-[15px]">
              {property.nearbyLandmarks.map((lm) => (
                <li key={lm.name} className="flex items-center justify-between py-2.5">
                  <span className="text-[var(--pv-text)]">{lm.name}</span>
                  <span className="text-[13px] text-[var(--pv-muted)]">{lm.distance}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Contact Form Sidebar */}
        <aside className="lg:col-span-4">
          <div className="sticky top-20 rounded-[8px] border border-[var(--pv-border)] bg-[var(--pv-surface)] p-5 space-y-4">
            <div>
              <p className="text-[13px] text-[var(--pv-muted)]">Posted by {property.postedBy}</p>
              <h2 className="text-[18px] font-semibold text-[var(--pv-text)]">
                {property.posterName}
              </h2>
            </div>

            <button
              type="button"
              onClick={() => setPhoneRevealed((r) => !r)}
              className="flex h-11 w-full items-center justify-center gap-2 rounded-[4px] border border-[var(--pv-border)] bg-[var(--pv-page)] text-[15px] font-medium text-[var(--pv-text)] hover:border-[var(--pv-text)] cursor-pointer"
            >
              <Phone className="h-4 w-4" />
              {phoneRevealed ? property.posterPhone : 'Show phone number'}
            </button>

            <div className="border-t border-[var(--pv-border)] pt-4">
              <h3 className="text-[15px] font-semibold text-[var(--pv-text)]">
                Send inquiry
              </h3>
              <p className="mt-1 text-[13px] text-[var(--pv-muted)]">
                Connect directly with the listing advisor for pricing and availability.
              </p>

              {inquirySuccess ? (
                <div className="mt-4 rounded-[4px] border border-[var(--pv-border)] bg-[var(--pv-page)] p-4 text-[15px] text-[var(--pv-text)]">
                  Thank you. Your inquiry has been received.
                </div>
              ) : (
                <form onSubmit={handleSubmit(onSubmitInquiry)} className="mt-4 space-y-3">
                  <div>
                    <input
                      {...register('name')}
                      placeholder="Your name"
                      className="h-11 w-full rounded-[4px] border border-[var(--pv-border)] bg-[var(--pv-surface)] px-3 text-[15px] text-[var(--pv-text)]"
                    />
                    {errors.name && (
                      <p className="mt-1 text-[13px] text-[var(--pv-accent)]">{errors.name.message}</p>
                    )}
                  </div>
                  <div>
                    <input
                      {...register('email')}
                      placeholder="Email address"
                      className="h-11 w-full rounded-[4px] border border-[var(--pv-border)] bg-[var(--pv-surface)] px-3 text-[15px] text-[var(--pv-text)]"
                    />
                    {errors.email && (
                      <p className="mt-1 text-[13px] text-[var(--pv-accent)]">{errors.email.message}</p>
                    )}
                  </div>
                  <div>
                    <input
                      {...register('phone')}
                      placeholder="Phone number"
                      className="h-11 w-full rounded-[4px] border border-[var(--pv-border)] bg-[var(--pv-surface)] px-3 text-[15px] text-[var(--pv-text)]"
                    />
                    {errors.phone && (
                      <p className="mt-1 text-[13px] text-[var(--pv-accent)]">{errors.phone.message}</p>
                    )}
                  </div>
                  <div>
                    <textarea
                      {...register('message')}
                      rows={3}
                      placeholder="Your message"
                      className="w-full rounded-[4px] border border-[var(--pv-border)] bg-[var(--pv-surface)] p-3 text-[15px] text-[var(--pv-text)]"
                    />
                    {errors.message && (
                      <p className="mt-1 text-[13px] text-[var(--pv-accent)]">{errors.message.message}</p>
                    )}
                  </div>
                  <button
                    type="submit"
                    className="h-11 w-full rounded-[4px] bg-[var(--pv-accent)] text-[15px] font-medium text-[var(--pv-accent-text)] hover:bg-[var(--pv-accent-hover)] cursor-pointer"
                  >
                    Send inquiry
                  </button>
                </form>
              )}
            </div>
          </div>
        </aside>
      </div>

      {/* 3 Similar Listings */}
      {similarProperties.length > 0 && (
        <section className="space-y-4 border-t border-[var(--pv-border)] pt-8">
          <h2 className="text-[24px] font-semibold text-[var(--pv-text)]">Similar listings</h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {similarProperties.map((p) => (
              <PropertyCard key={p.id} property={p} />
            ))}
          </div>
        </section>
      )}

      {/* Fullscreen Lightbox */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Full screen property photo"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            aria-label="Close full-screen photo"
            className="absolute top-4 right-4 flex h-11 w-11 items-center justify-center rounded-[4px] bg-white/15 text-white cursor-pointer"
          >
            <X className="h-6 w-6" />
          </button>
          <img
            src={property.images[activeImage]}
            alt={property.title}
            className="max-h-[85vh] max-w-[90vw] rounded-[4px] object-contain"
          />
          {property.images.length > 1 && (
            <>
              <button
                type="button"
                onClick={() =>
                  setActiveImage((i) => (i - 1 + property.images.length) % property.images.length)
                }
                aria-label="Previous photo"
                className="absolute left-4 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-[4px] bg-white/15 text-white cursor-pointer"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
              <button
                type="button"
                onClick={() => setActiveImage((i) => (i + 1) % property.images.length)}
                aria-label="Next photo"
                className="absolute right-4 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-[4px] bg-white/15 text-white cursor-pointer"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            </>
          )}
        </div>
      )}
    </div>
  );
}
