import React, { useState } from 'react';
import { BRAND } from '@/config/brand';

export function AboutPage() {
  return (
    <div className="mx-auto max-w-[900px] px-4 py-10 space-y-8">
      <div>
        <h1 className="font-serif-editorial text-[32px] font-medium text-[var(--pv-text)]">
          About {BRAND.name}
        </h1>
        <p className="mt-3 text-[15px] leading-relaxed text-[var(--pv-muted)]">
          {BRAND.name} is an India-wide real estate marketplace bringing together distinguished
          residential homes, commercial spaces, and land parcels across major metros and emerging
          cities.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {[
          {
            title: 'Pan-India coverage',
            desc: 'Browse curated listings across metros, Tier-1, and Tier-2 cities with clear locality details.',
          },
          {
            title: 'Clear property facts',
            desc: 'Review carpet area, built-up area, RERA references, and nearby landmarks without clutter.',
          },
          {
            title: 'Private advisory',
            desc: 'Schedule private site visits and connect directly with owners, developers, and advisors.',
          },
        ].map((card) => (
          <div
            key={card.title}
            className="rounded-[8px] border border-[var(--pv-border)] bg-[var(--pv-surface)] p-5"
          >
            <h2 className="text-[18px] font-semibold text-[var(--pv-text)]">{card.title}</h2>
            <p className="mt-2 text-[15px] leading-relaxed text-[var(--pv-muted)]">{card.desc}</p>
          </div>
        ))}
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
    <div className="mx-auto max-w-[900px] px-4 py-10">
      <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
        <div className="md:col-span-5 space-y-3">
          <h1 className="font-serif-editorial text-[32px] font-medium text-[var(--pv-text)]">
            Contact {BRAND.name}
          </h1>
          <p className="text-[15px] text-[var(--pv-muted)]">
            Reach our concierge team for property inquiries, private viewings, or listing assistance.
          </p>
          <div className="space-y-2 pt-3 text-[15px] text-[var(--pv-text)]">
            <p>{BRAND.headquarters}</p>
            <p>{BRAND.email}</p>
            <p>{BRAND.phone}</p>
          </div>
        </div>

        <div className="md:col-span-7 rounded-[8px] border border-[var(--pv-border)] bg-[var(--pv-surface)] p-6">
          {sent ? (
            <div className="py-6 text-center space-y-2">
              <h2 className="text-[18px] font-semibold text-[var(--pv-text)]">
                Message received
              </h2>
              <p className="text-[15px] text-[var(--pv-muted)]">
                Thank you for reaching out. Our team will respond shortly.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-[13px] font-medium text-[var(--pv-muted)]">Name</label>
                <input
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="mt-1 h-11 w-full rounded-[4px] border border-[var(--pv-border)] bg-[var(--pv-page)] px-3 text-[15px] text-[var(--pv-text)]"
                />
              </div>
              <div>
                <label className="block text-[13px] font-medium text-[var(--pv-muted)]">Email</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="mt-1 h-11 w-full rounded-[4px] border border-[var(--pv-border)] bg-[var(--pv-page)] px-3 text-[15px] text-[var(--pv-text)]"
                />
              </div>
              <div>
                <label className="block text-[13px] font-medium text-[var(--pv-muted)]">Message</label>
                <textarea
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="mt-1 w-full rounded-[4px] border border-[var(--pv-border)] bg-[var(--pv-page)] p-3 text-[15px] text-[var(--pv-text)]"
                />
              </div>
              <button
                type="submit"
                className="h-11 w-full rounded-[4px] bg-[var(--pv-accent)] text-[15px] font-medium text-[var(--pv-accent-text)] hover:bg-[var(--pv-accent-hover)] cursor-pointer"
              >
                Send message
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
      q: 'How do I schedule a private property viewing?',
      a: 'Open any property listing and use the Schedule a visit form to select your preferred date and contact details.',
    },
    {
      q: 'How does Post Property work?',
      a: 'Submit your property details, photos, and contact information on the Post Property page to publish your listing.',
    },
    {
      q: 'Can I save properties to compare later?',
      a: 'Yes. Select the heart icon on any listing card to add it to your Saved Homes shortlist.',
    },
  ];

  return (
    <div className="mx-auto max-w-[900px] px-4 py-10 space-y-6">
      <h1 className="font-serif-editorial text-[32px] font-medium text-[var(--pv-text)]">
        Help and support
      </h1>
      <div className="space-y-4">
        {faqs.map((item) => (
          <div
            key={item.q}
            className="rounded-[8px] border border-[var(--pv-border)] bg-[var(--pv-surface)] p-5"
          >
            <h2 className="text-[18px] font-semibold text-[var(--pv-text)]">{item.q}</h2>
            <p className="mt-1.5 text-[15px] text-[var(--pv-muted)]">{item.a}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
