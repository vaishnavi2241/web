import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import {
  ChevronDown,
  Compass,
  Heart,
  Home,
  LayoutDashboard,
  LogOut,
  MapPin,
  Menu,
  Moon,
  PlusCircle,
  Sun,
  User,
  Waves,
  X,
} from 'lucide-react';
import { BRAND } from '@/config/brand';
import { useAuth } from '@/context/AuthContext';
import { useMarketplace } from '@/context/MarketplaceContext';
import { useTheme, type ThemeMode } from '@/context/ThemeContext';
import { cn } from '@/lib/utils';
import { gsap, MOTION_DURATION, prefersReducedMotion } from '@/lib/motion';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [exploreOpen, setExploreOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { user, isAuthenticated, logout } = useAuth();
  const { wishlistIds } = useMarketplace();
  const { theme, setTheme } = useTheme();
  const location = useLocation();
  const navigate = useNavigate();
  const exploreRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);
  const wishlistBadgeRef = useRef<HTMLSpanElement>(null);
  const prevWishlistCount = useRef(wishlistIds.length);

  useEffect(() => {
    if (wishlistIds.length !== prevWishlistCount.current) {
      prevWishlistCount.current = wishlistIds.length;
      if (wishlistBadgeRef.current && !prefersReducedMotion()) {
        gsap.fromTo(
          wishlistBadgeRef.current,
          { scale: 0.7 },
          { scale: 1, duration: MOTION_DURATION.feedback, ease: 'back.out(2.4)', clearProps: 'transform' }
        );
      }
    }
  }, [wishlistIds.length]);

  useEffect(() => {
    setMobileOpen(false);
    setExploreOpen(false);
    setProfileOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        setExploreOpen(false);
        setProfileOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (exploreRef.current && !exploreRef.current.contains(e.target as Node)) {
        setExploreOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
        setProfileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    cn(
      'nav-link-underline text-sm font-medium transition-colors hover:text-[#142B35]',
      isActive ? 'text-[#142B35] font-semibold' : 'text-[#263B43]/80'
    );

  return (
    <header
      style={{
        backgroundColor: scrolled ? 'var(--pv-nav-bg-scrolled)' : 'var(--pv-nav-bg)',
        borderColor: 'var(--pv-border)',
      }}
      className={cn(
        'sticky top-0 z-50 w-full pt-[env(safe-area-inset-top)] border-b backdrop-blur-md transition-[background-color,box-shadow,border-color] duration-[var(--motion-ui)] ease-[var(--motion-ease)]',
        scrolled && 'shadow-sm'
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link
          to="/"
          className="flex items-center gap-2.5 focus-visible:outline-2"
          aria-label={`${BRAND.name} Home`}
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#142B35] text-[#D7B98E] shadow-sm">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M3 10.5L12 3l9 7.5" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M5.5 9.5V20h13V9.5" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M10 20v-6h4v6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <div className="flex flex-col">
            <span className="font-display text-lg font-bold tracking-wider text-[#142B35] leading-none">
              {BRAND.name}
            </span>
            <span className="text-[10px] tracking-[0.18em] text-[#77968B] uppercase mt-0.5">
              India Realty
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-6" aria-label="Primary navigation">
          <NavLink to="/" end className={navLinkClass}>
            Home
          </NavLink>
          <Link
            to="/properties?type=Buy"
            className="nav-link-underline text-sm font-medium text-[#263B43]/80 hover:text-[#142B35] transition-colors"
          >
            Buy
          </Link>
          <Link
            to="/properties?type=Rent"
            className="nav-link-underline text-sm font-medium text-[#263B43]/80 hover:text-[#142B35] transition-colors"
          >
            Rent
          </Link>
          <Link
            to="/properties?type=PG+%2F+Co-living"
            className="nav-link-underline text-sm font-medium text-[#263B43]/80 hover:text-[#142B35] transition-colors"
          >
            PG / Co-living
          </Link>
          <Link
            to="/properties?type=Commercial"
            className="nav-link-underline text-sm font-medium text-[#263B43]/80 hover:text-[#142B35] transition-colors"
          >
            Commercial
          </Link>
          <NavLink to="/projects" className={navLinkClass}>
            Projects
          </NavLink>

          {/* Explore Dropdown */}
          <div className="relative" ref={exploreRef}>
            <button
              type="button"
              onClick={() => setExploreOpen((o) => !o)}
              aria-expanded={exploreOpen}
              aria-haspopup="true"
              className="flex items-center gap-1 text-sm font-medium text-[#263B43]/80 hover:text-[#142B35] cursor-pointer py-1"
            >
              Explore
              <ChevronDown
                className={cn('h-4 w-4 transition-transform', exploreOpen && 'rotate-180')}
              />
            </button>
            {exploreOpen && (
              <div className="absolute left-0 mt-2 w-60 rounded-2xl border border-[#142B35]/10 bg-white p-2 shadow-xl transition-opacity duration-200">
                <Link
                  to="/map"
                  className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-[#263B43] hover:bg-[#F7F6F2]"
                >
                  <MapPin className="h-4 w-4 text-[#77968B]" />
                  <div>
                    <p className="font-medium text-[#142B35]">Interactive India Map</p>
                    <p className="text-xs text-[#263B43]/60">Explore prices geographically</p>
                  </div>
                </Link>
                <Link
                  to="/properties?type=Plots+%2F+Land"
                  className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-[#263B43] hover:bg-[#F7F6F2]"
                >
                  <Compass className="h-4 w-4 text-[#77968B]" />
                  <div>
                    <p className="font-medium text-[#142B35]">Plots & Land</p>
                    <p className="text-xs text-[#263B43]/60">Residential & orchard parcels</p>
                  </div>
                </Link>
                <Link
                  to="/about"
                  className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-[#263B43] hover:bg-[#F7F6F2]"
                >
                  <Home className="h-4 w-4 text-[#77968B]" />
                  <div>
                    <p className="font-medium text-[#142B35]">About {BRAND.name}</p>
                    <p className="text-xs text-[#263B43]/60">Our editorial approach</p>
                  </div>
                </Link>
                <Link
                  to="/help"
                  className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-[#263B43] hover:bg-[#F7F6F2]"
                >
                  <LayoutDashboard className="h-4 w-4 text-[#77968B]" />
                  <div>
                    <p className="font-medium text-[#142B35]">Help & Support</p>
                    <p className="text-xs text-[#263B43]/60">Guides & FAQs</p>
                  </div>
                </Link>
              </div>
            )}
          </div>
        </nav>

        {/* Right Actions */}
        <div className="hidden lg:flex items-center gap-2.5">
          {/* Theme Switcher */}
          <div
            role="group"
            aria-label="Color theme"
            className="inline-flex items-center rounded-xl border border-[#142B35]/12 bg-[#F7F6F2] p-1"
          >
            {(
              [
                { key: 'daylight', label: 'Daylight', icon: Sun },
                { key: 'dusk', label: 'Dusk', icon: Moon },
                { key: 'coast', label: 'Coast', icon: Waves },
              ] as { key: ThemeMode; label: string; icon: typeof Sun }[]
            ).map((t) => {
              const Icon = t.icon;
              const active = theme === t.key;
              return (
                <button
                  key={t.key}
                  type="button"
                  onClick={() => setTheme(t.key)}
                  aria-label={`${t.label} theme`}
                  aria-pressed={active}
                  title={t.label}
                  className={cn(
                    'flex h-7 w-7 items-center justify-center rounded-lg transition-colors duration-[var(--motion-feedback)] cursor-pointer',
                    active
                      ? 'bg-[var(--pv-primary)] text-[var(--pv-primary-contrast)] shadow-xs'
                      : 'text-[var(--pv-text)] opacity-75 hover:opacity-100'
                  )}
                >
                  <Icon className="h-3.5 w-3.5" />
                </button>
              );
            })}
          </div>

          <Link
            to="/saved-properties"
            aria-label={`Saved properties (${wishlistIds.length})`}
            className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-[#142B35]/12 bg-white text-[#142B35] hover:border-[#D7B98E] transition-colors"
          >
            <Heart className="h-4 w-4" />
            {wishlistIds.length > 0 && (
              <span
                ref={wishlistBadgeRef}
                className="absolute -top-1 -right-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#142B35] px-1 text-[10px] font-semibold text-[#D7B98E]"
              >
                {wishlistIds.length}
              </span>
            )}
          </Link>

          <Link
            to="/post-property"
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#D7B98E] px-4 py-2.5 text-sm font-semibold text-[#142B35] shadow-sm hover:bg-[#c9a878] transition-colors"
          >
            <PlusCircle className="h-4 w-4" />
            Post Property
          </Link>

          {isAuthenticated && user ? (
            <div className="relative" ref={profileRef}>
              <button
                type="button"
                onClick={() => setProfileOpen((o) => !o)}
                aria-expanded={profileOpen}
                className="flex items-center gap-2 rounded-xl border border-[#142B35]/15 bg-white px-3 py-2 text-sm font-medium text-[#142B35] hover:bg-[#F7F6F2] cursor-pointer"
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#142B35] text-xs font-semibold text-[#D7B98E]">
                  {user.name.charAt(0).toUpperCase()}
                </span>
                <span className="max-w-[100px] truncate">{user.name.split(' ')[0]}</span>
                <ChevronDown className="h-3.5 w-3.5" />
              </button>
              {profileOpen && (
                <div className="absolute right-0 mt-2 w-56 rounded-2xl border border-[#142B35]/10 bg-white p-2 shadow-xl transition-opacity duration-200">
                  <div className="border-b border-[#142B35]/10 px-3 py-2 mb-1">
                    <p className="text-sm font-semibold text-[#142B35] truncate">{user.name}</p>
                    <p className="text-xs text-[#263B43]/60 truncate">{user.email}</p>
                  </div>
                  <Link
                    to="/dashboard"
                    className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm text-[#263B43] hover:bg-[#F7F6F2]"
                  >
                    <LayoutDashboard className="h-4 w-4 text-[#77968B]" />
                    Dashboard
                  </Link>
                  <Link
                    to="/my-listings"
                    className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm text-[#263B43] hover:bg-[#F7F6F2]"
                  >
                    <Home className="h-4 w-4 text-[#77968B]" />
                    My Listings
                  </Link>
                  <Link
                    to="/inquiries"
                    className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm text-[#263B43] hover:bg-[#F7F6F2]"
                  >
                    <User className="h-4 w-4 text-[#77968B]" />
                    Inquiries & Visits
                  </Link>
                  <button
                    type="button"
                    onClick={() => {
                      logout();
                      navigate('/');
                    }}
                    className="mt-1 flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-sm text-red-600 hover:bg-red-50 cursor-pointer"
                  >
                    <LogOut className="h-4 w-4" />
                    Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link
              to="/login"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#142B35] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#1e3d4b] transition-colors"
            >
              <User className="h-4 w-4" />
              Login
            </Link>
          )}
        </div>

        {/* Mobile Menu Button */}
        <div className="flex lg:hidden items-center gap-2">
          <Link
            to="/saved-properties"
            aria-label="Saved properties"
            className="relative flex h-11 w-11 items-center justify-center rounded-xl border border-[#142B35]/15 bg-white text-[#142B35]"
          >
            <Heart className="h-4 w-4" />
            {wishlistIds.length > 0 && (
              <span className="absolute -top-1 -right-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#142B35] px-1 text-[10px] text-[#D7B98E]">
                {wishlistIds.length}
              </span>
            )}
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#142B35]/15 bg-white text-[#142B35] cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer with Outside-Tap Backdrop */}
      {mobileOpen && (
        <>
          <div
            aria-hidden="true"
            onClick={() => setMobileOpen(false)}
            className="lg:hidden fixed inset-0 top-16 z-40 bg-black/35 backdrop-blur-[1px]"
          />
          <div className="lg:hidden relative z-50 max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-[#142B35]/10 bg-white px-4 pt-4 pb-[max(1.5rem,env(safe-area-inset-bottom))] shadow-xl">
            <div className="flex flex-col space-y-1">
              <Link to="/" onClick={() => setMobileOpen(false)} className="flex min-h-[44px] items-center rounded-xl px-3 text-sm font-medium text-[#142B35] hover:bg-[#F7F6F2]">
                Home
              </Link>
              <Link to="/properties?type=Buy" onClick={() => setMobileOpen(false)} className="flex min-h-[44px] items-center rounded-xl px-3 text-sm font-medium text-[#142B35] hover:bg-[#F7F6F2]">
                Buy Properties
              </Link>
              <Link to="/properties?type=Rent" onClick={() => setMobileOpen(false)} className="flex min-h-[44px] items-center rounded-xl px-3 text-sm font-medium text-[#142B35] hover:bg-[#F7F6F2]">
                Rent Properties
              </Link>
              <Link to="/properties?type=PG+%2F+Co-living" onClick={() => setMobileOpen(false)} className="flex min-h-[44px] items-center rounded-xl px-3 text-sm font-medium text-[#142B35] hover:bg-[#F7F6F2]">
                PG / Co-living
              </Link>
              <Link to="/properties?type=Commercial" onClick={() => setMobileOpen(false)} className="flex min-h-[44px] items-center rounded-xl px-3 text-sm font-medium text-[#142B35] hover:bg-[#F7F6F2]">
                Commercial
              </Link>
              <Link to="/projects" onClick={() => setMobileOpen(false)} className="flex min-h-[44px] items-center rounded-xl px-3 text-sm font-medium text-[#142B35] hover:bg-[#F7F6F2]">
                Projects
              </Link>
              <Link to="/map" onClick={() => setMobileOpen(false)} className="flex min-h-[44px] items-center rounded-xl px-3 text-sm font-medium text-[#142B35] hover:bg-[#F7F6F2]">
                Explore: Interactive India Map
              </Link>
              <Link to="/properties?type=Plots+%2F+Land" onClick={() => setMobileOpen(false)} className="flex min-h-[44px] items-center rounded-xl px-3 text-sm font-medium text-[#142B35] hover:bg-[#F7F6F2]">
                Explore: Plots &amp; Land
              </Link>
              <Link to="/about" onClick={() => setMobileOpen(false)} className="flex min-h-[44px] items-center rounded-xl px-3 text-sm font-medium text-[#142B35] hover:bg-[#F7F6F2]">
                Explore: About {BRAND.name}
              </Link>
              <Link to="/help" onClick={() => setMobileOpen(false)} className="flex min-h-[44px] items-center rounded-xl px-3 text-sm font-medium text-[#142B35] hover:bg-[#F7F6F2]">
                Explore: Help &amp; Support
              </Link>
            </div>
            <div className="mt-4 pt-4 border-t border-[#142B35]/10 flex flex-col gap-2.5">
              {/* Mobile Theme Switcher */}
              <div className="flex items-center justify-between rounded-xl bg-[#F7F6F2] px-3 py-2">
                <span className="text-xs font-semibold text-[#142B35]">Theme</span>
                <div className="flex gap-1">
                  {(['daylight', 'dusk', 'coast'] as ThemeMode[]).map((mode) => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => setTheme(mode)}
                      aria-pressed={theme === mode}
                      className={cn(
                        'min-h-[36px] rounded-lg px-3 py-1.5 text-xs font-medium capitalize cursor-pointer',
                        theme === mode
                          ? 'bg-[#142B35] text-[#D7B98E]'
                          : 'text-[#263B43] hover:bg-white'
                      )}
                    >
                      {mode}
                    </button>
                  ))}
                </div>
              </div>

              <Link
                to="/post-property"
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#D7B98E] py-3 text-sm font-semibold text-[#142B35]"
              >
                <PlusCircle className="h-4 w-4" />
                Post Property
              </Link>
              {isAuthenticated ? (
                <Link
                  to="/dashboard"
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#142B35] py-3 text-sm font-medium text-white"
                >
                  <LayoutDashboard className="h-4 w-4" />
                  My Dashboard
                </Link>
              ) : (
                <Link
                  to="/login"
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#142B35] py-3 text-sm font-medium text-white"
                >
                  <User className="h-4 w-4" />
                  Login / Register
                </Link>
              )}
            </div>
          </div>
        </>
      )}
    </header>
  );
}
