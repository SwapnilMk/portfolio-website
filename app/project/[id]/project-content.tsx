"use client";

import {
  ArrowDoodle,
  CodeDoodle,
  handwriting,
} from "@/components/shared/doodles";
import { PaperFrame } from "@/components/shared/paper-frame";
import { PortfolioSticker } from "@/components/shared/portfolio-sticker";
import { ShareActions } from "@/components/shared/share-actions";
import { ArrowUpRight } from "@/components/shared/site-icons";
import { Button } from "@/components/ui/button";
import { projectsSectionConfig } from "@/config/projects";
import { socialsConfig } from "@/config/socials";
import type { Project } from "@/config/types";
import { trackEvent } from "@/lib/analytics";
import { revealVariants } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { m, useReducedMotion, type Variants } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState, type ReactNode } from "react";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.06, delayChildren: 0.04 },
  },
};

const itemVariants = revealVariants({ y: 10 });

const pillClass = "group h-9 gap-1.5 rounded-full px-4 text-[13px]";
const quietLinkClass =
  "micro-transition rounded-sm text-foreground underline underline-offset-4 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring";

const MVP_X_DM_URL =
  socialsConfig.find((social) => social.id === "x" && social.enabled !== false)
    ?.href ?? "https://x.com/Swapy_mk";

const MVP_EMAIL_URL =
  socialsConfig.find(
    (social) => social.id === "email" && social.enabled !== false,
  )?.href ?? "mailto:mswapnil218@gmail.com";
