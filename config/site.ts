import { BookmarkCheckIcon } from "@/components/shared/site-icons";
import {
  bannerClientConfig,
  footerClientConfig,
  personalClientConfig,
  siteUrl,
  trazoColophonConfig as trazoColophon,
} from "@/config/site-client";
import { getTotalExperienceYears } from "@/config/experience";
import { socialsConfig } from "@/config/socials";
import type {
  AboutGreetings,
  AboutItem,
  FooterConfig,
  PortfolioConfig,
  TrazoColophonConfig,
} from "@/config/types";
import X from "@/public/x-icon";
import { FaYoutube } from "react-icons/fa";
import {
  SiCoursera,
  SiFreecodecamp,
  SiHackerrank,
  SiUdemy,
} from "react-icons/si";

export const aboutGreetings: AboutGreetings = {
  morning: "Good morning !",
  afternoon: "Good afternoon !",
  evening: "Good evening !",
};

export const aboutItems: AboutItem[] = [
  {
    id: "build",
    lead: "I'm Swapnil. I design and build scalable web applications",
    illustration: "browser",
    body: "combining strong frontend engineering (React, Next.js, TypeScript) with robust backend solutions (Node.js, Express, MongoDB, PostgreSQL, REST/GraphQL).",
  },
  {
    id: "deploy",
    lead: "I focus on cloud deployments, performance, and accessibility",
    illustration: "notebook",
    body: "across AWS, Docker, and CI/CD automation, tackling real-world reliability and user experience challenges.",
  },
  {
    id: "share",
    lead: "Outside of hands-on coding, I contribute to open source",
    illustration: "plane",
    body: "write technical articles, mentor developers, and share practical patterns for building production-ready web apps.",
  },
];

export const footerConfig: FooterConfig = footerClientConfig;

export const trazoColophonConfig: TrazoColophonConfig = trazoColophon;

