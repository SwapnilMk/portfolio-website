import { Footer } from "@/components/landing/footer";
import {
  ArrowLeft,
  Award,
  Briefcase,
  Cpu,
  Download,
  ExternalLink,
  FolderGit2,
  GraduationCap,
  Link2,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { FaLinkedin } from "react-icons/fa6";

export const metadata: Metadata = {
  title: "Resume",
  description: "Resume of Swapnil Mahadik — Full-Stack Developer.",
};

const SKILLS = [
  "React JS",
  "Javascript",
  "Node JS",
  "Express JS",
  "AWS",
  "Typescript",
  "Tailwind CSS",
  "Redux Toolkit",
  "Next Js",
  "HTML5",
  "CSS3",
  "Bootstrap",
  "MongoDB",
  "MySQL",
  "Git",
  "Github",
  "Docker",
  "Wordpress",
];

const CERTIFICATIONS = [
  {
    label: "Front End Development Libraries by freeCodeCamp",
    href: "/certifications",
  },
  {
    label: "React (Basic) from HackerRank",
    href: "/certifications",
  },
  {
    label: "JavaScript (Intermediate) By HackerRank",
    href: "/certifications",
  },
  {
    label: "Web Application Development with LAMP Stack",
    href: "/certifications",
  },
  {
    label: "Node.js (Intermediate) Certificate",
    href: "/certifications",
  },
  {
    label: "HTML, CSS, and Javascript for Web Developers",
    href: "https://coursera.org/verify/QJCZH8WS8RAP",
    external: true,
  },
];

function SectionHeader({
  icon,
  title,
}: {
  icon: React.ReactNode;
  title: string;
}) {
  return (
    <div className="mb-2.5 flex items-center gap-1.5 border-b border-zinc-800 pb-1 dark:border-zinc-300">
      <span className="inline-flex size-4 items-center justify-center rounded-[3px] bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900">
        {icon}
      </span>
      <h2 className="text-xs font-bold tracking-wider text-zinc-900 uppercase dark:text-zinc-100">
        {title}
      </h2>
    </div>
  );
}

export default function ResumePage() {
  return (
    <>
      <main
        id="main-content"
        className="bg-background min-h-dvh px-4 pt-16 pb-16 sm:px-6"
      >
        <div className="mx-auto max-w-3xl">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6">
            <Link
              href="/"
              className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1.5 font-mono text-xs transition-colors"
            >
              <ArrowLeft className="size-3.5" />
              Back home
            </Link>

            <div className="flex items-center gap-2">
              <Link
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="border-border bg-background text-foreground hover:bg-muted inline-flex h-8 items-center gap-1.5 rounded-full border px-3.5 font-mono text-xs transition-colors"
              >
                <ExternalLink className="size-3.5" />
                Open PDF
              </Link>
              <a
                href="/resume.pdf"
                download="Swapnil-Mahadik-Resume.pdf"
                className="bg-foreground text-background inline-flex h-8 items-center gap-1.5 rounded-full px-3.5 font-mono text-xs font-medium transition-opacity hover:opacity-90"
              >
                <Download className="size-3.5" />
                Download
              </a>
            </div>
          </div>

          {/* Paper Resume Sheet matching public/resume.pdf */}
          <article className="rounded-lg border border-zinc-200 bg-white px-6 py-8 font-sans text-[13.5px] leading-relaxed text-zinc-900 shadow-sm sm:px-10 sm:py-10 sm:text-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100">
            {/* Header */}
            <header className="text-center">
              <h1 className="text-2xl tracking-tight sm:text-3xl">
                <strong className="font-bold">Swapnil Mahadik</strong>{" "}
                <span className="font-serif text-2xl font-normal italic sm:text-3xl">
                  Full-Stack Developer
                </span>
              </h1>
              <div className="mt-2.5 flex flex-wrap items-center justify-center gap-x-3.5 gap-y-1.5 text-xs text-zinc-600 dark:text-zinc-300">
                <span className="inline-flex items-center gap-1">
                  <MapPin className="size-3 shrink-0" />
                  Panvel, Maharashtra, 410206
                </span>
                <a
                  href="mailto:mswapnil218@gmail.com"
                  className="inline-flex items-center gap-1 hover:underline"
                >
                  <Mail className="size-3 shrink-0" />
                  mswapnil218@gmail.com
                </a>
                <a
                  href="tel:+917057332679"
                  className="inline-flex items-center gap-1 hover:underline"
                >
                  <Phone className="size-3 shrink-0" />
                  7057332679
                </a>
                <a
                  href="https://www.linkedin.com/in/swapnilmk/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:underline"
                >
                  <FaLinkedin className="size-3 shrink-0" />
                  @swapnilmk
                </a>
                <Link
                  href="/"
                  className="inline-flex items-center gap-1 hover:underline"
                >
                  <Link2 className="size-3 shrink-0" />
                  Portfolio
                </Link>
              </div>
            </header>

            {/* Experience */}
            <section className="mt-5">
              <SectionHeader
                icon={<Briefcase className="size-2.5" />}
                title="Experience"
              />

              <div className="space-y-3.5">
                <div>
                  <div className="flex flex-col justify-between gap-0.5 sm:flex-row sm:items-baseline">
                    <div>
                      <p className="font-bold">Software Developer,</p>
                      <p className="inline-flex items-center gap-1">
                        Asian Exporters&apos; Chamber of Commerce and Industry (
                        AECCI )
                        <a
                          href="https://aecci.org.in"
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label="AECCI website"
                          className="text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100"
                        >
                          <Link2 className="size-3" />
                        </a>
                      </p>
                    </div>
                    <div className="text-left text-xs sm:text-right">
                      <p className="font-medium">Feb 2024 – Apr 2025</p>
                      <p className="text-zinc-600 italic dark:text-zinc-400">
                        Belapur CBD, Navi Mumbai
                      </p>
                    </div>
                  </div>
                  <ul className="mt-2 list-disc space-y-1 pl-5 text-zinc-700 dark:text-zinc-300">
                    <li>
                      Software Developer at AECCI, managing backend
                      infrastructure and cloud services on AWS.
                    </li>
                    <li>
                      Delivered scalable full-stack solutions using React,
                      JavaScript, Node.js, Express and MongoDB.
                    </li>
                    <li>
                      Focused on optimising platform efficiency, driving
                      innovation, and enhancing the user experience.
                    </li>
                    <li>
                      Collaborated with cross-functional teams to implement and
                      refine e-platform features.
                    </li>
                  </ul>
                  <p className="mt-1.5 text-xs text-zinc-700 dark:text-zinc-300">
                    <strong className="font-semibold text-zinc-900 dark:text-zinc-100">
                      Skills:
                    </strong>{" "}
                    React, Javascript, Node.js, Express, MongoDB, Backend
                    Development, AWS, redux, Cloud Infrastructure.
                  </p>
                </div>

                <div>
                  <div className="flex flex-col justify-between gap-0.5 sm:flex-row sm:items-baseline">
                    <p>
                      <strong className="font-bold">
                        Web Developer Intern
                      </strong>
                      , Zencommerce India{" "}
                      <a
                        href="https://zencommerce.in"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Zencommerce India website"
                        className="inline-flex align-middle text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100"
                      >
                        <Link2 className="size-3" />
                      </a>
                    </p>
                    <p className="text-xs font-medium text-zinc-600 dark:text-zinc-400">
                      Aug 2023 – Nov 2023 |{" "}
                      <span className="italic">Nerul, Navi Mumbai</span>
                    </p>
                  </div>
                  <ul className="mt-2 list-disc space-y-1 pl-5 text-zinc-700 dark:text-zinc-300">
                    <li>
                      Designed and developed e-commerce websites using HTML,
                      CSS, JavaScript, jQuery, and Bootstrap to enhance user
                      experience and interface functionality.
                    </li>
                    <li>
                      Created responsive, visually appealing web interfaces for
                      e-commerce platforms using Bootstrap, HTML5, CSS3,
                      WordPress, jQuery, and JavaScript.
                    </li>
                  </ul>
                  <p className="mt-1.5 text-xs text-zinc-700 dark:text-zinc-300">
                    <strong className="font-semibold text-zinc-900 dark:text-zinc-100">
                      Skills:
                    </strong>{" "}
                    Bootstrap, E-Commerce, User Experience (UX), HTML5, CSS3,
                    WordPress, jQuery, JavaScript.
                  </p>
                </div>
              </div>
            </section>

            {/* Projects */}
            <section className="mt-5">
              <SectionHeader
                icon={<FolderGit2 className="size-2.5" />}
                title="Projects"
              />

              <div className="space-y-3">
                <div>
                  <p>
                    <strong className="font-bold">
                      Amorattar (E-commerce Platform)
                    </strong>
                    ,{" "}
                    <a
                      href="https://amorattar.vercel.app/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 hover:underline"
                    >
                      https://amorattar.vercel.app/
                      <Link2 className="size-3 text-zinc-500" />
                    </a>
                  </p>
                  <ul className="mt-1 list-disc space-y-0.5 pl-5">
                    <li>
                      <strong className="font-bold">
                        Build a full-stack e-commerce platform
                      </strong>{" "}
                      with{" "}
                      <strong className="font-bold">
                        Next.js 14, TypeScript, Tailwind CSS, and ShadCN UI
                      </strong>
                      , featuring responsive design, real-time search, dynamic
                      navigation, and cart management.
                    </li>
                    <li>
                      <strong className="font-bold">
                        Developed an admin dashboard
                      </strong>{" "}
                      for inventory and orders, implemented SSR with{" "}
                      <strong className="font-bold">API routes</strong> for
                      performance and SEO, integrated secure auth and leveraged
                      React hooks with custom components for a seamless user
                      experience.
                    </li>
                  </ul>
                </div>

                <div>
                  <p>
                    <strong className="font-bold">e-platform (AECCI)</strong>,{" "}
                    <a
                      href="https://e-platform.aecci.org.in/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 hover:underline"
                    >
                      https://e-platform.aecci.org.in/
                      <Link2 className="size-3 text-zinc-500" />
                    </a>
                  </p>
                  <ul className="mt-1 list-disc space-y-0.5 pl-5">
                    <li>
                      Developed AECCI&apos;s digital platform using{" "}
                      <strong className="font-bold">
                        React, Node.js, and MongoDB
                      </strong>
                      , delivering seamless online services including membership
                      management, eCO, document attestations, and transaction
                      tracking via a digital wallet.
                    </li>
                    <li>
                      Integrated <strong className="font-bold">Zoom SDK</strong>{" "}
                      for virtual conferencing and{" "}
                      <strong className="font-bold">Socket.io</strong> for
                      real-time chat, significantly improving user engagement
                      and support capabilities.
                    </li>
                    <li>
                      Streamlined business support functions by incorporating
                      features like{" "}
                      <strong className="font-bold">
                        arbitration services, commercial directory,
                        recommendation letters
                      </strong>
                      , and digital publications.
                    </li>
                  </ul>
                </div>

                <div>
                  <p>
                    <strong className="font-bold">BPP india</strong>, Official
                    Bharatiya Popular Party Website (
                    <a
                      href="https://bppindia.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 hover:underline"
                    >
                      https://bppindia.com/
                      <Link2 className="size-3 text-zinc-500" />
                    </a>
                    )
                  </p>
                  <p className="mt-1">
                    Built a full-stack political platform using{" "}
                    <strong className="font-bold">
                      React 19, Node.js, and MongoDB
                    </strong>{" "}
                    with role-based access, real-time updates (Socket.IO), and{" "}
                    <strong className="font-bold">dynamic dashboards</strong>.
                    Integrated secure auth (JWT),{" "}
                    <strong className="font-bold">
                      referral system, wallet &amp; donation management
                    </strong>
                    , and AWS services (S3, SES, SNS). Implemented Redis
                    caching, background job processing (Bull Queue), and CI/CD
                    with GitHub Actions.
                  </p>
                </div>
              </div>
            </section>

            {/* Education */}
            <section className="mt-5">
              <SectionHeader
                icon={<GraduationCap className="size-2.5" />}
                title="Education"
              />
              <div className="space-y-1">
                <div className="flex flex-col justify-between gap-0.5 sm:flex-row sm:items-baseline">
                  <p>
                    <strong className="font-bold">
                      Bachelor of Computer Science
                    </strong>
                    , Pillai HOC college Rasayani
                  </p>
                  <p className="text-[12px]">
                    2017 – 2020 |{" "}
                    <span className="italic">Rasayani, India</span>
                  </p>
                </div>
                <div className="flex flex-col justify-between gap-0.5 sm:flex-row sm:items-baseline">
                  <p>
                    <strong className="font-bold">
                      Higher Secondary Certificate (H.S.C)
                    </strong>
                    , Janata junior college
                  </p>
                  <p className="text-[12px]">
                    2017 | <span className="italic">Khopoli, India</span>
                  </p>
                </div>
                <div className="flex flex-col justify-between gap-0.5 sm:flex-row sm:items-baseline">
                  <p>
                    <strong className="font-bold">
                      Secondary School Certificate (S.S.C)
                    </strong>
                    , S.N.P Vidyamandir, Chowk
                  </p>
                  <p className="text-[12px]">
                    2015 | <span className="italic">Maharashtra, India</span>
                  </p>
                </div>
              </div>
            </section>

            {/* Skills */}
            <section className="mt-5">
              <SectionHeader
                icon={<Cpu className="size-2.5" />}
                title="Skills"
              />
              <p className="leading-relaxed">
                {SKILLS.map((skill, idx) => (
                  <span key={skill}>
                    {skill}
                    {idx < SKILLS.length - 1 ? "  |  " : ""}
                  </span>
                ))}
              </p>
            </section>

            {/* Certifications */}
            <section className="mt-5">
              <SectionHeader
                icon={<Award className="size-2.5" />}
                title="Certifications"
              />
              <p className="leading-relaxed">
                {CERTIFICATIONS.map((cert, idx) => (
                  <span key={cert.label}>
                    {cert.external ? (
                      <a
                        href={cert.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 hover:underline"
                      >
                        {cert.label}
                        <Link2 className="size-3 text-zinc-500" />
                      </a>
                    ) : (
                      <Link
                        href={cert.href}
                        className="inline-flex items-center gap-1 hover:underline"
                      >
                        {cert.label}
                        <Link2 className="size-3 text-zinc-500" />
                      </Link>
                    )}
                    {idx < CERTIFICATIONS.length - 1 ? "  |  " : ""}
                  </span>
                ))}
              </p>
            </section>
          </article>
        </div>
      </main>
      <Footer />
    </>
  );
}