export function ProjectContent({
  project,
  weeklyDownloads,
  renderedContent,
}: {
  project: Project;
  weeklyDownloads?: number | null;
  renderedContent?: ReactNode;
}) {
  const shouldReduceMotion = useReducedMotion();
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const galleryImages =
    project.gallery && project.gallery.length > 0
      ? project.gallery
      : [{ src: project.image, alt: project.imageAlt, caption: project.tagline }];

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % galleryImages.length,
        );
      }
      if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + galleryImages.length) % galleryImages.length,
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex, galleryImages.length]);

  return (
    <m.main
      id="main-content"
      variants={containerVariants}
      initial={shouldReduceMotion ? "visible" : "hidden"}
      animate="visible"
      data-project-page=""
      className="bg-background relative flex min-h-dvh flex-col justify-center overflow-x-clip px-5 pt-16 pb-24 md:pb-16"
    >
      <article className="mx-auto flex w-full max-w-2xl flex-col">
        <m.div variants={itemVariants} className="mb-8 flex items-center justify-between gap-4">
          <Link
            href="/projects"
            className="group text-muted-foreground hover:text-foreground focus-visible:text-foreground focus-visible:ring-ring inline-flex min-h-11 items-center gap-1.5 rounded-sm transition-colors focus-visible:ring-1 focus-visible:outline-none"
          >
            <PortfolioSticker
              name="work-closed"
              className="size-7 motion-safe:transition-transform motion-safe:group-focus-visible:-rotate-6 motion-safe:pointer-fine:group-hover:-rotate-6"
            />
            <span className={cn(handwriting.className, "text-xl leading-none")}>
              All works
            </span>
          </Link>
          <Link
            href="/"
            className="text-muted-foreground hover:text-foreground font-mono text-xs transition-colors"
          >
            Home
          </Link>
        </m.div>

        <m.header variants={itemVariants} className="space-y-3">
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-muted-foreground">
            <span>{project.category}</span>
            <span aria-hidden="true">·</span>
            <span>{project.year}</span>
            <span aria-hidden="true">·</span>
            <span className="rounded-full border border-border px-2 py-0.5 text-[11px] capitalize text-foreground">
              {project.status}
            </span>
          </div>
          <h1 className="text-foreground text-2xl leading-tight font-bold tracking-tight sm:text-3xl">
            {project.title}
          </h1>
          <p className="text-muted-foreground text-[15px] leading-relaxed">
            {project.description}
          </p>

          {(project.liveUrl || project.githubUrl) && (
            <div className="flex flex-wrap items-center gap-2 pt-1">
              {project.liveUrl && (
                <Button
                  asChild
                  className={`${pillClass} bg-foreground text-background hover:bg-foreground/85 [a]:hover:bg-foreground/85`}
                >
                  <Link
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => {
                      trackEvent("project_live_preview_clicked", {
                        project_id: project.id,
                        live_url: project.liveUrl!,
                      });
                    }}
                  >
                    {projectsSectionConfig.liveButtonLabel}
                    <ArrowDoodle className="size-4" />
                  </Link>
                </Button>
              )}
              {project.githubUrl && (
                <Button asChild variant="secondary" className={pillClass}>
                  <Link
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => {
                      trackEvent("project_source_code_clicked", {
                        project_id: project.id,
                        github_url: project.githubUrl!,
                      });
                    }}
                  >
                    <CodeDoodle className="size-4" />
                    {projectsSectionConfig.sourceButtonLabel}
                  </Link>
                </Button>
              )}
            </div>
          )}

          {project.tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5 pt-1">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-border bg-muted/40 px-2.5 py-0.5 font-mono text-[11px] text-muted-foreground"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </m.header>

        <m.div variants={itemVariants} className="pt-5">
          <div className="w-full">
            <button
              type="button"
              onClick={() => setLightboxIndex(0)}
              className="block w-full cursor-zoom-in text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
              aria-label={`View ${project.title} screenshot`}
            >
              <PaperFrame className="aspect-[16/10] w-full">
                <Image
                  src={project.image}
                  alt={project.imageAlt}
                  fill
                  sizes="(min-width: 768px) 672px, 100vw"
                  className={cn(
                    "object-cover object-top transition-transform duration-300 hover:scale-[1.01]",
                    project.imageTone === "light" &&
                      "dark:[filter:invert(0.9)_hue-rotate(180deg)]",
                  )}
                  priority
                />
              </PaperFrame>
            </button>
            {weeklyDownloads != null && project.npmPackage && (
              <div className="mt-2 flex justify-end pr-1">
                <a
                  href={`https://www.npmjs.com/package/${project.npmPackage}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    handwriting.className,
                    "text-muted-foreground hover:text-foreground focus-visible:text-foreground focus-visible:ring-ring inline-block -rotate-1 rounded-sm text-[17px] leading-none transition-colors focus-visible:ring-1 focus-visible:outline-none motion-reduce:rotate-0",
                  )}
                >
                  {weeklyDownloads.toLocaleString("en-US")} npm downloads last
                  week
                </a>
              </div>
            )}
          </div>
        </m.div>

        {renderedContent && (
          <m.div variants={itemVariants} className="pt-4">
            <div className="prose text-muted-foreground max-w-none text-[15px] leading-7 [&_h2]:mt-8 [&_h2]:mb-3 [&_h2]:border-t [&_h2]:border-dashed [&_h2]:pt-6 [&_h2]:text-base [&_h2]:font-semibold [&_h2]:text-foreground [&_h3]:mt-5 [&_h3]:mb-2 [&_h3]:text-sm [&_h3]:font-semibold [&_h3]:text-foreground [&_p]:my-3 [&_table]:my-4 [&_ul]:my-3">
              {renderedContent}
            </div>
          </m.div>
        )}

        {galleryImages.length > 1 && (
          <m.section
            variants={itemVariants}
            className="mt-8 border-t border-dashed pt-6"
            aria-label="Project screenshots"
          >
            <h2 className="mb-3 font-mono text-xs uppercase tracking-wider text-muted-foreground">
              Screenshots ({galleryImages.length})
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {galleryImages.map((item, idx) => (
                <button
                  key={item.src}
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className="group cursor-zoom-in space-y-1.5 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
                >
                  <PaperFrame className="aspect-[16/10] w-full overflow-hidden">
                    <Image
                      src={item.src}
                      alt={item.alt}
                      fill
                      sizes="(min-width: 640px) 320px, 100vw"
                      className={cn(
                        "object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]",
                        project.imageTone === "light" &&
                          "dark:[filter:invert(0.9)_hue-rotate(180deg)]",
                      )}
                    />
                  </PaperFrame>
                  {item.caption && (
                    <p className="font-mono text-[11px] text-muted-foreground transition-colors group-hover:text-foreground">
                      {item.caption}
                    </p>
                  )}
                </button>
              ))}
            </div>
          </m.section>
        )}

        <m.div variants={itemVariants} className="mt-8">
          <ShareActions
            title={`${project.title} — ${project.tagline}`}
            path={`/project/${project.id}`}
          />
        </m.div>

        <m.footer
          variants={itemVariants}
          className="text-muted-foreground mt-6 flex flex-wrap items-center gap-x-2 gap-y-1 border-t border-dashed pt-3.5 text-xs"
        >
          <span>{projectsSectionConfig.mvpInquiryPrompt}</span>
          <a
            href={MVP_X_DM_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => {
              trackEvent("mvp_inquiry_clicked", {
                source: project.id,
                channel: "x",
              });
            }}
            className={quietLinkClass}
          >
            {projectsSectionConfig.mvpInquiryActionLabel}
            <ArrowUpRight aria-hidden className="ml-0.5 inline size-3" />
            <span className="sr-only">, opens in a new tab</span>
          </a>
          <span aria-hidden="true">·</span>
          <a
            href={MVP_EMAIL_URL}
            onClick={() => {
              trackEvent("mvp_inquiry_clicked", {
                source: project.id,
                channel: "email",
              });
            }}
            className={quietLinkClass}
          >
            {projectsSectionConfig.mvpInquiryEmailLabel}
          </a>
        </m.footer>
      </article>

      {lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={galleryImages[lightboxIndex]?.alt ?? project.title}
          onClick={() => setLightboxIndex(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-background/90 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex w-full max-w-4xl flex-col gap-3"
          >
            <div className="flex items-center justify-between">
              <p className="font-mono text-xs text-muted-foreground">
                {galleryImages[lightboxIndex]?.caption ??
                  galleryImages[lightboxIndex]?.alt}{" "}
                ({lightboxIndex + 1}/{galleryImages.length})
              </p>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close screenshot preview"
                className="inline-flex size-8 cursor-pointer items-center justify-center rounded-full border border-border bg-background text-foreground transition-colors hover:bg-muted"
              >
                <X className="size-4" />
              </button>
            </div>

            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-border bg-card shadow-xl">
              <Image
                src={galleryImages[lightboxIndex].src}
                alt={galleryImages[lightboxIndex].alt}
                fill
                sizes="(min-width: 1024px) 896px, 100vw"
                className={cn(
                  "object-contain",
                  project.imageTone === "light" &&
                    "dark:[filter:invert(0.9)_hue-rotate(180deg)]",
                )}
              />
            </div>

            {galleryImages.length > 1 && (
              <div className="flex items-center justify-between">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex(
                      (lightboxIndex - 1 + galleryImages.length) %
                        galleryImages.length,
                    )
                  }
                  className="inline-flex h-8 cursor-pointer items-center gap-1 rounded-full border border-border bg-background px-3 font-mono text-xs text-foreground transition-colors hover:bg-muted"
                >
                  <ChevronLeft className="size-3.5" />
                  Prev
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex((lightboxIndex + 1) % galleryImages.length)
                  }
                  className="inline-flex h-8 cursor-pointer items-center gap-1 rounded-full border border-border bg-background px-3 font-mono text-xs text-foreground transition-colors hover:bg-muted"
                >
                  Next
                  <ChevronRight className="size-3.5" />
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </m.main>
  );
}
