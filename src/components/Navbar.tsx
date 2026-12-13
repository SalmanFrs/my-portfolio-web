import { useEffect, useRef, useState } from "react";
import { span as MotionSpan } from "motion/react-m";
import {
  LuChevronDown,
  LuDownload,
  LuMenu,
  LuSnowflake,
  LuX,
} from "react-icons/lu";
import { portfolioData } from "../data/portfolioData";

const navLinks = [
  { id: "about", label: "About", href: "#about" },
  { id: "skills", label: "Skills", href: "#skills" },
  { id: "experience", label: "Experience", href: "#experience" },
  { id: "projects", label: "Projects", href: "#projects" },
  { id: "education", label: "Education", href: "#education" },
  { id: "certifications", label: "Certifications", href: "#certifications" },
  { id: "contact", label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [cvOpen, setCvOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const navRef = useRef<HTMLElement | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const manualTargetRef = useRef<string | null>(null);
  const unlockTimerRef = useRef<number | null>(null);

  function clearManualTarget() {
    manualTargetRef.current = null;
    if (unlockTimerRef.current !== null) {
      window.clearTimeout(unlockTimerRef.current);
      unlockTimerRef.current = null;
    }
  }

  function handleNavClick(id: string) {
    setActiveSection(id);
    manualTargetRef.current = id;

    if (unlockTimerRef.current !== null) {
      window.clearTimeout(unlockTimerRef.current);
    }
    unlockTimerRef.current = window.setTimeout(() => {
      manualTargetRef.current = null;
      unlockTimerRef.current = null;
    }, 900);
  }

  useEffect(() => {
    const sections = navLinks
      .map(({ id }) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const manualTarget = manualTargetRef.current;
        if (manualTarget !== null) {
          const targetEntry = entries.find(
            (entry) => entry.target.id === manualTarget && entry.isIntersecting,
          );
          if (targetEntry) {
            setActiveSection(manualTarget);
            clearManualTarget();
            return;
          } else {
            return;
          }
        }

        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visibleSections.length > 0 && window.scrollY >= 180) {
          setActiveSection(visibleSections[0].target.id);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: 0 },
    );

    function handleScroll() {
      if (manualTargetRef.current !== null) return;
      if (window.scrollY < 180) setActiveSection(null);
    }

    function handleManualScroll() {
      clearManualTarget();
    }

    sections.forEach((section) => observer.observe(section));
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("wheel", handleManualScroll, { passive: true });
    window.addEventListener("touchstart", handleManualScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("wheel", handleManualScroll);
      window.removeEventListener("touchstart", handleManualScroll);
      clearManualTarget();
    };
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;

    function handleOutsideInteraction(event: MouseEvent | TouchEvent) {
      if (
        navRef.current &&
        !navRef.current.contains(event.target as Node)
      ) {
        setMobileOpen(false);
      }
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setMobileOpen(false);
    }

    document.addEventListener("mousedown", handleOutsideInteraction);
    document.addEventListener("touchstart", handleOutsideInteraction, {
      passive: true,
    });
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleOutsideInteraction);
      document.removeEventListener("touchstart", handleOutsideInteraction);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [mobileOpen]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setCvOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header
      ref={navRef}
      className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/80 backdrop-blur-md"
    >
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#"
          onClick={() => {
            clearManualTarget();
            setActiveSection(null);
          }}
          className="flex shrink-0 items-center gap-2.5 whitespace-nowrap"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-sky-200/70 bg-sky-50 text-sky-600">
            <LuSnowflake className="h-4 w-4" />
          </span>
          <span className="hidden flex-col sm:flex">
            <span className="font-heading text-sm font-bold leading-tight text-[#0F172A]">
              Salman Faris Alhaitami, S.Kom.
            </span>
            <span className="text-[11px] font-medium leading-tight text-[#475569]">
              Informatics Engineering • Portfolio
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-0.5 lg:flex xl:gap-1" aria-label="Primary">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={link.href}
              onClick={(event) => {
                event.currentTarget.blur();
                handleNavClick(link.id);
              }}
              aria-current={activeSection === link.id ? "location" : undefined}
              className={`relative rounded-full px-1.5 py-1.5 text-xs transition-colors hover:bg-sky-100/80 hover:text-[#0369A1] lg:px-2 xl:px-3 xl:text-sm ${
                activeSection === link.id
                  ? "font-semibold text-[#0284C7]"
                  : "font-medium text-muted-foreground"
              }`}
            >
              {link.label}
              {activeSection === link.id && (
                <MotionSpan
                  layoutId="activeNavSection"
                  className="absolute inset-x-2 -bottom-0.5 h-0.5 rounded-full bg-[#0284C7]"
                  aria-hidden="true"
                />
              )}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <div className="relative hidden shrink-0 lg:block" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setCvOpen((prev) => !prev)}
              aria-expanded={cvOpen}
              aria-haspopup="menu"
              className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-border bg-white px-2 py-1.5 text-[11px] font-semibold text-foreground shadow-sm transition-colors hover:border-sky-200 hover:bg-accent/60 hover:text-accent-foreground xl:px-3 xl:text-xs"
            >
              <LuDownload className="h-3.5 w-3.5 text-ice" />
              <span>Download CV</span>
              <LuChevronDown
                className={`h-3.5 w-3.5 text-muted-foreground transition-transform ${
                  cvOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {cvOpen ? (
              <div
                role="menu"
                className="absolute right-0 mt-2 w-52 overflow-hidden rounded-xl border border-slate-200/90 bg-white/95 p-1.5 shadow-frost-lg backdrop-blur-md"
              >
                <a
                  role="menuitem"
                  href={portfolioData.profile.cvUrlEn}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setCvOpen(false)}
                  className="flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium text-foreground transition-colors hover:bg-accent/70 hover:text-accent-foreground"
                >
                  <LuDownload className="h-3.5 w-3.5 text-ice" />
                  <span>CV - English (PDF)</span>
                </a>
                <a
                  role="menuitem"
                  href={portfolioData.profile.cvUrlId}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setCvOpen(false)}
                  className="flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium text-foreground transition-colors hover:bg-accent/70 hover:text-accent-foreground"
                >
                  <LuDownload className="h-3.5 w-3.5 text-ice" />
                  <span>CV - Indonesian (PDF)</span>
                </a>
              </div>
            ) : null}
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-lg border border-border bg-white p-2 text-foreground transition-colors hover:bg-surface lg:hidden"
            aria-label={
              mobileOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? (
              <LuX className="h-5 w-5" />
            ) : (
              <LuMenu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          className="border-t border-border bg-white/95 px-4 py-4 backdrop-blur-md lg:hidden"
          aria-label="Mobile navigation"
        >
          <div className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={(event) => {
                  event.currentTarget.blur();
                  handleNavClick(link.id);
                  setMobileOpen(false);
                }}
                aria-current={activeSection === link.id ? "location" : undefined}
                className={`relative rounded-lg px-3 py-2 text-sm transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7]/40 ${
                  activeSection === link.id
                    ? "bg-sky-50/90 font-semibold text-[#0284C7]"
                    : "font-medium text-slate-600"
                }`}
              >
                {link.label}
                {activeSection === link.id && (
                  <MotionSpan
                    layoutId="activeNavSection"
                    className="absolute inset-x-3 bottom-0 h-0.5 rounded-full bg-[#0284C7]"
                    aria-hidden="true"
                  />
                )}
              </a>
            ))}
            <div className="mt-2 flex gap-2 border-t border-border pt-3">
              <a
                href={portfolioData.profile.cvUrlEn}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-border bg-surface px-3 py-2 text-xs font-semibold text-foreground"
              >
                <LuDownload className="h-3.5 w-3.5 text-ice" />
                CV - English (PDF)
              </a>
              <a
                href={portfolioData.profile.cvUrlId}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-border bg-surface px-3 py-2 text-xs font-semibold text-foreground"
              >
                <LuDownload className="h-3.5 w-3.5 text-ice" />
                CV - Indonesian (PDF)
              </a>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
