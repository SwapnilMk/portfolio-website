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
      <main id="main-content" className="bg-background min-h-dvh pt-16">
        {/* Top Intro */}
        <section className="space-y-5 px-6 pb-8">
          <Link
            href="/"
            className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1.5 font-mono text-xs transition-colors"
          >
            <ArrowLeft className="size-3.5" />
            Back home
          </Link>

          <h1 className="font-serif text-3xl leading-tight font-medium italic sm:text-4xl">
            Always curious. Always building. Always learning.
          </h1>

          <div className="text-muted-foreground space-y-3 text-sm leading-relaxed">
            <p>
              I&apos;m{" "}
              <span className="text-foreground font-medium">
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

          <blockquote className="border-primary/50 text-foreground/90 border-l-2 pl-4 font-serif text-base italic">
            &ldquo;We are what we repeatedly do. Excellence, then, is not an
            act, but a habit.&rdquo;
          </blockquote>

          <div className="flex flex-wrap gap-2 pt-1">
            {TAGS.map((tag) => (
              <span
                key={tag}
                className="text-muted-foreground rounded-lg border border-dashed px-3 py-1 font-mono text-xs"
              >
                {tag}
              </span>
            ))}
          </div>
        </section>

        {/* Status Strip */}
        <section className="grid grid-cols-1 border-t border-dashed sm:grid-cols-3">
          <div className="border-b border-dashed p-5 sm:border-r sm:border-b-0">
            <p className="text-muted-foreground flex items-center gap-1.5 font-mono text-[11px] tracking-wider uppercase">
              <MapPin className="text-primary size-3.5" />
              Location
            </p>
            <p className="text-foreground mt-1.5 text-sm font-medium">
              {personalClientConfig.location.label}
            </p>
          </div>

          <div className="border-b border-dashed p-5 sm:border-r sm:border-b-0">
            <p className="text-muted-foreground flex items-center gap-1.5 font-mono text-[11px] tracking-wider uppercase">
              <Briefcase className="text-primary size-3.5" />
              Status
            </p>
            <p className="text-foreground mt-1.5 text-sm font-medium">
              Available for Work or Freelance
            </p>
          </div>

          <div className="p-5">
            <p className="text-muted-foreground flex items-center gap-1.5 font-mono text-[11px] tracking-wider uppercase">
              <Compass className="text-primary size-3.5" />
              Focus
            </p>
            <p className="text-foreground mt-1.5 text-sm font-medium">
              Full Stack · Cloud · AI
            </p>
          </div>
        </section>

        {/* About Me */}
        <section className="border-t border-dashed pt-6">
          <h2 className="section-heading">About me</h2>
          <div className="text-muted-foreground space-y-3 px-6 py-4 text-sm leading-relaxed">
            <p>
              I&apos;m a Full Stack Developer with over {experienceYears} years
              of experience designing and building scalable, maintainable web
              applications. Over time, I&apos;ve gravitated toward owning
              features end to end — from intuitive React and Next.js interfaces
              down to database schemas, REST/GraphQL APIs, and AWS
              infrastructure.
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
                <h3 className="text-foreground text-sm font-semibold">
                  <span className="text-primary mr-2 font-mono text-xs">
                    {item.num}
                  </span>
                  {item.title}
                </h3>
                <p className="text-muted-foreground mt-1.5 text-xs leading-relaxed sm:text-sm">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Off the clock */}
        <section className="border-t border-dashed pt-6">
          <h2 className="section-heading">Off the clock</h2>
          <div className="text-muted-foreground space-y-3 px-6 py-4 text-sm leading-relaxed">
            <p>
              Life isn&apos;t all about code. Away from the keyboard, I enjoy
              exploring new developer tools, reading engineering blogs and
              books, and sharing practical lessons with the developer community.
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
              className="group hover:bg-muted/20 flex items-center justify-between border-b p-4 text-sm transition-colors sm:border-r sm:border-b-0"
            >
              <span>Books on my shelf</span>
              <ArrowUpRight className="text-muted-foreground group-hover:text-foreground size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
            <Link
              href="/#bookmarks"
              className="group hover:bg-muted/20 flex items-center justify-between border-b p-4 text-sm transition-colors sm:border-r sm:border-b-0"
            >
              <span>Saved bookmarks</span>
              <ArrowUpRight className="text-muted-foreground group-hover:text-foreground size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
            <Link
              href="/favourites"
              className="group hover:bg-muted/20 flex items-center justify-between p-4 text-sm transition-colors"
            >
              <span>Movies, series &amp; songs</span>
              <ArrowUpRight className="text-muted-foreground group-hover:text-foreground size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </section>

        {/* Let's connect */}
        <section className="border-t border-dashed pt-6 pb-8">
          <h2 className="section-heading">Let&apos;s connect</h2>
          <div className="space-y-4 px-6 py-4">
            <p className="text-muted-foreground text-sm leading-relaxed">
              Have an interesting idea, something to build together, a potential
              opportunity, or just want to talk? I&apos;m always up for a good
              conversation. Feel free to reach out!
            </p>
            <div className="flex flex-wrap gap-2.5">
              <Link
                href="/#contact"
                className="bg-foreground text-background inline-flex h-8 items-center gap-1.5 rounded-full px-4 text-xs font-medium transition-opacity hover:opacity-90"
              >
                Send a message
              </Link>
              <Link
                href={emailHref}
                className="border-border bg-background text-foreground hover:bg-muted inline-flex h-8 items-center gap-1.5 rounded-full border px-4 text-xs font-medium transition-colors"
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
                  className="border-border bg-background text-muted-foreground hover:bg-muted hover:text-foreground inline-flex h-8 items-center gap-1.5 rounded-full border px-3.5 text-xs font-medium transition-colors"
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
