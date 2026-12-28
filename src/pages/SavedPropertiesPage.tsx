import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useMarketplace } from '@/context/MarketplaceContext';
import type { Property } from '@/types';
import { PropertyCard } from '@/components/property/PropertyCard';
import { PropertyDetailsModal } from '@/components/property/PropertyDetailsModal';

export function SavedPropertiesPage() {
  const { properties, wishlistIds } = useMarketplace();
  const [modalProperty, setModalProperty] = useState<Property | null>(null);
  const savedProperties = properties.filter((p) => wishlistIds.includes(p.id));

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-8 space-y-6">
      <div>
        <h1 className="text-[24px] font-semibold text-[var(--pv-text)]">
          Saved properties ({savedProperties.length})
        </h1>
        <p className="mt-1 text-[15px] text-[var(--pv-muted)]">
          Properties you saved in this browser.
        </p>
      </div>

      {savedProperties.length === 0 ? (
        <div className="rounded-[8px] border border-[var(--pv-border)] bg-[var(--pv-surface)] p-10 text-center">
          <p className="text-[15px] text-[var(--pv-muted)]">No saved properties yet.</p>
          <Link
            to="/properties"
            className="mt-4 inline-flex h-10 items-center rounded-[4px] bg-[var(--pv-accent)] px-5 text-[15px] font-medium text-[var(--pv-accent-text)]"
          >
            Browse properties
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {savedProperties.map((property) => (
            <PropertyCard key={property.id} property={property} onSelect={setModalProperty} />
          ))}
        </div>
      )}

      <PropertyDetailsModal property={modalProperty} onClose={() => setModalProperty(null)} />
    </div>
  );
}
