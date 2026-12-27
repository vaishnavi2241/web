import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, Building, Calendar, MapPin, ShieldCheck } from 'lucide-react';
import { SAMPLE_PROJECTS } from '@/data/projects';
import { formatIndianPrice, cn } from '@/lib/utils';
import { DemoBadge } from '@/components/common/DemoBadge';

const STATUS_FILTERS = ['All', 'Upcoming', 'New Launch', 'Under Construction', 'Ready to Move'] as const;

export function ProjectsPage() {
  const [searchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [status, setStatus] = useState<string>('All');
  const [sortBy, setSortBy] = useState<'default' | 'price-asc' | 'price-desc'>('default');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = SAMPLE_PROJECTS.filter((proj) => {
      if (status !== 'All' && proj.status !== status) return false;
      if (q) {
        const hay = `${proj.name} ${proj.builder} ${proj.city} ${proj.locality} ${proj.state}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (sortBy === 'price-asc') return [...list].sort((a, b) => a.startingPrice - b.startingPrice);
    if (sortBy === 'price-desc') return [...list].sort((a, b) => b.startingPrice - a.startingPrice);
    return list;
  }, [query, status, sortBy]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="text-xs font-semibold uppercase tracking-widest text-[#77968B]">
            Primary Market Developments
          </span>
          <h1 className="mt-1.5 font-display text-3xl sm:text-4xl font-semibold text-[#142B35]">
            New &amp; Upcoming Projects Across India
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-[#263B43]/75">
            Explore RERA-referenced demonstration developments from leading regional builders across metros and Tier-2 corridors.
          </p>
        </div>

        <DemoBadge label="Sample Demo Projects" />
      </div>

      {/* Filters Bar */}
      <div className="mt-8 rounded-2xl border border-[#142B35]/10 bg-white p-4 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-wrap gap-1.5">
          {STATUS_FILTERS.map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setStatus(st)}
              className={cn(
                'rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer',
                status === st
                  ? 'bg-[#142B35] text-white'
                  : 'bg-[#F7F6F2] text-[#263B43] hover:bg-[#142B35]/10'
              )}
            >
              {st}
            </button>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search project, builder, or city..."
            aria-label="Search projects"
            className="h-10 w-full sm:w-64 rounded-xl border border-[#142B35]/15 bg-[#F7F6F2] px-3.5 text-xs text-[#142B35]"
          />
          <select
            aria-label="Sort projects"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
            className="h-10 rounded-xl border border-[#142B35]/15 bg-white px-3 text-xs font-medium text-[#142B35]"
          >
            <option value="default">Sort: Featured</option>
            <option value="price-asc">Starting Price: Low to High</option>
            <option value="price-desc">Starting Price: High to Low</option>
          </select>
        </div>
      </div>

      {/* Project Cards */}
      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((proj) => (
          <article
            key={proj.id}
            className="group flex flex-col overflow-hidden rounded-2xl border border-[#142B35]/10 bg-white shadow-sm hover:shadow-xl transition-all"
          >
            <div className="relative h-56 overflow-hidden">
              <img
                src={proj.images[0]}
                alt={proj.name}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute top-3 left-3 rounded-full bg-[#142B35] px-3 py-1 text-[11px] font-semibold text-[#D7B98E]">
                {proj.status}
              </span>
            </div>

            <div className="flex flex-1 flex-col p-5">
              <div className="flex items-center justify-between text-xs text-[#77968B] font-medium">
                <span className="flex items-center gap-1">
                  <Building className="h-3.5 w-3.5" />
                  {proj.builder}
                </span>
                <span className="flex items-center gap-1">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  RERA Demo
                </span>
              </div>

              <h2 className="mt-1.5 font-display text-xl font-semibold text-[#142B35]">
                {proj.name}
              </h2>
              <p className="mt-1 flex items-center gap-1 text-xs text-[#263B43]/75">
                <MapPin className="h-3.5 w-3.5 text-[#D7B98E]" />
                {proj.locality}, {proj.city}, {proj.state}
              </p>

              <p className="mt-3 text-xs leading-relaxed text-[#263B43]/75 line-clamp-2">
                {proj.description}
              </p>

              <div className="mt-4 grid grid-cols-2 gap-3 rounded-xl bg-[#F7F6F2] p-3 text-xs">
                <div>
                  <p className="text-[11px] text-[#263B43]/60">Price Range</p>
                  <p className="font-bold text-[#142B35]">
                    {formatIndianPrice(proj.startingPrice, 'Buy')} &ndash;{' '}
                    {formatIndianPrice(proj.maxPrice, 'Buy')}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] text-[#263B43]/60">Possession</p>
                  <p className="flex items-center gap-1 font-semibold text-[#142B35]">
                    <Calendar className="h-3 w-3 text-[#77968B]" />
                    {proj.possessionDate}
                  </p>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between pt-2">
                <span className="text-xs font-medium text-[#263B43]/70">
                  {proj.configurations.join(' • ')}
                </span>
                <Link
                  to={`/projects/${proj.id}`}
                  className="inline-flex items-center gap-1 rounded-xl bg-[#142B35] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1e3d4b]"
                >
                  Explore <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
