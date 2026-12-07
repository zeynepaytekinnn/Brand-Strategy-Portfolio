import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolio';
import { EditorialImage } from './EditorialImage';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onNavigate: (direction: 'prev' | 'next') => void;
}

export function ProjectModal({ project, onClose, onNavigate }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowLeft') {
        onNavigate('prev');
      } else if (event.key === 'ArrowRight') {
        onNavigate('next');
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose, onNavigate]);

  if (!project) return null;

  const accentTextClass =
    project.accentVariant === 'primary'
      ? 'text-light-primary'
      : project.accentVariant === 'secondary'
        ? 'text-light-secondary'
        : 'text-light-tertiary';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-light-on-surface/55 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-sm bg-light-surface-container-lowest border border-light-outline-variant shadow-2xl grid grid-cols-1 md:grid-cols-12"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="absolute top-4 right-4 z-10 inline-flex items-center justify-center w-10 h-10 rounded bg-light-surface-container-lowest/95 border border-light-outline-variant text-light-on-surface hover:border-light-primary hover:text-light-primary transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>

        <div className="md:col-span-5 bg-light-surface-container-low border-b md:border-b-0 md:border-r border-light-outline-variant min-h-[280px] md:min-h-[460px]">
          <EditorialImage
            src={project.imageUrl}
            alt={project.imageAlt}
            fallbackLabel={project.fallbackTag}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="md:col-span-7 p-6 md:p-10 flex flex-col justify-between gap-8">
          <div className="flex flex-col gap-5 pr-8">
            <div className="flex flex-col gap-1.5">
              <p className={`text-xs font-semibold uppercase tracking-[0.12em] ${accentTextClass}`}>
                {project.organization}
              </p>
              <h2
                id="project-modal-title"
                className="font-headline text-2xl md:text-3xl font-semibold text-light-on-surface tracking-tight"
              >
                {project.title}
              </h2>
              <p className="text-sm text-light-on-surface-variant">{project.subtitle}</p>
            </div>

            <p className="text-[15px] leading-relaxed text-light-on-surface-variant text-pretty">
              {project.summary}
            </p>

            <div className="pt-4 border-t border-light-outline-variant grid grid-cols-2 gap-4">
              {project.deliverables.map((item) => (
                <div key={item.label} className="flex flex-col gap-0.5">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-light-on-surface-variant">
                    {item.label}
                  </span>
                  <span className="text-sm font-semibold text-light-on-surface">{item.value}</span>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-light-outline-variant flex flex-col gap-3">
              <h3 className="text-xs font-semibold uppercase tracking-[0.1em] text-light-on-surface">
                Editorial &amp; Strategic Scope
              </h3>
              <ul className="flex flex-col gap-2.5">
                {project.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-light-on-surface-variant"
                  >
                    <span
                      className={`mt-2 w-1.5 h-1.5 rounded-full shrink-0 ${
                        project.accentVariant === 'primary'
                          ? 'bg-light-primary'
                          : project.accentVariant === 'secondary'
                            ? 'bg-light-secondary'
                            : 'bg-light-tertiary'
                      }`}
                      aria-hidden="true"
                    />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="pt-5 border-t border-light-outline-variant flex items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onNavigate('prev')}
                aria-label="Previous project"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded border border-light-outline-variant text-xs font-semibold uppercase tracking-wider text-light-on-surface hover:border-light-primary hover:text-light-primary transition-colors"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                <span>Prev</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('next')}
                aria-label="Next project"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded border border-light-outline-variant text-xs font-semibold uppercase tracking-wider text-light-on-surface hover:border-light-primary hover:text-light-primary transition-colors"
              >
                <span>Next</span>
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <a
              href="#contact"
              onClick={onClose}
              className="text-xs font-semibold uppercase tracking-[0.1em] text-light-primary hover:underline underline-offset-4"
            >
              Inquire About Work
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
