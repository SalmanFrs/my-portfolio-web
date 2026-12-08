import { LuArrowRight, LuMail, LuMapPin } from "react-icons/lu";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { portfolioData } from "../data/portfolioData";

export function Hero() {
  const { profile } = portfolioData;

  return (
    <section className="relative overflow-hidden border-b border-border bg-background py-16 sm:py-24">
      <div
        className="frost-grid pointer-events-none absolute inset-0"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-[1200px] items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.2fr_0.8fr] lg:px-8">
        <div className="min-w-0">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-sky-200 bg-accent/80 px-3.5 py-1 text-xs font-semibold text-accent-foreground">
            <span className="h-2 w-2 rounded-full bg-ice" />
            <span>{profile.workPreference}</span>
            <span className="text-sky-300">•</span>
            <span className="inline-flex items-center gap-1">
              <LuMapPin className="h-3 w-3" />
              {profile.location}
            </span>
          </div>

          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-ice">
            {profile.titleTag}
          </p>

          <h1 className="font-heading text-3xl font-extrabold tracking-tight text-foreground sm:text-5xl lg:text-[3.25rem] lg:leading-[1.12]">
            {profile.fullName}{" "}
            <span className="text-ice">{profile.degree}</span>
          </h1>

          <p className="mt-3 font-heading text-lg font-semibold text-foreground/85 sm:text-xl">
            {profile.headline}
          </p>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
            {profile.bio}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-[#0F172A] px-6 py-3 text-sm font-semibold text-white shadow-frost transition-all duration-200 hover:bg-[#0284C7] hover:shadow-[0_8px_24px_-8px_rgba(2,132,199,0.55)] active:scale-[0.98]"
            >
              <span>View Projects</span>
              <LuArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl border border-border bg-white/80 px-5 py-2.5 text-sm font-semibold text-foreground backdrop-blur-sm transition-colors hover:border-sky-200 hover:bg-accent/50"
            >
              <LuMail className="h-4 w-4 text-ice" />
              <span>Contact Me</span>
            </a>
          </div>

          <div className="mt-7 flex items-center gap-4 text-sm text-muted-foreground">
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 transition-colors hover:text-ice"
            >
              <FaGithub className="h-4 w-4" />
              <span>GitHub</span>
            </a>
            <span className="text-border">•</span>
            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 transition-colors hover:text-ice"
            >
              <FaLinkedin className="h-4 w-4" />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-80">
          <div
            className="pointer-events-none absolute -inset-10 rounded-full bg-[radial-gradient(closest-side,rgb(56_189_248_/_0.32),transparent)]"
            aria-hidden="true"
          />
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border-2 border-white/80 bg-card shadow-frost-lg ring-1 ring-sky-200/70">
            <img
              src={profile.avatarUrl}
              alt={`Portrait of ${profile.fullName}`}
              className="h-full w-full object-cover"
            />

            <dl className="absolute inset-x-3 bottom-3 grid grid-cols-2 divide-x divide-sky-200/70 rounded-xl border border-white/80 bg-white/75 shadow-frost backdrop-blur-md">
              <div className="flex flex-col gap-0.5 px-3.5 py-3">
                <dt className="text-[11px] font-semibold uppercase tracking-wider text-ice">
                  GPA
                </dt>
                <dd className="font-heading text-sm font-semibold text-foreground">
                  {profile.ipk}
                </dd>
                <dd className="text-xs text-muted-foreground">
                  (Magna Cum Laude)
                </dd>
              </div>
              <div className="flex flex-col gap-0.5 px-3.5 py-3">
                <dt className="text-[11px] font-semibold uppercase tracking-wider text-ice">
                  University
                </dt>
                <dd className="font-heading text-sm font-semibold text-foreground">
                  UNIKOM
                </dd>
                <dd className="text-xs text-muted-foreground">
                  ({profile.graduationYear})
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
