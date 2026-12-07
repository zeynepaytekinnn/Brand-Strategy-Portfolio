import { useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PROJECT_TABS, PROJECTS, type ProjectCategory, type ProjectItem } from '../data/portfolio';
import { EditorialImage } from './EditorialImage';
import { ProjectModal } from './ProjectModal';

export function SelectedWork() {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>('all');
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);

  const visibleProjects = useMemo(() => {
    if (activeFilter === 'all') return PROJECTS;
    return PROJECTS.filter((project) => project.category === activeFilter);
  }, [activeFilter]);

  const selectedProject: ProjectItem | null = useMemo(
    () => PROJECTS.find((item) => item.id === selectedProjectId) ?? null,
    [selectedProjectId]
  );

  const handleNavigateModal = (direction: 'prev' | 'next') => {
    if (!selectedProjectId) return;
    const pool = visibleProjects.length > 0 ? visibleProjects : PROJECTS;
    const currentIndex = pool.findIndex((p) => p.id === selectedProjectId);
    if (currentIndex === -1) {
      setSelectedProjectId(pool[0]?.id ?? null);
      return;
    }
    const nextIndex =
      direction === 'next'
        ? (currentIndex + 1) % pool.length
        : (currentIndex - 1 + pool.length) % pool.length;
    setSelectedProjectId(pool[nextIndex].id);
  };

  return (
    <section id="selected-work" className="w-full py-14 md:py-20 bg-light-surface">
      <div className="max-w-7xl mx-auto px-6 md:px-8 flex flex-col gap-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="flex flex-col gap-2">
            <span className="text-xs font-semibold text-light-primary uppercase tracking-[0.14em]">
              Featured Portfolio
            </span>
            <h2 className="font-headline text-2xl md:text-4xl font-semibold text-light-on-surface tracking-tight">
              Editorial, Strategy &amp; Ventures
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Portfolio categories"
            className="flex flex-wrap items-center gap-6 md:gap-8 border-b border-light-outline-variant"
          >
            {PROJECT_TABS.map((tab) => {
              const isSelected = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`shrink-0 pb-2.5 border-b-2 text-[13px] font-semibold uppercase tracking-[0.08em] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-primary ${
                    isSelected
                      ? 'border-light-primary text-light-primary'
                      : 'border-transparent text-light-on-surface-variant hover:text-light-on-surface'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {visibleProjects.map((project) => {
            const accentClass =
              project.accentVariant === 'primary'
                ? 'text-light-primary'
                : project.accentVariant === 'secondary'
                  ? 'text-light-secondary'
                  : 'text-light-tertiary';

            return (
              <article
                key={project.id}
                className="group h-full flex flex-col rounded-sm bg-light-surface-container-lowest border border-light-outline-variant overflow-hidden transition-colors duration-150 hover:border-light-primary"
              >
                <button
                  type="button"
                  onClick={() => setSelectedProjectId(project.id)}
                  className="text-left h-full flex flex-col focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-light-primary"
                >
                  <div className="aspect-[4/3] w-full bg-light-surface-container-high overflow-hidden">
                    <EditorialImage
                      src={project.imageUrl}
                      alt={project.imageAlt}
                      fallbackLabel={project.fallbackTag}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>

                  <header className="px-6 pt-6 pb-2 w-full">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <p className={`text-xs font-semibold uppercase tracking-[0.08em] ${accentClass}`}>
                        {project.organization}
                      </p>
                      <ArrowUpRight
                        className="w-4 h-4 text-light-on-surface-variant opacity-70 group-hover:opacity-100 group-hover:text-light-primary transition-all"
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="font-headline text-xl font-semibold text-light-on-surface leading-snug">
                      {project.title}
                    </h3>
                    <p className="text-[13px] text-light-on-surface-variant mt-1">{project.subtitle}</p>
                  </header>

                  <div className="px-6 pb-6 pt-2 flex-1 w-full flex flex-col justify-between gap-4">
                    <p className="text-[15px] leading-relaxed text-light-on-surface-variant text-pretty">
                      {project.summary}
                    </p>

                    <div className="pt-3 border-t border-light-outline-variant flex items-center justify-between">
                      <span className="text-xs font-medium text-light-on-surface-variant uppercase tracking-[0.06em]">
                        {project.discipline}
                      </span>
                      <span className={`text-xs font-semibold uppercase tracking-[0.06em] tabular-nums ${accentClass}`}>
                        {project.year}
                      </span>
                    </div>
                  </div>
                </button>
              </article>
            );
          })}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProjectId(null)}
        onNavigate={handleNavigateModal}
      />
    </section>
  );
}
