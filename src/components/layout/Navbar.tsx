import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Heart, Menu, Moon, Sun, X } from 'lucide-react';
import { BRAND } from '@/config/brand';
import { useAuth } from '@/context/AuthContext';
import { useMarketplace } from '@/context/MarketplaceContext';
import { useTheme } from '@/context/ThemeContext';
import { cn } from '@/lib/utils';

export function PropVerseLogo() {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
      className="h-8 w-8 shrink-0"
    >
      <rect width="36" height="36" rx="6" fill="var(--pv-accent)" />
      <path
        d="M9 26V14.5L18 8l9 6.5V26"
        stroke="var(--pv-accent-text)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M14.5 26v-7.5h7V26"
        stroke="var(--pv-accent-text)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const SECTION_LINKS = [
  { id: 'buy', label: 'Buy' },
  { id: 'rent', label: 'Rent' },
  { id: 'pg', label: 'PG' },
  { id: 'commercial', label: 'Commercial' },
  { id: 'projects', label: 'Projects' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');
  const { user, isAuthenticated, logout } = useAuth();
  const { wishlistIds } = useMarketplace();
  const { theme, cycleTheme } = useTheme();
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleSectionClick = (sectionId: string) => {
    setMobileOpen(false);
    setActiveSection(sectionId);
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 120);
      return;
    }
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[var(--pv-border)] bg-[var(--pv-surface)]/95 backdrop-blur-md pt-[env(safe-area-inset-top)]">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-4">
        {/* Left: Architectural Logo + Section Links */}
        <div className="flex items-center gap-6">
          <Link
            to="/"
            onClick={() => {
              setActiveSection('');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="inline-flex h-10 items-center gap-2.5 text-[18px] font-semibold text-[var(--pv-text)]"
          >
            <PropVerseLogo />
            <span className="font-serif-editorial tracking-tight">{BRAND.name}</span>
          </Link>

          <nav className="hidden lg:flex items-center gap-1" aria-label="Section navigation">
            {SECTION_LINKS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSectionClick(item.id)}
                className={cn(
                  'inline-flex h-10 items-center px-3 text-[15px] font-medium transition-colors cursor-pointer rounded-[4px]',
                  activeSection === item.id && location.pathname === '/'
                    ? 'text-[var(--pv-accent)]'
                    : 'text-[var(--pv-text)] hover:text-[var(--pv-accent)]'
                )}
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Right: Theme toggle, Saved, Post Property, Login */}
        <div className="hidden lg:flex items-center gap-2.5">
          <button
            type="button"
            onClick={cycleTheme}
            aria-label={`Theme: ${theme}. Click to switch`}
            title={`Theme: ${theme}`}
            className="inline-flex h-10 items-center gap-1.5 rounded-[4px] border border-[var(--pv-border)] bg-[var(--pv-surface)] px-3 text-[13px] font-medium capitalize text-[var(--pv-text)] hover:border-[var(--pv-text)] cursor-pointer"
          >
            {theme === 'light' ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
            <span className="hidden xl:inline">{theme}</span>
          </button>

          <Link
            to="/saved-properties"
            aria-label={`Saved properties (${wishlistIds.length})`}
            className="inline-flex h-10 items-center gap-1.5 rounded-[4px] border border-[var(--pv-border)] bg-[var(--pv-surface)] px-3 text-[13px] font-medium text-[var(--pv-text)] hover:border-[var(--pv-text)]"
          >
            <Heart
              className={cn(
                'h-4 w-4',
                wishlistIds.length > 0 && 'fill-[var(--pv-accent)] text-[var(--pv-accent)]'
              )}
            />
            <span>{wishlistIds.length}</span>
          </Link>

          <Link
            to="/post-property"
            className="inline-flex h-10 items-center rounded-[4px] border border-[var(--pv-border)] bg-[var(--pv-surface)] px-4 text-[15px] font-medium text-[var(--pv-text)] hover:border-[var(--pv-text)]"
          >
            Post Property
          </Link>

          {isAuthenticated && user ? (
            <button
              type="button"
              onClick={() => {
                logout();
                navigate('/');
              }}
              className="inline-flex h-10 items-center px-2 text-[15px] font-medium text-[var(--pv-accent)] hover:underline cursor-pointer"
            >
              Logout ({user.name.split(' ')[0]})
            </button>
          ) : (
            <Link
              to="/login"
              className="inline-flex h-10 items-center px-2 text-[15px] font-medium text-[var(--pv-accent)] hover:underline"
            >
              Login
            </Link>
          )}
        </div>

        {/* Mobile Actions */}
        <div className="flex lg:hidden items-center gap-2">
          <button
            type="button"
            onClick={cycleTheme}
            aria-label={`Theme: ${theme}. Tap to switch`}
            className="inline-flex h-11 w-11 items-center justify-center rounded-[4px] border border-[var(--pv-border)] bg-[var(--pv-surface)] text-[var(--pv-text)] cursor-pointer"
          >
            {theme === 'light' ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </button>

          <Link
            to="/saved-properties"
            aria-label={`Saved properties (${wishlistIds.length})`}
            className="inline-flex h-11 items-center gap-1 rounded-[4px] border border-[var(--pv-border)] bg-[var(--pv-surface)] px-3 text-[13px] font-medium text-[var(--pv-text)]"
          >
            <Heart
              className={cn(
                'h-4 w-4',
                wishlistIds.length > 0 && 'fill-[var(--pv-accent)] text-[var(--pv-accent)]'
              )}
            />
            <span>{wishlistIds.length}</span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-11 w-11 items-center justify-center rounded-[4px] border border-[var(--pv-border)] bg-[var(--pv-surface)] text-[var(--pv-text)] cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <>
          <div
            aria-hidden="true"
            onClick={() => setMobileOpen(false)}
            className="lg:hidden fixed inset-0 top-16 z-40 bg-black/40"
          />
          <div className="lg:hidden relative z-50 max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-[var(--pv-border)] bg-[var(--pv-surface)] px-4 pt-3 pb-[max(1rem,env(safe-area-inset-bottom))] shadow-lg">
            <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
              {SECTION_LINKS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSectionClick(item.id)}
                  className="flex min-h-[44px] items-center px-2 text-left text-[15px] font-medium text-[var(--pv-text)] cursor-pointer"
                >
                  {item.label}
                </button>
              ))}
              <Link
                to="/saved-properties"
                className="flex min-h-[44px] items-center px-2 text-[15px] font-medium text-[var(--pv-text)]"
              >
                Saved ({wishlistIds.length})
              </Link>
            </nav>

            <div className="mt-3 flex flex-col gap-2 border-t border-[var(--pv-border)] pt-3">
              <Link
                to="/post-property"
                className="flex min-h-[44px] items-center justify-center rounded-[4px] border border-[var(--pv-border)] bg-[var(--pv-surface)] text-[15px] font-medium text-[var(--pv-text)]"
              >
                Post Property
              </Link>
              {isAuthenticated && user ? (
                <button
                  type="button"
                  onClick={() => {
                    logout();
                    navigate('/');
                  }}
                  className="flex min-h-[44px] items-center justify-center rounded-[4px] bg-[var(--pv-accent)] text-[15px] font-medium text-[var(--pv-accent-text)] cursor-pointer"
                >
                  Logout ({user.name.split(' ')[0]})
                </button>
              ) : (
                <Link
                  to="/login"
                  className="flex min-h-[44px] items-center justify-center rounded-[4px] bg-[var(--pv-accent)] text-[15px] font-medium text-[var(--pv-accent-text)]"
                >
                  Login
                </Link>
              )}
            </div>
          </div>
        </>
      )}
    </header>
  );
}
