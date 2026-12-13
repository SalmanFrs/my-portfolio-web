import { useEffect } from "react";

export function NotFound() {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = "404 — Page Not Found | Salman Faris Alhaitami";

    return () => {
      document.title = previousTitle;
    };
  }, []);

  return (
    <main className="relative flex min-h-screen flex-1 flex-col items-center justify-center overflow-hidden bg-background px-4 py-16 text-center sm:px-6">
      <div
        aria-hidden="true"
        className="frost-grid pointer-events-none absolute inset-0"
      />
      <div className="relative mx-auto flex w-full max-w-xl flex-col items-center">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0284C7]">
          Error 404
        </p>
        <p
          aria-hidden="true"
          className="mt-5 font-heading text-8xl font-bold leading-none tracking-[-0.08em] text-[#0F172A] sm:text-9xl"
        >
          404
        </p>
        <h1 className="mt-6 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
          This page could not be found.
        </h1>
        <p className="mt-3 max-w-md text-sm leading-6 text-[#475569] sm:text-base">
          The URL you entered is unavailable or may have moved.
        </p>
        <div className="mt-8 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
          <a
            href="/"
            className="inline-flex min-h-11 items-center justify-center rounded-lg bg-[#0369A1] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#075985] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] focus-visible:ring-offset-2"
          >
            Back to Portfolio
          </a>
          <a
            href="/#projects"
            className="inline-flex min-h-11 items-center justify-center rounded-lg border border-border bg-white px-5 py-2.5 text-sm font-semibold text-[#0369A1] transition-colors hover:border-sky-200 hover:bg-sky-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] focus-visible:ring-offset-2"
          >
            View Projects
          </a>
        </div>
      </div>
    </main>
  );
}
