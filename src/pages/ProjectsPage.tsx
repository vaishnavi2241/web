import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SAMPLE_PROJECTS } from '@/data/projects';
import { formatIndianPrice, cn } from '@/lib/utils';
import { PropertyDetailsModal } from '@/components/property/PropertyDetailsModal';
import { projectToProperty } from '@/utils/projectToProperty';
import type { Property } from '@/types';

const STATUS_FILTERS = ['All', 'Upcoming', 'New Launch', 'Under Construction', 'Ready to Move'] as const;

export function ProjectsPage() {
  const [searchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [status, setStatus] = useState<string>('All');
  const [sortBy, setSortBy] = useState<'default' | 'price-asc' | 'price-desc'>('default');
  const [modalProperty, setModalProperty] = useState<Property | null>(null);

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
    <div className="mx-auto max-w-[1200px] px-4 py-8 space-y-6">
      <div>
        <h1 className="font-serif-editorial text-[32px] font-medium text-[var(--pv-text)]">
          New and upcoming projects
        </h1>
        <p className="mt-1 text-[15px] text-[var(--pv-muted)]">
          Curated residential developments across Indian cities.
        </p>
      </div>

      {/* Filters Bar */}
      <div className="rounded-[8px] border border-[var(--pv-border)] bg-[var(--pv-surface)] p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {STATUS_FILTERS.map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setStatus(st)}
              className={cn(
                'h-10 rounded-[4px] px-3.5 text-[13px] font-medium cursor-pointer',
                status === st
                  ? 'bg-[var(--pv-accent)] text-[var(--pv-accent-text)]'
                  : 'border border-[var(--pv-border)] bg-[var(--pv-surface)] text-[var(--pv-text)]'
              )}
            >
              {st}
            </button>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row gap-2">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter by project, builder, or city..."
            aria-label="Filter projects"
            className="h-11 sm:h-10 w-full sm:w-60 rounded-[4px] border border-[var(--pv-border)] bg-[var(--pv-page)] px-3 text-[15px] text-[var(--pv-text)]"
          />
          <select
            aria-label="Sort projects"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
            className="h-11 sm:h-10 rounded-[4px] border border-[var(--pv-border)] bg-[var(--pv-page)] px-3 text-[13px] font-medium text-[var(--pv-text)]"
          >
            <option value="default">Sort: Featured</option>
            <option value="price-asc">Price: Low to high</option>
            <option value="price-desc">Price: High to low</option>
          </select>
        </div>
      </div>

      {/* Project Cards */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((proj) => (
          <article
            key={proj.id}
            role="button"
            tabIndex={0}
            onClick={() => setModalProperty(projectToProperty(proj))}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setModalProperty(projectToProperty(proj));
              }
            }}
            className="group flex flex-col cursor-pointer overflow-hidden rounded-[8px] border border-[var(--pv-border)] bg-[var(--pv-surface)] transition-all duration-300 hover:-translate-y-1 hover:border-[var(--pv-muted)]"
          >
            <div className="aspect-[4/3] w-full overflow-hidden bg-[var(--pv-subtle)]">
              <img
                src={proj.images[0]}
                alt={`${proj.name} in ${proj.locality}, ${proj.city}`}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
              />
            </div>

            <div className="flex flex-1 flex-col p-4">
              <p className="text-[13px] text-[var(--pv-muted)]">
                {proj.status} · {proj.builder}
              </p>
              <h2 className="mt-1 text-[18px] font-semibold text-[var(--pv-text)] group-hover:text-[var(--pv-accent)] transition-colors">
                {proj.name}
              </h2>
              <p className="mt-1 text-[13px] text-[var(--pv-muted)]">
                {proj.locality}, {proj.city}
              </p>

              <div className="mt-auto pt-4">
                <p className="text-[15px] font-semibold text-[var(--pv-text)]">
                  From {formatIndianPrice(proj.startingPrice, 'Buy')}
                </p>
                <div className="mt-3 flex items-center justify-between border-t border-[var(--pv-border)] pt-3">
                  <span className="text-[13px] text-[var(--pv-muted)]">
                    Possession: {proj.possessionDate}
                  </span>
                  <span className="text-[13px] font-medium text-[var(--pv-accent)] group-hover:underline">
                    View Details
                  </span>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      <PropertyDetailsModal
        property={modalProperty}
        onClose={() => setModalProperty(null)}
        contextTitle="New Project"
      />
    </div>
  );
}
