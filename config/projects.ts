import type { Project } from "@/config/types";

export const projectsSectionConfig = {
  title: "Work",
  liveButtonLabel: "Live site",
  sourceButtonLabel: "Source code",
  mvpInquiryPrompt: "Need a full-stack build?",
  mvpInquiryActionLabel: "Get in touch",
  mvpInquiryEmailLabel: "Email",
};

export const projectsConfig: Project[] = [
  {
    id: "oasis-hr-consultant",
    title: "OASIS & SG OASIS",
    tagline: "Dual-brand executive advisory & talent acquisition platform",
    description:
      "Production web platform for OASIS HR Consulting and SG OASIS built with React 19, TypeScript, Tailwind CSS v4, GSAP, Lenis, and an Express/Google APIs scheduling backend.",
    content: `## Overview

OASIS & SG OASIS is a dual-brand digital platform built for **OASIS** (Leadership & Enterprise Advisory) and **SG OASIS** (Talent Acquisition Partner), featuring an interactive split-brand entry experience, service workflows, and live consultation scheduling.

## Current implementation

- **Dual-brand architecture:** Dedicated routing and branding for OASIS (\`About Us\`, \`Services\`, \`Our Story\`, \`Our Team\`, \`Prefer OASIS\`, \`Contact Us\`) and SG OASIS (\`About\`, \`Why Prefer\`, \`Contact\`).
- **Motion & smooth scrolling:** GSAP animations paired with Lenis smooth scrolling, custom typography, and responsive editorial layouts.
- **Consultation scheduling API:** Express 5 server and serverless \`/api/availability\` & \`/api/schedule\` endpoints integrated with Google Sheets/Google APIs for slot availability and Nodemailer for booking notifications.
- **Validation & state:** Form handling and validation with React Hook Form, Zod, and Redux Toolkit.
- **Performance & PWA:** Configured with \`vite-plugin-pwa\`, automated WebP image optimization, gzip/Brotli compression, and dynamic sitemap generation.

## Technology stack

| Area | Technologies |
| --- | --- |
| Frontend | React 19, TypeScript, Vite, Tailwind CSS v4, shadcn/ui, React Router |
| Motion & State | GSAP, Lenis, Redux Toolkit, React Hook Form, Zod |
| Backend & APIs | Express 5, Google APIs (Sheets & OAuth), Nodemailer |
| Build & Perf | vite-plugin-pwa, WebP Optimization, gzip/Brotli Compression |`,
    image: "/projects/oasis/hero.jpg",
    imageAlt: "OASIS Leadership and Enterprise Advisory hero section",
    imageTone: "light",
    gallery: [
      {
        src: "/projects/oasis/hero.jpg",
        alt: "OASIS Leadership and Enterprise Advisory hero section",
        caption: "OASIS Leadership & Enterprise Advisory Homepage",
      },
      {
        src: "/projects/oasis/split-brand.jpg",
        alt: "OASIS and SG OASIS split brand selector",
        caption: "Dual-Brand Split Selector (OASIS & SG OASIS)",
      },
    ],
    liveUrl: "https://oasishrconsultant.com/",
    tags: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "GSAP",
      "Express",
      "Google APIs",
      "Vite",
    ],
    year: 2026,
    updatedAt: "2026-12-30",
    status: "new",
    category: "Full Stack",
    order: 0,
    enabled: true,
  },
  {
    id: "openpr-radar",
    title: "OpenPR Radar",
    tagline:
      "Zero-AI, $0-cost GitHub mergeability analyzer & 15-min issue radar",
    description:
      "Deterministic TypeScript CLI & 24/7 GitHub Actions radar that scores 14-day external PR merge rates, catches hidden unlinked PRs, and sends real-time Discord & Telegram alerts for unclaimed issues.",
    content: `## Overview

OpenPR Radar is a **$0-cost, zero-AI** GitHub repository mergeability analyzer, hidden-PR detector, and 15-minute issue watcher built to surface high-probability open-source issues before they get crowded.

## Current implementation

- **14-day external merge-rate analyzer (\`--analyze\`):** Scans \`CONTRIBUTING.md\` to auto-block repos that paused external PRs and scores the last 25 closed/merged PRs (\`0–100\`) by non-maintainer merge rate and median time to merge.
- **Hidden-PR & claim scan (\`--watch\`):** Batches 8 repos per GraphQL call and filters out issues with linked PRs, assignees, claim comments, or matching open PR titles/branch names (\`#123\`, \`fix/123\`), while boosting maintainer-confirmed issues.
- **One-command claim + test detector (\`--claim\`):** Clones/branches into \`fix/<repo>-<number>\` and inspects \`package.json\` + lockfiles (\`pnpm\`, \`yarn\`, \`bun\`, \`npm\`) to print exact install, test, and lint commands.
- **PR tracker & profile sync (\`--track-prs\`):** Alerts on review decisions or merges on your own PRs and exports \`state/contributions.md\` + \`state/contributions.json\`.
- **24/7 free cloud execution:** Runs every 15 minutes on GitHub Actions, auto-updating \`DASHBOARD.md\` and pushing alerts to Discord and Telegram.

## Technology stack

| Area | Technologies |
| --- | --- |
| Core | TypeScript, Node.js 22 (zero runtime dependencies) |
| APIs & Alerts | GitHub GraphQL & REST APIs, Discord Webhooks, Telegram Bot API |
| Automation | GitHub Actions (15-min cron), Node test runner |`,
    githubUrl: "https://github.com/SwapnilMk/openpr-radar",
    tags: [
      "TypeScript",
      "Node.js",
      "GitHub API",
      "GraphQL",
      "GitHub Actions",
      "Discord",
      "Telegram",
    ],
    year: 2026,
    updatedAt: "2026-12-30",
    status: "new",
    category: "Developer Tools",
    order: 1,
    enabled: true,
  },
  {
    id: "portfolio-website",
    title: "Developer Portfolio & Engineering Hub",
    tagline: "Interactive Next.js 16 portfolio, blog & case studies",
    description:
      "Personal developer portfolio built with Next.js 16, React 19, TypeScript, Tailwind CSS v4, Motion, and Lenis — featuring interactive project case studies, command palette, live GitHub/Spotify/Discord integrations, and a custom shadcn/ui registry.",
    content: `## Overview

My personal portfolio and engineering showcase designed to present full-stack case studies, technical writing, and interactive UI experiments in a fast, editorial layout.

## Current implementation

- **Modern App Router architecture:** Built on Next.js 16 (Turbopack), React 19, and TypeScript with static generation for project and blog pages.
- **Smooth motion & navigation:** Lenis inertia scrolling paired with GPU-composited Motion scroll-reveals, a floating section rail, and a keyboard-first command palette.
- **Live integrations & API routes:** Server routes for Google Forms contact submission, Discord presence via Lanyard, Spotify playlist sync, and GitHub contribution activity.
- **SEO & AI discoverability:** Dynamic OpenGraph image generation, JSON-LD structured data, sitemap, and \`llms.txt\` / \`llms-full.txt\` endpoints.

## Technology stack

| Area | Technologies |
| --- | --- |
| Frontend | Next.js 16, React 19, TypeScript, Tailwind CSS v4, shadcn/ui |
| Motion & Scroll | Motion, Lenis |
| Integrations | GitHub API, Spotify API, Discord Lanyard, Google Forms |`,
    image: "/projects/portfolio/home.jpg",
    imageAlt: "Swapnil Mahadik developer portfolio homepage",
    imageTone: "dark",
    liveUrl: "https://iamswapnil.com/",
    githubUrl: "https://github.com/SwapnilMk/portfolio-website",
    tags: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Motion",
      "shadcn/ui",
    ],
    year: 2026,
    updatedAt: "2026-12-24",
    status: "shipped",
    category: "Full Stack",
    order: 6,
    enabled: true,
  },
  {
    id: "egc-workforce",
    title: "EGC Workforce Core",
    tagline: "Enterprise workforce & SaaS platform",
    description:
      "Next-generation enterprise workforce and SaaS management system with WebAuthn biometric auth, geo-fenced attendance, real-time chat, and employee directories.",
    content: `## Overview

EGC Workforce Core is a next-generation enterprise workforce and SaaS management platform built to unify attendance tracking, payroll planning, employee directories, and internal team communication.

I built both the frontend workspace and backend APIs to solve real enterprise operations challenges — combining passwordless biometric security, location-verified check-ins, and real-time messaging in a single cohesive application.

## Why I built it

Traditional HR and attendance tools are often fragmented across separate portals for attendance, chat, and payroll exports. I wanted to design a unified, high-trust workspace where employees can check in securely from mobile or desktop and HR teams can audit attendance and export payroll data without friction.

## Current implementation

- **Biometric authentication:** Passwordless Face ID and fingerprint sign-in via WebAuthn (SimpleWebAuthn) and native Capacitor biometrics.
- **Geo-fenced attendance:** Location-verified check-ins and interactive zone boundaries built with Leaflet and React-Leaflet maps.
- **Real-time team chat:** Channels, direct messages, and live workspace updates powered by Redis and socket-based messaging.
- **Employee directory & RBAC:** Role-based access control, onboarding workflows, and profile management.
- **Data tables & exports:** Filterable, paginated attendance and payroll tables with CSV and XLSX export support via TanStack Table.
- **Document storage:** Secure employee document uploads and retrieval backed by AWS S3.

## Engineering decisions

### Passwordless-first security with WebAuthn

Instead of relying solely on passwords or OTPs for daily attendance, integrating SimpleWebAuthn allowed hardware-backed biometric verification directly in the browser and mobile wrapper, reducing login friction while preventing proxy check-ins.

### Hybrid relational and document modeling

Using Prisma ORM over MongoDB provided type-safe queries across complex employee, attendance log, and chat schemas while keeping iteration fast for evolving enterprise modules.

## Technology stack

| Area | Technologies |
| --- | --- |
| Frontend | Next.js 16, React 19, TypeScript, Tailwind CSS |
| Authentication | WebAuthn (SimpleWebAuthn), Capacitor Biometrics |
| Backend & Data | Prisma ORM, MongoDB, Redis |
| Maps & Tables | Leaflet, React-Leaflet, TanStack Table |
| Storage | AWS S3 |

## What I learned

Building EGC Workforce Core deepened my experience with WebAuthn credential ceremonies, real-time state synchronization, and designing dense enterprise data tables that remain fast and accessible on both desktop and mobile.`,
    image: "/projects/workforce/dashboard.png",
    imageAlt: "EGC Workforce Core dashboard overview",
    imageTone: "light",
    gallery: [
      {
        src: "/projects/workforce/dashboard.png",
        alt: "EGC Workforce Core dashboard overview",
        caption: "Admin Dashboard & Attendance Analytics",
      },
      {
        src: "/projects/workforce/biometric.png",
        alt: "EGC Workforce Core WebAuthn biometric login",
        caption: "WebAuthn Biometric Authentication",
      },
      {
        src: "/projects/workforce/chat.png",
        alt: "EGC Workforce Core real-time team chat",
        caption: "Real-Time Team Messaging",
      },
      {
        src: "/projects/workforce/employees.png",
        alt: "EGC Workforce Core employee directory",
        caption: "Employee Directory & Role Management",
      },
      {
        src: "/projects/workforce/login.png",
        alt: "EGC Workforce Core sign-in portal",
        caption: "Passwordless Sign-In Portal",
      },
    ],
    liveUrl: "https://workforce.egcindia.in/",
    tags: [
      "Next.js",
      "TypeScript",
      "Prisma",
      "MongoDB",
      "Tailwind CSS",
      "WebAuthn",
      "TanStack",
      "AWS S3",
    ],
    year: 2026,
    updatedAt: "2026-05-15",
    status: "new",
    category: "SaaS / Enterprise",
    order: 2,
    enabled: true,
  },
  {
    id: "mirror-mind",
    title: "MirrorMind",
    tagline: "AI behavioral reflection & decision intelligence",
    description:
      "AI-powered behavioral reflection and decision-intelligence platform acting as your cognitive twin to track decision patterns and provide personalized insights.",
    content: `## Overview

MirrorMind is an AI-powered behavioral reflection and decision-intelligence platform that acts as a personal cognitive twin. It helps users write structured journal entries, reason through high-stakes decisions, and uncover recurring thought patterns using Anthropic Claude.

I built both the interactive reflection workspace and the backend analytics pipeline, bringing journaling, AI persona consultations, and behavioral trend tracking into one application.

## Why I built it

Standard note-taking and journaling apps are passive — they store thoughts but rarely help surface blind spots or recurring cognitive loops. I wanted to explore how LLMs, structured prompts, and relational history can work together to turn personal reflections into actionable decision intelligence.

## Current implementation

- **AI reflection companion:** Context-aware analysis and follow-up prompts powered by Anthropic Claude and LangChain.
- **Advisor Personas Simulation Suite:** Interactive consultations with distinct personas such as a Stoic Mentor or Brutal Analyst to stress-test decisions.
- **Pattern & loop detection:** Tracks emotional trends, recurring themes, and behavioral contradictions across journal history.
- **Authentication & user profiles:** Secure session management with NextAuth.js and persistent cognitive profiles.
- **Cross-platform support:** Responsive Tailwind CSS + shadcn/ui interface with Capacitor mobile packaging and data export.

## Engineering decisions

### Structured PostgreSQL modeling with Prisma

Storing journal entries, decision logs, and AI-extracted tags in PostgreSQL with Prisma gives strong relational integrity for longitudinal pattern queries and fast filtering by mood, persona, or timeframe.

### Persona-scoped prompt architecture

Separating system instructions and context retrieval per advisor persona keeps responses consistent and distinct without duplicating the underlying conversation and persistence layer.

## Technology stack

| Area | Technologies |
| --- | --- |
| Frontend | Next.js 15, React, TypeScript, Tailwind CSS, shadcn/ui |
| Authentication | NextAuth.js |
| Backend & Data | Prisma ORM, PostgreSQL |
| AI & Orchestration | Anthropic Claude, LangChain |
| Mobile | Capacitor |

## What I learned

MirrorMind taught me how to balance LLM latency, structured output parsing, and thoughtful UX so AI insights feel grounded in the user's own history rather than generic advice.`,
    image: "/projects/mirrormind/dashboard.png",
    imageAlt: "MirrorMind cognitive dashboard",
    imageTone: "dark",
    gallery: [
      {
        src: "/projects/mirrormind/dashboard.png",
        alt: "MirrorMind cognitive dashboard",
        caption: "Decision Intelligence Dashboard",
      },
      {
        src: "/projects/mirrormind/companion.png",
        alt: "MirrorMind AI companion conversation",
        caption: "Claude AI Reflection Companion",
      },
      {
        src: "/projects/mirrormind/patterns.png",
        alt: "MirrorMind behavioral pattern analytics",
        caption: "Cognitive Loop & Pattern Detection",
      },
      {
        src: "/projects/mirrormind/personas.png",
        alt: "MirrorMind advisor personas simulation suite",
        caption: "Advisor Personas Simulation Suite",
      },
      {
        src: "/projects/mirrormind/profile.png",
        alt: "MirrorMind user cognitive profile",
        caption: "Cognitive Profile & Insights",
      },
    ],
    liveUrl: "https://mirrormind.egcindia.in/",
    tags: [
      "Next.js",
      "TypeScript",
      "Prisma",
      "PostgreSQL",
      "Claude AI",
      "LangChain",
      "NextAuth.js",
    ],
    year: 2026,
    updatedAt: "2026-05-30",
    status: "new",
    category: "AI / Productivity",
    order: 3,
    enabled: true,
  },
  {
    id: "amorattar",
    title: "Amorattar",
    tagline: "Luxury fragrance e-commerce platform",
    description:
      "Modern e-commerce platform specializing in premium attars and perfumes with real-time cart management, wishlists, and an intuitive admin dashboard.",
    content: `## Overview

Amorattar is a luxury fragrance e-commerce platform built to bring traditional attars and modern perfumery into a fast, refined online storefront with an integrated administrative suite.

I designed and engineered both the customer shopping experience and the operations dashboard, covering product discovery, variant pricing, real-time cart state, and order fulfillment.

## Why I built it

Boutique fragrance brands need storefronts that feel editorial and sensory while still handling complex variant sizes, inventory updates, and order workflows cleanly behind the scenes.

## Current implementation

- **Storefront & catalog:** Multi-image product pages, scent/category filtering, sorting, and variant selection.
- **Cart & wishlist:** Real-time cart drawer and saved wishlist state powered by Redux Toolkit.
- **Admin dashboard:** Full product CRUD, inventory tracking, order status management, and sales analytics.
- **Smooth interactions:** Micro-animations and page transitions built with Framer Motion.

## Technology stack

| Area | Technologies |
| --- | --- |
| Frontend | Next.js 14, TypeScript, Tailwind CSS, Framer Motion |
| State Management | Redux Toolkit |
| Backend & Data | Prisma ORM, MongoDB |

## What I learned

Building Amorattar reinforced how important optimistic UI updates, clean variant modeling, and fast image optimization are for conversion-focused e-commerce experiences.`,
    image: "/projects/amorattar/home.webp",
    imageAlt: "Amorattar e-commerce homepage",
    imageTone: "light",
    gallery: [
      {
        src: "/projects/amorattar/home.webp",
        alt: "Amorattar e-commerce homepage",
        caption: "Storefront Homepage",
      },
      {
        src: "/projects/amorattar/landing_1.webp",
        alt: "Amorattar featured fragrance showcase",
        caption: "Featured Fragrance Showcase",
      },
      {
        src: "/projects/amorattar/catalog_1.webp",
        alt: "Amorattar product catalog view",
        caption: "Product Catalog & Filters",
      },
      {
        src: "/projects/amorattar/cart_1.webp",
        alt: "Amorattar shopping cart drawer",
        caption: "Real-Time Cart & Checkout",
      },
      {
        src: "/projects/amorattar/admin_1.webp",
        alt: "Amorattar admin sales dashboard",
        caption: "Admin Analytics & Orders",
      },
      {
        src: "/projects/amorattar/admin_3.webp",
        alt: "Amorattar product management dashboard",
        caption: "Inventory & Variant Management",
      },
    ],
    liveUrl: "https://amorperfumes786.com/",
    tags: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "MongoDB",
      "Prisma",
      "Redux Toolkit",
      "Framer Motion",
    ],
    year: 2025,
    updatedAt: "2025-05-21",
    status: "shipped",
    category: "E-commerce",
    order: 4,
    enabled: true,
  },
  {
    id: "bpp-india",
    title: "Bharatiya Popular Party",
    tagline: "Full-stack membership & operations platform",
    description:
      "Official digital platform for party operations, multi-tier member management, wallet & donation tracking, and state-district master data hierarchy.",
    content: `## Overview

The Bharatiya Popular Party (BPP) platform is a full-stack digital operations and membership system supporting public engagement, multi-tier member onboarding, wallet & donation workflows, and hierarchical state-district administration.

## Why I built it

Managing large-scale membership verification, regional hierarchy, and transparent financial workflows required a fault-tolerant backend with strict role-based access control and asynchronous job processing.

## Current implementation

- **Role-based access control:** Dedicated dashboards and permissions for Superadmin, Admin, Manager, and Cashier roles.
- **Multi-tier membership:** Guided onboarding for Member, Primary Member, and Active Member tiers with document verification.
- **Wallet & donations:** Secure payment gateway integration, transaction history, and referral tracking.
- **Real-time & async infrastructure:** Redis caching, Bull Queue background jobs, and live Socket.IO notifications.
- **Cloud integrations:** AWS S3 for document storage, SES for transactional email, SNS for SMS alerts, plus Google OAuth and Swagger API docs.

## Technology stack

| Area | Technologies |
| --- | --- |
| Frontend | React, TypeScript, Recharts, i18n |
| Backend & Auth | Node.js, Express.js, JWT, Passport.js, Google OAuth |
| Data & Queues | MongoDB, Redis, Bull Queue, Socket.IO |
| Cloud Services | AWS S3, AWS SES, AWS SNS |

## What I learned

Operating a multi-role platform taught me how to structure background job retries, design clean RBAC boundaries, and keep analytics dashboards responsive with Redis caching.`,
    image: "/projects/bppindia/home.webp",
    imageAlt: "Bharatiya Popular Party platform homepage",
    imageTone: "light",
    gallery: [
      {
        src: "/projects/bppindia/home.webp",
        alt: "Bharatiya Popular Party homepage",
        caption: "Public Portal Homepage",
      },
      {
        src: "/projects/bppindia/dashboard_1.webp",
        alt: "BPP India member dashboard",
        caption: "Member Analytics Dashboard",
      },
      {
        src: "/projects/bppindia/masterDashboard_1.webp",
        alt: "BPP India master operations dashboard",
        caption: "Master Operations & RBAC Panel",
      },
      {
        src: "/projects/bppindia/membership.webp",
        alt: "BPP India multi-tier membership flow",
        caption: "Multi-Tier Membership Registration",
      },
      {
        src: "/projects/bppindia/wallet.webp",
        alt: "BPP India wallet and donations",
        caption: "Wallet & Donation Tracking",
      },
      {
        src: "/projects/bppindia/referral.webp",
        alt: "BPP India referral network",
        caption: "Referral & Member Network",
      },
    ],
    liveUrl: "https://bppindia.com/",
    tags: [
      "React",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Redis",
      "Socket.IO",
      "AWS",
      "TypeScript",
    ],
    year: 2025,
    updatedAt: "2025-04-21",
    status: "shipped",
    category: "Full Stack",
    order: 5,
    enabled: true,
  },
  {
    id: "real-estate-management",
    title: "Real Estate Management System",
    tagline: "MERN property discovery & agent portal",
    description:
      "Full-stack MERN application facilitating property management for agents and map-based property discovery for clients with JWT auth.",
    content: `## Overview

A comprehensive MERN stack real estate platform connecting property buyers and agents through two dedicated portals: one for agents to manage listings and inquiries, and another for clients to search properties on an interactive map.

## Current implementation

- **Dual-portal architecture:** Client property discovery portal and an agent management console with listing analytics.
- **Map & filter search:** Filter properties by location, price, property type, and interactive map coordinates.
- **Authentication:** Secure JWT authentication with refresh token rotation.
- **Media & notifications:** Cloudinary image uploads and Nodemailer email alerts for property inquiries.

## Technology stack

| Area | Technologies |
| --- | --- |
| Frontend | React, Vite, TypeScript, Redux Toolkit |
| Backend & Auth | Node.js, Express.js, JWT |
| Data & Media | MongoDB, Cloudinary, Nodemailer |`,
    image: "/projects/real-estate-management/home.webp",
    imageAlt: "Real Estate Management System homepage",
    imageTone: "light",
    gallery: [
      {
        src: "/projects/real-estate-management/home.webp",
        alt: "Real Estate Management System homepage",
        caption: "Property Discovery Homepage",
      },
      {
        src: "/projects/real-estate-management/listing.webp",
        alt: "Real Estate property listings grid",
        caption: "Filtered Property Listings",
      },
      {
        src: "/projects/real-estate-management/map-search.webp",
        alt: "Real Estate interactive map search",
        caption: "Interactive Map Search",
      },
      {
        src: "/projects/real-estate-management/agent-dashboard.webp",
        alt: "Real Estate agent dashboard",
        caption: "Agent Analytics Dashboard",
      },
      {
        src: "/projects/real-estate-management/property-management.webp",
        alt: "Real Estate property management",
        caption: "Property Management Console",
      },
      {
        src: "/projects/real-estate-management/inquires-dashboard.webp",
        alt: "Real Estate client inquiries dashboard",
        caption: "Client Inquiries Tracker",
      },
    ],
    liveUrl: "https://real-estate-management-web.vercel.app/",
    githubUrl: "https://github.com/SwapnilMk/real-estate-management-system.git",
    tags: [
      "React",
      "Vite",
      "TypeScript",
      "Redux Toolkit",
      "Node.js",
      "Express.js",
      "MongoDB",
    ],
    year: 2025,
    updatedAt: "2025-02-01",
    status: "shipped",
    category: "Full Stack",
    order: 7,
    enabled: true,
  },
  {
    id: "vue-ecommerce-app",
    title: "Vue E-commerce App",
    tagline: "Full-stack Vue.js store & admin suite",
    description:
      "Full-stack e-commerce web application built with Vue.js, Express.js, and MongoDB featuring user auth, product catalog, cart, wishlist, and admin dashboard.",
    content: `## Overview

A full-stack e-commerce web application built with Vue.js, Express.js, and MongoDB, delivering a responsive storefront for shoppers and an administrative suite for managing products, orders, and users.

## Current implementation

- **Storefront experience:** Searchable product catalog, category filters, detailed product pages, shopping cart, and wishlist.
- **Admin management:** Dashboard for product creation/editing, order fulfillment, and user management.
- **Authentication & storage:** JWT-based auth and Cloudinary media hosting.

## Technology stack

| Area | Technologies |
| --- | --- |
| Frontend | Vue.js, Vite, TypeScript |
| Backend & Auth | Node.js, Express.js, JWT |
| Data & Media | MongoDB, Cloudinary |`,
    image: "/projects/vue-ecommerce/homepage.webp",
    imageAlt: "Vue E-commerce App homepage",
    imageTone: "light",
    gallery: [
      {
        src: "/projects/vue-ecommerce/homepage.webp",
        alt: "Vue E-commerce App homepage",
        caption: "Storefront Homepage",
      },
      {
        src: "/projects/vue-ecommerce/productDetailpage.webp",
        alt: "Vue E-commerce product detail page",
        caption: "Product Detail & Reviews",
      },
      {
        src: "/projects/vue-ecommerce/cartPage.webp",
        alt: "Vue E-commerce shopping cart",
        caption: "Shopping Cart",
      },
      {
        src: "/projects/vue-ecommerce/wishlistpage.webp",
        alt: "Vue E-commerce wishlist",
        caption: "Saved Wishlist",
      },
      {
        src: "/projects/vue-ecommerce/adminDashboard.webp",
        alt: "Vue E-commerce admin dashboard",
        caption: "Admin Overview",
      },
      {
        src: "/projects/vue-ecommerce/orders.webp",
        alt: "Vue E-commerce orders management",
        caption: "Order Management",
      },
    ],
    liveUrl: "https://ecommerce-app-vue.vercel.app/",
    githubUrl: "https://github.com/SwapnilMk/vue-ecommerce-app",
    tags: ["Vue.js", "Vite", "TypeScript", "Node.js", "Express.js", "MongoDB"],
    year: 2024,
    updatedAt: "2024-11-15",
    status: "shipped",
    category: "E-commerce",
    order: 8,
    enabled: true,
  },
  {
    id: "expense-tracker",
    title: "Expense Tracker",
    tagline: "MERN financial tracking & analytics",
    description:
      "Full-stack expense tracker built with the MERN stack allowing users to add, view, and manage income and expenses with visual analytics and category filters.",
    content: `## Overview

A full-stack personal finance tracker built with the MERN stack, enabling users to log income and expenses, filter transaction history, and visualize spending patterns in light and dark themes.

## Current implementation

- **Transaction CRUD:** Add, edit, and delete income and expense entries with schema validation.
- **Visual analytics:** Interactive charts powered by MUI X Charts and global state via Redux Toolkit.
- **History & filtering:** Filter transactions by type, category, and date range with structured Winston backend logging.

## Technology stack

| Area | Technologies |
| --- | --- |
| Frontend | React, Vite, Material UI, Redux Toolkit |
| Backend & Data | Node.js, Express.js, MongoDB (Mongoose), Winston |`,
    image: "/projects/expense-tracker/overview.webp",
    imageAlt: "Expense Tracker dashboard overview",
    imageTone: "light",
    gallery: [
      {
        src: "/projects/expense-tracker/overview.webp",
        alt: "Expense Tracker light mode overview",
        caption: "Dashboard Overview (Light)",
      },
      {
        src: "/projects/expense-tracker/overview_dark.webp",
        alt: "Expense Tracker dark mode overview",
        caption: "Dashboard Overview (Dark)",
      },
      {
        src: "/projects/expense-tracker/add_transaction.webp",
        alt: "Expense Tracker add transaction form",
        caption: "Add Income / Expense",
      },
      {
        src: "/projects/expense-tracker/history.webp",
        alt: "Expense Tracker transaction history",
        caption: "Filtered Transaction History",
      },
    ],
    liveUrl: "https://swap-expense-tracker.vercel.app/",
    githubUrl: "https://github.com/SwapnilMk/expense-tracker",
    tags: [
      "React",
      "Vite",
      "Redux Toolkit",
      "Material UI",
      "Node.js",
      "MongoDB",
    ],
    year: 2024,
    updatedAt: "2024-06-01",
    status: "shipped",
    category: "Full Stack",
    order: 9,
    enabled: true,
  },
];
