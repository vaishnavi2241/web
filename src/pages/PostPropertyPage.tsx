import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ImagePlus,
  Trash2,
  UploadCloud,
} from 'lucide-react';
import { INDIAN_STATES_AND_UTS } from '@/data/locations';
import { useMarketplace } from '@/context/MarketplaceContext';
import type {
  ConstructionStatus,
  FurnishingStatus,
  ListingType,
  PostedBy,
  Property,
  PropertyCategory,
} from '@/types';
import { formatIndianPrice, cn } from '@/lib/utils';

const DRAFT_KEY = 'propverse_post_draft';

const STEPS = [
  'Intent',
  'Category',
  'Location',
  'Details',
  'Pricing',
  'Photos',
  'Contact',
  'Preview',
];

const DEFAULT_IMAGES = [
  'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
];

interface DraftState {
  listingType: ListingType;
  sector: 'Residential' | 'Commercial' | 'Land';
  category: PropertyCategory;
  state: string;
  city: string;
  locality: string;
  pinCode: string;
  title: string;
  bhk: number;
  bathrooms: number;
  carpetArea: string;
  builtUpArea: string;
  floor: string;
  furnishing: FurnishingStatus;
  description: string;
  price: string;
  constructionStatus: ConstructionStatus;
  possession: string;
  images: string[];
  postedBy: PostedBy;
  posterName: string;
  posterPhone: string;
  posterEmail: string;
}

const INITIAL_DRAFT: DraftState = {
  listingType: 'Buy',
  sector: 'Residential',
  category: 'Apartment',
  state: 'Karnataka',
  city: 'Bengaluru',
  locality: 'Indiranagar',
  pinCode: '560038',
  title: '',
  bhk: 3,
  bathrooms: 2,
  carpetArea: '1450',
  builtUpArea: '1700',
  floor: '4th of 10',
  furnishing: 'Semi-Furnished',
  description: '',
  price: '18500000',
  constructionStatus: 'Ready to Move',
  possession: 'Immediate',
  images: [...DEFAULT_IMAGES],
  postedBy: 'Owner',
  posterName: '',
  posterPhone: '',
  posterEmail: '',
};

type FieldErrors = Partial<Record<keyof DraftState | 'general', string>>;

