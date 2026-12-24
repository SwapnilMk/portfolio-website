import { Footer } from "@/components/landing/footer";
import { ProjectsFilterList } from "@/components/landing/projects-filter-list";
import { PortfolioSticker } from "@/components/shared/portfolio-sticker";
import { projectsConfig } from "@/config/projects";
import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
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
        <div className="px-6 pb-4">
          <Link
            href="/"
            className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1.5 font-mono text-xs transition-colors"
          >
            <ArrowLeft className="size-3.5" />
            Back home
          </Link>
          <h1 className="mt-4 flex items-center gap-2.5 font-serif text-3xl font-medium italic">
            <PortfolioSticker name="folder" size={24} />
            <span>All Works</span>
          </h1>
          <p className="text-muted-foreground mt-1 text-sm">
            {projects.length} shipped projects, SaaS platforms, and full-stack
            builds — filter by stack or click any project for case study
            details.
          </p>
        </div>

        <ProjectsFilterList projects={projects} />
      </main>
      <Footer />
    </>
  );
}
