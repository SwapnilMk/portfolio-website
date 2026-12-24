export interface BlogPost {
  slug: string;
  title: string;
  summary: string;
  date: string;
  readingTime: string;
  tags: string[];
  content: string[];
}

export const blogPosts: BlogPost[] = [
  {
    slug: "building-composable-design-systems-with-shadcn-ui-and-tailwind-v4",
    title: "Building Composable Design Systems with shadcn/ui & Tailwind v4",
    summary:
      "How owning your component source code with Radix primitives and CSS-first Tailwind v4 tokens scales across enterprise apps.",
    date: "Dec 2026",
    readingTime: "5 min read",
    tags: ["shadcn/ui", "Tailwind CSS", "Radix UI", "Design Systems"],
    content: [
      "Traditional component libraries lock you into rigid theme overrides and breaking version bumps. With shadcn/ui, the component code lives directly in your repository, built on accessible Radix UI primitives and utility classes.",
      "Pairing shadcn/ui with Tailwind CSS v4's CSS-first @theme tokens makes dark mode, custom radii, and surface variants effortless—every color lives in CSS variables rather than deep JS config objects.",
      "In production dashboards like EGC Workforce Core and Amorattar, keeping a thin, composable set of base primitives (Dialog, Popover, Tooltip, Button, Command) prevented UI drift while letting feature teams ship fast.",
    ],
  },
  {
    slug: "production-ai-agents-with-langchain-and-typescript",
    title:
      "Shipping Reliable AI Workflows with LangChain, Claude, and TypeScript",
    summary:
      "Lessons on structured outputs, prompt versioning, latency budgets, and guardrails when building AI-powered web apps.",
    date: "Nov 2026",
    readingTime: "6 min read",
    tags: ["AI", "Claude", "LangChain", "TypeScript"],
    content: [
      "Moving an AI feature from a weekend prototype to production is mostly an engineering problem, not a prompting problem. Unstructured text responses break UI layouts and make downstream persistence brittle.",
      "Using Zod schemas for structured model outputs alongside TypeScript guarantees that every response—whether it's a behavioral reflection in MirrorMind or a decision summary—validates cleanly before touching PostgreSQL.",
      "Always stream intermediate feedback to the UI, set strict request timeouts, and log token usage and latency per route so you can spot regressions early.",
    ],
  },
  {
    slug: "accessible-command-palettes-and-keyboard-first-ui-in-react",
    title: "Designing Keyboard-First UI & Command Palettes with Radix and cmdk",
    summary:
      "Implementing Cmd+K navigation, focus traps, roving tabindex, and reduced-motion micro-interactions that feel native.",
    date: "Oct 2026",
    readingTime: "5 min read",
    tags: ["shadcn/ui", "Accessibility", "React", "UX"],
    content: [
      "Power users love keyboard shortcuts, and building a Cmd+K command palette with cmdk and Radix Dialog gives visitors instant access to projects, pages, and theme toggles without hunting through menus.",
      "The details matter: ignore global keystrokes when the user is typing inside an input or textarea, restore focus cleanly when closing modals, and respect prefers-reduced-motion on every spring animation.",
      "Accessible UI isn't extra work at the end—using battle-tested primitives like Radix UI and shadcn/ui gives you ARIA roles, keyboard navigation, and screen-reader announcements out of the box.",
    ],
  },
  {
    slug: "optimizing-nextjs-app-router-performance-and-server-components",
    title:
      "Practical Performance Patterns for Next.js App Router & Server Components",
    summary:
      "Reducing client bundle size with Server Components, dynamic imports, Suspense boundaries, and smart caching.",
    date: "Aug 2026",
    readingTime: "5 min read",
    tags: ["Next.js", "React", "Performance", "TypeScript"],
    content: [
      "The fastest JavaScript is the JavaScript you never ship to the browser. By keeping data-fetching sections—like GitHub activity and project case studies—as React Server Components, the client bundle stays lean.",
      "For interactive widgets such as charts, command palettes, or animations, wrapping them in next/dynamic and Suspense boundaries ensures the hero and primary content paint immediately.",
      "Combine this with proper Cache-Control headers on API routes and optimized Next.js Image formats (AVIF/WebP) to consistently hit high Lighthouse performance scores.",
    ],
  },
  {
    slug: "webauthn-biometric-auth-in-nextjs",
    title: "Implementing Passwordless WebAuthn & Biometric Auth in Next.js",
    summary:
      "How we architected Face ID and fingerprint login with SimpleWebAuthn and Capacitor for EGC Workforce Core.",
    date: "May 2026",
    readingTime: "6 min read",
    tags: ["Next.js", "WebAuthn", "Security", "TypeScript"],
    content: [
      "Modern enterprise SaaS platforms need authentication that is both frictionless for daily check-ins and resistant to phishing. In EGC Workforce Core, we combined WebAuthn (SimpleWebAuthn) on the web with native Capacitor biometric hooks on mobile.",
      "The flow splits into two phases: credential registration (storing the public key and challenge verification on the server) and assertion (verifying signed challenges during login without ever transmitting a password).",
      "Key lessons from production: always store challenges with a short TTL in Redis, bind RP IDs carefully across preview and production domains, and keep a clean credentials fallback for unsupported browsers.",
    ],
  },
  {
    slug: "designing-ai-reflection-loops-with-claude",
    title: "Designing Cognitive Reflection Loops with Claude & PostgreSQL",
    summary:
      "Behind the scenes of MirrorMind: structuring decision logs, persona prompts, and relational schemas.",
    date: "Apr 2026",
    readingTime: "4 min read",
    tags: ["AI", "PostgreSQL", "Prisma", "Next.js"],
    content: [
      "Most AI wrappers feel stateless because they don't anchor model responses in structured user history. For MirrorMind, we modeled decisions, emotional states, and behavioral audits as first-class relational tables in PostgreSQL via Prisma.",
      "Each reflection session pulls recent decision patterns and lets users consult distinct advisor personas—from a Stoic Mentor to a Brutal Analyst—without losing context.",
      "Separating structured state in Postgres from prompt orchestration keeps the UI fast, predictable, and easy to export.",
    ],
  },
  {
    slug: "scaling-mern-dashboards-with-redis-and-queues",
    title: "Scaling Multi-Role MERN Dashboards with Redis & Bull Queue",
    summary:
      "Practical patterns for rate limiting, session caching, and offloading PDF/email jobs in Node.js.",
    date: "Mar 2025",
    readingTime: "5 min read",
    tags: ["Node.js", "Redis", "MongoDB", "Architecture"],
    content: [
      "When an organization portal serves thousands of concurrent members across multiple roles (Superadmin, Admin, Manager, Cashier), synchronous API handlers quickly become a bottleneck.",
      "By introducing Redis for frequently read master data (states, districts, and membership tiers) and Bull Queue for asynchronous PDF generation and AWS SES/SNS notifications, p95 response times dropped dramatically.",
      "Keep your queue workers idempotent, log failures with structured metadata, and validate every payload with Zod at the API boundary.",
    ],
  },
];
