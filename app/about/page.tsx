import { Footer } from "@/components/landing/footer";
import { ArrowUpRight } from "@/components/shared/site-icons";
import { getTotalExperienceYears } from "@/config/experience";
import { personalClientConfig } from "@/config/site-client";
import { socialsConfig } from "@/config/socials";
import Peerlist from "@/public/peerlist";
import { ArrowLeft, Briefcase, Compass, Mail, MapPin } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import {
  FaDiscord,
  FaFacebook,
  FaGithub,
  FaInstagram,
  FaLinkedin,
  FaXTwitter,
} from "react-icons/fa6";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Swapnil Mahadik — Full Stack Developer from Mumbai, India building scalable web applications with React, Next.js, TypeScript, Node.js, and AWS.",
};

const TAGS = [
  "Full Stack",
  "Next.js & Node",
  "AWS & DevOps",
  "SEO & Performance",
  "AI & Systems",
];

const PRINCIPLES = [
  {
    num: "01.",
    title: "Curiosity drives everything",
    body: "Before building anything, understand the what, why, how, and where. Ask questions, explore the details, and understand how everything fits together.",
  },
  {
    num: "02.",
    title: "Simplicity is an art",
    body: "Good engineering is about keeping things simple without compromising reliability, maintainability, performance, or accessibility.",
  },
  {
    num: "03.",
    title: "Always a work in progress",
    body: "There is always something new to learn, explore, and improve. Staying curious and getting a little better with every release is the goal.",
  },
];

const SOCIAL_ICON_MAP: Record<string, ReactNode> = {
  github: <FaGithub className="size-3.5" />,
  linkedin: <FaLinkedin className="size-3.5" />,
  x: <FaXTwitter className="size-3.5" />,
  instagram: <FaInstagram className="size-3.5" />,
  gmail: <Mail className="size-3.5" />,
  facebook: <FaFacebook className="size-3.5" />,
  peerlist: <Peerlist size="14" />,
  discord: <FaDiscord className="size-3.5" />,
};

