import { LuLanguages } from "react-icons/lu";
import { SectionHeading } from "./SectionHeading";
import { ScrollReveal } from "./ScrollReveal";

const metrics = [
  {
    title: "GPA",
    subtitle: "Magna Cum Laude",
    value: "3.80 / 4.00",
  },
  {
    title: "BNSP Certified",
    subtitle: "Associate Data Scientist",
    value: "CADS",
  },
  {
    title: "Data Science Intern",
    subtitle: "Badan Riset dan Inovasi Nasional",
    value: "BRIN",
  },
];

export function About() {
  return (
    <section
      id="about"
      className="border-b border-border bg-surface/60 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <ScrollReveal delay={0.08}>
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <div className="min-w-0">
            <ScrollReveal>
            <SectionHeading
              id="about-heading"
              eyebrow="About"
              title="Bridging Software Engineering & Data Intelligence"
            />
            </ScrollReveal>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-muted-foreground">
              <p>
                I am an Informatics Engineering graduate from Universitas
                Komputer Indonesia (UNIKOM) who enjoys working across the entire
                problem, from designing structured databases and responsive web
                interfaces to building analytical dashboards and computer vision
                models.
              </p>
              <p>
                My work sits at the intersection of software engineering and
                data science, turning raw datasets and computational algorithms
                into clear, reliable, and practical digital products.
              </p>
            </div>

            <div className="mt-7 flex items-center gap-2 border-t border-border pt-5 text-sm text-muted-foreground">
              <LuLanguages className="h-4 w-4 shrink-0 text-ice" />
              <span>
                <strong className="font-semibold text-foreground">
                  Languages:
                </strong>{" "}
                Indonesian (Native), English (TOEFL ITP 500)
              </span>
            </div>
          </div>

          {/* Kolom Kanan: 3 Kartu Metrik Besar & Lega */}
          <div className="space-y-4">
            {metrics.map((item) => (
              <div
                key={item.value}
                className="flex items-center justify-between gap-4 rounded-2xl border border-border bg-white/80 px-6 py-5 shadow-frost backdrop-blur-md transition-all duration-200 hover:-translate-y-1 hover:border-sky-300 hover:shadow-[0_1px_2px_rgb(15_23_42/0.04),0_20px_40px_-20px_rgb(2_132_199/0.28)] sm:px-7 sm:py-6"
              >
                <div className="min-w-0">
                  <div className="font-heading text-base font-semibold text-foreground">
                    {item.title}
                  </div>
                  <p className="mt-0.5 text-sm text-muted-foreground">
                    {item.subtitle}
                  </p>
                </div>

                <div className="shrink-0 font-heading text-2xl font-extrabold tracking-tight text-ice sm:text-3xl">
                  {item.value}
                </div>
              </div>
            ))}
          </div>
        </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
