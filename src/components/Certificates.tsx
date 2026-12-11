import { useState } from 'react';
import { LuAward, LuExternalLink, LuMaximize2 } from 'react-icons/lu';
import { portfolioData } from '../data/portfolioData';
import { ImageModal } from './ImageModal';
import { SectionHeading } from './SectionHeading';
import { ScrollReveal } from './ScrollReveal';

export function Certificates() {
  const [modalState, setModalState] = useState<{
    images: string[];
    index: number;
    title: string;
  } | null>(null);

  return (
    <section id="certifications" className="border-b border-border bg-background py-16 sm:py-20">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
        <SectionHeading
          id="certifications-heading"
          eyebrow="Credentials"
          title="Certifications & Training"
          description="Verified industry certifications in AI, data science, algorithms, and software engineering."
        />
        </ScrollReveal>

        <ScrollReveal delay={0.08}>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[...portfolioData.certifications]
            .sort(
              (a, b) =>
                Number(b.id.slice("cert-".length)) -
                Number(a.id.slice("cert-".length)),
            )
            .map((cert) => {
            const certImages =
              cert.imagesUrl && cert.imagesUrl.length > 0
                ? cert.imagesUrl
                : cert.imageUrl
                  ? [cert.imageUrl]
                  : [];
            const previewImage = certImages[0];

            return (
              <article
                key={cert.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-white/75 shadow-frost backdrop-blur-md transition-all duration-200 hover:-translate-y-1 hover:border-sky-300 hover:shadow-[0_1px_2px_rgb(15_23_42/0.04),0_20px_40px_-20px_rgb(2_132_199/0.28)]"
              >
                {previewImage ? (
                  <button
                    type="button"
                    onClick={() =>
                      setModalState({
                        images: certImages,
                        index: 0,
                        title: cert.name,
                      })
                    }
                    className="relative aspect-[4/3] w-full overflow-hidden border-b border-slate-100 bg-slate-50/90 p-2.5 text-left"
                    aria-label={`Enlarge ${cert.name} certificate`}
                  >
                    <img
                      src={previewImage}
                      alt={cert.name}
                      loading="lazy"
                      className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                    <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-lg border border-white/80 bg-white/80 px-2 py-1 text-[11px] font-medium text-foreground opacity-0 shadow-sm backdrop-blur-sm transition-opacity group-hover:opacity-100">
                      <LuMaximize2 className="h-3 w-3 text-ice" />
                      View
                    </span>
                  </button>
                ) : null}

                <div className="flex flex-1 flex-col p-5">
                  <div className="mb-2 flex items-center justify-between gap-2 text-xs text-muted-foreground">
                    <span className="inline-flex items-center gap-1 font-semibold text-ice">
                      <LuAward className="h-3.5 w-3.5" />
                      {cert.issuer}
                    </span>
                    <span>{cert.issuedYear}</span>
                  </div>

                  <h3 className="font-heading text-sm font-bold leading-snug text-foreground">
                    {cert.name}
                  </h3>

                  {cert.credentialUrl ? (
                    <div className="mt-4 border-t border-border pt-3">
                      <a
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-ice transition-colors hover:text-accent-foreground"
                      >
                        <LuExternalLink className="h-3.5 w-3.5" />
                        <span>Verify Credential</span>
                      </a>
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
