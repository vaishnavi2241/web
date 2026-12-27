import React, { createContext, useContext, useEffect, useState } from 'react';
import { SAMPLE_PROPERTIES } from '@/data/properties';
import type { Inquiry, Property, SiteVisit } from '@/types';

interface MarketplaceContextValue {
  properties: Property[];
  userListings: Property[];
  wishlistIds: string[];
  recentlyViewedIds: string[];
  inquiries: Inquiry[];
  siteVisits: SiteVisit[];
  toggleWishlist: (propertyId: string) => void;
  isWishlisted: (propertyId: string) => boolean;
  addRecentlyViewed: (propertyId: string) => void;
  addProperty: (property: Property) => void;
  deleteUserProperty: (propertyId: string) => void;
  addInquiry: (inquiry: Omit<Inquiry, 'id' | 'createdAt'>) => Inquiry;
  addSiteVisit: (visit: Omit<SiteVisit, 'id' | 'createdAt' | 'status'>) => SiteVisit;
}

const KEYS = {
  USER_LISTINGS: 'propverse_user_listings',
  WISHLIST: 'propverse_wishlist',
  RECENT: 'propverse_recently_viewed',
  INQUIRIES: 'propverse_inquiries',
  VISITS: 'propverse_site_visits',
};

function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function safeSetStorage(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore storage errors when localStorage is unavailable or full
  }
}

const MarketplaceContext = createContext<MarketplaceContextValue | undefined>(undefined);

export function MarketplaceProvider({ children }: { children: React.ReactNode }) {
  const [userListings, setUserListings] = useState<Property[]>(() =>
    loadFromStorage<Property[]>(KEYS.USER_LISTINGS, [])
  );
  const [wishlistIds, setWishlistIds] = useState<string[]>(() =>
    loadFromStorage<string[]>(KEYS.WISHLIST, ['prop-mum-01', 'prop-blr-01'])
  );
  const [recentlyViewedIds, setRecentlyViewedIds] = useState<string[]>(() =>
    loadFromStorage<string[]>(KEYS.RECENT, ['prop-blr-01', 'prop-del-01'])
  );
  const [inquiries, setInquiries] = useState<Inquiry[]>(() =>
    loadFromStorage<Inquiry[]>(KEYS.INQUIRIES, [])
  );
  const [siteVisits, setSiteVisits] = useState<SiteVisit[]>(() =>
    loadFromStorage<SiteVisit[]>(KEYS.VISITS, [])
  );

  useEffect(() => {
    safeSetStorage(KEYS.USER_LISTINGS, userListings);
  }, [userListings]);

  useEffect(() => {
    safeSetStorage(KEYS.WISHLIST, wishlistIds);
  }, [wishlistIds]);

  useEffect(() => {
    safeSetStorage(KEYS.RECENT, recentlyViewedIds);
  }, [recentlyViewedIds]);

  useEffect(() => {
    safeSetStorage(KEYS.INQUIRIES, inquiries);
  }, [inquiries]);

  useEffect(() => {
    safeSetStorage(KEYS.VISITS, siteVisits);
  }, [siteVisits]);

  const properties = [...userListings, ...SAMPLE_PROPERTIES];

  const toggleWishlist = (propertyId: string) => {
    setWishlistIds((prev) =>
      prev.includes(propertyId) ? prev.filter((id) => id !== propertyId) : [propertyId, ...prev]
    );
  };

  const isWishlisted = (propertyId: string) => wishlistIds.includes(propertyId);

  const addRecentlyViewed = (propertyId: string) => {
    setRecentlyViewedIds((prev) => [propertyId, ...prev.filter((id) => id !== propertyId)].slice(0, 10));
  };

  const addProperty = (property: Property) => {
    setUserListings((prev) => [property, ...prev]);
  };

  const deleteUserProperty = (propertyId: string) => {
    setUserListings((prev) => prev.filter((p) => p.id !== propertyId));
  };

  const addInquiry = (inquiry: Omit<Inquiry, 'id' | 'createdAt'>) => {
    const newInquiry: Inquiry = {
      ...inquiry,
      id: `inq-${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
    setInquiries((prev) => [newInquiry, ...prev]);
    return newInquiry;
  };

  const addSiteVisit = (visit: Omit<SiteVisit, 'id' | 'createdAt' | 'status'>) => {
    const newVisit: SiteVisit = {
      ...visit,
      id: `visit-${Date.now()}`,
      status: 'Scheduled (Demo)',
      createdAt: new Date().toISOString(),
    };
    setSiteVisits((prev) => [newVisit, ...prev]);
    return newVisit;
  };

  return (
    <MarketplaceContext.Provider
      value={{
        properties,
        userListings,
        wishlistIds,
        recentlyViewedIds,
        inquiries,
        siteVisits,
        toggleWishlist,
        isWishlisted,
        addRecentlyViewed,
        addProperty,
        deleteUserProperty,
        addInquiry,
        addSiteVisit,
      }}
    >
      {children}
    </MarketplaceContext.Provider>
  );
}

export function useMarketplace() {
  const ctx = useContext(MarketplaceContext);
  if (!ctx) throw new Error('useMarketplace must be used within MarketplaceProvider');
  return ctx;
}
