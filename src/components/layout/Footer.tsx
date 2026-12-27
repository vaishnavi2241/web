import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';
import { BRAND } from '@/config/brand';

export function Footer() {
  return (
    <footer className="bg-[#142B35] text-white/85 pt-16 pb-10 border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div>
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#D7B98E] text-[#142B35]">
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M3 10.5L12 3l9 7.5" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M5.5 9.5V20h13V9.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <span className="font-display text-xl font-bold tracking-wider text-white">
                {BRAND.name}
              </span>
            </div>
            <p className="mt-3 text-xs tracking-widest uppercase text-[#D7B98E]">
              {BRAND.tagline}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-white/70">
              {BRAND.shortDescription}
            </p>
            <div className="mt-5 space-y-2 text-xs text-white/70">
              <p className="flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 text-[#D7B98E]" />
                {BRAND.headquarters}
              </p>
              <p className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 text-[#D7B98E]" />
                {BRAND.email}
              </p>
              <p className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 text-[#D7B98E]" />
                {BRAND.phone}
              </p>
            </div>
          </div>

          {/* Explore */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[#D7B98E]">
              Explore India
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li><Link to="/properties?city=Mumbai" className="hover:text-white transition-colors">Properties in Mumbai</Link></li>
              <li><Link to="/properties?city=Bengaluru" className="hover:text-white transition-colors">Properties in Bengaluru</Link></li>
              <li><Link to="/properties?city=Delhi+NCR" className="hover:text-white transition-colors">Properties in Delhi NCR</Link></li>
              <li><Link to="/properties?city=Hyderabad" className="hover:text-white transition-colors">Properties in Hyderabad</Link></li>
              <li><Link to="/properties?city=Pune" className="hover:text-white transition-colors">Properties in Pune</Link></li>
              <li><Link to="/properties?city=Jaipur" className="hover:text-white transition-colors">Properties in Jaipur</Link></li>
              <li><Link to="/properties?city=Kochi" className="hover:text-white transition-colors">Properties in Kochi</Link></li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[#D7B98E]">
              Categories
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li><Link to="/properties?type=Buy" className="hover:text-white transition-colors">Buy Residential</Link></li>
              <li><Link to="/properties?type=Rent" className="hover:text-white transition-colors">Rent Homes</Link></li>
              <li><Link to="/properties?type=PG+%2F+Co-living" className="hover:text-white transition-colors">PG & Co-living</Link></li>
              <li><Link to="/properties?type=Commercial" className="hover:text-white transition-colors">Commercial & Offices</Link></li>
              <li><Link to="/properties?type=Plots+%2F+Land" className="hover:text-white transition-colors">Plots & Land</Link></li>
              <li><Link to="/projects" className="hover:text-white transition-colors">New Projects</Link></li>
              <li><Link to="/map" className="hover:text-white transition-colors">Interactive Map</Link></li>
            </ul>
          </div>

          {/* Platform */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[#D7B98E]">
              Platform
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li><Link to="/post-property" className="hover:text-white transition-colors">Post Property</Link></li>
              <li><Link to="/dashboard" className="hover:text-white transition-colors">User Dashboard</Link></li>
              <li><Link to="/saved-properties" className="hover:text-white transition-colors">Saved Shortlist</Link></li>
              <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
              <li><Link to="/help" className="hover:text-white transition-colors">Help & Support</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/60">
          <p>© {new Date().getFullYear()} {BRAND.name}. Frontend MVP Demonstration.</p>
          <p className="text-center sm:text-right">{BRAND.demoNotice}</p>
        </div>
      </div>
    </footer>
  );
}
