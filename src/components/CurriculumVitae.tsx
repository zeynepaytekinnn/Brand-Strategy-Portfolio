import { EDUCATION, EXPERIENCES, LANGUAGES } from '../data/portfolio';

export function CurriculumVitae() {
  return (
    <section
      id="curriculum-vitae"
      className="w-full py-14 md:py-20 bg-light-surface-container-low border-t border-light-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
        <div className="lg:col-span-7 flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <span className="text-xs font-semibold text-light-primary uppercase tracking-[0.14em]">
              Curriculum Vitae
            </span>
            <h2 className="font-headline text-2xl md:text-4xl font-semibold text-light-on-surface tracking-tight">
              Experience &amp; Roles
            </h2>
          </div>

          <div className="flex flex-col divide-y divide-light-outline-variant border-y border-light-outline-variant">
            {EXPERIENCES.map((item) => (
              <div key={`${item.role}-${item.period}`} className="py-6 flex flex-col gap-1.5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-title text-base font-semibold text-light-on-surface">
                    {item.role}
                  </h3>
                  <span className="text-xs font-medium text-light-on-surface-variant tabular-nums tracking-[0.04em]">
                    {item.period}
                  </span>
                </div>
                <p className="text-[15px] leading-relaxed text-light-on-surface-variant">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="rounded-sm bg-light-surface-container-lowest border border-light-outline-variant p-8 flex flex-col gap-6">
            <h3 className="font-headline text-[28px] leading-tight font-medium text-light-on-surface">
              Education
            </h3>

            <div className="flex flex-col gap-4">
              {EDUCATION.map((edu, index) => (
                <div
                  key={edu.institution}
                  className={`flex flex-col gap-1 ${
                    index > 0 ? 'pt-4 border-t border-light-outline-variant' : ''
                  }`}
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="font-title text-base font-semibold text-light-on-surface">
                      {edu.institution}
                    </p>
                    {edu.period && (
                      <span className="text-xs font-medium text-light-on-surface-variant tabular-nums tracking-[0.04em]">
                        {edu.period}
                      </span>
                    )}
                  </div>
                  <p className="text-[13px] text-light-on-surface-variant">{edu.program}</p>
                </div>
              ))}
            </div>

            <div className="pt-5 border-t border-light-outline-variant flex flex-col gap-3">
              <h4 className="font-title text-base font-semibold text-light-on-surface">
                Languages
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
                {LANGUAGES.map((lang) => (
                  <div
                    key={lang.language}
                    className="flex flex-col gap-0.5 border-l-2 border-light-outline-variant pl-3"
                  >
                    <span className="text-sm font-semibold text-light-on-surface">
                      {lang.language}
                    </span>
                    <span className="text-xs uppercase tracking-[0.08em] text-light-on-surface-variant">
                      {lang.proficiency}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
