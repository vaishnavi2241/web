import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Building2,
  Calendar,
  Clock,
  Heart,
  LogOut,
  MessageSquare,
  PlusCircle,
  Trash2,
  User,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useMarketplace } from '@/context/MarketplaceContext';
import { PropertyCard } from '@/components/property/PropertyCard';
import { cn } from '@/lib/utils';

type DashboardTab = 'profile' | 'saved' | 'recent' | 'listings' | 'inquiries' | 'visits';

export function DashboardPage({ initialTab = 'profile' }: { initialTab?: DashboardTab }) {
  const { user, isAuthenticated, login, logout, updateProfile } = useAuth();
  const {
    properties,
    userListings,
    wishlistIds,
    recentlyViewedIds,
    inquiries,
    siteVisits,
    deleteUserProperty,
  } = useMarketplace();

  const [tab, setTab] = useState<DashboardTab>(initialTab);
  const [editMode, setEditMode] = useState(false);
  const [nameInput, setNameInput] = useState(user?.name || '');
  const [phoneInput, setPhoneInput] = useState(user?.phone || '');
  const [cityInput, setCityInput] = useState(user?.city || '');
  const navigate = useNavigate();

  useEffect(() => {
    setTab(initialTab);
  }, [initialTab]);

  useEffect(() => {
    if (user) {
      setNameInput(user.name);
      setPhoneInput(user.phone);
      setCityInput(user.city);
    }
  }, [user]);

  const savedProperties = properties.filter((p) => wishlistIds.includes(p.id));
  const recentProperties = recentlyViewedIds
    .map((id) => properties.find((p) => p.id === id))
    .filter(Boolean) as typeof properties;

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({ name: nameInput, phone: phoneInput, city: cityInput });
    setEditMode(false);
  };

  const navItems: { key: DashboardTab; label: string; icon: React.ElementType; count?: number }[] = [
    { key: 'profile', label: 'Profile Overview', icon: User },
    { key: 'saved', label: 'Saved Properties', icon: Heart, count: savedProperties.length },
    { key: 'recent', label: 'Recently Viewed', icon: Clock, count: recentProperties.length },
    { key: 'listings', label: 'My Listings', icon: Building2, count: userListings.length },
    { key: 'inquiries', label: 'Inquiries Sent', icon: MessageSquare, count: inquiries.length },
    { key: 'visits', label: 'Scheduled Visits', icon: Calendar, count: siteVisits.length },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#142B35]/10 pb-6">
        <div>
          <span className="text-xs font-semibold uppercase tracking-widest text-[#77968B]">
            Personal Workspace (Local Storage MVP)
          </span>
          <h1 className="mt-1 font-display text-3xl font-semibold text-[#142B35]">
            {isAuthenticated && user ? `Welcome, ${user.name}` : 'Your Activity & Shortlist'}
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <Link
            to="/post-property"
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#D7B98E] px-4 py-2.5 text-xs font-semibold text-[#142B35]"
          >
            <PlusCircle className="h-4 w-4" /> Post Property
          </Link>
          {isAuthenticated ? (
            <button
              type="button"
              onClick={() => {
                logout();
                navigate('/');
              }}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#142B35]/15 bg-white px-4 py-2.5 text-xs font-semibold text-red-600 hover:bg-red-50 cursor-pointer"
            >
              <LogOut className="h-4 w-4" /> Logout
            </button>
          ) : (
            <button
              type="button"
              onClick={() => login('aarav.sharma@propverse.example', 'Aarav Sharma')}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#142B35] px-4 py-2.5 text-xs font-semibold text-white cursor-pointer"
            >
              Quick Demo Sign-In
            </button>
          )}
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Sidebar Navigation */}
        <aside className="lg:col-span-3">
          <nav className="space-y-1.5 rounded-2xl border border-[#142B35]/10 bg-white p-3 shadow-sm">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setTab(item.key)}
                  className={cn(
                    'flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-xs font-semibold transition-colors cursor-pointer',
                    tab === item.key
                      ? 'bg-[#142B35] text-white'
                      : 'text-[#263B43] hover:bg-[#F7F6F2]'
                  )}
                >
                  <span className="flex items-center gap-2.5">
                    <Icon className="h-4 w-4" />
                    {item.label}
                  </span>
                  {item.count !== undefined && (
                    <span
                      className={cn(
                        'rounded-full px-2 py-0.5 text-[10px]',
                        tab === item.key
                          ? 'bg-[#D7B98E] text-[#142B35]'
                          : 'bg-[#F7F6F2] text-[#142B35]'
                      )}
                    >
                      {item.count}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Main Panel */}
        <div className="lg:col-span-9">
          {tab === 'profile' && (
            <div className="rounded-2xl border border-[#142B35]/10 bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-display text-2xl font-semibold text-[#142B35]">
                  Profile Information
                </h2>
                {isAuthenticated && (
                  <button
                    type="button"
                    onClick={() => setEditMode((e) => !e)}
                    className="rounded-xl border border-[#142B35]/20 px-3.5 py-1.5 text-xs font-semibold text-[#142B35] cursor-pointer"
                  >
                    {editMode ? 'Cancel' : 'Edit Profile'}
                  </button>
                )}
              </div>

              {!isAuthenticated || !user ? (
                <div className="rounded-2xl bg-[#F7F6F2] p-6 text-center">
                  <p className="text-sm text-[#263B43]">
                    You are currently browsing as a guest. Sign in with Demo Auth to manage your profile.
                  </p>
                  <div className="mt-4 flex justify-center gap-3">
                    <Link
                      to="/login"
                      className="rounded-xl bg-[#142B35] px-5 py-2.5 text-xs font-semibold text-white"
                    >
                      Go to Login
                    </Link>
                    <button
                      type="button"
                      onClick={() => login('aarav.sharma@propverse.example', 'Aarav Sharma')}
                      className="rounded-xl border border-[#142B35]/20 bg-white px-5 py-2.5 text-xs font-semibold text-[#142B35] cursor-pointer"
                    >
                      Instant Demo Login
                    </button>
                  </div>
                </div>
              ) : editMode ? (
                <form onSubmit={handleSaveProfile} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-[#142B35]">Full Name</label>
                    <input
                      value={nameInput}
                      onChange={(e) => setNameInput(e.target.value)}
                      className="mt-1 h-10 w-full rounded-xl border border-[#142B35]/15 px-3 text-sm"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-[#142B35]">Phone</label>
                    <input
                      value={phoneInput}
                      onChange={(e) => setPhoneInput(e.target.value)}
                      className="mt-1 h-10 w-full rounded-xl border border-[#142B35]/15 px-3 text-sm"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-[#142B35]">City</label>
                    <input
                      value={cityInput}
                      onChange={(e) => setCityInput(e.target.value)}
                      className="mt-1 h-10 w-full rounded-xl border border-[#142B35]/15 px-3 text-sm"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <button
                      type="submit"
                      className="rounded-xl bg-[#142B35] px-5 py-2.5 text-xs font-semibold text-white cursor-pointer"
                    >
                      Save Changes
                    </button>
                  </div>
                </form>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  <div className="rounded-xl bg-[#F7F6F2] p-4">
                    <p className="text-xs text-[#263B43]/60">Name</p>
                    <p className="font-semibold text-[#142B35]">{user.name}</p>
                  </div>
                  <div className="rounded-xl bg-[#F7F6F2] p-4">
                    <p className="text-xs text-[#263B43]/60">Email</p>
                    <p className="font-semibold text-[#142B35]">{user.email}</p>
                  </div>
                  <div className="rounded-xl bg-[#F7F6F2] p-4">
                    <p className="text-xs text-[#263B43]/60">Phone</p>
                    <p className="font-semibold text-[#142B35]">{user.phone}</p>
                  </div>
                  <div className="rounded-xl bg-[#F7F6F2] p-4">
                    <p className="text-xs text-[#263B43]/60">City &amp; Role</p>
                    <p className="font-semibold text-[#142B35]">
                      {user.city} &bull; {user.role}
                    </p>
                  </div>
                </div>
              )}
            </div>
          )}

          {tab === 'saved' && (
            <div>
              <h2 className="font-display text-2xl font-semibold text-[#142B35] mb-4">
                Saved Shortlist ({savedProperties.length})
              </h2>
              {savedProperties.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-[#142B35]/20 bg-white p-10 text-center">
                  <p className="text-sm text-[#263B43]/75">No saved properties yet.</p>
                  <Link
                    to="/properties"
                    className="mt-4 inline-block rounded-xl bg-[#142B35] px-5 py-2.5 text-xs font-semibold text-white"
                  >
                    Explore Properties
                  </Link>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  {savedProperties.map((p) => (
                    <PropertyCard key={p.id} property={p} />
                  ))}
                </div>
              )}
            </div>
          )}

          {tab === 'recent' && (
            <div>
              <h2 className="font-display text-2xl font-semibold text-[#142B35] mb-4">
                Recently Viewed ({recentProperties.length})
              </h2>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                {recentProperties.map((p) => (
                  <PropertyCard key={p.id} property={p} />
                ))}
              </div>
            </div>
          )}

          {tab === 'listings' && (
            <div>
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-display text-2xl font-semibold text-[#142B35]">
                  My Posted Listings ({userListings.length})
                </h2>
                <Link
                  to="/post-property"
                  className="rounded-xl bg-[#142B35] px-4 py-2 text-xs font-semibold text-white"
                >
                  + New Listing
                </Link>
              </div>

              {userListings.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-[#142B35]/20 bg-white p-10 text-center">
                  <p className="text-sm text-[#263B43]/75">
                    You haven&apos;t posted any properties yet.
                  </p>
                  <Link
                    to="/post-property"
                    className="mt-4 inline-block rounded-xl bg-[#D7B98E] px-5 py-2.5 text-xs font-semibold text-[#142B35]"
                  >
                    Post Your First Property
                  </Link>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  {userListings.map((p) => (
                    <div key={p.id} className="relative">
                      <PropertyCard property={p} />
                      <button
                        type="button"
                        onClick={() => deleteUserProperty(p.id)}
                        className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-red-600 hover:underline cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" /> Remove Listing
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {tab === 'inquiries' && (
            <div className="rounded-2xl border border-[#142B35]/10 bg-white p-6 shadow-sm">
              <h2 className="font-display text-2xl font-semibold text-[#142B35] mb-4">
                Inquiries Sent ({inquiries.length})
              </h2>
              {inquiries.length === 0 ? (
                <p className="text-sm text-[#263B43]/75">
                  No inquiries sent yet. Open any property detail page to send an inquiry.
                </p>
              ) : (
                <div className="space-y-3">
                  {inquiries.map((inq) => (
                    <div
                      key={inq.id}
                      className="rounded-xl border border-[#142B35]/10 bg-[#F7F6F2] p-4"
                    >
                      <div className="flex items-center justify-between">
                        <Link
                          to={`/property/${inq.propertyId}`}
                          className="font-semibold text-sm text-[#142B35] hover:underline"
                        >
                          {inq.propertyTitle} ({inq.propertyCity})
                        </Link>
                        <span className="text-[11px] text-[#77968B]">
                          {new Date(inq.createdAt).toLocaleDateString('en-IN')}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-[#263B43]/80">{inq.message}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {tab === 'visits' && (
            <div className="rounded-2xl border border-[#142B35]/10 bg-white p-6 shadow-sm">
              <h2 className="font-display text-2xl font-semibold text-[#142B35] mb-4">
                Scheduled Site Visits ({siteVisits.length})
              </h2>
              {siteVisits.length === 0 ? (
                <p className="text-sm text-[#263B43]/75">
                  No site visits scheduled yet. Schedule one from any property detail page.
                </p>
              ) : (
                <div className="space-y-3">
                  {siteVisits.map((v) => (
                    <div
                      key={v.id}
                      className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 rounded-xl border border-[#142B35]/10 bg-[#F7F6F2] p-4"
                    >
                      <div>
                        <Link
                          to={`/property/${v.propertyId}`}
                          className="font-semibold text-sm text-[#142B35] hover:underline"
                        >
                          {v.propertyTitle} ({v.propertyCity})
                        </Link>
                        <p className="text-xs text-[#263B43]/75 mt-0.5">
                          {v.date} &bull; {v.timeSlot} &bull; {v.mode}
                        </p>
                      </div>
                      <span className="rounded-full bg-[#D7B98E]/40 px-3 py-1 text-[11px] font-semibold text-[#142B35] self-start">
                        {v.status}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
