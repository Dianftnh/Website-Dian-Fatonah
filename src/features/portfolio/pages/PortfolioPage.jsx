import { useState } from 'react';
import { usePageMeta } from '../../../shared/hooks/usePageMeta';
import { ProjectCard } from '../components/ProjectCard';
import { getProjects } from '../services/projectsService';

const FILTER_TABS = ['Semua', 'Data Analytics', 'Administrasi & CSR'];

export default function PortfolioPage() {
  const projects = getProjects();
  const [activeFilter, setActiveFilter] = useState('Semua');

  usePageMeta({
    title: 'Portfolio | Portofolio Dian Fatonah',
    description:
      'Kumpulan proyek analisis data operasional, dashboard, forecasting, serta studi kasus administrasi dan pelaporan program CSR oleh Dian Fatonah.',
  });

  const filteredProjects =
    activeFilter === 'Semua'
      ? projects
      : projects.filter((project) => project.filterCategory === activeFilter);

  const getCount = (tab) =>
    tab === 'Semua'
      ? projects.length
      : projects.filter((project) => project.filterCategory === tab).length;

  return (
    <section className="container mx-auto px-6 py-16 md:py-24">
      <div className="mb-8 max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">Portfolio</p>
        <h1 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight text-text-primary sm:text-4xl md:text-5xl">
          Proyek dan studi kasus yang saya bangun
        </h1>
        <p className="mt-4 text-base leading-relaxed text-text-secondary">
          Mencakup proyek analisis data, dashboard &amp; forecasting, serta studi kasus tata kelola administrasi dan pelaporan program CSR.
        </p>
      </div>

      <div
        className="mb-10 flex flex-wrap gap-2.5"
        role="group"
        aria-label="Filter kategori portfolio"
      >
        {FILTER_TABS.map((tab) => {
          const isActive = activeFilter === tab;
          return (
            <button
              key={tab}
              type="button"
              aria-pressed={isActive}
              onClick={() => setActiveFilter(tab)}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition duration-200 ${
                isActive
                  ? 'border-primary bg-primary text-white shadow-sm shadow-primary/20'
                  : 'border-border bg-white text-text-secondary hover:border-primary/40 hover:bg-primary-soft hover:text-primary'
              }`}
            >
              <span>{tab}</span>
              <span
                className={`rounded-full px-2 py-0.5 text-xs ${
                  isActive ? 'bg-white/20 text-white' : 'bg-soft-surface text-text-secondary'
                }`}
              >
                {getCount(tab)}
              </span>
            </button>
          );
        })}
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {filteredProjects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}
