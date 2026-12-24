"use client";

import { PaperFrame } from "@/components/shared/paper-frame";
import { PortfolioSticker } from "@/components/shared/portfolio-sticker";
import { ArrowUpRight } from "@/components/shared/site-icons";
import type { Project } from "@/config/types";
import { cn } from "@/lib/utils";
import { ImageIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";

const FILTER_PILLS = [
  "All",
  "Next.js",
  "AI",
  "MERN",
  "AWS",
  "TypeScript",
  "React",
  "Vue.js",
] as const;

function matchesFilter(project: Project, filter: string): boolean {
  if (filter === "All") return true;
  if (filter === "AI") {
    return (
      project.category.toLowerCase().includes("ai") ||
      project.tags.some((t) => /ai|langchain|claude/i.test(t))
    );
  }
  if (filter === "MERN") {
    return (
      project.tags.includes("MongoDB") &&
      project.tags.includes("React") &&
      project.tags.includes("Node.js")
    );
  }
  return (
    project.category.toLowerCase() === filter.toLowerCase() ||
    project.tags.some((t) => t.toLowerCase() === filter.toLowerCase())
  );
}

export function ProjectsFilterList({ projects }: { projects: Project[] }) {
  const [selected, setSelected] = useState<string>("All");

  const filtered = useMemo(
    () => projects.filter((project) => matchesFilter(project, selected)),
    [projects, selected],
  );

  return (
    <>
      <div className="flex flex-wrap items-center gap-2 px-6 pb-5">
        <PortfolioSticker name="pills" size={18} className="mr-0.5 shrink-0" />
        {FILTER_PILLS.map((pill) => {
          const active = selected === pill;
          return (
            <button
              key={pill}
              type="button"
              onClick={() => setSelected(pill)}
              aria-pressed={active}
              className={cn(
                "cursor-pointer rounded-full border px-3 py-1 font-mono text-xs transition-colors",
                active
                  ? "border-foreground bg-foreground text-background"
                  : "border-border bg-background text-muted-foreground hover:bg-muted hover:text-foreground",
              )}
            >
              {pill}
            </button>
          );
        })}
      </div>

      <section className="border-t border-dashed">
        {filtered.length === 0 ? (
          <p className="text-muted-foreground px-6 py-12 text-center font-mono text-xs">
            No projects match &ldquo;{selected}&rdquo;.
          </p>
        ) : (
          <div className="divide-y">
            {filtered.map((project) => (
              <article
                key={project.id}
                className="group hover:bg-muted/15 px-6 py-6 transition-colors"
              >
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-[220px_1fr] sm:items-start">
                  <Link
                    href={`/project/${project.id}`}
                    className="focus-visible:outline-ring block focus-visible:outline-2 focus-visible:outline-offset-4"
                    aria-label={`View ${project.title} details`}
                  >
                    <PaperFrame className="aspect-[16/10] w-full overflow-hidden">
                      {project.image ? (
                        <Image
                          src={project.image}
                          alt={project.imageAlt ?? project.title}
                          fill
                          sizes="(min-width: 640px) 220px, 100vw"
                          className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                      ) : (
                        <div className="text-muted-foreground flex h-full w-full items-center justify-center">
                          <ImageIcon
                            aria-hidden="true"
                            className="size-8 stroke-[1.25]"
                          />
                        </div>
                      )}
                    </PaperFrame>
                  </Link>

                  <div className="min-w-0 space-y-2.5">
                    <div className="text-muted-foreground flex flex-wrap items-center gap-2 font-mono text-[11px]">
                      <span>{project.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.year}</span>
                      <span aria-hidden="true">·</span>
                      <span className="border-border text-foreground rounded-full border px-2 py-0.5 capitalize">
                        {project.status}
                      </span>
                    </div>

                    <div>
                      <Link
                        href={`/project/${project.id}`}
                        className="text-foreground group-hover:text-primary inline-flex items-center gap-1 text-base font-semibold transition-colors"
                      >
                        {project.title}
                        <ArrowUpRight className="size-3.5 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                      </Link>
                      <p className="text-muted-foreground mt-0.5 text-xs">
                        {project.tagline}
                      </p>
                    </div>

                    <p className="text-muted-foreground line-clamp-2 text-xs leading-relaxed sm:text-sm">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                      {project.tags.slice(0, 5).map((tag) => (
                        <span
                          key={tag}
                          className="border-border bg-muted/40 text-muted-foreground rounded-full border px-2 py-0.5 font-mono text-[10px]"
                        >
                          {tag}
                        </span>
                      ))}
                      {project.tags.length > 5 && (
                        <span className="text-muted-foreground font-mono text-[10px]">
                          +{project.tags.length - 5}
                        </span>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pt-1 font-mono text-xs">
                      <Link
                        href={`/project/${project.id}`}
                        className="text-foreground hover:text-primary inline-flex items-center gap-1 underline underline-offset-4 transition-colors"
                      >
                        View details
                        <ArrowUpRight className="size-3" />
                      </Link>
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1 transition-colors"
                        >
                          Live site
                          <ArrowUpRight className="size-3" />
                        </a>
                      )}
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1 transition-colors"
                        >
                          GitHub
                          <ArrowUpRight className="size-3" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