export function PostPropertyPage() {
  const { addProperty } = useMarketplace();
  const [step, setStep] = useState(1);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [publishedId, setPublishedId] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const cardTopRef = useRef<HTMLDivElement>(null);

  const [draft, setDraft] = useState<DraftState>(() => {
    try {
      const saved = localStorage.getItem(DRAFT_KEY);
      if (!saved) return INITIAL_DRAFT;
      const parsed = JSON.parse(saved);
      return {
        ...INITIAL_DRAFT,
        ...parsed,
        carpetArea: parsed.carpetArea !== undefined ? String(parsed.carpetArea) : INITIAL_DRAFT.carpetArea,
        builtUpArea: parsed.builtUpArea !== undefined ? String(parsed.builtUpArea) : INITIAL_DRAFT.builtUpArea,
        price: parsed.price !== undefined ? String(parsed.price) : INITIAL_DRAFT.price,
      };
    } catch {
      return INITIAL_DRAFT;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
    } catch {
      // ignore storage quota errors
    }
  }, [draft]);

  const update = (patch: Partial<DraftState>) => {
    setDraft((prev) => ({ ...prev, ...patch }));
    const clearedKeys = Object.keys(patch) as (keyof DraftState)[];
    setFieldErrors((prev) => {
      const next = { ...prev, general: undefined };
      clearedKeys.forEach((k) => {
        delete next[k];
      });
      return next;
    });
  };

  const handleIntentChange = (intent: ListingType) => {
    if (intent === 'Commercial') {
      update({ listingType: intent, sector: 'Commercial', category: 'Commercial Space' });
    } else if (intent === 'Plots / Land') {
      update({ listingType: intent, sector: 'Land', category: 'Plot / Land' });
    } else if (intent === 'PG / Co-living') {
      update({ listingType: intent, sector: 'Residential', category: 'PG / Co-living' });
    } else {
      update({ listingType: intent, sector: 'Residential' });
    }
  };

  const validateStep = (targetStep: number): boolean => {
    const errors: FieldErrors = {};

    if (targetStep === 3) {
      if (!draft.state.trim()) errors.state = 'Please select a state or union territory.';
      if (!draft.city.trim()) errors.city = 'Please enter the city name.';
      if (!draft.locality.trim()) errors.locality = 'Please enter the locality or neighbourhood.';
      if (!/^\d{6}$/.test(draft.pinCode.trim())) {
        errors.pinCode = 'Enter a valid 6-digit Indian PIN code (e.g. 560038).';
      }
    }

    if (targetStep === 4) {
      if (draft.title.trim().length < 5) {
        errors.title = 'Please enter a property title (at least 5 characters).';
      }
      const carpet = Number(draft.carpetArea);
      const builtUp = Number(draft.builtUpArea);
      if (!draft.carpetArea.trim() || Number.isNaN(carpet) || carpet <= 0) {
        errors.carpetArea = 'Enter a valid carpet/plot area greater than 0.';
      }
      if (!draft.builtUpArea.trim() || Number.isNaN(builtUp) || builtUp <= 0) {
        errors.builtUpArea = 'Enter a valid built-up/total area greater than 0.';
      }
      if (carpet > 0 && builtUp > 0 && carpet > builtUp) {
        errors.carpetArea = 'Carpet area cannot exceed built-up area.';
      }
    }

    if (targetStep === 5) {
      const priceNum = Number(draft.price);
      if (!draft.price.trim() || Number.isNaN(priceNum) || priceNum <= 0) {
        errors.price = 'Please enter a valid expected price greater than 0.';
      }
      if (!draft.possession.trim()) {
        errors.possession = 'Please enter possession timeline (e.g. Immediate or Dec 2027).';
      }
    }

    if (targetStep === 6 && draft.images.length === 0) {
      errors.images = 'Please upload at least one property photo or use the sample photo.';
    }

    if (targetStep === 7) {
      if (draft.posterName.trim().length < 2) {
        errors.posterName = 'Please enter your full name.';
      }
      const digits = draft.posterPhone.replace(/\D/g, '');
      if (digits.length < 10) {
        errors.posterPhone = 'Please enter a valid 10-digit phone number.';
      }
      if (draft.posterEmail.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(draft.posterEmail.trim())) {
        errors.posterEmail = 'Please enter a valid email address.';
      }
    }

    if (Object.keys(errors).length > 0) {
      errors.general = 'Please fix the highlighted fields below before continuing.';
      setFieldErrors(errors);
      cardTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      return false;
    }

    setFieldErrors({});
    return true;
  };

  const handleNext = () => {
    if (!validateStep(step)) return;
    setStep((s) => Math.min(8, s + 1));
    cardTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handlePrev = () => {
    setFieldErrors({});
    setStep((s) => Math.max(1, s - 1));
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    files.forEach((file) => {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          setDraft((prev) => ({
            ...prev,
            images: [...prev.images, reader.result as string].slice(0, 6),
          }));
          setFieldErrors((prev) => ({ ...prev, images: undefined, general: undefined }));
        }
      };
      reader.readAsDataURL(file);
    });
    e.target.value = '';
  };

  const handlePublish = () => {
    if (isSubmitting) return;
    setIsSubmitting(true);

    const priceNum = Number(draft.price) || 0;
    const builtUpNum = Number(draft.builtUpArea) || 1;
    const carpetNum = Number(draft.carpetArea) || builtUpNum;
    const newId = `prop-user-${Date.now()}`;

    const newProp: Property = {
      id: newId,
      title: draft.title.trim(),
      listingType: draft.listingType,
      category: draft.category,
      price: priceNum,
      pricePerSqFt: Math.round(priceNum / Math.max(1, builtUpNum)),
      bhk: draft.sector === 'Residential' ? Number(draft.bhk) : undefined,
      bathrooms: draft.sector === 'Residential' ? Number(draft.bathrooms) : undefined,
      carpetArea: carpetNum,
      builtUpArea: builtUpNum,
      areaUnit: draft.sector === 'Land' ? 'sq.yd.' : 'sq.ft.',
      floor: draft.sector === 'Land' ? undefined : draft.floor.trim() || undefined,
      furnishing: draft.sector === 'Land' ? 'Unfurnished' : draft.furnishing,
      constructionStatus: draft.constructionStatus,
      possession: draft.possession.trim() || 'Immediate',
      postedBy: draft.postedBy,
      posterName: draft.posterName.trim(),
      posterPhone: draft.posterPhone.trim(),
      posterEmail: draft.posterEmail.trim() || 'owner@propverse.example',
      city: draft.city.trim(),
      state: draft.state,
      locality: draft.locality.trim(),
      pinCode: draft.pinCode.trim(),
      coordinates: [77.5946, 12.9716],
      images: draft.images.length > 0 ? draft.images : [...DEFAULT_IMAGES],
      description:
        draft.description.trim() ||
        `${draft.category} in ${draft.locality}, ${draft.city} posted via PROPVERSE.`,
      amenities: ['24x7 Security', 'Power Backup', 'Covered Parking'],
      specifications: {
        Furnishing: draft.sector === 'Land' ? 'Unfurnished' : draft.furnishing,
        Possession: draft.possession.trim() || 'Immediate',
      },
      nearbyLandmarks: [{ name: `${draft.locality} Center`, distance: '0.5 km', type: 'Landmark' }],
      connectivity: [`${draft.city} Main Corridor`],
      isDemo: false,
      isUserSubmitted: true,
      createdAt: new Date().toISOString(),
    };

    addProperty(newProp);
    try {
      localStorage.removeItem(DRAFT_KEY);
    } catch {
      // ignore
    }
    setPublishedId(newId);
    setIsSubmitting(false);
  };

  if (publishedId) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center">
        <div className="rounded-3xl border border-[#142B35]/10 bg-white p-8 sm:p-12 shadow-sm">
          <CheckCircle2 className="mx-auto h-14 w-14 text-[#77968B]" />
          <h1 className="mt-4 font-display text-3xl font-semibold text-[#142B35]">
            Property Published!
          </h1>
          <p className="mt-2 text-sm text-[#263B43]/75">
            Your listing has been saved locally and is now live in the marketplace and your Dashboard &rarr; My Listings.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              to={`/property/${publishedId}`}
              className="rounded-xl bg-[#142B35] px-5 py-3 text-sm font-semibold text-white hover:bg-[#1e3d4b]"
            >
              View Published Listing
            </Link>
            <Link
              to="/properties"
              className="rounded-xl border border-[#142B35]/20 bg-white px-5 py-3 text-sm font-semibold text-[#142B35]"
            >
              Browse All Listings
            </Link>
            <Link
              to="/my-listings"
              className="rounded-xl border border-[#142B35]/20 bg-[#F7F6F2] px-5 py-3 text-sm font-semibold text-[#142B35]"
            >
              Go to My Listings
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const pricePreview = Number(draft.price) || 0;

  return (
    <div ref={cardTopRef} className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="text-center">
        <span className="text-xs font-semibold uppercase tracking-widest text-[#77968B]">
          8-Step Guided Submission
        </span>
        <h1 className="mt-1.5 font-display text-3xl font-semibold text-[#142B35]">
          Post Your Property on PROPVERSE
        </h1>
      </div>

      {/* Progress Indicator */}
      <div className="mt-8">
        <div className="flex items-center justify-between text-xs font-medium text-[#263B43]/70 mb-2">
          <span>
            Step {step} of {STEPS.length}: <strong className="text-[#142B35]">{STEPS[step - 1]}</strong>
          </span>
          <span>{Math.round((step / STEPS.length) * 100)}% Complete</span>
        </div>
        <div className="h-2 w-full overflow-hidden rounded-full bg-[#142B35]/10">
          <div
            className="h-full bg-[#142B35] transition-all duration-300"
            style={{ width: `${(step / STEPS.length) * 100}%` }}
          />
        </div>
        {/* Step Pills */}
        <div className="mt-3 hidden sm:grid grid-cols-8 gap-1.5">
          {STEPS.map((label, idx) => {
            const num = idx + 1;
            const isCurrent = num === step;
            const isDone = num < step;
            return (
              <button
                key={label}
                type="button"
                disabled={num > step}
                onClick={() => {
                  if (num < step) {
                    setFieldErrors({});
                    setStep(num);
                  }
                }}
                className={cn(
                  'rounded-lg py-1.5 text-[11px] font-medium transition-colors',
                  isCurrent && 'bg-[#142B35] text-white font-semibold',
                  isDone && 'bg-[#77968B]/20 text-[#142B35] cursor-pointer hover:bg-[#77968B]/30',
                  num > step && 'bg-[#142B35]/5 text-[#263B43]/40 cursor-not-allowed'
                )}
              >
                {num}. {label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Form Card */}
      <div className="mt-6 rounded-3xl border border-[#142B35]/10 bg-white p-6 sm:p-8 shadow-sm">
        {fieldErrors.general && (
          <div
            role="alert"
            className="mb-5 flex items-center gap-2 rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-xs font-medium text-red-700"
          >
            <AlertCircle className="h-4 w-4 shrink-0" />
            {fieldErrors.general}
          </div>
        )}

        {/* STEP 1 */}
        {step === 1 && (
          <div className="space-y-4">
            <h2 className="font-display text-2xl font-semibold text-[#142B35]">
              What would you like to do?
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {(['Buy', 'Rent', 'PG / Co-living', 'Commercial', 'Plots / Land'] as ListingType[]).map(
                (intent) => (
                  <button
                    key={intent}
                    type="button"
                    onClick={() => handleIntentChange(intent)}
                    className={cn(
                      'rounded-2xl border p-4 text-left transition-all cursor-pointer',
                      draft.listingType === intent
                        ? 'border-[#142B35] bg-[#142B35] text-white'
                        : 'border-[#142B35]/15 bg-[#F7F6F2] text-[#142B35] hover:border-[#142B35]'
                    )}
                  >
                    <p className="font-semibold text-sm">
                      {intent === 'Buy' ? 'Sell Property' : intent === 'Rent' ? 'Rent / Lease' : intent}
                    </p>
                  </button>
                )
              )}
            </div>
          </div>
        )}

        {/* STEP 2 */}
        {step === 2 && (
          <div className="space-y-5">
            <h2 className="font-display text-2xl font-semibold text-[#142B35]">
              Select Property Type
            </h2>
            <div className="flex flex-wrap gap-2">
              {(['Residential', 'Commercial', 'Land'] as const).map((sec) => (
                <button
                  key={sec}
                  type="button"
                  onClick={() => update({ sector: sec })}
                  className={cn(
                    'rounded-xl px-4 py-2 text-xs font-semibold cursor-pointer',
                    draft.sector === sec ? 'bg-[#142B35] text-white' : 'bg-[#F7F6F2] text-[#142B35]'
                  )}
                >
                  {sec}
                </button>
              ))}
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {(
                [
                  'Apartment',
                  'Flat',
                  'Independent House',
                  'Villa',
                  'Farmhouse',
                  'Row House',
                  'Showroom',
                  'Office Space',
                  'Commercial Building',
                  'Retail Shop',
                  'Plot / Land',
                ] as PropertyCategory[]
              ).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() =>
                    update({
                      category: cat,
                      sector:
                        cat === 'Plot / Land'
                          ? 'Land'
                          : cat === 'Showroom' ||
                            cat === 'Office Space' ||
                            cat === 'Commercial Building' ||
                            cat === 'Retail Shop'
                          ? 'Commercial'
                          : 'Residential',
                    })
                  }
                  className={cn(
                    'rounded-xl border p-3.5 text-left text-xs font-semibold cursor-pointer',
                    draft.category === cat
                      ? 'border-[#142B35] bg-[#142B35] text-white'
                      : 'border-[#142B35]/15 bg-white text-[#142B35]'
                  )}
                >
                  {cat === 'Plot / Land' ? 'Plot & Land' : cat}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* STEP 3 */}
        {step === 3 && (
          <div className="space-y-4">
            <h2 className="font-display text-2xl font-semibold text-[#142B35]">
              Property Location (All India)
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold text-[#142B35]">State / UT *</label>
                <select
                  value={draft.state}
                  onChange={(e) => update({ state: e.target.value })}
                  className="mt-1 h-11 w-full rounded-xl border border-[#142B35]/15 px-3 text-sm"
                >
                  {INDIAN_STATES_AND_UTS.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
                {fieldErrors.state && <p className="mt-1 text-xs text-red-600">{fieldErrors.state}</p>}
              </div>
              <div>
                <label className="text-xs font-semibold text-[#142B35]">City *</label>
                <input
                  value={draft.city}
                  onChange={(e) => update({ city: e.target.value })}
                  placeholder="e.g. Jaipur, Kochi, Mumbai"
                  className={cn(
                    'mt-1 h-11 w-full rounded-xl border px-3 text-sm',
                    fieldErrors.city ? 'border-red-400' : 'border-[#142B35]/15'
                  )}
                />
                {fieldErrors.city && <p className="mt-1 text-xs text-red-600">{fieldErrors.city}</p>}
              </div>
              <div>
                <label className="text-xs font-semibold text-[#142B35]">Locality / Neighbourhood *</label>
                <input
                  value={draft.locality}
                  onChange={(e) => update({ locality: e.target.value })}
                  placeholder="e.g. C-Scheme, Bandra West"
                  className={cn(
                    'mt-1 h-11 w-full rounded-xl border px-3 text-sm',
                    fieldErrors.locality ? 'border-red-400' : 'border-[#142B35]/15'
                  )}
                />
                {fieldErrors.locality && (
                  <p className="mt-1 text-xs text-red-600">{fieldErrors.locality}</p>
                )}
              </div>
              <div>
                <label className="text-xs font-semibold text-[#142B35]">6-Digit PIN Code *</label>
                <input
                  value={draft.pinCode}
                  onChange={(e) => update({ pinCode: e.target.value })}
                  maxLength={6}
                  placeholder="e.g. 560038"
                  className={cn(
                    'mt-1 h-11 w-full rounded-xl border px-3 text-sm',
                    fieldErrors.pinCode ? 'border-red-400' : 'border-[#142B35]/15'
                  )}
                />
                {fieldErrors.pinCode && (
                  <p className="mt-1 text-xs text-red-600">{fieldErrors.pinCode}</p>
                )}
              </div>
            </div>
          </div>
        )}

        {/* STEP 4 */}
        {step === 4 && (
          <div className="space-y-4">
            <h2 className="font-display text-2xl font-semibold text-[#142B35]">
              Property Specifications
            </h2>
            <div>
              <label className="text-xs font-semibold text-[#142B35]">
                Listing Title * <span className="font-normal text-[#263B43]/60">(min. 5 characters)</span>
              </label>
              <input
                value={draft.title}
                onChange={(e) => update({ title: e.target.value })}
                placeholder="e.g. Sunlit 3 BHK Courtyard Apartment"
                className={cn(
                  'mt-1 h-11 w-full rounded-xl border px-3 text-sm',
                  fieldErrors.title ? 'border-red-400 bg-red-50/30' : 'border-[#142B35]/15'
                )}
              />
              {fieldErrors.title && <p className="mt-1 text-xs text-red-600">{fieldErrors.title}</p>}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {draft.sector === 'Residential' && (
                <>
                  <div>
                    <label className="text-xs font-semibold text-[#142B35]">BHK</label>
                    <input
                      type="number"
                      min={1}
                      max={10}
                      value={draft.bhk}
                      onChange={(e) => update({ bhk: Math.max(1, Number(e.target.value) || 1) })}
                      className="mt-1 h-11 w-full rounded-xl border border-[#142B35]/15 px-3 text-sm"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-[#142B35]">Bathrooms</label>
                    <input
                      type="number"
                      min={1}
                      max={10}
                      value={draft.bathrooms}
                      onChange={(e) =>
                        update({ bathrooms: Math.max(1, Number(e.target.value) || 1) })
                      }
                      className="mt-1 h-11 w-full rounded-xl border border-[#142B35]/15 px-3 text-sm"
                    />
                  </div>
                </>
              )}
              <div>
                <label className="text-xs font-semibold text-[#142B35]">
                  {draft.sector === 'Land' ? 'Plot Area (sq.yd.) *' : 'Carpet Area (sq.ft.) *'}
                </label>
                <input
                  type="number"
                  min={1}
                  value={draft.carpetArea}
                  onChange={(e) => update({ carpetArea: e.target.value })}
                  className={cn(
                    'mt-1 h-11 w-full rounded-xl border px-3 text-sm',
                    fieldErrors.carpetArea ? 'border-red-400' : 'border-[#142B35]/15'
                  )}
                />
                {fieldErrors.carpetArea && (
                  <p className="mt-1 text-xs text-red-600">{fieldErrors.carpetArea}</p>
                )}
              </div>
              <div>
                <label className="text-xs font-semibold text-[#142B35]">
                  {draft.sector === 'Land' ? 'Total Area (sq.yd.) *' : 'Built-up Area (sq.ft.) *'}
                </label>
                <input
                  type="number"
                  min={1}
                  value={draft.builtUpArea}
                  onChange={(e) => update({ builtUpArea: e.target.value })}
                  className={cn(
                    'mt-1 h-11 w-full rounded-xl border px-3 text-sm',
                    fieldErrors.builtUpArea ? 'border-red-400' : 'border-[#142B35]/15'
                  )}
                />
                {fieldErrors.builtUpArea && (
                  <p className="mt-1 text-xs text-red-600">{fieldErrors.builtUpArea}</p>
                )}
              </div>
            </div>

            {draft.sector !== 'Land' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-[#142B35]">Floor Info</label>
                  <input
                    value={draft.floor}
                    onChange={(e) => update({ floor: e.target.value })}
                    placeholder="e.g. 4th of 12"
                    className="mt-1 h-11 w-full rounded-xl border border-[#142B35]/15 px-3 text-sm"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-[#142B35]">Furnishing</label>
                  <select
                    value={draft.furnishing}
                    onChange={(e) => update({ furnishing: e.target.value as FurnishingStatus })}
                    className="mt-1 h-11 w-full rounded-xl border border-[#142B35]/15 px-3 text-sm"
                  >
                    <option value="Furnished">Furnished</option>
                    <option value="Semi-Furnished">Semi-Furnished</option>
                    <option value="Unfurnished">Unfurnished</option>
                  </select>
                </div>
              </div>
            )}

            <div>
              <label className="text-xs font-semibold text-[#142B35]">Description</label>
              <textarea
                rows={3}
                value={draft.description}
                onChange={(e) => update({ description: e.target.value })}
                placeholder="Highlight architectural features, ventilation, road frontage, and neighbourhood perks..."
                className="mt-1 w-full rounded-xl border border-[#142B35]/15 p-3 text-sm"
              />
            </div>
          </div>
        )}

        {/* STEP 5 */}
        {step === 5 && (
          <div className="space-y-4">
            <h2 className="font-display text-2xl font-semibold text-[#142B35]">
              Pricing &amp; Availability
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="text-xs font-semibold text-[#142B35]">
                  Expected Price (₹) *
                </label>
                <input
                  type="number"
                  min={1000}
                  value={draft.price}
                  onChange={(e) => update({ price: e.target.value })}
                  className={cn(
                    'mt-1 h-11 w-full rounded-xl border px-3 text-sm',
                    fieldErrors.price ? 'border-red-400' : 'border-[#142B35]/15'
                  )}
                />
                <p className="mt-1 text-xs font-semibold text-[#77968B]">
                  {pricePreview > 0 ? formatIndianPrice(pricePreview, draft.listingType) : 'Enter amount'}
                </p>
                {fieldErrors.price && <p className="mt-1 text-xs text-red-600">{fieldErrors.price}</p>}
              </div>
              <div>
                <label className="text-xs font-semibold text-[#142B35]">Status</label>
                <select
                  value={draft.constructionStatus}
                  onChange={(e) =>
                    update({ constructionStatus: e.target.value as ConstructionStatus })
                  }
                  className="mt-1 h-11 w-full rounded-xl border border-[#142B35]/15 px-3 text-sm"
                >
                  <option value="Ready to Move">Ready to Move</option>
                  <option value="Under Construction">Under Construction</option>
                  <option value="New Launch">New Launch</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-semibold text-[#142B35]">Possession *</label>
                <input
                  value={draft.possession}
                  onChange={(e) => update({ possession: e.target.value })}
                  placeholder="Immediate or Dec 2027"
                  className={cn(
                    'mt-1 h-11 w-full rounded-xl border px-3 text-sm',
                    fieldErrors.possession ? 'border-red-400' : 'border-[#142B35]/15'
                  )}
                />
                {fieldErrors.possession && (
                  <p className="mt-1 text-xs text-red-600">{fieldErrors.possession}</p>
                )}
              </div>
            </div>
          </div>
        )}

        {/* STEP 6 */}
        {step === 6 && (
          <div className="space-y-4">
            <h2 className="font-display text-2xl font-semibold text-[#142B35]">
              Property Photos
            </h2>
            <label className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#142B35]/20 bg-[#F7F6F2] p-8 text-center cursor-pointer hover:border-[#142B35]">
              <UploadCloud className="h-8 w-8 text-[#77968B]" />
              <span className="mt-2 text-sm font-semibold text-[#142B35]">
                Click to upload property images
              </span>
              <span className="mt-1 text-xs text-[#263B43]/60">
                PNG, JPG up to 6 photos (stored locally for MVP preview)
              </span>
              <input
                type="file"
                accept="image/*"
                multiple
                onChange={handleImageUpload}
                className="hidden"
              />
            </label>
            {fieldErrors.images && <p className="text-xs text-red-600">{fieldErrors.images}</p>}

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {draft.images.map((img, i) => (
                <div key={i} className="relative h-32 overflow-hidden rounded-xl border border-[#142B35]/10">
                  <img src={img} alt={`Upload ${i + 1}`} className="h-full w-full object-cover" />
                  <button
                    type="button"
                    onClick={() =>
                      update({ images: draft.images.filter((_, idx) => idx !== i) })
                    }
                    aria-label="Remove image"
                    className="absolute top-2 right-2 flex h-7 w-7 items-center justify-center rounded-full bg-red-600 text-white shadow-sm cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
              {draft.images.length === 0 && (
                <button
                  type="button"
                  onClick={() => update({ images: [...DEFAULT_IMAGES] })}
                  className="flex h-32 items-center justify-center gap-2 rounded-xl border border-[#142B35]/15 text-xs font-semibold text-[#142B35] cursor-pointer"
                >
                  <ImagePlus className="h-4 w-4" /> Use Sample Photo
                </button>
              )}
            </div>
          </div>
        )}

        {/* STEP 7 */}
        {step === 7 && (
          <div className="space-y-4">
            <h2 className="font-display text-2xl font-semibold text-[#142B35]">
              Contact Details
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold text-[#142B35]">Posted By</label>
                <select
                  value={draft.postedBy}
                  onChange={(e) => update({ postedBy: e.target.value as PostedBy })}
                  className="mt-1 h-11 w-full rounded-xl border border-[#142B35]/15 px-3 text-sm"
                >
                  <option value="Owner">Owner</option>
                  <option value="Agent">Agent</option>
                  <option value="Builder">Builder</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-semibold text-[#142B35]">Full Name *</label>
                <input
                  value={draft.posterName}
                  onChange={(e) => update({ posterName: e.target.value })}
                  placeholder="Your name"
                  className={cn(
                    'mt-1 h-11 w-full rounded-xl border px-3 text-sm',
                    fieldErrors.posterName ? 'border-red-400' : 'border-[#142B35]/15'
                  )}
                />
                {fieldErrors.posterName && (
                  <p className="mt-1 text-xs text-red-600">{fieldErrors.posterName}</p>
                )}
              </div>
              <div>
                <label className="text-xs font-semibold text-[#142B35]">Phone Number *</label>
                <input
                  value={draft.posterPhone}
                  onChange={(e) => update({ posterPhone: e.target.value })}
                  placeholder="+91 98..."
                  className={cn(
                    'mt-1 h-11 w-full rounded-xl border px-3 text-sm',
                    fieldErrors.posterPhone ? 'border-red-400' : 'border-[#142B35]/15'
                  )}
                />
                {fieldErrors.posterPhone && (
                  <p className="mt-1 text-xs text-red-600">{fieldErrors.posterPhone}</p>
                )}
              </div>
              <div>
                <label className="text-xs font-semibold text-[#142B35]">Email (Optional)</label>
                <input
                  value={draft.posterEmail}
                  onChange={(e) => update({ posterEmail: e.target.value })}
                  placeholder="name@example.com"
                  className={cn(
                    'mt-1 h-11 w-full rounded-xl border px-3 text-sm',
                    fieldErrors.posterEmail ? 'border-red-400' : 'border-[#142B35]/15'
                  )}
                />
                {fieldErrors.posterEmail && (
                  <p className="mt-1 text-xs text-red-600">{fieldErrors.posterEmail}</p>
                )}
              </div>
            </div>
          </div>
        )}

        {/* STEP 8 */}
        {step === 8 && (
          <div className="space-y-4">
            <h2 className="font-display text-2xl font-semibold text-[#142B35]">
              Preview &amp; Publish
            </h2>
            <div className="rounded-2xl border border-[#142B35]/10 bg-[#F7F6F2] p-5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-full bg-[#142B35] px-3 py-1 text-xs font-medium text-white">
                  {draft.listingType} &bull; {draft.category}
                </span>
                <span className="text-xl font-bold text-[#142B35]">
                  {formatIndianPrice(pricePreview, draft.listingType)}
                </span>
              </div>
              <h3 className="font-display text-xl font-semibold text-[#142B35]">{draft.title}</h3>
              <p className="text-xs text-[#263B43]/75">
                {draft.locality}, {draft.city}, {draft.state} ({draft.pinCode})
              </p>
              <p className="text-xs text-[#263B43]">
                {draft.sector === 'Residential' ? `${draft.bhk} BHK • ` : ''}
                {draft.builtUpArea} {draft.sector === 'Land' ? 'sq.yd.' : 'sq.ft.'} &bull;{' '}
                {draft.sector !== 'Land' ? `${draft.furnishing} • ` : ''}
                Posted by {draft.postedBy} ({draft.posterName})
              </p>
            </div>
          </div>
        )}

        {/* Navigation Buttons */}
        <div className="mt-8 flex items-center justify-between border-t border-[#142B35]/10 pt-5">
          <button
            type="button"
            disabled={step === 1}
            onClick={handlePrev}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#142B35]/20 px-4 py-2.5 text-sm font-semibold text-[#142B35] disabled:opacity-40 cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" /> Previous
          </button>

          {step < 8 ? (
            <button
              type="button"
              onClick={handleNext}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#142B35] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#1e3d4b] cursor-pointer"
            >
              Next <ChevronRight className="h-4 w-4" />
            </button>
          ) : (
            <button
              type="button"
              disabled={isSubmitting}
              onClick={handlePublish}
              className="inline-flex items-center gap-2 rounded-xl bg-[#D7B98E] px-6 py-2.5 text-sm font-semibold text-[#142B35] hover:bg-[#c9a878] disabled:opacity-50 cursor-pointer"
            >
              <CheckCircle2 className="h-4 w-4" />
              {isSubmitting ? 'Publishing...' : 'Publish Listing'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
