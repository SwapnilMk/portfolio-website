import { Footer } from "@/components/landing/footer";
import { PaperFrame } from "@/components/shared/paper-frame";
import { ArrowUpRight } from "@/components/shared/site-icons";
import { projectsConfig } from "@/config/projects";
import { cn } from "@/lib/utils";
import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Works",
  description:
    "All projects and case studies by Swapnil Mahadik — full-stack SaaS platforms, AI tools, e-commerce storefronts, and web applications.",
};

export default function ProjectsPage() {
  const projects = projectsConfig
    .filter((p) => p.enabled !== false)
    .sort((a, b) => a.order - b.order);

  return (
    <>
      <main id="main-content" className="bg-background min-h-dvh pt-16">
        <div className="px-6 pb-6">
          <Link
            href="/"
            className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1.5 font-mono text-xs transition-colors"
          >
            <ArrowLeft className="size-3.5" />
            Back home
          </Link>
          <h1 className="mt-4 font-serif text-3xl font-medium italic">
            All Works
          </h1>
          <p className="text-muted-foreground mt-1 text-sm">
            {projects.length} shipped projects, SaaS platforms, and full-stack
            builds — click any project for case study details and screenshots.
          </p>
        </div>

        <section className="border-t border-dashed">
          <div className="divide-y">
            {projects.map((project) => (
              <article
                key={project.id}
                className="group hover:bg-muted/15 px-6 py-6 transition-colors"
              >
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-[220px_1fr] sm:items-start">
                  <Link
                    href={`/project/${project.id}`}
                    className="block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
                    aria-label={`View ${project.title} details`}
                  >
                    <PaperFrame className="aspect-[16/10] w-full overflow-hidden">
                      <Image
                        src={project.image}
                        alt={project.imageAlt}
                        fill
                        sizes="(min-width: 640px) 220px, 100vw"
                        className={cn(
                          "object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]",
                          project.imageTone === "light" &&
                            "dark:[filter:invert(0.9)_hue-rotate(180deg)]",
                        )}
                      />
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
        </section>
      </main>
      <Footer />
    </>
  );
}
