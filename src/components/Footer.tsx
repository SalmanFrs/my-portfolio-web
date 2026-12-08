import { LuArrowUp } from "react-icons/lu";
import { portfolioData } from "../data/portfolioData";

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-border bg-background py-8">
      <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-4 px-4 text-center text-xs text-muted-foreground sm:flex-row sm:px-6 sm:text-left lg:px-8">
        <div className="space-y-1">
          <p className="text-sm">
            <span className="font-semibold text-foreground">
              {portfolioData.profile.fullName}, S.Kom.
            </span>{" "}
            <span className="text-ice">•</span>{" "}
            <span>Informatics Engineering</span>
          </p>
          <p>
            &copy; {CURRENT_YEAR} {portfolioData.profile.fullName}. All rights
            reserved.
          </p>
        </div>

        <button
          type="button"
          onClick={scrollToTop}
          className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-white px-3 py-1.5 font-semibold text-foreground transition-colors hover:border-sky-200 hover:text-ice"
        >
          <span>Back to top</span>
          <LuArrowUp className="h-3.5 w-3.5 text-ice" />
        </button>
      </div>
    </footer>
  );
}