export const siteConfig: PortfolioConfig = {
  meta: {
    url: siteUrl,
    title: "Swapnil Mahadik | Full Stack Developer",
    titleTemplate: "%s | Swapnil Mahadik",
    shortTitle: "Swapnil Mahadik",
    description:
      `Full Stack Developer with over ${getTotalExperienceYears()} years of experience designing and building scalable, maintainable web applications using React, Next.js, TypeScript, Node.js, and cloud infrastructure.`,
    keywords: [
      "Swapnil Mahadik",
      "Swapnil Mahadik Portfolio",
      "Swapnil Mahadik Projects",
      "Swapnil Mahadik Experience",
      "iamswapnil.com",
      "Full Stack Developer",
      "Software Engineer",
      "Full-stack Developer Mumbai",
      "MERN Stack",
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "Express",
      "GraphQL",
      "Prisma",
      "PostgreSQL",
      "MongoDB",
      "Docker",
      "AWS",
      "Mumbai",
      "India",
    ],
    authors: [{ name: "Swapnil Mahadik", url: siteUrl }],
    creator: "Swapnil Mahadik",
    publisher: "Swapnil Mahadik",
    classification: "Portfolio",
    category: "technology",
    locale: "en_US",
    ogImage: {
      url: "/opengraph-image",
      width: 1200,
      height: 630,
      alt: "Swapnil Mahadik — Full Stack Developer",
    },
    twitterCreator: "@Swapy_mk",
    icon: "/favicon.svg",
    appleIcon: "/apple-touch-icon.png",
    googleVerification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ?? "",
    manifest: {
      name: "Swapnil Mahadik | Full Stack Developer",
      short_name: "Swapnil",
      description:
        "Full Stack Developer building scalable web applications with React, Next.js, TypeScript, and Node.js.",
      start_url: "/",
      display: "standalone",
      background_color: "#fafafa",
      theme_color: "#18181b",
      icons: [
        {
          src: "/favicon.ico",
          sizes: "any",
          type: "image/x-icon",
        },
        {
          src: "/android-chrome-192x192.png",
          sizes: "192x192",
          type: "image/png",
          purpose: "maskable",
        },
        {
          src: "/android-chrome-512x512.png",
          sizes: "512x512",
          type: "image/png",
          purpose: "any",
        },
      ],
    },
    robots: {
      rules: {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/"],
      },
      sitemap: `${siteUrl}/sitemap.xml`,
    },
    sitemap: [{ url: siteUrl, changeFrequency: "monthly", priority: 1 }],
  },
  personal: personalClientConfig,
  sectionOrder: [
    "experience",
    "projects",
    "skills",
    "testimonials",
    "github",
    "education",
    "certifications",
    "services",
    "workflow",
    "about",
    "blog",
    "insights",
    "socials",
    "bookshelf",
    "favourites",
    "bookmarks",
    "guestbook",
    "contact",
  ],
  sectionFlags: {
    socials: true,
    skills: true,
    components: false,
    about: true,
    testimonials: true,
    projects: true,
    bookmarks: true,
    bookshelf: true,
    favourites: true,
    certifications: true,
    insights: true,
    sponsors: false,
    experience: true,
    education: true,
    services: true,
    workflow: true,
    github: true,
    contact: true,
    blog: true,
    guestbook: true,
  },
  banner: bannerClientConfig,
  about: {
    title: "Hello there !",
    body: aboutItems.map(({ lead, body }) => `${lead} ${body}`).join(" "),
  },
  services: {
    title: "Services",
    items: [
      "Web Development: Building responsive, high-performance websites using Next.js, React, and Tailwind CSS.",
      "Backend Development: Designing robust and scalable server-side applications with Node.js, Express, MongoDB, and PostgreSQL.",
      "API Design & Integration: Creating RESTful and GraphQL APIs to connect frontends with backend services and third-party tools.",
      "UI/UX Implementation: Translating design mockups into interactive, accessible user interfaces with smooth animations.",
      "Database Management & DevOps: Optimizing database schemas, setting up CI/CD pipelines, Docker containers, and deploying on AWS and Vercel.",
    ],
  },
  workflow: {
    title: "How I work",
    items: [
      {
        label: "Scope",
        description:
          "Align on core workflows, clear deliverables, and architecture before writing code.",
        icon: "scope",
      },
      {
        label: "Communication",
        description:
          "Collaborate closely with cross-functional teams using async updates and working demos.",
        icon: "communication",
      },
      {
        label: "Handoff",
        description:
          "Deliver tested, maintainable code with CI/CD automation and production deployment support.",
        icon: "handoff",
      },
    ],
  },
  contact: {
    title: "Get in touch",
    description:
      "Open to full-stack engineering roles, freelance builds, and technical collaborations.",
    pricing: [],
    channels: socialsConfig.filter((item) =>
      ["email", "linkedin", "github"].includes(item.id),
    ),
  },
  bookmarks: {
    title: "Bookmarks",
    items: [
      {
        id: "1",
        url: "https://x.com/thedankoe/status/2014022520513634718",
        title: "The future of work when work is meaningless",
        domain: "x.com",
        icon: X,
      },
      {
        id: "2",
        url: "https://youtu.be/xwbI8VOsDTo?si=bSU7AkTOZJt-esFd",
        title: "Power Of Words | Mohammed Qathani",
        domain: "youtube.com",
        icon: FaYoutube,
      },
      {
        id: "3",
        url: "https://x.com/thedankoe/status/2010751592346030461",
        title: "How To Fix Your Life In 1 Day",
        domain: "x.com",
        icon: X,
      },
      {
        id: "4",
        url: "https://www.youtube.com/watch?v=fq0txiTIiFM&list=PPSV",
        title: "All of Computer Science in 10 Real Projects",
        domain: "youtube.com",
        icon: FaYoutube,
      },
      {
        id: "5",
        url: "https://x.com/digiii/status/2015009789546262984",
        title: "Nothing matters, head for the mountains",
        domain: "x.com",
        icon: X,
      },
      {
        id: "6",
        url: "https://x.com/dwarkesh_sp/status/2022357801276690455",
        title: "Dario's Interview",
        domain: "x.com",
        icon: X,
      },
      {
        id: "7",
        url: "https://youtu.be/aStHTTPxlis?si=VoWpllxMa1Ihphro",
        title: "How Elon Works",
        domain: "youtube.com",
        icon: FaYoutube,
      },
      {
        id: "8",
        url: "https://arxiv.org/abs/1706.03762",
        title: "Attention Is All You Need",
        domain: "arxiv.org",
        icon: BookmarkCheckIcon,
      },
    ],
  },
  certifications: {
    title: "Certifications",
    items: [
      {
        id: "freecodecamp-rwd",
        url: "#",
        title: "Frontend Development Libraries & Responsive Web Design",
        domain: "freeCodeCamp",
        date: "2024",
        image: "/certifications/freecodecamp-responsive-web-design.png",
        icon: SiFreecodecamp,
      },
      {
        id: "coursera-jhu",
        url: "https://coursera.org/verify/QJCZH8WS8RAP",
        title: "HTML, CSS, and JavaScript for Web Developers",
        domain: "Johns Hopkins University (Coursera)",
        date: "2020",
        image: "/certifications/html-css-js.jpg",
        icon: SiCoursera,
      },
      {
        id: "hackerrank-nodejs",
        url: "#",
        title: "Node.js (Intermediate) Certificate",
        domain: "HackerRank",
        date: "2024",
        image: "/certifications/hackerrank-nodejs-intermediate.png",
        icon: SiHackerrank,
      },
      {
        id: "hackerrank-react",
        url: "#",
        title: "React (Basic) Certificate",
        domain: "HackerRank",
        date: "2024",
        image: "/certifications/hackerrank-react-basic.png",
        icon: SiHackerrank,
      },
      {
        id: "hackerrank-js",
        url: "#",
        title: "JavaScript (Intermediate) Certificate",
        domain: "HackerRank",
        date: "2024",
        image: "/certifications/hackerrank-javascript-intermediate.png",
        icon: SiHackerrank,
      },
      {
        id: "udemy-git",
        url: "#",
        title: "Git and GitHub from Scratch",
        domain: "Udemy",
        date: "2022",
        image: "/certifications/udemy-git-github.png",
        icon: SiUdemy,
      },
      {
        id: "techfryday",
        url: "#",
        title: "TechFryDay Participation",
        domain: "Event",
        date: "2019",
        image: "/certifications/techfryday.png",
        icon: BookmarkCheckIcon,
      },
    ],
  },
};
