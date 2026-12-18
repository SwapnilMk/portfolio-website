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
];

