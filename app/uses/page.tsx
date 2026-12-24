import { Footer } from "@/components/landing/footer";
import { PortfolioSticker } from "@/components/shared/portfolio-sticker";
import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Uses",
  description:
    "The editor, terminal, dev tools, software stack, and hardware setup Swapnil Mahadik uses daily.",
};

const USES_SECTIONS = [
  {
    title: "Editor & IDE",
    items: [
      {
        name: "VS Code & Cursor",
        detail:
          "Primary editors for TypeScript, Next.js, and Node.js builds with Vim-free fast keyboard navigation and AI-assisted refactoring.",
      },
      {
        name: "Typography & Theme",
        detail:
          "Geist Mono / JetBrains Mono with ligatures enabled, paired with clean high-contrast dark and light themes.",
      },
      {
        name: "Core Extensions",
        detail:
          "ESLint, Prettier, Tailwind CSS IntelliSense, Prisma, Error Lens, and GitLens.",
      },
    ],
  },
  {
    title: "Terminal & DevOps",
    items: [
      {
        name: "Windows Terminal + PowerShell",
        detail:
          "Daily shell environment for Git workflows, monorepo builds, and local Next.js/Node servers.",
      },
      {
        name: "Docker & AWS CLI",
        detail:
          "Containerizing backend services, managing S3/SES/EC2 deployments, and testing Redis/PostgreSQL locally.",
      },
      {
        name: "Git & GitHub Actions",
        detail:
          "Automated lint, TypeScript checks, and CI/CD deployment pipelines to Vercel and AWS.",
      },
    ],
  },
  {
    title: "Daily Stack & Tools",
    items: [
      {
        name: "Next.js, React & TypeScript",
        detail:
          "Go-to frontend and full-stack framework using App Router, Server Components, and strict type safety.",
      },
      {
        name: "Tailwind CSS & shadcn/ui",
        detail:
          "Composable, accessible UI primitives and utility-first styling without fighting heavy CSS overrides.",
      },
      {
        name: "Node.js, Express, Prisma & MongoDB / PostgreSQL",
        detail:
          "Backend APIs, WebAuthn auth flows, Redis caching, Bull Queue jobs, and relational/document modeling.",
      },
      {
        name: "Postman, Figma & Linear",
        detail:
          "API testing, inspecting design specs, and keeping product tasks structured.",
      },
    ],
  },
  {
    title: "Hardware & Desk",
    items: [
      {
        name: "Primary Workstation",
        detail:
          "Windows development laptop paired with an external display for side-by-side code, terminal, and browser testing.",
      },
      {
        name: "Peripherals",
        detail:
          "Tactile mechanical keyboard for long coding sessions and over-ear headphones for deep-focus music.",
      },
    ],
  },
];

export default function UsesPage() {
  return (
    <>
      <main id="main-content" className="bg-background min-h-dvh pt-16">
        <div className="space-y-4 px-6 pb-8">
          <Link
            href="/"
            className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1.5 font-mono text-xs transition-colors"
          >
            <ArrowLeft className="size-3.5" />
            Back home
          </Link>

          <h1 className="font-serif text-3xl font-medium italic sm:text-4xl">
            Uses &amp; Setup
          </h1>
          <p className="text-muted-foreground max-w-xl text-sm leading-relaxed">
            A living list of the editor, terminal, tools, and stack I rely on
            every day to design, build, and ship full-stack software.
          </p>
        </div>

        {USES_SECTIONS.map((section) => (
          <section
            key={section.title}
            className="border-t border-dashed pt-6 pb-2"
          >
            <h2 className="section-heading">{section.title}</h2>
            <div className="divide-y border-t">
              {section.items.map((item) => (
                <div key={item.name} className="px-6 py-4">
                  <h3 className="text-foreground flex items-center gap-2 text-sm font-semibold">
                    {item.name === "VS Code & Cursor" && (
                      <PortfolioSticker name="models" size={18} />
                    )}
                    {item.name === "Typography & Theme" && (
                      <PortfolioSticker name="theme" size={18} />
                    )}
                    {item.name === "Tailwind CSS & shadcn/ui" && (
                      <PortfolioSticker name="blur" size={18} />
                    )}
                    <span>{item.name}</span>
                  </h3>
                  <p className="text-muted-foreground mt-1 text-xs leading-relaxed sm:text-sm">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </section>
        ))}
      </main>
      <Footer />
    </>
  );
}
