"use client";

import { PaperFrame } from "@/components/shared/paper-frame";
import { ArrowUpRight } from "@/components/shared/site-icons";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";

export interface CertificationGalleryItem {
  id: string;
  title: string;
  domain: string;
  date?: string;
  url: string;
  image?: string;
}

export function CertificationsGallery({
  items,
}: {
  items: CertificationGalleryItem[];
}) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const imageItems = items.filter((item) => Boolean(item.image));

  useEffect(() => {
    if (lightboxIndex === null || imageItems.length === 0) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % imageItems.length,
        );
      }
      if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + imageItems.length) % imageItems.length,
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex, imageItems.length]);

  return (
    <section className="border-t border-dashed px-6 py-8">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        {items.map((item) => {
          const imgIndex = item.image
            ? imageItems.findIndex((x) => x.id === item.id)
            : -1;
          const hasVerifyUrl = Boolean(item.url && item.url !== "#");

          return (
            <article
              key={item.id}
              className="group hover:bg-muted/15 flex flex-col gap-3 rounded-lg border border-dashed p-4 transition-colors"
            >
              {item.image && (
                <button
                  type="button"
                  onClick={() => setLightboxIndex(imgIndex)}
                  aria-label={`View ${item.title} certificate`}
                  className="focus-visible:outline-ring block w-full cursor-zoom-in text-left focus-visible:outline-2 focus-visible:outline-offset-4"
                >
                  <PaperFrame className="bg-muted/20 aspect-[16/11] w-full overflow-hidden">
                    <Image
                      src={item.image}
                      alt={`${item.title} — ${item.domain}`}
                      fill
                      sizes="(min-width: 640px) 320px, 100vw"
                      className="object-cover object-center transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </PaperFrame>
                </button>
              )}

              <div className="flex flex-1 flex-col justify-between gap-2">
                <div>
                  <h2 className="text-foreground text-sm leading-snug font-semibold">
                    {item.title}
                  </h2>
                  <p className="text-muted-foreground mt-1 font-mono text-xs">
                    {item.domain}
                    {item.date ? ` · ${item.date}` : ""}
                  </p>
                </div>

                {hasVerifyUrl && (
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-foreground hover:text-primary inline-flex w-fit items-center gap-1 font-mono text-xs underline underline-offset-4 transition-colors"
                  >
                    Verify credential
                    <ArrowUpRight className="size-3" />
                  </a>
                )}
              </div>
            </article>
          );
        })}
      </div>

      {lightboxIndex !== null && imageItems[lightboxIndex]?.image && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={imageItems[lightboxIndex].title}
          onClick={() => setLightboxIndex(null)}
          className="bg-background/90 fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex w-full max-w-4xl flex-col gap-3"
          >
            <div className="flex items-center justify-between gap-4">
              <p className="text-muted-foreground truncate font-mono text-xs">
                {imageItems[lightboxIndex].title} ·{" "}
                {imageItems[lightboxIndex].domain} ({lightboxIndex + 1}/
                {imageItems.length})
              </p>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close certificate preview"
                className="border-border bg-background text-foreground hover:bg-muted inline-flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-full border transition-colors"
              >
                <X className="size-4" />
              </button>
            </div>

            <div className="border-border bg-card relative aspect-[16/11] w-full overflow-hidden rounded-lg border shadow-xl">
              <Image
                src={imageItems[lightboxIndex].image!}
                alt={imageItems[lightboxIndex].title}
                fill
                sizes="(min-width: 1024px) 896px, 100vw"
                className="object-contain"
              />
            </div>

            {imageItems.length > 1 && (
              <div className="flex items-center justify-between">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex(
                      (lightboxIndex - 1 + imageItems.length) %
                        imageItems.length,
                    )
                  }
                  className="border-border bg-background text-foreground hover:bg-muted inline-flex h-8 cursor-pointer items-center gap-1 rounded-full border px-3 font-mono text-xs transition-colors"
                >
                  <ChevronLeft className="size-3.5" />
                  Prev
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex((lightboxIndex + 1) % imageItems.length)
                  }
                  className="border-border bg-background text-foreground hover:bg-muted inline-flex h-8 cursor-pointer items-center gap-1 rounded-full border px-3 font-mono text-xs transition-colors"
                >
                  Next
                  <ChevronRight className="size-3.5" />
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
