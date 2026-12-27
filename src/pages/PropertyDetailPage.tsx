import { lazy, Suspense, useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  ArrowLeft,
  Bath,
  BedDouble,
  Box,
  Building2,
  Calendar,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Copy,
  Expand,
  Heart,
  MapPin,
  Maximize2,
  Phone,
  Share2,
  Train,
  X,
} from 'lucide-react';
import { useMarketplace } from '@/context/MarketplaceContext';
import { formatIndianPrice, cn } from '@/lib/utils';
import { DemoBadge } from '@/components/common/DemoBadge';
import { PropertyCard } from '@/components/property/PropertyCard';

const Architectural3DScene = lazy(() =>
  import('@/components/3d/Architectural3DScene').then((m) => ({
    default: m.Architectural3DScene,
  }))
);

const inquirySchema = z.object({
  name: z.string().min(2, 'Please enter your name'),
  email: z.string().email('Enter a valid email'),
  phone: z.string().min(10, 'Enter a valid 10-digit phone number'),
  message: z.string().min(5, 'Please enter a brief message'),
});

const visitSchema = z.object({
  name: z.string().min(2, 'Please enter your name'),
  phone: z.string().min(10, 'Enter a valid phone number'),
  date: z.string().min(1, 'Select a visit date'),
  timeSlot: z.string().min(1, 'Select a time slot'),
  mode: z.enum(['In-Person', 'Video Tour']),
});

type InquiryForm = z.infer<typeof inquirySchema>;
type VisitForm = z.infer<typeof visitSchema>;

