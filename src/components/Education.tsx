import { LuBookOpen, LuCalendar, LuMapPin } from "react-icons/lu";
import { portfolioData } from "../data/portfolioData";
import { SectionHeading } from "./SectionHeading";
import { ScrollReveal } from "./ScrollReveal";

const coursework = [
  "Data Structures & Algorithms",
  "Clean Code & Design Patterns",
  "Web Engineering",
  "Database Systems",
  "Machine Learning",
  "Business Intelligence & Data Visualization",
  "Image Processing",
];

export function Education() {
  const { profile } = portfolioData;

  return (
    <section
      id="education"
      className="border-b border-border bg-surface/60 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
        <SectionHeading
          id="education-heading"
          eyebrow="Education"
          title="Academic Foundation"
          description="My academic journey and relevant coursework in Informatics Engineering."
        />
        </ScrollReveal>

        <ScrollReveal delay={0.08}>
        <div className="rounded-3xl border border-border bg-white/85 p-6 shadow-frost backdrop-blur-md transition-all duration-200 hover:-translate-y-1 hover:border-sky-300 hover:shadow-[0_1px_2px_rgb(15_23_42/0.04),0_20px_40px_-20px_rgb(2_132_199/0.28)] sm:p-8 lg:p-10">
          <div className="flex items-start gap-4 sm:gap-5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-sky-200/70 bg-white p-2 shadow-sm sm:h-14 sm:w-14">
              <img
                src="/images/logos/logo-unikom.svg"
                alt="Logo Universitas Komputer Indonesia (UNIKOM)"
                width={56}
                height={56}
                loading="lazy"
                className="h-full w-full object-contain"
              />
            </div>

            {/* Main content aligned beside the institution logo */}
            <div className="min-w-0 flex-1">
              <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
                <div className="min-w-0">
                  <h3 className="font-heading text-xl font-bold tracking-tight text-foreground sm:text-2xl">
                    Bachelor of Informatics Engineering ({profile.degree})
                  </h3>
                  <p className="mt-1 text-base font-medium text-foreground/85">
                    Universitas Komputer Indonesia (UNIKOM)
                  </p>
                  <div className="mt-2.5 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-sm text-muted-foreground">
                    <span className="inline-flex items-center gap-1.5">
                      <LuMapPin className="h-4 w-4 text-ice" />
                      <span>Bandung, West Java, Indonesia</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <LuCalendar className="h-4 w-4 text-ice" />
                      <span>Oct 2022 - Aug 2026</span>
                    </span>
                  </div>
                </div>

                {/* GPA pill badge with vertical divider */}
                <div className="shrink-0">
                  <span className="inline-flex max-w-full flex-wrap items-center gap-2.5 rounded-full border border-sky-300/80 bg-sky-50/90 px-4 py-1.5 text-xs font-semibold text-ice sm:text-sm">
                    <span>GPA {profile.gpa}</span>
                    <span
                      className="h-3.5 w-px bg-sky-300"
                      aria-hidden="true"
                    />
                    <span>Magna Cum Laude</span>
                  </span>
                </div>
              </div>

              {/* Thesis box */}
              <div className="mt-6 rounded-2xl border border-sky-100/90 bg-surface/65 p-4 sm:p-5">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-ice">
                  <LuBookOpen className="h-3.5 w-3.5" />
                  <span>Thesis</span>
                </div>
                <p className="mt-2 text-sm italic leading-relaxed text-foreground sm:text-[15px]">
                  &ldquo;Road Pothole Severity Classification Based on 3D Volume
                  Estimation Using YOLOv11 and PothRGBD Depth Map Fusion&rdquo;
                </p>
              </div>

              {/* Relevant Coursework Pills */}
              <div className="mt-6">
                <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-foreground">
                  Relevant Coursework
                </p>
                <div className="flex flex-wrap gap-2">
                  {coursework.map((course) => (
                    <span
                      key={course}
                      className="rounded-full border border-border bg-surface/75 px-3.5 py-1.5 text-xs font-medium text-foreground/85 transition-colors hover:border-sky-200 hover:bg-sky-50/60"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