export default function AboutPage() {
  const experienceYears = getTotalExperienceYears();
  const emailHref =
    socialsConfig.find((s) => s.id === "email")?.href ??
    "mailto:mswapnil218@gmail.com";
  const connectSocials = socialsConfig.filter(
    (s) => s.enabled && s.id !== "email",
  );

  return (
    <>
      <main id="main-content" className="min-h-dvh bg-background pt-16">
        {/* Top Intro */}
        <section className="space-y-5 px-6 pb-8">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-3.5" />
            Back home
          </Link>

          <h1 className="font-serif text-3xl leading-tight font-medium italic sm:text-4xl">
            Always curious. Always building. Always learning.
          </h1>

          <div className="space-y-3 text-sm leading-relaxed text-muted-foreground">
            <p>
              I&apos;m{" "}
              <span className="font-medium text-foreground">
                {personalClientConfig.fullName}
              </span>{" "}
              — a full-stack developer and software engineer from{" "}
              {personalClientConfig.location.label}.
            </p>
            <p>
              I enjoy understanding what&apos;s happening under the hood, how
              different pieces of a system connect, and what goes into building
              web applications that actually work well. I&apos;m particularly
              interested in full-stack architecture, clean APIs, cloud
              deployments, and crafting responsive, accessible user interfaces.
            </p>
            <p>
              There&apos;s always something new to discover, something more to
              understand, and so much more to build. That continuous cycle of
              learning and shipping is what keeps me excited about engineering.
            </p>
          </div>

          <blockquote className="border-l-2 border-primary/50 pl-4 font-serif text-base italic text-foreground/90">
            &ldquo;We are what we repeatedly do. Excellence, then, is not an
            act, but a habit.&rdquo;
          </blockquote>

          <div className="flex flex-wrap gap-2 pt-1">
            {TAGS.map((tag) => (
              <span
                key={tag}
                className="rounded-lg border border-dashed px-3 py-1 font-mono text-xs text-muted-foreground"
              >
                {tag}
              </span>
            ))}
          </div>
        </section>

        {/* Status Strip */}
        <section className="grid grid-cols-1 border-t border-dashed sm:grid-cols-3">
          <div className="border-b border-dashed p-5 sm:border-r sm:border-b-0">
            <p className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
              <MapPin className="size-3.5 text-primary" />
              Location
            </p>
            <p className="mt-1.5 text-sm font-medium text-foreground">
              {personalClientConfig.location.label}
            </p>
          </div>

          <div className="border-b border-dashed p-5 sm:border-r sm:border-b-0">
            <p className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
              <Briefcase className="size-3.5 text-primary" />
              Status
            </p>
            <p className="mt-1.5 text-sm font-medium text-foreground">
              Available for Work or Freelance
            </p>
          </div>

          <div className="p-5">
            <p className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
              <Compass className="size-3.5 text-primary" />
              Focus
            </p>
            <p className="mt-1.5 text-sm font-medium text-foreground">
              Full Stack · Cloud · AI
            </p>
          </div>
        </section>

        {/* About Me */}
        <section className="border-t border-dashed pt-6">
          <h2 className="section-heading">About me</h2>
          <div className="space-y-3 px-6 py-4 text-sm leading-relaxed text-muted-foreground">
            <p>
              I&apos;m a Full Stack Developer with over {experienceYears} years
              of experience
              designing and building scalable, maintainable web applications.
              Over time, I&apos;ve gravitated toward owning features end to end —
              from intuitive React and Next.js interfaces down to database
              schemas, REST/GraphQL APIs, and AWS infrastructure.
            </p>
            <p>
              I started out building responsive e-commerce storefronts and
              dynamic UI components with HTML, CSS, JavaScript, WordPress, and
              Bootstrap during my internship at Zencommerce India. From there, I
              moved into full-stack product engineering at AECCI, delivering
              MERN platforms, digital attestation workflows, Redis caching,
              background queues, and AWS cloud services.
            </p>
            <p>
              Currently at Mytek Innovations Pvt Ltd, I work across React,
              Next.js, TypeScript, and Node.js to build high-performance
              enterprise applications, optimize database queries, and improve
              deployment pipelines. Outside of client work, I&apos;ve built
              projects like EGC Workforce Core (WebAuthn biometric auth and
              geo-fenced attendance) and MirrorMind (an AI decision-intelligence
              companion powered by Claude and PostgreSQL).
            </p>
            <p>
              I&apos;m still learning, still exploring, and figuring things out
              along the way — contributing to open source, writing technical
              notes, and sharpening my craft with every release.
            </p>
          </div>
        </section>

        {/* Principles */}
        <section className="border-t border-dashed pt-6">
          <h2 className="section-heading">Principles</h2>
          <div className="divide-y border-t">
            {PRINCIPLES.map((item) => (
              <div key={item.num} className="px-6 py-4">
                <h3 className="text-sm font-semibold text-foreground">
                  <span className="mr-2 font-mono text-xs text-primary">
                    {item.num}
                  </span>
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Off the clock */}
        <section className="border-t border-dashed pt-6">
          <h2 className="section-heading">Off the clock</h2>
          <div className="space-y-3 px-6 py-4 text-sm leading-relaxed text-muted-foreground">
            <p>
              Life isn&apos;t all about code. Away from the keyboard, I enjoy
              exploring new developer tools, reading engineering blogs and books,
              and sharing practical lessons with the developer community.
            </p>
            <p>
              Music and a good cup of coffee are always great company while
              sketching out ideas or winding down after a long build session.
              There&apos;s always more to learn, stories to hear, and new
              perspectives to discover.
            </p>
          </div>
        </section>

        {/* My picks */}
        <section className="border-t border-dashed pt-6">
          <h2 className="section-heading">My picks</h2>
          <div className="grid grid-cols-1 border-t sm:grid-cols-3">
            <Link
              href="/books"
              className="group flex items-center justify-between border-b p-4 text-sm transition-colors hover:bg-muted/20 sm:border-r sm:border-b-0"
            >
              <span>Books on my shelf</span>
              <ArrowUpRight className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground" />
            </Link>
            <Link
              href="/#bookmarks"
              className="group flex items-center justify-between border-b p-4 text-sm transition-colors hover:bg-muted/20 sm:border-r sm:border-b-0"
            >
              <span>Saved bookmarks</span>
              <ArrowUpRight className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground" />
            </Link>
            <Link
              href="/favourites"
              className="group flex items-center justify-between p-4 text-sm transition-colors hover:bg-muted/20"
            >
              <span>Movies, series &amp; songs</span>
              <ArrowUpRight className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground" />
            </Link>
          </div>
        </section>

        {/* Let's connect */}
        <section className="border-t border-dashed pt-6 pb-8">
          <h2 className="section-heading">Let&apos;s connect</h2>
          <div className="space-y-4 px-6 py-4">
            <p className="text-sm leading-relaxed text-muted-foreground">
              Have an interesting idea, something to build together, a potential
              opportunity, or just want to talk? I&apos;m always up for a good
              conversation. Feel free to reach out!
            </p>
            <div className="flex flex-wrap gap-2.5">
              <Link
                href="/#contact"
                className="inline-flex h-8 items-center gap-1.5 rounded-full bg-foreground px-4 text-xs font-medium text-background transition-opacity hover:opacity-90"
              >
                Send a message
              </Link>
              <Link
                href={emailHref}
                className="inline-flex h-8 items-center gap-1.5 rounded-full border border-border bg-background px-4 text-xs font-medium text-foreground transition-colors hover:bg-muted"
              >
                <Mail className="size-3.5" />
                Email me
              </Link>
              {connectSocials.map((social) => (
                <Link
                  key={social.id}
                  href={social.href ?? "#"}
                  target={social.action === "external" ? "_blank" : undefined}
                  rel={
                    social.action === "external"
                      ? "noopener noreferrer"
                      : undefined
                  }
                  aria-label={social.platform}
                  title={`${social.platform} (${social.handle})`}
                  className="inline-flex h-8 items-center gap-1.5 rounded-full border border-border bg-background px-3.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                >
                  {SOCIAL_ICON_MAP[social.icon]}
                  <span>{social.platform}</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
