import { portfolioData } from "../data/portfolioData";
import { getSkillIcon } from "../data/skillIcons";
import { SectionHeading } from "./SectionHeading";
import { ScrollReveal } from "./ScrollReveal";

export function Skills() {
  return (
    <section
      id="skills"
      className="border-b border-border bg-background py-16 sm:py-20"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
        <SectionHeading
          id="skills-heading"
          eyebrow="Technical Stack"
          title="Skills & Technologies"
          description="Core languages, frameworks, and data tools I use to build scalable web applications and machine learning systems."
        />
        </ScrollReveal>

        <ScrollReveal delay={0.08}>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-6">
          {portfolioData.skills.map((group, idx) => {
            const colSpanClass = idx < 3 ? "md:col-span-2" : "md:col-span-3";
            return (
              <div
                key={group.id}
                className={`${colSpanClass} rounded-2xl border border-border bg-white/75 p-6 shadow-frost backdrop-blur-md transition-all duration-200 hover:-translate-y-1 hover:border-sky-300 hover:shadow-[0_1px_2px_rgb(15_23_42/0.04),0_20px_40px_-20px_rgb(2_132_199/0.28)]`}
              >
                <h3 className="font-heading text-base font-semibold text-foreground">
                  {group.title}
                </h3>
                <p className="mt-1 text-xs text-muted-foreground">
                  {group.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.skills.map((skill) => {
                    const icon = getSkillIcon(skill.name);
                    return (
                      <span
                        key={skill.name}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-sky-100 bg-surface/80 px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-sky-200 hover:bg-accent/60"
                      >
                        {icon ? <span className="text-ice">{icon}</span> : null}
                        <span>{skill.name}</span>
                      </span>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
