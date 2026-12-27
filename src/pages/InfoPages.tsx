import React, { useState } from 'react';
import { CheckCircle2, HelpCircle, Mail, MapPin, Phone } from 'lucide-react';
import { BRAND } from '@/config/brand';
import { CinematicReveal } from '@/components/common/CinematicReveal';

export function AboutPage() {
  return (
    <div className="relative overflow-hidden">
      <div className="relative mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8 space-y-10">
        <CinematicReveal mode="fade-up">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-[#77968B]">
              About {BRAND.name}
            </span>
            <h1 className="mt-2 font-display text-4xl font-semibold text-[#142B35]">
              {BRAND.tagline}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#263B43]/80">
              {BRAND.name} is an editorial, pan-India real estate technology platform designed to bring
              architectural clarity, geographic intelligence, and transparent discovery to homebuyers,
              renters, businesses, and landowners across all 28 Indian states and 8 union territories.
            </p>
          </div>
        </CinematicReveal>

        <CinematicReveal mode="stagger-children" className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {[
            {
              title: 'Pan-India Depth',
              desc: 'From Mumbai & Bengaluru to Mysuru, Jaipur, Kochi, Lucknow, Indore, and Chandigarh — discover neighbourhoods with PIN-code precision.',
            },
            {
              title: 'Editorial Aesthetics',
              desc: 'Clean layouts, verified-style specifications, floor plans, and lightweight 3D spatial previews replace cluttered classifieds.',
            },
            {
              title: 'Demo MVP Transparency',
              desc: 'All sample listings, prices, and contacts in this frontend MVP are clearly marked as demonstration data.',
            },
          ].map((card) => (
            <div key={card.title} className="rounded-2xl border border-[#142B35]/10 bg-white p-6 shadow-sm">
              <h2 className="font-display text-xl font-semibold text-[#142B35]">{card.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-[#263B43]/75">{card.desc}</p>
            </div>
          ))}
        </CinematicReveal>
      </div>
    </div>
  );
}

export function ContactPage() {
  const [sent, setSent] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.includes('@') || !message.trim()) return;
    setSent(true);
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
        <div className="md:col-span-5 space-y-4">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#77968B]">
            Get in Touch
          </span>
          <h1 className="font-display text-4xl font-semibold text-[#142B35]">Contact {BRAND.name}</h1>
          <p className="text-sm text-[#263B43]/80">
            Have questions about listing a property, partner integrations, or platform feedback?
          </p>
          <div className="space-y-3 pt-4 text-sm text-[#142B35]">
            <p className="flex items-center gap-2.5">
              <MapPin className="h-4 w-4 text-[#77968B]" /> {BRAND.headquarters}
            </p>
            <p className="flex items-center gap-2.5">
              <Mail className="h-4 w-4 text-[#77968B]" /> {BRAND.email}
            </p>
            <p className="flex items-center gap-2.5">
              <Phone className="h-4 w-4 text-[#77968B]" /> {BRAND.phone}
            </p>
          </div>
        </div>

        <div className="md:col-span-7 rounded-3xl border border-[#142B35]/10 bg-white p-6 sm:p-8 shadow-sm">
          {sent ? (
            <div className="py-10 text-center">
              <CheckCircle2 className="mx-auto h-12 w-12 text-[#77968B]" />
              <h2 className="mt-3 font-display text-2xl font-semibold text-[#142B35]">
                Message Received (Demo)
              </h2>
              <p className="mt-1 text-sm text-[#263B43]/75">
                Thank you for reaching out. This is a frontend MVP demonstration.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-xs font-semibold text-[#142B35]">Your Name</label>
                <input
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="mt-1 h-11 w-full rounded-xl border border-[#142B35]/15 px-3.5 text-sm"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-[#142B35]">Email Address</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="mt-1 h-11 w-full rounded-xl border border-[#142B35]/15 px-3.5 text-sm"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-[#142B35]">Message</label>
                <textarea
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-[#142B35]/15 p-3.5 text-sm"
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-xl bg-[#142B35] py-3 text-sm font-semibold text-white hover:bg-[#1e3d4b] cursor-pointer"
              >
                Send Message
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

export function HelpPage() {
  const faqs = [
    {
      q: 'Are the property listings on PROPVERSE live?',
      a: 'No. This is a frontend MVP demonstration. All sample listings, prices, RERA IDs, and owner contacts are clearly marked as sample/demo data.',
    },
    {
      q: 'Can I post a property and see it in the marketplace?',
      a: 'Yes! Use the 8-step Post Property wizard. Your submitted listing is persisted in your browser’s localStorage and immediately appears in search results and My Listings.',
    },
    {
      q: 'Which Indian locations are supported?',
      a: 'All 28 states and 8 union territories are supported, including metros, Tier-1/2/3 cities, localities, and 6-digit PIN code search.',
    },
    {
      q: 'How does the 3D Architectural Viewer work?',
      a: 'Built with React Three Fiber and Three.js, it renders lightweight architectural massing directly in WebGL, pauses when off-screen, and respects reduced-motion preferences.',
    },
  ];

  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#77968B]">
        <HelpCircle className="h-4 w-4" /> Help &amp; Support
      </div>
      <h1 className="mt-2 font-display text-4xl font-semibold text-[#142B35]">
        Frequently Asked Questions
      </h1>

      <div className="mt-8 space-y-4">
        {faqs.map((item) => (
          <div
            key={item.q}
            className="rounded-2xl border border-[#142B35]/10 bg-white p-6 shadow-sm"
          >
            <h2 className="font-display text-lg font-semibold text-[#142B35]">{item.q}</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#263B43]/80">{item.a}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
