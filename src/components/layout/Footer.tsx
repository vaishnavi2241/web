import { Link } from 'react-router-dom';
import { BRAND } from '@/config/brand';

export function Footer() {
  return (
    <footer className="mt-16 border-t border-[var(--pv-border)] bg-[var(--pv-subtle)] text-[var(--pv-text)] overflow-hidden">
      {/* Main Multi-Column Footer */}
      <div className="mx-auto max-w-[1200px] px-4 pt-14 pb-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand Description Left */}
          <div className="md:col-span-5 space-y-4">
            <div>
              <p className="font-serif-editorial text-[28px] font-medium tracking-tight text-[var(--pv-text)]">
                {BRAND.name}
              </p>
              <p className="mt-1 text-[12px] uppercase tracking-[0.18em] text-[var(--pv-accent)]">
                India Realty
              </p>
            </div>
            <p className="max-w-sm text-[14px] leading-relaxed text-[var(--pv-muted)]">
              {BRAND.shortDescription}
            </p>
            <p className="text-[13px] text-[var(--pv-muted)]">
              {BRAND.email} · {BRAND.phone}
            </p>
          </div>

          {/* Navigation Columns */}
          <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
            <div className="space-y-3">
              <h3 className="font-serif-editorial text-[16px] font-medium text-[var(--pv-text)]">
                Explore
              </h3>
              <ul className="space-y-2 text-[14px] text-[var(--pv-muted)]">
                <li>
                  <Link to="/#buy" className="hover:text-[var(--pv-accent)] transition-colors">
                    Buy
                  </Link>
                </li>
                <li>
                  <Link to="/#rent" className="hover:text-[var(--pv-accent)] transition-colors">
                    Rent
                  </Link>
                </li>
                <li>
                  <Link to="/#pg" className="hover:text-[var(--pv-accent)] transition-colors">
                    PG &amp; Co-living
                  </Link>
                </li>
                <li>
                  <Link to="/#commercial" className="hover:text-[var(--pv-accent)] transition-colors">
                    Commercial
                  </Link>
                </li>
                <li>
                  <Link to="/#projects" className="hover:text-[var(--pv-accent)] transition-colors">
                    New Projects
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="font-serif-editorial text-[16px] font-medium text-[var(--pv-text)]">
                Services
              </h3>
              <ul className="space-y-2 text-[14px] text-[var(--pv-muted)]">
                <li>
                  <Link to="/properties" className="hover:text-[var(--pv-accent)] transition-colors">
                    All Listings
                  </Link>
                </li>
                <li>
                  <Link to="/post-property" className="hover:text-[var(--pv-accent)] transition-colors">
                    Post Property
                  </Link>
                </li>
                <li>
                  <Link to="/saved-properties" className="hover:text-[var(--pv-accent)] transition-colors">
                    Saved Homes
                  </Link>
                </li>
                <li>
                  <Link to="/projects" className="hover:text-[var(--pv-accent)] transition-colors">
                    Developments
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="font-serif-editorial text-[16px] font-medium text-[var(--pv-text)]">
                Company
              </h3>
              <ul className="space-y-2 text-[14px] text-[var(--pv-muted)]">
                <li>
                  <Link to="/about" className="hover:text-[var(--pv-accent)] transition-colors">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="hover:text-[var(--pv-accent)] transition-colors">
                    Contact
                  </Link>
                </li>
                <li>
                  <Link to="/help" className="hover:text-[var(--pv-accent)] transition-colors">
                    Help &amp; Support
                  </Link>
                </li>
                <li>
                  <Link to="/login" className="hover:text-[var(--pv-accent)] transition-colors">
                    Sign In
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Hairline Divider & Minimal Bottom Line */}
        <div className="mt-12 flex flex-col gap-3 border-t border-[var(--pv-border)] pt-6 text-[13px] text-[var(--pv-muted)] sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} {BRAND.name}. All rights reserved.</p>
          <p>{BRAND.headquarters}</p>
        </div>
      </div>

      {/* Modern Luxury Architectural Building Image Blended into Footer Bottom */}
      <div className="relative h-56 sm:h-72 lg:h-80 w-full overflow-hidden">
        <img
          src="/images/proj-del-01.webp"
          alt="Modern luxury residential architecture"
          loading="lazy"
          className="h-full w-full object-cover object-center opacity-85"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to bottom, var(--pv-subtle) 0%, transparent 45%, rgba(21,19,17,0.35) 100%)',
          }}
        />
      </div>
    </footer>
  );
}
