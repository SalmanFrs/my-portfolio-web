import { useEffect } from "react";
import { LuChevronLeft, LuChevronRight, LuX } from "react-icons/lu";

interface ImageModalProps {
  isOpen: boolean;
  images: string[];
  currentIndex: number;
  onIndexChange: (index: number) => void;
  title: string;
  onClose: () => void;
}

export function ImageModal({
  isOpen,
  images,
  currentIndex,
  onIndexChange,
  title,
  onClose,
}: ImageModalProps) {
  const total = images.length;
  const hasMultiple = total > 1;

  const handlePrev = () => {
    if (!hasMultiple) return;
    onIndexChange((currentIndex - 1 + total) % total);
  };

  const handleNext = () => {
    if (!hasMultiple) return;
    onIndexChange((currentIndex + 1) % total);
  };

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft" && total > 1) {
        onIndexChange((currentIndex - 1 + total) % total);
      }
      if (e.key === "ArrowRight" && total > 1) {
        onIndexChange((currentIndex + 1) % total);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, currentIndex, total, onIndexChange, onClose]);

  if (!isOpen || total === 0) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${title} image preview`}
      onClick={onClose}
      className="fixed inset-0 z-50 flex flex-col justify-between bg-slate-950/75 p-4 backdrop-blur-md sm:p-6"
    >
      {/* Top Bar: Judul, Indikator Halaman & Tombol Close */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="mx-auto flex w-full max-w-5xl items-center justify-between gap-3 rounded-2xl border border-white/20 bg-white/90 px-4 py-2.5 shadow-frost backdrop-blur-md"
      >
        <div className="flex min-w-0 items-center gap-2.5">
          <h3 className="truncate font-heading text-sm font-bold text-foreground sm:text-base">
            {title}
          </h3>
          {hasMultiple ? (
            <span className="shrink-0 rounded-full border border-sky-200 bg-sky-50 px-2.5 py-0.5 text-xs font-semibold text-ice">
              {currentIndex + 1} / {total}
            </span>
          ) : null}
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close preview"
          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border bg-white text-foreground transition-colors hover:border-sky-300 hover:bg-sky-50 hover:text-ice"
        >
          <LuX className="h-4 w-4" />
        </button>
      </div>

      {/* Area Tengah: Gambar Utuh + Panah Samping (Desktop) */}
      <div className="relative mx-auto my-auto flex w-full max-w-5xl items-center justify-center py-3">
        {hasMultiple ? (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handlePrev();
            }}
            aria-label="Previous image"
            className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/30 bg-white/90 text-foreground shadow-frost transition-all hover:scale-105 hover:border-sky-300 hover:text-ice sm:inline-flex"
          >
            <LuChevronLeft className="h-5 w-5" />
          </button>
        ) : null}

        <div
          onClick={(e) => e.stopPropagation()}
          className="mx-auto flex max-h-[72vh] w-full max-w-4xl items-center justify-center overflow-hidden rounded-2xl border border-white/30 bg-white p-2 shadow-frost-lg sm:mx-4 sm:p-3"
        >
          <img
            src={images[currentIndex]}
            alt={`${title} (${currentIndex + 1} of ${total})`}
            className="max-h-[68vh] w-auto max-w-full rounded-xl object-contain"
          />
        </div>

        {hasMultiple ? (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleNext();
            }}
            aria-label="Next image"
            className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/30 bg-white/90 text-foreground shadow-frost transition-all hover:scale-105 hover:border-sky-300 hover:text-ice sm:inline-flex"
          >
            <LuChevronRight className="h-5 w-5" />
          </button>
        ) : null}
      </div>

      {/* Bottom Bar: Kontrol Navigasi Khusus Mobile + Petunjuk Tutup */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="mx-auto flex w-full max-w-5xl flex-col items-center gap-2"
      >
        {hasMultiple ? (
          <div className="flex items-center gap-3 rounded-full border border-white/25 bg-white/90 px-3 py-1.5 shadow-frost backdrop-blur-md sm:hidden">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous image"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border bg-white text-foreground active:scale-95"
            >
              <LuChevronLeft className="h-4 w-4" />
            </button>
            <span className="min-w-[3rem] text-center text-xs font-semibold text-foreground">
              {currentIndex + 1} / {total}
            </span>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next image"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border bg-white text-foreground active:scale-95"
            >
              <LuChevronRight className="h-4 w-4" />
            </button>
          </div>
        ) : null}

        <p className="text-center text-[11px] text-white/80">
          Tap outside image to close
        </p>
      </div>
    </div>
  );
}
