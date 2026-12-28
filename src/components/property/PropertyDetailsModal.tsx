import React, { useEffect, useState } from 'react';
import {
  Calendar,
  ChevronLeft,
  ChevronRight,
  Heart,
  MapPin,
  Phone,
  ShieldCheck,
  X,
} from 'lucide-react';
import type { Property } from '@/types';
import { useMarketplace } from '@/context/MarketplaceContext';
import { formatIndianPrice, cn } from '@/lib/utils';
import { InteractiveMap } from '@/components/map/InteractiveMap';

interface PropertyDetailsModalProps {
  property: Property | null;
  onClose: () => void;
  contextTitle?: string;
  relatedProperties?: Property[];
  onSelectProperty?: (property: Property) => void;
}

export function PropertyDetailsModal({
  property,
  onClose,
  contextTitle,
  relatedProperties,
  onSelectProperty,
}: PropertyDetailsModalProps) {
  const { isWishlisted, toggleWishlist, addSiteVisit } = useMarketplace();
  const [activeImage, setActiveImage] = useState(0);
  const [activeTab, setActiveTab] = useState<'overview' | 'floorplan' | 'map' | 'emi'>('overview');
  const [phoneShown, setPhoneShown] = useState(false);

  // EMI calculator state
  const [downPaymentPct, setDownPaymentPct] = useState(20);
  const [interestRate, setInterestRate] = useState(8.5);
  const [tenureYears, setTenureYears] = useState(20);

  // Schedule visit state
  const [visitName, setVisitName] = useState('');
  const [visitPhone, setVisitPhone] = useState('');
  const [visitDate, setVisitDate] = useState('');
  const [visitDone, setVisitDone] = useState(false);
  const [visitError, setVisitError] = useState('');

  useEffect(() => {
    setActiveImage(0);
    setActiveTab('overview');
    setPhoneShown(false);
    setVisitDone(false);
    setVisitError('');
  }, [property?.id]);

  useEffect(() => {
    if (!property) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [property, onClose]);

  if (!property) return null;

  const saved = isWishlisted(property.id);
  const isPlot = property.category === 'Plot / Land' || property.listingType === 'Plots / Land';
  const reraId =
    property.specifications?.RERA || `RERA/${property.state.slice(0, 2).toUpperCase()}/${property.pinCode}`;

  // EMI Calculation
  const principal = Math.round(property.price * (1 - downPaymentPct / 100));
  const monthlyRate = interestRate / 12 / 100;
  const months = tenureYears * 12;
  const emi =
    monthlyRate > 0
      ? Math.round(
          (principal * monthlyRate * Math.pow(1 + monthlyRate, months)) /
            (Math.pow(1 + monthlyRate, months) - 1)
        )
      : Math.round(principal / months);

  const handleScheduleVisit = (e: React.FormEvent) => {
    e.preventDefault();
    setVisitError('');
    if (visitName.trim().length < 2 || visitPhone.replace(/\D/g, '').length < 10 || !visitDate) {
      setVisitError('Enter your name, 10-digit phone, and preferred date.');
      return;
    }
    addSiteVisit({
      propertyId: property.id,
      propertyTitle: property.title,
      propertyCity: property.city,
      name: visitName.trim(),
      phone: visitPhone.trim(),
      date: visitDate,
      timeSlot: '11:00 AM - 12:00 PM',
      mode: 'In-Person',
    });
    setVisitDone(true);
    setVisitName('');
    setVisitPhone('');
    setVisitDate('');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={property.title}
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4"
    >
      <div
        aria-hidden="true"
        onClick={onClose}
        className="fixed inset-0 bg-black/60 backdrop-blur-[2px]"
      />

      <div className="relative z-10 flex max-h-[92dvh] w-full max-w-[980px] flex-col overflow-hidden rounded-t-[12px] sm:rounded-[8px] border border-[var(--pv-border)] bg-[var(--pv-surface)] shadow-2xl">
        {/* Optional Locality Switcher Bar */}
        {relatedProperties && relatedProperties.length > 1 && onSelectProperty && (
          <div className="flex items-center gap-2 overflow-x-auto border-b border-[var(--pv-border)] bg-[var(--pv-subtle)] px-4 sm:px-6 py-2.5">
            {contextTitle && (
              <span className="shrink-0 text-[12px] font-semibold uppercase tracking-[0.08em] text-[var(--pv-accent)] pr-1">
                {contextTitle}:
              </span>
            )}
            {relatedProperties.map((rp) => (
              <button
                key={rp.id}
                type="button"
                onClick={() => onSelectProperty(rp)}
                className={cn(
                  'shrink-0 h-8 rounded-[4px] px-3 text-[12px] font-medium transition-colors cursor-pointer',
                  rp.id === property.id
                    ? 'bg-[var(--pv-accent)] text-[var(--pv-accent-text)]'
                    : 'border border-[var(--pv-border)] bg-[var(--pv-surface)] text-[var(--pv-text)] hover:border-[var(--pv-accent)]'
                )}
              >
                {rp.title.length > 26 ? `${rp.title.slice(0, 26)}…` : rp.title}
              </button>
            ))}
          </div>
        )}

        {/* Modal Header */}
        <div className="flex items-center justify-between gap-3 border-b border-[var(--pv-border)] px-4 sm:px-6 py-3.5">
          <div className="min-w-0">
            <p className="text-[13px] text-[var(--pv-muted)] truncate">
              {property.listingType} · {property.category} · {property.city}
            </p>
            <h2 className="font-serif-editorial text-[20px] sm:text-[22px] font-medium text-[var(--pv-text)] truncate">
              {property.title}
            </h2>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => toggleWishlist(property.id)}
              aria-label={saved ? 'Remove from saved' : 'Save property'}
              className="flex h-10 w-10 items-center justify-center rounded-[4px] border border-[var(--pv-border)] bg-[var(--pv-page)] text-[var(--pv-text)] cursor-pointer"
            >
              <Heart
                className={cn(
                  'h-4 w-4',
                  saved && 'fill-[var(--pv-accent)] text-[var(--pv-accent)]'
                )}
              />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close property details"
              className="flex h-10 w-10 items-center justify-center rounded-[4px] border border-[var(--pv-border)] bg-[var(--pv-page)] text-[var(--pv-text)] cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Modal Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
          {/* Gallery */}
          <div className="relative aspect-[16/9] max-h-[340px] w-full overflow-hidden rounded-[8px] border border-[var(--pv-border)] bg-[var(--pv-subtle)]">
            <img
              src={property.images[activeImage] || '/images/prop-mum-01.webp'}
              alt={`${property.title} photo ${activeImage + 1}`}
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
                  className="absolute left-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-[4px] border border-[var(--pv-border)] bg-[var(--pv-surface)] text-[var(--pv-text)] cursor-pointer"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveImage((i) => (i + 1) % property.images.length)}
                  aria-label="Next photo"
                  className="absolute right-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-[4px] border border-[var(--pv-border)] bg-[var(--pv-surface)] text-[var(--pv-text)] cursor-pointer"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}
          </div>

          {/* Price + RERA + Location */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[var(--pv-border)] pb-4">
            <div>
              <p className="text-[24px] font-semibold text-[var(--pv-text)]">
                {formatIndianPrice(property.price, property.listingType)}
              </p>
              <p className="mt-1 flex items-center gap-1.5 text-[14px] text-[var(--pv-muted)]">
                <MapPin className="h-4 w-4 text-[var(--pv-accent)] shrink-0" />
                {property.locality}, {property.city}, {property.state} - {property.pinCode}
              </p>
            </div>
            <div className="flex items-center gap-1.5 rounded-[4px] border border-[var(--pv-border)] bg-[var(--pv-page)] px-3 py-2 text-[13px] text-[var(--pv-text)]">
              <ShieldCheck className="h-4 w-4 text-[var(--pv-accent)]" />
              <span>RERA: {reraId}</span>
            </div>
          </div>

          {/* Detail Tabs */}
          <div className="flex flex-wrap gap-2 border-b border-[var(--pv-border)] pb-3">
            {[
              { id: 'overview', label: 'Overview & Landmarks' },
              { id: 'floorplan', label: 'Floor Plan' },
              { id: 'map', label: 'Map & Nearby' },
              { id: 'emi', label: 'EMI Calculator' },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveTab(t.id as typeof activeTab)}
                className={cn(
                  'h-10 rounded-[4px] px-3.5 text-[13px] font-medium cursor-pointer transition-colors',
                  activeTab === t.id
                    ? 'bg-[var(--pv-accent)] text-[var(--pv-accent-text)]'
                    : 'border border-[var(--pv-border)] bg-[var(--pv-page)] text-[var(--pv-text)]'
                )}
              >
                {t.label}
              </button>
            ))}
          </div>

          {/* Grid: Tab Content + Schedule Visit */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-5">
              {activeTab === 'overview' && (
                <>
                  <dl className="grid grid-cols-2 sm:grid-cols-3 gap-4 rounded-[8px] border border-[var(--pv-border)] bg-[var(--pv-page)] p-4 text-[14px]">
                    {!isPlot && property.bhk && (
                      <div>
                        <dt className="text-[12px] text-[var(--pv-muted)]">Configuration</dt>
                        <dd className="font-semibold text-[var(--pv-text)]">{property.bhk} BHK</dd>
                      </div>
                    )}
                    <div>
                      <dt className="text-[12px] text-[var(--pv-muted)]">Built-up Area</dt>
                      <dd className="font-semibold text-[var(--pv-text)]">
                        {property.builtUpArea.toLocaleString('en-IN')} {property.areaUnit}
                      </dd>
                    </div>
                    {!isPlot && (
                      <div>
                        <dt className="text-[12px] text-[var(--pv-muted)]">Furnishing</dt>
                        <dd className="font-semibold text-[var(--pv-text)]">{property.furnishing}</dd>
                      </div>
                    )}
                    <div>
                      <dt className="text-[12px] text-[var(--pv-muted)]">Status</dt>
                      <dd className="font-semibold text-[var(--pv-text)]">{property.constructionStatus}</dd>
                    </div>
                    <div>
                      <dt className="text-[12px] text-[var(--pv-muted)]">Possession</dt>
                      <dd className="font-semibold text-[var(--pv-text)]">{property.possession}</dd>
                    </div>
                    <div>
                      <dt className="text-[12px] text-[var(--pv-muted)]">Posted by</dt>
                      <dd className="font-semibold text-[var(--pv-text)]">{property.postedBy}</dd>
                    </div>
                  </dl>

                  <p className="text-[15px] leading-relaxed text-[var(--pv-text)]">
                    {property.description}
                  </p>

                  <div>
                    <h3 className="text-[15px] font-semibold text-[var(--pv-text)] mb-2">
                      Key Highlights &amp; Nearby
                    </h3>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-[14px] text-[var(--pv-muted)] list-disc pl-5">
                      {property.amenities.slice(0, 4).map((a) => (
                        <li key={a}>{a}</li>
                      ))}
                      {property.nearbyLandmarks.slice(0, 2).map((lm) => (
                        <li key={lm.name}>
                          {lm.name} ({lm.distance})
                        </li>
                      ))}
                    </ul>
                  </div>
                </>
              )}

              {activeTab === 'floorplan' && (
                <div className="space-y-4">
                  <div className="rounded-[8px] border border-[var(--pv-border)] bg-[var(--pv-page)] p-4">
                    <p className="text-[14px] font-semibold text-[var(--pv-text)]">
                      Representative Floor Plan · {property.builtUpArea.toLocaleString('en-IN')}{' '}
                      {property.areaUnit}
                    </p>
                    <p className="mt-1 text-[13px] text-[var(--pv-muted)]">
                      Carpet Area: {property.carpetArea.toLocaleString('en-IN')} {property.areaUnit}
                    </p>
                    <img
                      src={property.floorPlans?.[0]?.image || '/images/prop-mum-01.webp'}
                      alt="Schematic floor plan"
                      className="mt-3 h-56 w-full rounded-[4px] object-cover"
                    />
                  </div>
                </div>
              )}

              {activeTab === 'map' && (
                <div className="space-y-3">
                  <InteractiveMap properties={[property]} selectedId={property.id} heightClass="h-[280px]" />
                  <ul className="divide-y divide-[var(--pv-border)] text-[14px]">
                    {property.nearbyLandmarks.map((lm) => (
                      <li key={lm.name} className="flex justify-between py-2">
                        <span className="text-[var(--pv-text)]">{lm.name}</span>
                        <span className="text-[var(--pv-muted)]">{lm.distance}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {activeTab === 'emi' && (
                <div className="rounded-[8px] border border-[var(--pv-border)] bg-[var(--pv-page)] p-4 space-y-4">
                  <div className="flex items-baseline justify-between">
                    <span className="text-[14px] text-[var(--pv-muted)]">Estimated Monthly EMI</span>
                    <span className="text-[22px] font-semibold text-[var(--pv-accent)]">
                      ₹{emi.toLocaleString('en-IN')}/mo
                    </span>
                  </div>

                  <div>
                    <div className="flex justify-between text-[13px] mb-1">
                      <span>Down payment ({downPaymentPct}%)</span>
                      <span>{formatIndianPrice(Math.round((property.price * downPaymentPct) / 100), 'Buy')}</span>
                    </div>
                    <input
                      type="range"
                      min={10}
                      max={50}
                      step={5}
                      value={downPaymentPct}
                      onChange={(e) => setDownPaymentPct(Number(e.target.value))}
                      className="w-full h-2 accent-[var(--pv-accent)] cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-[13px] mb-1">
                      <span>Interest rate</span>
                      <span>{interestRate}% p.a.</span>
                    </div>
                    <input
                      type="range"
                      min={7}
                      max={12}
                      step={0.25}
                      value={interestRate}
                      onChange={(e) => setInterestRate(Number(e.target.value))}
                      className="w-full h-2 accent-[var(--pv-accent)] cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-[13px] mb-1">
                      <span>Loan tenure</span>
                      <span>{tenureYears} years</span>
                    </div>
                    <input
                      type="range"
                      min={5}
                      max={30}
                      step={1}
                      value={tenureYears}
                      onChange={(e) => setTenureYears(Number(e.target.value))}
                      className="w-full h-2 accent-[var(--pv-accent)] cursor-pointer"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Right: Seller & Schedule a Visit */}
            <div className="lg:col-span-5 space-y-4">
              <div className="rounded-[8px] border border-[var(--pv-border)] bg-[var(--pv-page)] p-4 space-y-3">
                <div>
                  <p className="text-[12px] text-[var(--pv-muted)]">Posted by {property.postedBy}</p>
                  <p className="text-[16px] font-semibold text-[var(--pv-text)]">{property.posterName}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setPhoneShown((s) => !s)}
                  className="flex h-10 w-full items-center justify-center gap-2 rounded-[4px] border border-[var(--pv-border)] bg-[var(--pv-surface)] text-[14px] font-medium text-[var(--pv-text)] cursor-pointer"
                >
                  <Phone className="h-4 w-4" />
                  {phoneShown ? property.posterPhone : 'Show phone number'}
                </button>
              </div>

              <div className="rounded-[8px] border border-[var(--pv-border)] bg-[var(--pv-page)] p-4">
                <h3 className="flex items-center gap-1.5 text-[15px] font-semibold text-[var(--pv-text)]">
                  <Calendar className="h-4 w-4 text-[var(--pv-accent)]" />
                  Schedule a visit
                </h3>
                {visitDone ? (
                  <p className="mt-3 text-[14px] text-[var(--pv-text)]">
                    Visit request confirmed. Our advisor will connect with you shortly.
                  </p>
                ) : (
                  <form onSubmit={handleScheduleVisit} className="mt-3 space-y-2.5">
                    {visitError && (
                      <p className="text-[12px] text-[var(--pv-accent)]">{visitError}</p>
                    )}
                    <input
                      value={visitName}
                      onChange={(e) => setVisitName(e.target.value)}
                      placeholder="Your name"
                      className="h-10 w-full rounded-[4px] border border-[var(--pv-border)] bg-[var(--pv-surface)] px-3 text-[14px] text-[var(--pv-text)]"
                    />
                    <input
                      value={visitPhone}
                      onChange={(e) => setVisitPhone(e.target.value)}
                      placeholder="Phone number"
                      className="h-10 w-full rounded-[4px] border border-[var(--pv-border)] bg-[var(--pv-surface)] px-3 text-[14px] text-[var(--pv-text)]"
                    />
                    <input
                      type="date"
                      value={visitDate}
                      onChange={(e) => setVisitDate(e.target.value)}
                      className="h-10 w-full rounded-[4px] border border-[var(--pv-border)] bg-[var(--pv-surface)] px-3 text-[14px] text-[var(--pv-text)]"
                    />
                    <button
                      type="submit"
                      className="h-10 w-full rounded-[4px] bg-[var(--pv-accent)] text-[14px] font-medium text-[var(--pv-accent-text)] hover:bg-[var(--pv-accent-hover)] cursor-pointer"
                    >
                      Schedule a visit
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
