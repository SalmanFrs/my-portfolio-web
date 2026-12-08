import { LuBriefcase, LuCalendar, LuMapPin } from 'react-icons/lu';
import { portfolioData } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

const brinTechStack = [
  'Python',
  'Streamlit',
  'Scikit-learn',
  'FFT',
  'Isolation Forest',
  'K-Means',
  'Hugging Face',
];

export function Experience() {
  return (
    <section id="experience" className="border-b border-border bg-surface/60 py-16 sm:py-20">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="experience-heading"
          eyebrow="Experience"
          title="Work & Research Experience"
          description="Practical experience in full-stack development, data analysis, and applied research."
        />

        <div className="space-y-6">
          {portfolioData.experiences.map((exp) => (
            <article
              key={exp.id}
              className="rounded-2xl border border-border bg-white/75 p-6 shadow-frost backdrop-blur-md transition-all duration-200 hover:-translate-y-1 hover:border-sky-300 hover:shadow-[0_1px_2px_rgb(15_23_42/0.04),0_20px_40px_-20px_rgb(2_132_199/0.28)]"
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div className="min-w-0">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-ice">
                    <LuBriefcase className="h-3.5 w-3.5 shrink-0" />
                    <span>{exp.organization}</span>
                  </div>
                  <h3 className="mt-1 font-heading text-lg font-bold text-foreground">
                    {exp.role}
                  </h3>
                </div>

                <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground sm:text-right">
                  <span className="inline-flex items-center gap-1 rounded-lg border border-sky-100 bg-surface px-2.5 py-1 font-medium text-foreground">
                    <LuCalendar className="h-3.5 w-3.5 text-ice" />
                    {exp.period}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <LuMapPin className="h-3.5 w-3.5 text-ice" />
                    {exp.location}
                  </span>
                </div>
              </div>

              <ul className="mt-4 space-y-2 text-sm leading-relaxed text-muted-foreground">
                {exp.bullets.map((item, hIdx) => (
                  <li key={hIdx} className="flex gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-ice" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap gap-1.5 border-t border-border pt-4">
                {brinTechStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-sky-100 bg-surface px-2.5 py-1 text-[11px] font-medium text-foreground/85"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
