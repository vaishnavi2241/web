import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Trash2, UploadCloud } from 'lucide-react';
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
import { formatIndianPrice } from '@/lib/utils';

const CATEGORIES: PropertyCategory[] = [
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
];

const DEFAULT_PHOTO = '/images/prop-mum-01.webp';

export function PostPropertyPage() {
  const { addProperty } = useMarketplace();
  const [publishedId, setPublishedId] = useState<string | null>(null);
  const [error, setError] = useState('');

  // Form state (one short page: type, location, size, price, photos, contact)
  const [listingType, setListingType] = useState<ListingType>('Buy');
  const [category, setCategory] = useState<PropertyCategory>('Apartment');
  const [title, setTitle] = useState('');
  const [state, setState] = useState('Karnataka');
  const [city, setCity] = useState('');
  const [locality, setLocality] = useState('');
  const [pinCode, setPinCode] = useState('');
  const [bhk, setBhk] = useState('3');
  const [builtUpArea, setBuiltUpArea] = useState('');
  const [furnishing, setFurnishing] = useState<FurnishingStatus>('Semi-Furnished');
  const [constructionStatus, setConstructionStatus] =
    useState<ConstructionStatus>('Ready to Move');
  const [price, setPrice] = useState('');
  const [images, setImages] = useState<string[]>([DEFAULT_PHOTO]);
  const [postedBy, setPostedBy] = useState<PostedBy>('Owner');
  const [posterName, setPosterName] = useState('');
  const [posterPhone, setPosterPhone] = useState('');
  const [description, setDescription] = useState('');

  const isResidential = [
    'Apartment',
    'Flat',
    'Independent House',
    'Villa',
    'Farmhouse',
    'Row House',
  ].includes(category);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    files.forEach((file) => {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          setImages((prev) => [...prev, reader.result as string].slice(0, 6));
        }
      };
      reader.readAsDataURL(file);
    });
    e.target.value = '';
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (title.trim().length < 5) {
      setError('Please enter a property title (at least 5 characters).');
      return;
    }
    if (!city.trim() || !locality.trim() || !/^\d{6}$/.test(pinCode.trim())) {
      setError('Please enter city, locality, and a 6-digit PIN code.');
      return;
    }
    const areaNum = Number(builtUpArea);
    if (!builtUpArea || Number.isNaN(areaNum) || areaNum <= 0) {
      setError('Please enter a valid area.');
      return;
    }
    const priceNum = Number(price);
    if (!price || Number.isNaN(priceNum) || priceNum <= 0) {
      setError('Please enter a valid price.');
      return;
    }
    if (posterName.trim().length < 2 || posterPhone.replace(/\D/g, '').length < 10) {
      setError('Please enter contact name and a 10-digit phone number.');
      return;
    }

    const newId = `prop-user-${Date.now()}`;
    const newProp: Property = {
      id: newId,
      title: title.trim(),
      listingType,
      category,
      price: priceNum,
      pricePerSqFt: Math.round(priceNum / areaNum),
      bhk: isResidential ? Number(bhk) : undefined,
      bathrooms: isResidential ? Math.max(1, Number(bhk) - 1) : undefined,
      carpetArea: Math.round(areaNum * 0.85),
      builtUpArea: areaNum,
      areaUnit: category === 'Plot / Land' ? 'sq.yd.' : 'sq.ft.',
      furnishing: category === 'Plot / Land' ? 'Unfurnished' : furnishing,
      constructionStatus,
      possession: constructionStatus === 'Ready to Move' ? 'Immediate' : '2027',
      postedBy,
      posterName: posterName.trim(),
      posterPhone: posterPhone.trim(),
      posterEmail: 'owner@propverse.example',
      city: city.trim(),
      state,
      locality: locality.trim(),
      pinCode: pinCode.trim(),
      coordinates: [77.5946, 12.9716],
      images: images.length > 0 ? images : [DEFAULT_PHOTO],
      description:
        description.trim() ||
        `${category} in ${locality.trim()}, ${city.trim()}.`,
      amenities: ['24x7 Security', 'Power Backup', 'Parking'],
      specifications: {
        Furnishing: category === 'Plot / Land' ? 'Unfurnished' : furnishing,
      },
      nearbyLandmarks: [{ name: `${locality.trim()} Main Road`, distance: '0.5 km', type: 'Road' }],
      connectivity: [`${city.trim()} City Access`],
      isDemo: false,
      isUserSubmitted: true,
      createdAt: new Date().toISOString(),
    };

    addProperty(newProp);
    setPublishedId(newId);
  };

  if (publishedId) {
    return (
      <div className="mx-auto max-w-[680px] px-4 py-12">
        <div className="rounded-[8px] border border-[var(--pv-border)] bg-[var(--pv-surface)] p-8 text-center space-y-4">
          <h1 className="text-[24px] font-semibold text-[var(--pv-text)]">Listing published</h1>
          <p className="text-[15px] text-[var(--pv-muted)]">
            Your listing is saved in this browser and now appears in search results.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Link
              to={`/property/${publishedId}`}
              className="inline-flex h-10 items-center rounded-[4px] bg-[var(--pv-accent)] px-5 text-[15px] font-medium text-[var(--pv-accent-text)]"
            >
              View listing
            </Link>
            <Link
              to="/properties"
              className="inline-flex h-10 items-center rounded-[4px] border border-[var(--pv-border)] px-5 text-[15px] font-medium text-[var(--pv-text)]"
            >
              Browse listings
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[760px] px-4 py-8">
      <div className="mb-6">
        <h1 className="font-serif-editorial text-[32px] font-medium text-[var(--pv-text)]">
          Post a property
        </h1>
        <p className="mt-1 text-[15px] text-[var(--pv-muted)]">
          Share your property details and photos to publish your listing on PropVerse.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="rounded-[8px] border border-[var(--pv-border)] bg-[var(--pv-surface)] p-5 sm:p-6 space-y-6"
      >
        {error && (
          <div
            role="alert"
            className="rounded-[4px] border border-[var(--pv-accent)] bg-[var(--pv-page)] px-4 py-3 text-[13px] font-medium text-[var(--pv-accent)]"
          >
            {error}
          </div>
        )}

        {/* 1. Type */}
        <section className="space-y-3">
          <h2 className="text-[18px] font-semibold text-[var(--pv-text)]">1. Property type</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[13px] font-medium text-[var(--pv-muted)]">
                Listing intent
              </label>
              <select
                value={listingType}
                onChange={(e) => setListingType(e.target.value as ListingType)}
                className="mt-1 h-11 w-full rounded-[4px] border border-[var(--pv-border)] bg-[var(--pv-surface)] px-3 text-[15px] text-[var(--pv-text)]"
              >
                <option value="Buy">Sell (Buy)</option>
                <option value="Rent">Rent</option>
                <option value="PG / Co-living">PG / Co-living</option>
                <option value="Commercial">Commercial</option>
                <option value="Plots / Land">Plots / Land</option>
              </select>
            </div>
            <div>
              <label className="block text-[13px] font-medium text-[var(--pv-muted)]">
                Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as PropertyCategory)}
                className="mt-1 h-11 w-full rounded-[4px] border border-[var(--pv-border)] bg-[var(--pv-surface)] px-3 text-[15px] text-[var(--pv-text)]"
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c === 'Plot / Land' ? 'Plot and Land' : c}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div>
            <label className="block text-[13px] font-medium text-[var(--pv-muted)]">Title</label>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. 3 BHK Apartment in Indiranagar"
              className="mt-1 h-11 w-full rounded-[4px] border border-[var(--pv-border)] bg-[var(--pv-surface)] px-3 text-[15px] text-[var(--pv-text)]"
            />
          </div>
        </section>

        {/* 2. Location */}
        <section className="space-y-3 border-t border-[var(--pv-border)] pt-5">
          <h2 className="text-[18px] font-semibold text-[var(--pv-text)]">2. Location</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[13px] font-medium text-[var(--pv-muted)]">State / UT</label>
              <select
                value={state}
                onChange={(e) => setState(e.target.value)}
                className="mt-1 h-11 w-full rounded-[4px] border border-[var(--pv-border)] bg-[var(--pv-surface)] px-3 text-[15px] text-[var(--pv-text)]"
              >
                {INDIAN_STATES_AND_UTS.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-[13px] font-medium text-[var(--pv-muted)]">City</label>
              <input
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="e.g. Bengaluru"
                className="mt-1 h-11 w-full rounded-[4px] border border-[var(--pv-border)] bg-[var(--pv-surface)] px-3 text-[15px] text-[var(--pv-text)]"
              />
            </div>
            <div>
              <label className="block text-[13px] font-medium text-[var(--pv-muted)]">Locality</label>
              <input
                value={locality}
                onChange={(e) => setLocality(e.target.value)}
                placeholder="e.g. Indiranagar"
                className="mt-1 h-11 w-full rounded-[4px] border border-[var(--pv-border)] bg-[var(--pv-surface)] px-3 text-[15px] text-[var(--pv-text)]"
              />
            </div>
            <div>
              <label className="block text-[13px] font-medium text-[var(--pv-muted)]">PIN code</label>
              <input
                value={pinCode}
                onChange={(e) => setPinCode(e.target.value)}
                maxLength={6}
                placeholder="560038"
                className="mt-1 h-11 w-full rounded-[4px] border border-[var(--pv-border)] bg-[var(--pv-surface)] px-3 text-[15px] text-[var(--pv-text)]"
              />
            </div>
          </div>
        </section>

        {/* 3. Size & Price */}
        <section className="space-y-3 border-t border-[var(--pv-border)] pt-5">
          <h2 className="text-[18px] font-semibold text-[var(--pv-text)]">3. Size and price</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {isResidential && (
              <div>
                <label className="block text-[13px] font-medium text-[var(--pv-muted)]">BHK</label>
                <select
                  value={bhk}
                  onChange={(e) => setBhk(e.target.value)}
                  className="mt-1 h-11 w-full rounded-[4px] border border-[var(--pv-border)] bg-[var(--pv-surface)] px-3 text-[15px] text-[var(--pv-text)]"
                >
                  <option value="1">1 BHK</option>
                  <option value="2">2 BHK</option>
                  <option value="3">3 BHK</option>
                  <option value="4">4 BHK</option>
                  <option value="5">5+ BHK</option>
                </select>
              </div>
            )}
            <div>
              <label className="block text-[13px] font-medium text-[var(--pv-muted)]">
                Area ({category === 'Plot / Land' ? 'sq yd' : 'sq ft'})
              </label>
              <input
                type="number"
                min={1}
                value={builtUpArea}
                onChange={(e) => setBuiltUpArea(e.target.value)}
                placeholder="1600"
                className="mt-1 h-11 w-full rounded-[4px] border border-[var(--pv-border)] bg-[var(--pv-surface)] px-3 text-[15px] text-[var(--pv-text)]"
              />
            </div>
            <div>
              <label className="block text-[13px] font-medium text-[var(--pv-muted)]">
                Expected price (₹)
              </label>
              <input
                type="number"
                min={1000}
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="15000000"
                className="mt-1 h-11 w-full rounded-[4px] border border-[var(--pv-border)] bg-[var(--pv-surface)] px-3 text-[15px] text-[var(--pv-text)]"
              />
              {Number(price) > 0 && (
                <p className="mt-1 text-[13px] text-[var(--pv-muted)]">
                  {formatIndianPrice(Number(price), listingType)}
                </p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {category !== 'Plot / Land' && (
              <div>
                <label className="block text-[13px] font-medium text-[var(--pv-muted)]">Furnishing</label>
                <select
                  value={furnishing}
                  onChange={(e) => setFurnishing(e.target.value as FurnishingStatus)}
                  className="mt-1 h-11 w-full rounded-[4px] border border-[var(--pv-border)] bg-[var(--pv-surface)] px-3 text-[15px] text-[var(--pv-text)]"
                >
                  <option value="Furnished">Furnished</option>
                  <option value="Semi-Furnished">Semi-Furnished</option>
                  <option value="Unfurnished">Unfurnished</option>
                </select>
              </div>
            )}
            <div>
              <label className="block text-[13px] font-medium text-[var(--pv-muted)]">
                Construction status
              </label>
              <select
                value={constructionStatus}
                onChange={(e) => setConstructionStatus(e.target.value as ConstructionStatus)}
                className="mt-1 h-11 w-full rounded-[4px] border border-[var(--pv-border)] bg-[var(--pv-surface)] px-3 text-[15px] text-[var(--pv-text)]"
              >
                <option value="Ready to Move">Ready to Move</option>
                <option value="Under Construction">Under Construction</option>
                <option value="New Launch">New Launch</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-[13px] font-medium text-[var(--pv-muted)]">
              Description (optional)
            </label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Brief overview of the property..."
              className="mt-1 w-full rounded-[4px] border border-[var(--pv-border)] bg-[var(--pv-surface)] p-3 text-[15px] text-[var(--pv-text)]"
            />
          </div>
        </section>

        {/* 4. Photos */}
        <section className="space-y-3 border-t border-[var(--pv-border)] pt-5">
          <h2 className="text-[18px] font-semibold text-[var(--pv-text)]">4. Photos</h2>
          <label className="flex flex-col items-center justify-center rounded-[8px] border border-dashed border-[var(--pv-border)] bg-[var(--pv-page)] p-6 text-center cursor-pointer hover:border-[var(--pv-text)]">
            <UploadCloud className="h-6 w-6 text-[var(--pv-muted)]" />
            <span className="mt-2 text-[15px] font-medium text-[var(--pv-text)]">
              Upload photos
            </span>
            <input
              type="file"
              accept="image/*"
              multiple
              onChange={handleImageUpload}
              className="hidden"
            />
          </label>
          <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
            {images.map((img, i) => (
              <div
                key={i}
                className="relative aspect-[4/3] overflow-hidden rounded-[4px] border border-[var(--pv-border)]"
              >
                <img src={img} alt={`Upload ${i + 1}`} className="h-full w-full object-cover" />
                <button
                  type="button"
                  onClick={() => setImages((prev) => prev.filter((_, idx) => idx !== i))}
                  aria-label="Remove photo"
                  className="absolute top-1.5 right-1.5 flex h-8 w-8 items-center justify-center rounded-[4px] bg-[var(--pv-surface)] border border-[var(--pv-border)] text-[var(--pv-text)] cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* 5. Contact */}
        <section className="space-y-3 border-t border-[var(--pv-border)] pt-5">
          <h2 className="text-[18px] font-semibold text-[var(--pv-text)]">5. Contact details</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-[13px] font-medium text-[var(--pv-muted)]">Posted by</label>
              <select
                value={postedBy}
                onChange={(e) => setPostedBy(e.target.value as PostedBy)}
                className="mt-1 h-11 w-full rounded-[4px] border border-[var(--pv-border)] bg-[var(--pv-surface)] px-3 text-[15px] text-[var(--pv-text)]"
              >
                <option value="Owner">Owner</option>
                <option value="Agent">Agent</option>
                <option value="Builder">Builder</option>
              </select>
            </div>
            <div>
              <label className="block text-[13px] font-medium text-[var(--pv-muted)]">Name</label>
              <input
                value={posterName}
                onChange={(e) => setPosterName(e.target.value)}
                placeholder="Full name"
                className="mt-1 h-11 w-full rounded-[4px] border border-[var(--pv-border)] bg-[var(--pv-surface)] px-3 text-[15px] text-[var(--pv-text)]"
              />
            </div>
            <div>
              <label className="block text-[13px] font-medium text-[var(--pv-muted)]">Phone</label>
              <input
                value={posterPhone}
                onChange={(e) => setPosterPhone(e.target.value)}
                placeholder="+91 98..."
                className="mt-1 h-11 w-full rounded-[4px] border border-[var(--pv-border)] bg-[var(--pv-surface)] px-3 text-[15px] text-[var(--pv-text)]"
              />
            </div>
          </div>
        </section>

        <div className="border-t border-[var(--pv-border)] pt-5 flex justify-end">
          <button
            type="submit"
            className="h-11 rounded-[4px] bg-[var(--pv-accent)] px-6 text-[15px] font-medium text-[var(--pv-accent-text)] hover:bg-[var(--pv-accent-hover)] cursor-pointer"
          >
            Publish listing
          </button>
        </div>
      </form>
    </div>
  );
}