export function PropertyDetailPage() {
  const { id } = useParams<{ id: string }>();
  const {
    properties,
    isWishlisted,
    toggleWishlist,
    addRecentlyViewed,
    addInquiry,
    addSiteVisit,
  } = useMarketplace();

  const property = properties.find((p) => p.id === id);

  const [activeImage, setActiveImage] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'overview' | 'floorplan' | '3d'>('overview');
  const [phoneRevealed, setPhoneRevealed] = useState(false);
  const [copied, setCopied] = useState(false);
  const [inquirySuccess, setInquirySuccess] = useState(false);
  const [visitSuccess, setVisitSuccess] = useState(false);
  const [formTab, setFormTab] = useState<'inquiry' | 'visit'>('inquiry');

  useEffect(() => {
    if (property) {
      addRecentlyViewed(property.id);
      setActiveImage(0);
      setPhoneRevealed(false);
      setInquirySuccess(false);
      setVisitSuccess(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [property?.id]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (!lightboxOpen || !property) return;
      if (e.key === 'Escape') setLightboxOpen(false);
      if (e.key === 'ArrowRight')
        setActiveImage((i) => (i + 1) % property.images.length);
      if (e.key === 'ArrowLeft')
        setActiveImage((i) => (i - 1 + property.images.length) % property.images.length);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxOpen, property]);

  const inquiryForm = useForm<InquiryForm>({
    resolver: zodResolver(inquirySchema),
    defaultValues: {
      message: property ? `Hi, I am interested in ${property.title} (${property.locality}).` : '',
    },
  });

  const visitForm = useForm<VisitForm>({
    resolver: zodResolver(visitSchema),
    defaultValues: {
      mode: 'In-Person',
      timeSlot: '11:00 AM - 12:00 PM',
    },
  });

  if (!property) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-20 text-center">
        <h1 className="font-display text-3xl font-semibold text-[#142B35]">Property Not Found</h1>
        <p className="mt-2 text-sm text-[#263B43]/75">
          The requested listing may have been removed or the URL is invalid.
        </p>
        <Link
          to="/properties"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#142B35] px-5 py-3 text-sm font-semibold text-white"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Listings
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
        // user cancelled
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
    inquiryForm.reset();
  };

  const onSubmitVisit = (data: VisitForm) => {
    addSiteVisit({
      propertyId: property.id,
      propertyTitle: property.title,
      propertyCity: property.city,
      ...data,
    });
    setVisitSuccess(true);
    visitForm.reset();
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Breadcrumb & Actions */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <Link
          to="/properties"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#263B43] hover:text-[#142B35]"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Search Results
        </Link>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => toggleWishlist(property.id)}
            className={cn(
              'inline-flex min-h-[44px] sm:min-h-0 items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer',
              saved
                ? 'border-[#142B35] bg-[#142B35] text-[#D7B98E]'
                : 'border-[#142B35]/15 bg-white text-[#142B35] hover:bg-[#F7F6F2]'
            )}
          >
            <Heart className={cn('h-4 w-4', saved && 'fill-current')} />
            {saved ? 'Saved' : 'Save'}
          </button>

          <button
            type="button"
            onClick={handleShare}
            className="inline-flex min-h-[44px] sm:min-h-0 items-center gap-1.5 rounded-xl border border-[#142B35]/15 bg-white px-3.5 py-2 text-xs font-semibold text-[#142B35] hover:bg-[#F7F6F2] cursor-pointer"
          >
            <Share2 className="h-4 w-4" /> Share
          </button>

          <button
            type="button"
            onClick={handleCopyLink}
            className="inline-flex min-h-[44px] sm:min-h-0 items-center gap-1.5 rounded-xl border border-[#142B35]/15 bg-white px-3.5 py-2 text-xs font-semibold text-[#142B35] hover:bg-[#F7F6F2] cursor-pointer"
          >
            {copied ? <Check className="h-4 w-4 text-[#77968B]" /> : <Copy className="h-4 w-4" />}
            {copied ? 'Copied' : 'Copy Link'}
          </button>
        </div>
      </div>

      {/* Image Gallery */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="relative lg:col-span-9 overflow-hidden rounded-2xl border border-[#142B35]/10 bg-[#142B35]/5 h-[300px] sm:h-[460px]">
          <img
            key={activeImage}
            src={property.images[activeImage]}
            alt={`${property.title} view ${activeImage + 1}`}
            onError={(e) => {
              e.currentTarget.src =
                'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80';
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
                aria-label="Previous image"
                className="absolute left-3 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-[#142B35] shadow-md hover:bg-white cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => setActiveImage((i) => (i + 1) % property.images.length)}
                aria-label="Next image"
                className="absolute right-3 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-[#142B35] shadow-md hover:bg-white cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}

          <button
            type="button"
            onClick={() => setLightboxOpen(true)}
            aria-label="Open full-screen gallery"
            className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-xl bg-[#142B35]/85 px-3.5 py-2 text-xs font-medium text-white backdrop-blur-sm hover:bg-[#142B35] cursor-pointer"
          >
            <Expand className="h-3.5 w-3.5" />
            Full Screen ({activeImage + 1}/{property.images.length})
          </button>
        </div>

        {/* Thumbnails */}
        <div className="lg:col-span-3 flex lg:flex-col gap-3 overflow-x-auto lg:overflow-y-auto lg:max-h-[460px]">
          {property.images.map((img, idx) => (
            <button
              key={img + idx}
              type="button"
              onClick={() => setActiveImage(idx)}
              aria-label={`View image ${idx + 1}`}
              className={cn(
                'relative h-20 w-28 lg:h-28 lg:w-full shrink-0 overflow-hidden rounded-xl border-2 transition-all cursor-pointer',
                activeImage === idx ? 'border-[#142B35] shadow-sm' : 'border-transparent opacity-70 hover:opacity-100'
              )}
            >
              <img src={img} alt="" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      </div>

      {/* Main Details + Sticky Sidebar Form */}
      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left Details */}
        <div className="lg:col-span-8 space-y-8">
          {/* Header Card */}
          <div className="rounded-2xl border border-[#142B35]/10 bg-white p-6 shadow-sm">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-[#142B35] px-3 py-1 text-xs font-medium text-white">
                {property.listingType}
              </span>
              <span className="rounded-full bg-[#F7F6F2] px-3 py-1 text-xs font-medium text-[#142B35]">
                {property.category}
              </span>
              {!property.isUserSubmitted && <DemoBadge label="Sample Demo Listing" />}
            </div>

            <div className="mt-4 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
              <div>
                <h1 className="font-display text-3xl font-semibold text-[#142B35]">
                  {property.title}
                </h1>
                <p className="mt-1.5 flex items-center gap-1.5 text-sm text-[#263B43]/75">
                  <MapPin className="h-4 w-4 text-[#D7B98E]" />
                  {property.locality}, {property.city}, {property.state} &mdash; {property.pinCode}
                </p>
              </div>
              <div className="sm:text-right">
                <p className="text-3xl font-bold text-[#142B35]">
                  {formatIndianPrice(property.price, property.listingType)}
                </p>
                {property.pricePerSqFt && (
                  <p className="text-xs text-[#77968B] font-medium mt-0.5">
                    ₹{property.pricePerSqFt.toLocaleString('en-IN')} / {property.areaUnit}
                  </p>
                )}
              </div>
            </div>

            {/* Key Metrics Grid */}
            <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-4 border-t border-[#142B35]/10 pt-5">
              {property.bhk && (
                <div className="flex items-center gap-2.5">
                  <BedDouble className="h-5 w-5 text-[#77968B]" />
                  <div>
                    <p className="text-[11px] text-[#263B43]/60">Configuration</p>
                    <p className="text-sm font-semibold text-[#142B35]">{property.bhk} BHK</p>
                  </div>
                </div>
              )}
              {property.bathrooms && (
                <div className="flex items-center gap-2.5">
                  <Bath className="h-5 w-5 text-[#77968B]" />
                  <div>
                    <p className="text-[11px] text-[#263B43]/60">Bathrooms</p>
                    <p className="text-sm font-semibold text-[#142B35]">{property.bathrooms}</p>
                  </div>
                </div>
              )}
              <div className="flex items-center gap-2.5">
                <Maximize2 className="h-5 w-5 text-[#77968B]" />
                <div>
                  <p className="text-[11px] text-[#263B43]/60">Carpet / Built-up</p>
                  <p className="text-sm font-semibold text-[#142B35]">
                    {property.carpetArea.toLocaleString('en-IN')} / {property.builtUpArea.toLocaleString('en-IN')} {property.areaUnit}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <Building2 className="h-5 w-5 text-[#77968B]" />
                <div>
                  <p className="text-[11px] text-[#263B43]/60">Floor &amp; Status</p>
                  <p className="text-sm font-semibold text-[#142B35]">
                    {property.floor || property.constructionStatus}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Tabs: Overview / Floor Plans / 3D Viewer */}
          <div className="rounded-2xl border border-[#142B35]/10 bg-white p-6 shadow-sm">
            <div className="flex flex-wrap gap-2 border-b border-[#142B35]/10 pb-3">
              {[
                { key: 'overview', label: 'Overview & Amenities' },
                { key: 'floorplan', label: 'Floor Plans' },
                { key: '3d', label: '3D Spatial Viewer' },
              ].map((t) => (
                <button
                  key={t.key}
                  type="button"
                  onClick={() => setActiveTab(t.key as typeof activeTab)}
                  className={cn(
                    'inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold transition-colors cursor-pointer',
                    activeTab === t.key
                      ? 'bg-[#142B35] text-white'
                      : 'bg-[#F7F6F2] text-[#263B43] hover:bg-[#142B35]/10'
                  )}
                >
                  {t.key === '3d' && <Box className="h-3.5 w-3.5 text-[#D7B98E]" />}
                  {t.label}
                </button>
              ))}
            </div>

            {activeTab === 'overview' && (
              <div className="mt-5 space-y-6">
                <div>
                  <h2 className="font-display text-xl font-semibold text-[#142B35]">
                    About this Property
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#263B43]/85">
                    {property.description}
                  </p>
                </div>

                {/* Specifications */}
                <div>
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-[#77968B]">
                    Specifications
                  </h3>
                  <div className="mt-3 grid grid-cols-2 sm:grid-cols-3 gap-3">
                    <div className="rounded-xl bg-[#F7F6F2] p-3">
                      <p className="text-[11px] text-[#263B43]/60">Furnishing</p>
                      <p className="text-xs font-semibold text-[#142B35]">{property.furnishing}</p>
                    </div>
                    <div className="rounded-xl bg-[#F7F6F2] p-3">
                      <p className="text-[11px] text-[#263B43]/60">Possession</p>
                      <p className="text-xs font-semibold text-[#142B35]">{property.possession}</p>
                    </div>
                    {Object.entries(property.specifications).map(([k, v]) => (
                      <div key={k} className="rounded-xl bg-[#F7F6F2] p-3">
                        <p className="text-[11px] text-[#263B43]/60">{k}</p>
                        <p className="text-xs font-semibold text-[#142B35]">{v}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Amenities */}
                <div>
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-[#77968B]">
                    Amenities
                  </h3>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {property.amenities.map((am) => (
                      <span
                        key={am}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#142B35]/12 bg-[#F7F6F2]/70 px-3 py-1.5 text-xs font-medium text-[#142B35]"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5 text-[#77968B]" />
                        {am}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'floorplan' && (
              <div className="mt-5 space-y-5">
                {property.floorPlans && property.floorPlans.length > 0 ? (
                  property.floorPlans.map((fp) => (
                    <div
                      key={fp.label}
                      className="rounded-xl border border-[#142B35]/10 bg-[#F7F6F2]/60 p-4"
                    >
                      <div className="flex items-center justify-between mb-3">
                        <h3 className="font-display text-lg font-semibold text-[#142B35]">
                          {fp.label}
                        </h3>
                        <span className="text-xs font-semibold text-[#77968B]">{fp.area}</span>
                      </div>
                      <img
                        src={fp.image}
                        alt={fp.label}
                        className="h-60 w-full rounded-xl object-cover"
                      />
                      <div className="mt-3 flex flex-wrap gap-2">
                        {fp.rooms.map((r) => (
                          <span
                            key={r}
                            className="rounded-lg bg-white px-2.5 py-1 text-xs font-medium text-[#142B35]"
                          >
                            {r}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-[#263B43]/75">
                    Sample schematic floor plan: {property.builtUpArea.toLocaleString('en-IN')}{' '}
                    {property.areaUnit} layout. Request detailed CAD plan via the inquiry form.
                  </p>
                )}
              </div>
            )}

            {activeTab === '3d' && (
              <div className="mt-5">
                <Suspense
                  fallback={
                    <div className="h-[360px] rounded-2xl bg-[#142B35]/10 animate-pulse flex items-center justify-center text-sm">
                      Loading 3D Viewer...
                    </div>
                  }
                >
                  <Architectural3DScene interactive heightClass="h-[380px]" />
                </Suspense>
                <p className="mt-3 text-xs text-[#263B43]/70">
                  Use mouse drag to orbit and scroll wheel to zoom into this architectural massing preview.
                </p>
              </div>
            )}
          </div>

          {/* Nearby Landmarks & Connectivity */}
          <div className="rounded-2xl border border-[#142B35]/10 bg-white p-6 shadow-sm">
            <h2 className="font-display text-xl font-semibold text-[#142B35]">
              Nearby Landmarks &amp; Connectivity
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-2.5">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#77968B]">
                  Key Landmarks
                </p>
                {property.nearbyLandmarks.map((lm) => (
                  <div
                    key={lm.name}
                    className="flex items-center justify-between rounded-xl bg-[#F7F6F2] px-3.5 py-2.5 text-xs"
                  >
                    <span className="font-medium text-[#142B35]">{lm.name}</span>
                    <span className="text-[#77968B] font-semibold">{lm.distance}</span>
                  </div>
                ))}
              </div>
              <div className="space-y-2.5">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#77968B]">
                  Transit &amp; Access
                </p>
                {property.connectivity.map((c) => (
                  <div
                    key={c}
                    className="flex items-center gap-2 rounded-xl bg-[#F7F6F2] px-3.5 py-2.5 text-xs text-[#142B35]"
                  >
                    <Train className="h-3.5 w-3.5 text-[#77968B]" />
                    {c}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right Sidebar: Owner/Agent + Contact & Site Visit Forms */}
        <aside className="lg:col-span-4">
          <div className="sticky top-20 space-y-5">
            {/* Poster Info & Simulated Phone Reveal */}
            <div className="rounded-2xl border border-[#142B35]/10 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#77968B]">
                    Posted by {property.postedBy}
                  </span>
                  <h3 className="font-display text-lg font-semibold text-[#142B35]">
                    {property.posterName}
                  </h3>
                </div>
                <DemoBadge label="Demo Contact" />
              </div>

              <button
                type="button"
                onClick={() => setPhoneRevealed((r) => !r)}
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-[#142B35] bg-[#F7F6F2] py-2.5 text-sm font-semibold text-[#142B35] hover:bg-[#142B35] hover:text-white transition-colors cursor-pointer"
              >
                <Phone className="h-4 w-4" />
                {phoneRevealed ? property.posterPhone : 'View Phone Number (Demo)'}
              </button>
            </div>

            {/* Inquiry & Site Visit Tabs */}
            <div className="rounded-2xl border border-[#142B35]/10 bg-white p-5 shadow-sm">
              <div className="grid grid-cols-2 gap-2 rounded-xl bg-[#F7F6F2] p-1">
                <button
                  type="button"
                  onClick={() => setFormTab('inquiry')}
                  className={cn(
                    'rounded-lg py-2 text-xs font-semibold transition-colors cursor-pointer',
                    formTab === 'inquiry' ? 'bg-[#142B35] text-white' : 'text-[#263B43]'
                  )}
                >
                  Contact / Callback
                </button>
                <button
                  type="button"
                  onClick={() => setFormTab('visit')}
                  className={cn(
                    'rounded-lg py-2 text-xs font-semibold transition-colors cursor-pointer',
                    formTab === 'visit' ? 'bg-[#142B35] text-white' : 'text-[#263B43]'
                  )}
                >
                  Schedule Site Visit
                </button>
              </div>

              {formTab === 'inquiry' ? (
                inquirySuccess ? (
                  <div className="mt-4 rounded-xl bg-[#77968B]/15 p-4 text-center">
                    <CheckCircle2 className="mx-auto h-7 w-7 text-[#77968B]" />
                    <p className="mt-2 text-sm font-semibold text-[#142B35]">
                      Inquiry Saved (Demo)
                    </p>
                    <p className="mt-1 text-xs text-[#263B43]/75">
                      Your inquiry has been logged to your local Dashboard &rarr; Inquiries.
                    </p>
                  </div>
                ) : (
                  <form
                    onSubmit={inquiryForm.handleSubmit(onSubmitInquiry)}
                    className="mt-4 space-y-3"
                  >
                    <div>
                      <input
                        {...inquiryForm.register('name')}
                        placeholder="Your Full Name"
                        className="h-10 w-full rounded-xl border border-[#142B35]/15 px-3 text-xs"
                      />
                      {inquiryForm.formState.errors.name && (
                        <p className="mt-1 text-[11px] text-red-600">
                          {inquiryForm.formState.errors.name.message}
                        </p>
                      )}
                    </div>
                    <div>
                      <input
                        {...inquiryForm.register('email')}
                        placeholder="Email Address"
                        className="h-10 w-full rounded-xl border border-[#142B35]/15 px-3 text-xs"
                      />
                      {inquiryForm.formState.errors.email && (
                        <p className="mt-1 text-[11px] text-red-600">
                          {inquiryForm.formState.errors.email.message}
                        </p>
                      )}
                    </div>
                    <div>
                      <input
                        {...inquiryForm.register('phone')}
                        placeholder="Phone Number (+91)"
                        className="h-10 w-full rounded-xl border border-[#142B35]/15 px-3 text-xs"
                      />
                      {inquiryForm.formState.errors.phone && (
                        <p className="mt-1 text-[11px] text-red-600">
                          {inquiryForm.formState.errors.phone.message}
                        </p>
                      )}
                    </div>
                    <div>
                      <textarea
                        {...inquiryForm.register('message')}
                        rows={3}
                        placeholder="Message or callback preference..."
                        className="w-full rounded-xl border border-[#142B35]/15 p-3 text-xs"
                      />
                      {inquiryForm.formState.errors.message && (
                        <p className="mt-1 text-[11px] text-red-600">
                          {inquiryForm.formState.errors.message.message}
                        </p>
                      )}
                    </div>
                    <button
                      type="submit"
                      className="w-full rounded-xl bg-[#142B35] py-3 text-xs font-semibold text-white hover:bg-[#1e3d4b] cursor-pointer"
                    >
                      Send Inquiry / Request Callback
                    </button>
                  </form>
                )
              ) : visitSuccess ? (
                <div className="mt-4 rounded-xl bg-[#77968B]/15 p-4 text-center">
                  <Calendar className="mx-auto h-7 w-7 text-[#77968B]" />
                  <p className="mt-2 text-sm font-semibold text-[#142B35]">
                    Site Visit Scheduled (Demo)
                  </p>
                  <p className="mt-1 text-xs text-[#263B43]/75">
                    View your scheduled visits inside your Dashboard.
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={visitForm.handleSubmit(onSubmitVisit)}
                  className="mt-4 space-y-3"
                >
                  <div>
                    <input
                      {...visitForm.register('name')}
                      placeholder="Your Name"
                      className="h-10 w-full rounded-xl border border-[#142B35]/15 px-3 text-xs"
                    />
                    {visitForm.formState.errors.name && (
                      <p className="mt-1 text-[11px] text-red-600">
                        {visitForm.formState.errors.name.message}
                      </p>
                    )}
                  </div>
                  <div>
                    <input
                      {...visitForm.register('phone')}
                      placeholder="Phone Number"
                      className="h-10 w-full rounded-xl border border-[#142B35]/15 px-3 text-xs"
                    />
                    {visitForm.formState.errors.phone && (
                      <p className="mt-1 text-[11px] text-red-600">
                        {visitForm.formState.errors.phone.message}
                      </p>
                    )}
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="date"
                      {...visitForm.register('date')}
                      className="h-10 rounded-xl border border-[#142B35]/15 px-2.5 text-xs"
                    />
                    <select
                      {...visitForm.register('timeSlot')}
                      className="h-10 rounded-xl border border-[#142B35]/15 px-2 text-xs"
                    >
                      <option>10:00 AM - 11:00 AM</option>
                      <option>11:00 AM - 12:00 PM</option>
                      <option>03:00 PM - 04:00 PM</option>
                      <option>05:00 PM - 06:00 PM</option>
                    </select>
                  </div>
                  <select
                    {...visitForm.register('mode')}
                    className="h-10 w-full rounded-xl border border-[#142B35]/15 px-3 text-xs"
                  >
                    <option value="In-Person">In-Person Site Visit</option>
                    <option value="Video Tour">Live Video Tour</option>
                  </select>
                  <button
                    type="submit"
                    className="w-full rounded-xl bg-[#D7B98E] py-3 text-xs font-semibold text-[#142B35] hover:bg-[#c9a878] cursor-pointer"
                  >
                    Confirm Site Visit
                  </button>
                </form>
              )}
            </div>
          </div>
        </aside>
      </div>

      {/* Similar Properties */}
      {similarProperties.length > 0 && (
        <section className="mt-16">
          <h2 className="font-display text-2xl font-semibold text-[#142B35]">
            Similar Properties
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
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
          aria-label="Full screen property gallery"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            aria-label="Close full-screen viewer"
            className="absolute top-4 right-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25 cursor-pointer"
          >
            <X className="h-6 w-6" />
          </button>
          <img
            src={property.images[activeImage]}
            alt={property.title}
            className="max-h-[85vh] max-w-[90vw] rounded-xl object-contain"
          />
          {property.images.length > 1 && (
            <>
              <button
                type="button"
                onClick={() =>
                  setActiveImage((i) => (i - 1 + property.images.length) % property.images.length)
                }
                aria-label="Previous photo"
                className="absolute left-4 top-1/2 -translate-y-1/2 flex h-12 w-12 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25 cursor-pointer"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
              <button
                type="button"
                onClick={() => setActiveImage((i) => (i + 1) % property.images.length)}
                aria-label="Next photo"
                className="absolute right-4 top-1/2 -translate-y-1/2 flex h-12 w-12 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25 cursor-pointer"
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
