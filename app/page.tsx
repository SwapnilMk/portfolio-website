import { About } from "@/components/landing/about";
import { Blog } from "@/components/landing/blog";
import { Bookmarks } from "@/components/landing/bookmarks";
import { Bookshelf } from "@/components/landing/bookshelf";
import { Certifications } from "@/components/landing/certifications";
import { Education } from "@/components/landing/education";
import { Experience } from "@/components/landing/experience";
import { Favourites } from "@/components/landing/favourites";
import { Footer } from "@/components/landing/footer";
import { GitHubSection } from "@/components/landing/github-section";
import { Guestbook } from "@/components/landing/guestbook";
import { Hero } from "@/components/landing/hero";
import { HowIWork } from "@/components/landing/how-i-work";
import { Insights } from "@/components/landing/insights";
import { LetsTalk } from "@/components/landing/lets-talk";
import { ProfileBanner } from "@/components/landing/profile-banner";
import { Services } from "@/components/landing/services";
import { Skills } from "@/components/landing/skills";
import type { ProjectExplorerItem } from "@/components/project-explorer";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { SideNote } from "@/components/shared/side-note";
import { GitSkeleton } from "@/components/skeletons/github-skeleton";
import { PixelDissolve } from "@/components/ui/pixel-dissolve";
import { getEnabledBooks } from "@/config/books";
import { projectsConfig, projectsSectionConfig } from "@/config/projects";
import { sectionNotes } from "@/config/section-notes";
import { siteConfig } from "@/config/site";
import type { SectionId } from "@/config/types";
import dynamic from "next/dynamic";
import type { ReactElement } from "react";
import { Suspense } from "react";

const HomeProjectExplorer = dynamic(() =>
  import("@/components/landing/home-project-explorer").then(
    (mod) => mod.HomeProjectExplorer,
  ),
);
const Social = dynamic(() => import("@/components/landing/social"));
const Testimonials = dynamic(() =>
  import("@/components/landing/testimonials").then((mod) => mod.Testimonials),
);
const HomeSectionRail = dynamic(() =>
  import("@/components/landing/home-section-rail").then(
    (mod) => mod.HomeSectionRail,
  ),
);

/* The explorer never reads case-study content, tags, or status, so those
   fields stay on the server instead of crossing the client boundary. */
const explorerProjects: ProjectExplorerItem[] = projectsConfig.map(
  (project) => ({
    id: project.id,
    title: project.title,
    subtitle: project.tagline,
    year: project.year,
    description: project.description,
    category: project.category,
    href: `/project/${project.id}`,
    liveUrl: project.liveUrl,
    githubUrl: project.githubUrl,
    image: project.image,
    imageAlt: project.imageAlt,
    enabled: project.enabled,
    order: project.order,
  }),
);

const staticSections: Partial<
  Record<Exclude<SectionId, "github">, () => ReactElement>
> = {
  socials: () => <Social />,
  skills: () => <Skills />,
  about: () => <About />,
  experience: () => <Experience />,
  education: () => <Education />,
  services: () => <Services />,
  workflow: () => <HowIWork />,
  blog: () => <Blog limit={3} />,
  guestbook: () => <Guestbook limit={4} />,
  insights: () => <Insights />,
  contact: () => <LetsTalk />,
  bookmarks: () => <Bookmarks />,
  bookshelf: () => (
    <Bookshelf
      books={getEnabledBooks().map((book) => ({
        id: book.id,
        title: book.title,
        author: book.author,
        cover: book.cover,
        spine: {
          src: book.spine.src,
          height: book.spine.height,
          width: book.spine.width,
        },
      }))}
    />
  ),
  favourites: () => <Favourites />,
  testimonials: () => <Testimonials />,
  projects: () => (
    <HomeProjectExplorer
      projects={explorerProjects}
      title={projectsSectionConfig.title}
    />
  ),
  certifications: () => <Certifications />,
};

export default function Home() {
  const showGithub = siteConfig.sectionFlags.github;
  const visibleSections = siteConfig.sectionOrder.filter(
    (id) => siteConfig.sectionFlags[id] && (id !== "github" || showGithub),
  );

  return (
    <>
      <main
        id="main-content"
        className="bg-background relative flex min-h-dvh flex-col gap-y-4 overflow-x-clip pt-0 xl:overflow-x-visible"
      >
        <div id="hero" className="bg-background scroll-mt-20">
          <ProfileBanner />
          <Hero />
        </div>
        {siteConfig.sectionOrder.map((sectionId) => {
          if (
            !siteConfig.sectionFlags[sectionId] ||
            (sectionId === "github" && !showGithub)
          ) {
            return null;
          }

          const renderSection =
            sectionId === "github" ? null : staticSections[sectionId];
          if (sectionId !== "github" && !renderSection) {
            return null;
          }

          const content =
            sectionId === "github" ? (
              <Suspense key="github" fallback={<GitSkeleton />}>
                <GitHubSection />
              </Suspense>
            ) : (
              renderSection!()
            );
          const note = sectionNotes[sectionId];

          return (
            <div
              key={sectionId}
              id={sectionId}
              className="bg-background relative scroll-mt-20"
            >
              {note && <SideNote side={note.side}>{note.text}</SideNote>}
              <ScrollReveal>{content}</ScrollReveal>
            </div>
          );
        })}
      </main>
      <Footer />
      <HomeSectionRail
        items={[
          { id: "hero", label: "Top" },
          ...visibleSections.map((id) => ({
            id,
            label:
              id === "github"
                ? "GitHub"
                : `${id.charAt(0).toUpperCase()}${id.slice(1)}`,
          })),
        ]}
      />
      <div className="pointer-events-none fixed right-0 bottom-0 left-0 z-50 mx-auto w-full max-w-[var(--frame-max-w)]">
        <div aria-hidden="true" className="bottom-blur" />
        <PixelDissolve />
      </div>
    </>
  );
}
