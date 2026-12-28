import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Download } from 'lucide-react';
import { SAMPLE_PROJECTS } from '@/data/projects';
import { formatIndianPrice } from '@/lib/utils';

export function ProjectDetailPage() {
  const { id } = useParams<{ id: string }>();
  const project = SAMPLE_PROJECTS.find((p) => p.id === id);
  const [brochureDownloaded, setBrochureDownloaded] = useState(false);

  if (!project) {
    return (
      <div className="mx-auto max-w-[1200px] px-4 py-16 text-center">
        <h1 className="text-[24px] font-semibold text-[var(--pv-text)]">Project not found</h1>
        <Link
          to="/projects"
          className="mt-6 inline-flex h-10 items-center gap-2 rounded-[4px] bg-[var(--pv-accent)] px-5 text-[15px] font-medium text-[var(--pv-accent-text)]"
        >
          <ArrowLeft className="h-4 w-4" /> All projects
        </Link>
      </div>
    );
  }

  const handleBrochureDownload = () => {
    const content = `${project.name}\nBuilder: ${project.builder}\nLocation: ${project.locality}, ${project.city}\nStatus: ${project.status}\nPossession: ${project.possessionDate}\nRERA ID: ${project.reraId}`;
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${project.id}-brochure.txt`;
    a.click();
    URL.revokeObjectURL(url);
    setBrochureDownloaded(true);
  };

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-8 space-y-6">
      <Link
        to="/projects"
        className="inline-flex min-h-[44px] sm:min-h-0 items-center gap-1.5 text-[15px] font-medium text-[var(--pv-accent)] hover:underline"
      >
        <ArrowLeft className="h-4 w-4" /> Back to projects
      </Link>

      <div className="overflow-hidden rounded-[8px] border border-[var(--pv-border)] bg-[var(--pv-surface)]">
        <div className="aspect-[16/9] sm:aspect-[21/9] w-full overflow-hidden bg-[var(--pv-page)]">
          <img
            src={project.images[0]}
            alt={project.name}
            className="h-full w-full object-cover"
          />
        </div>

        <div className="p-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8 space-y-5">
            <div>
              <p className="text-[13px] text-[var(--pv-muted)]">
                {project.status} · {project.builder}
              </p>
              <h1 className="mt-1 text-[24px] font-semibold text-[var(--pv-text)]">
                {project.name}
              </h1>
              <p className="mt-1 text-[15px] text-[var(--pv-muted)]">
                {project.locality}, {project.city}, {project.state} - {project.pinCode}
              </p>
            </div>

            <p className="text-[15px] leading-relaxed text-[var(--pv-text)]">
              {project.description}
            </p>

            <div>
              <h2 className="text-[18px] font-semibold text-[var(--pv-text)]">
                Highlights and amenities
              </h2>
              <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2 list-disc pl-5 text-[15px] text-[var(--pv-text)]">
                {[...project.highlights, ...project.amenities].map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>

          <aside className="lg:col-span-4 space-y-4">
            <div className="rounded-[8px] border border-[var(--pv-border)] bg-[var(--pv-page)] p-5 space-y-3 text-[15px]">
              <p className="text-[24px] font-semibold text-[var(--pv-text)]">
                {formatIndianPrice(project.startingPrice, 'Buy')} –{' '}
                {formatIndianPrice(project.maxPrice, 'Buy')}
              </p>
              <p className="text-[13px] text-[var(--pv-muted)]">
                Configurations: {project.configurations.join(', ')}
              </p>
              <p className="text-[13px] text-[var(--pv-muted)]">
                Possession: {project.possessionDate}
              </p>
              <p className="text-[13px] text-[var(--pv-muted)]">
                Area: {project.areaRange}
              </p>
              <button
                type="button"
                onClick={handleBrochureDownload}
                className="mt-2 flex h-11 w-full items-center justify-center gap-2 rounded-[4px] bg-[var(--pv-accent)] text-[15px] font-medium text-[var(--pv-accent-text)] cursor-pointer"
              >
                <Download className="h-4 w-4" />
                {brochureDownloaded ? 'Brochure downloaded' : 'Download brochure'}
              </button>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
