import { LuBriefcase, LuCalendar } from "react-icons/lu";
import { portfolioData } from "../data/portfolioData";
import { SectionHeading } from "./SectionHeading";
import { ScrollReveal } from "./ScrollReveal";

const brinTechStack = [
  "Python",
  "Streamlit",
  "Scikit-learn",
  "FFT",
  "Isolation Forest",
  "K-Means",
  "Hugging Face",
];

export function Experience() {
  return (
    <section
      id="experience"
      className="border-b border-border bg-surface/60 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
        <SectionHeading
          id="experience-heading"
          eyebrow="Experience"
          title="Where I've Applied It"
          description="My professional experiences and key contributions."
        />
        </ScrollReveal>

        <ScrollReveal delay={0.08}>
        <div className="relative space-y-6">
          {portfolioData.experiences.map((exp) => (
            <div
              key={exp.id}
              className="relative flex items-start gap-4 sm:gap-6"
            >
              {/* Timeline Line + Icon Node di Kiri */}
              <div className="relative hidden flex-col items-center self-stretch sm:flex">
                <div className="z-10 mt-5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-sky-200/80 bg-white text-ice shadow-frost">
                  <LuBriefcase className="h-4 w-4" />
                </div>
                <div className="w-px flex-1 bg-border" aria-hidden="true" />
              </div>

              {/* Kartu Utama Experience */}
              <article className="min-w-0 flex-1 rounded-3xl border border-border bg-white/85 p-6 shadow-frost backdrop-blur-md transition-all duration-200 hover:-translate-y-1 hover:border-sky-300 hover:shadow-[0_1px_2px_rgb(15_23_42/0.04),0_20px_40px_-20px_rgb(2_132_199/0.28)] sm:p-8">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div className="min-w-0">
                    <h3 className="font-heading text-xl font-bold tracking-tight text-foreground sm:text-2xl">
                      {exp.role}
                    </h3>
                    <p className="mt-1 text-sm font-medium sm:text-[15px]">
                      <span className="text-ice">{exp.organization}</span>{" "}
                      <span className="text-muted-foreground">
                        • {exp.location}
                      </span>
                    </p>
                  </div>

                  {/* Pill Badge Tanggal di Pojok Kanan Atas */}
                  <div className="shrink-0">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-300/80 bg-sky-50/90 px-3.5 py-1 text-xs font-semibold text-ice">
                      <LuCalendar className="h-3.5 w-3.5" />
                      <span>{exp.period}</span>
                    </span>
                  </div>
                </div>

                {/* Bullet Points */}
                <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
                  {exp.bullets.map((item, hIdx) => (
                    <li key={hIdx} className="flex gap-3">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-ice" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                {/* Tech Stack Pills */}
                <div className="mt-6 flex flex-wrap gap-2">
                  {brinTechStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full bg-accent/85 px-3 py-1 text-xs font-semibold text-accent-foreground transition-colors hover:bg-sky-200/70"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            </div>
          ))}
        </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
