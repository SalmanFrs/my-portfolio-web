import { useState } from "react";
import { FaGithub } from "react-icons/fa6";
import { LuExternalLink, LuLock, LuMaximize2 } from "react-icons/lu";
import {
  portfolioData,
  projectFilterDescriptions,
} from "../data/portfolioData";
import type { ProjectItem } from "../types/portfolio";
import { ImageModal } from "./ImageModal";
import { SectionHeading } from "./SectionHeading";
import { ScrollReveal } from "./ScrollReveal";

type FilterTab = "All" | "Web Development" | "Data & AI";

const filterTabs: FilterTab[] = ["All", "Web Development", "Data & AI"];

const projectOrder: Record<string, number> = {
  KarierTrack: 1,
  "Image Toolkit": 2,
  "BRIN Signal Analysis Dashboard": 3,
  "Pothole Severity Classification": 4,
  InvTrack: 5,
  "Australia Bushfire Monitor (2023)": 6,
  "Mini Blog IBM": 7,
  "Personal Portfolio Website": 8,
  "HoYoverse Games Website": 9,
  "Fate Series Information Website": 10,
};

export function Projects() {
  const [activeTab, setActiveTab] = useState<FilterTab>("All");
  const [modalState, setModalState] = useState<{
    images: string[];
    index: number;
    title: string;
  } | null>(null);

  const filteredProjects = portfolioData.projects
    .filter((project) => {
      if (activeTab === "All") return true;
      if (activeTab === "Data & AI") {
        return project.filterCategories.includes("Data & ML");
      }
      return project.filterCategories.includes("Web Development");
    })
    .sort(
      (a, b) => (projectOrder[a.title] ?? 99) - (projectOrder[b.title] ?? 99),
    );

  const descriptionKey = activeTab === "Data & AI" ? "Data & ML" : activeTab;

  return (
    <section
      id="projects"
      className="border-b border-border bg-background py-16 sm:py-20"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* Header Kiri + Segmented Filter Pill Kanan */}
        <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="min-w-0 [&>div]:mb-0">
            <ScrollReveal>
            <SectionHeading
              id="projects-heading"
              eyebrow="Projects"
              title="Selected Projects"
              description={projectFilterDescriptions[descriptionKey]}
            />
            </ScrollReveal>
          </div>

          <div
            className="inline-flex w-fit max-w-full flex-wrap items-center gap-1 rounded-2xl border border-border bg-white/85 p-1.5 shadow-frost backdrop-blur-md"
            role="tablist"
            aria-label="Project categories"
          >
            {filterTabs.map((tab) => {
              const isActive = activeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab)}
                  className={`rounded-xl px-4 py-2 text-xs font-semibold transition-all duration-200 ${
                    isActive
                      ? "bg-[#0284C7] text-white shadow-sm"
                      : "text-muted-foreground hover:bg-sky-50/80 hover:text-ice"
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>

        <ScrollReveal delay={0.08}>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project: ProjectItem) => {
            const projectImages =
              project.images && project.images.length > 0
                ? project.images
                : project.image
                  ? [project.image]
                  : [];
            const previewImage = projectImages[0];
            const isPrivate =
              project.isPrivate || (!project.githubUrl && !project.liveDemoUrl);

            return (
              <article
                key={project.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-white/75 shadow-frost backdrop-blur-md transition-all duration-200 hover:-translate-y-1 hover:border-sky-300 hover:shadow-[0_1px_2px_rgb(15_23_42/0.04),0_20px_40px_-20px_rgb(2_132_199/0.28)]"
              >
                {previewImage ? (
                  <button
                    type="button"
                    onClick={() =>
                      setModalState({
                        images: projectImages,
                        index: 0,
                        title: project.title,
                      })
                    }
                    className="relative aspect-video w-full overflow-hidden border-b border-slate-100 bg-slate-50/90 p-2 text-left"
                    aria-label={`Enlarge ${project.title} preview`}
                  >
                    <img
                      src={previewImage}
                      alt={project.title}
                      loading="lazy"
                      className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                    <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-lg border border-white/80 bg-white/80 px-2 py-1 text-[11px] font-medium text-foreground opacity-0 shadow-sm backdrop-blur-sm transition-opacity group-hover:opacity-100">
                      <LuMaximize2 className="h-3 w-3 text-ice" />
                      Preview
                    </span>
                  </button>
                ) : null}

                <div className="flex flex-1 flex-col p-5">
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <span className="rounded-md bg-accent px-2 py-0.5 text-[11px] font-semibold text-accent-foreground">
                      {project.category}
                    </span>
                    {isPrivate ? (
                      <span className="inline-flex items-center gap-1 rounded-md border border-border bg-surface px-2 py-0.5 text-[11px] font-medium text-muted-foreground">
                        <LuLock className="h-3 w-3 text-ice" />
                        Private Project
                      </span>
                    ) : null}
                  </div>

                  <h3 className="font-heading text-base font-bold text-foreground">
                    {project.title}
                  </h3>

                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {project.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.techStack.slice(0, 5).map((tech) => (
                      <span
                        key={tech.name}
                        className="rounded-md border border-sky-100 bg-surface px-2 py-0.5 text-[11px] font-medium text-foreground/80"
                      >
                        {tech.name}
                      </span>
                    ))}
                  </div>

                  {project.githubUrl || project.liveDemoUrl ? (
                    <div className="mt-4 flex items-center gap-3 border-t border-border pt-3 text-xs font-semibold">
                      {project.githubUrl ? (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-foreground transition-colors hover:text-ice"
                        >
                          <FaGithub className="h-3.5 w-3.5" />
                          <span>Source Code</span>
                        </a>
                      ) : null}
                      {project.liveDemoUrl ? (
                        <a
                          href={project.liveDemoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-ice transition-colors hover:text-accent-foreground"
                        >
                          <LuExternalLink className="h-3.5 w-3.5" />
                          <span>Live Demo</span>
                        </a>
                      ) : null}
                    </div>
                  ) : null}
                </div>
              </article>
            );
          })}
        </div>
        </ScrollReveal>
      </div>

      {modalState ? (
        <ImageModal
          isOpen={Boolean(modalState)}
          images={modalState.images}
          currentIndex={modalState.index}
          onIndexChange={(index) =>
            setModalState((prev) => (prev ? { ...prev, index } : null))
          }
          title={modalState.title}
          onClose={() => setModalState(null)}
        />
      ) : null}
    </section>
  );
}
