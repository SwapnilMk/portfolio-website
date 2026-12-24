export interface BlogSection {
  heading: string;
  paragraphs: string[];
  code?: {
    title: string;
    snippet: string;
  };
}

export interface BlogPost {
  slug: string;
  title: string;
  summary: string;
  date: string;
  readingTime: string;
  tags: string[];
  coverImage: {
    src: string;
    alt: string;
    caption: string;
  };
  sections: BlogSection[];
}

export const blogPosts: BlogPost[] = [
  {
    slug: "building-composable-design-systems-with-shadcn-ui-and-tailwind-v4",
    title: "Building Composable Design Systems with shadcn/ui & Tailwind v4",
    summary:
      "How owning your component source code with Radix primitives and CSS-first Tailwind v4 tokens scales across enterprise apps.",
    date: "Dec 2026",
    readingTime: "8 min read",
    tags: ["shadcn/ui", "Tailwind CSS", "Radix UI", "Design Systems"],
    coverImage: {
      src: "/images/blog/building-composable-design-systems-with-shadcn-ui-and-tailwind-v4.svg",
      alt: "Architecture diagram showing Tailwind v4 CSS @theme tokens flowing into Radix primitives and composable shadcn/ui components",
      caption:
        "From CSS-first @theme tokens to accessible Radix primitives and product-level UI surfaces.",
    },
    sections: [
      {
        heading: "Why Owning Component Source Beats NPM Wrapper Libraries",
        paragraphs: [
          "Traditional component libraries ship compiled bundles behind rigid prop APIs. Everything feels fast on day one, until product requirements ask for a slightly different focus ring, a custom keyboard shortcut inside a select menu, or a denser table row—and you end up fighting !important overrides or fragile theme objects.",
          "With shadcn/ui, the component source lives directly inside your repository under components/ui. You get battle-tested accessibility from Radix UI primitives while retaining complete control over markup, motion, and styling.",
          "In production builds like EGC Workforce Core and Amorattar, this meant we could evolve a shared Button, Dialog, or CommandPalette without waiting on upstream maintainers or dealing with breaking major upgrades.",
        ],
      },
      {
        heading: "CSS-First Tokens with Tailwind CSS v4",
        paragraphs: [
          "Tailwind CSS v4 moves design tokens out of tailwind.config.js and directly into CSS via @theme and CSS custom properties. Surface colors, borders, semantic accents, and dark-mode overrides live in one stylesheet with zero runtime JS overhead.",
          "Because every token is a native CSS variable, switching themes or scoping a dark surface inside a light page happens with a single class or data attribute—no context providers re-rendering your entire React tree.",
        ],
        code: {
          title: "app/globals.css — CSS-first theme tokens",
          snippet: `@import "tailwindcss";

:root {
  --background: oklch(0.99 0 0);
  --foreground: oklch(0.14 0 0);
  --muted: oklch(0.96 0 0);
  --border: oklch(0.9 0 0);
}

.dark {
  --background: oklch(0.14 0 0);
  --foreground: oklch(0.97 0 0);
  --muted: oklch(0.2 0 0);
  --border: oklch(0.27 0 0);
}`,
        },
      },
      {
        heading: "Composition Patterns That Prevent UI Drift",
        paragraphs: [
          "The real value of a design system isn't having 50 components—it's having 10 rock-solid primitives composed consistently. We enforce a strict split: components/ui holds generic, domain-free primitives (Dialog, Popover, Tooltip, Kbd), while feature folders compose them into domain widgets.",
          "Using class-variance-authority (cva) alongside a cn() helper (clsx + tailwind-merge) lets callers pass className overrides safely without utility collisions.",
        ],
      },
      {
        heading: "Production Takeaways",
        paragraphs: [
          "Keep accessibility baked in via Radix primitives rather than bolting on ARIA attributes later. Audit keyboard navigation, focus-visible rings, and reduced-motion behavior on every primitive once, and every feature built on top inherits that quality for free.",
        ],
      },
    ],
  },
  {
    slug: "production-ai-agents-with-langchain-and-typescript",
    title:
      "Shipping Reliable AI Workflows with LangChain, Claude, and TypeScript",
    summary:
      "Lessons on structured outputs, prompt versioning, latency budgets, and guardrails when building AI-powered web apps.",
    date: "Nov 2026",
    readingTime: "9 min read",
    tags: ["AI", "Claude", "LangChain", "TypeScript"],
    coverImage: {
      src: "/images/blog/production-ai-agents-with-langchain-and-typescript.svg",
      alt: "AI pipeline diagram showing User Prompt, LangChain + Claude streaming, Zod Schema Gate, and PostgreSQL persistence",
      caption:
        "Validating LLM responses through a strict Zod schema gate before persisting to PostgreSQL.",
    },
    sections: [
      {
        heading: "The Gap Between a Demo and Production AI",
        paragraphs: [
          "Moving an AI feature from a weekend prototype to production is mostly a systems engineering problem, not a prompting problem. Free-form markdown looks great in a chat window, but it breaks structured UI cards, analytics dashboards, and relational database inserts.",
          "In production, every model call should be treated like an untrusted third-party API: validate inputs, enforce strict output schemas, set hard timeouts, and design graceful fallbacks when a provider throttles or returns malformed JSON.",
        ],
      },
      {
        heading: "Enforcing Structured Outputs with Zod & TypeScript",
        paragraphs: [
          "Using Zod schemas with LangChain's withStructuredOutput (or tool-calling JSON schemas) gives you end-to-end type safety from the prompt all the way to your React UI and PostgreSQL tables.",
          "If a response fails schema validation, you can automatically run a single bounded repair retry or surface a clean fallback message instead of crashing the route handler.",
        ],
        code: {
          title: "lib/ai/reflection-schema.ts — Typed model output",
          snippet: `import { z } from "zod";

export const ReflectionOutputSchema = z.object({
  summary: z.string().min(10).max(400),
  cognitiveBias: z.string().nullable(),
  actionableNextStep: z.string().min(5),
  confidence: z.number().min(0).max(1),
});

export type ReflectionOutput = z.infer<typeof ReflectionOutputSchema>;`,
        },
      },
      {
        heading: "Latency Budgets, Streaming, and Observability",
        paragraphs: [
          "Users forgive a 3-second AI response when they see immediate feedback; they abandon a 3-second blank spinner. Stream intermediate tokens or step statuses wherever possible, and cap maxTokens so runaway completions don't blow up latency or cost.",
          "Log model name, prompt version, token counts, and p95 duration per endpoint. When you tweak a system prompt, you'll know immediately whether accuracy improved or latency regressed.",
        ],
      },
      {
        heading: "Key Takeaways",
        paragraphs: [
          "Keep prompts versioned alongside TypeScript code, validate every model output with Zod before persisting, and always wrap external LLM calls with AbortController timeouts and rate limiting.",
        ],
      },
    ],
  },
  {
    slug: "accessible-command-palettes-and-keyboard-first-ui-in-react",
    title: "Designing Keyboard-First UI & Command Palettes with Radix and cmdk",
    summary:
      "Implementing Cmd+K navigation, focus traps, roving tabindex, and reduced-motion micro-interactions that feel native.",
    date: "Oct 2026",
    readingTime: "8 min read",
    tags: ["shadcn/ui", "Accessibility", "React", "UX"],
    coverImage: {
      src: "/images/blog/accessible-command-palettes-and-keyboard-first-ui-in-react.svg",
      alt: "Diagram of Cmd+K command palette flow: Global Keydown, Radix Dialog focus trap, cmdk fuzzy filter, and Instant Action",
      caption:
        "Keyboard-first routing from global shortcut listener through Radix Dialog and cmdk.",
    },
    sections: [
      {
        heading: "Why Keyboard-First Navigation Elevates Web Apps",
        paragraphs: [
          "Power users navigate with their keyboard. Whether it's jumping to a project case study, toggling dark mode, or playing a music track, a Cmd+K command palette collapses multi-click navigation into two keystrokes.",
          "Combining Radix Dialog for accessible modal semantics (focus trapping, Escape handling, screen-reader titles) with cmdk for fast fuzzy filtering and roving tabindex gives you a native-feeling palette in under 200 lines.",
        ],
      },
      {
        heading: "Guarding Global Shortcuts Against Input Collisions",
        paragraphs: [
          "Nothing is more frustrating than typing inside a contact form or search box and accidentally triggering a single-key shortcut like D for dark mode or ~ for a terminal.",
          "Always inspect event.target before acting on global keydowns: ignore events originating from HTMLInputElement, HTMLTextAreaElement, or contentEditable elements.",
        ],
        code: {
          title: "Safe global shortcut guard",
          snippet: `const isTypingTarget = (target: EventTarget | null) =>
  target instanceof HTMLInputElement ||
  target instanceof HTMLTextAreaElement ||
  (target instanceof HTMLElement && target.isContentEditable);

window.addEventListener("keydown", (e) => {
  if (isTypingTarget(e.target)) return;
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
    e.preventDefault();
    setOpen((prev) => !prev);
  }
});`,
        },
      },
      {
        heading: "Respecting Reduced Motion & Mobile Ergonomics",
        paragraphs: [
          "Subtle scale-and-fade transitions make a palette feel crisp, but users with prefers-reduced-motion: reduce should get instant state transitions with zero motion sickness.",
          "On mobile viewports, keep the dialog centered with comfortable padding and a capped max-height so the virtual keyboard doesn't obscure the results list.",
        ],
      },
    ],
  },
  {
    slug: "optimizing-nextjs-app-router-performance-and-server-components",
    title:
      "Practical Performance Patterns for Next.js App Router & Server Components",
    summary:
      "Reducing client bundle size with Server Components, dynamic imports, Suspense boundaries, and smart caching.",
    date: "Aug 2026",
    readingTime: "8 min read",
    tags: ["Next.js", "React", "Performance", "TypeScript"],
    coverImage: {
      src: "/images/blog/optimizing-nextjs-app-router-performance-and-server-components.svg",
      alt: "Next.js App Router performance architecture: RSC Shell, Suspense Stream, next/dynamic, and Edge Cache + AVIF",
      caption:
        "Keeping heavy data fetching on the server while streaming and lazy-loading interactive islands.",
    },
    sections: [
      {
        heading: "Keep the Client Bundle Lean with Server Components",
        paragraphs: [
          "The fastest JavaScript is the JavaScript you never ship to the browser. In Next.js App Router, every component is a React Server Component by default—meaning markdown parsing, config transformations, and API data fetching stay on the server.",
          "Only mark leaf interactive components with 'use client'. Never pass entire large objects (like full case-study markdown) across the server-to-client boundary when the client component only needs a title, slug, and tagline.",
        ],
      },
      {
        heading: "Streaming & Dynamic Imports for Heavy Widgets",
        paragraphs: [
          "Interactive charts, 3D/canvas scenes, and command palettes don't need to block First Contentful Paint. Wrap slow data sections in <Suspense> with lightweight skeleton fallbacks, and use next/dynamic for client-only widgets.",
        ],
        code: {
          title: "Lazy-loading below-the-fold client islands",
          snippet: `import dynamic from "next/dynamic";

const HomeSectionRail = dynamic(
  () => import("@/components/landing/home-section-rail").then((m) => m.HomeSectionRail),
  { ssr: false },
);`,
        },
      },
      {
        heading: "Image Optimization, CSS Containment, and Caching",
        paragraphs: [
          "Serve AVIF and WebP images via next/image, mark above-the-fold hero assets with priority/eager, and use loading='lazy' with content-visibility: auto on lower landing sections.",
          "On API routes that proxy external data (like Spotify playlists or GitHub stats), add Cache-Control s-maxage + stale-while-revalidate headers so repeat visitors get instant responses.",
        ],
      },
    ],
  },
  {
    slug: "webauthn-biometric-auth-in-nextjs",
    title: "Implementing Passwordless WebAuthn & Biometric Auth in Next.js",
    summary:
      "How we architected Face ID and fingerprint login with SimpleWebAuthn and Capacitor for EGC Workforce Core.",
    date: "May 2026",
    readingTime: "9 min read",
    tags: ["Next.js", "WebAuthn", "Security", "TypeScript"],
    coverImage: {
      src: "/images/blog/webauthn-biometric-auth-in-nextjs.svg",
      alt: "WebAuthn biometric authentication flow: Client Biometric, Redis Challenge, SimpleWebAuthn verification, and Session Issued",
      caption:
        "Challenge-response asymmetric cryptography with Redis TTLs and SimpleWebAuthn.",
    },
    sections: [
      {
        heading: "Why Passwords Fail Daily Workforce Check-Ins",
        paragraphs: [
          "In enterprise workforce apps like EGC Workforce Core, employees check in and out every day on mobile devices. Typing complex passwords on small screens leads to password reuse, support tickets, and friction.",
          "WebAuthn solves both UX and security: the device's Secure Enclave signs a server-generated challenge using a private key unlocked by Face ID or fingerprint—no password or biometric data ever leaves the device.",
        ],
      },
      {
        heading: "Registration & Authentication Handshake",
        paragraphs: [
          "The flow has two phases: Registration (generating options, storing the public key credential ID and counter in PostgreSQL) and Authentication (issuing a fresh random challenge stored in Redis with a 5-minute TTL, then verifying the signed assertion).",
        ],
        code: {
          title: "Challenge storage with short Redis TTL",
          snippet: `const challenge = await generateAuthenticationOptions({
  rpID: process.env.WEBAUTHN_RP_ID!,
  allowCredentials: userCredentials.map((c) => ({
    id: c.credentialId,
    transports: c.transports,
  })),
  userVerification: "required",
});

await redis.set(\`webauthn:challenge:\${userId}\`, challenge.challenge, "EX", 300);`,
        },
      },
      {
        heading: "Production Pitfalls: RP IDs, Counter Checks, and Fallbacks",
        paragraphs: [
          "Always bind your Relying Party ID (rpID) cleanly per environment (localhost in dev, exact root domain in production) and verify the authenticator's signature counter to detect cloned credentials.",
          "Finally, always maintain a secure OTP or password fallback for users on older browsers or newly wiped devices.",
        ],
      },
    ],
  },
  {
    slug: "designing-ai-reflection-loops-with-claude",
    title: "Designing Cognitive Reflection Loops with Claude & PostgreSQL",
    summary:
      "Behind the scenes of MirrorMind: structuring decision logs, persona prompts, and relational schemas.",
    date: "Apr 2026",
    readingTime: "7 min read",
    tags: ["AI", "PostgreSQL", "Prisma", "Next.js"],
    coverImage: {
      src: "/images/blog/designing-ai-reflection-loops-with-claude.svg",
      alt: "MirrorMind architecture: Decision Log, Prisma + PostgreSQL, Persona Prompt, and Audit & Export",
      caption:
        "Grounding multi-persona AI reflections in structured relational history.",
    },
    sections: [
      {
        heading: "Moving Beyond Stateless Chat Wrappers",
        paragraphs: [
          "Most AI journaling tools feel generic because every prompt starts from a blank slate. For MirrorMind, we wanted the AI to spot recurring cognitive biases and patterns across weeks of decisions.",
          "Instead of stuffing raw chat transcripts into a giant prompt, we modeled decisions, emotional tags, confidence scores, and outcomes as structured tables in PostgreSQL with Prisma.",
        ],
      },
      {
        heading: "Multi-Persona Prompt Orchestration",
        paragraphs: [
          "When a user requests a reflection, the server queries their last N relevant decision logs, serializes a compact context summary, and routes it through distinct advisor personas—such as a Stoic Mentor, Brutal Analyst, or Systems Thinker.",
        ],
        code: {
          title: "prisma/schema.prisma — Structured decision model",
          snippet: `model DecisionLog {
  id          String   @id @default(cuid())
  userId      String
  title       String
  rationale   String
  mood        String
  confidence  Int
  outcomeNote String?
  createdAt   DateTime @default(now())

  @@index([userId, createdAt])
}`,
        },
      },
      {
        heading: "Why Relational State Makes AI Apps Faster",
        paragraphs: [
          "Separating structured state in PostgreSQL from LLM inference keeps dashboards, filters, and PDF/Markdown exports instantaneous—while giving the model high-signal, low-token context every time it runs.",
        ],
      },
    ],
  },
  {
    slug: "scaling-mern-dashboards-with-redis-and-queues",
    title: "Scaling Multi-Role MERN Dashboards with Redis & Bull Queue",
    summary:
      "Practical patterns for rate limiting, session caching, and offloading PDF/email jobs in Node.js.",
    date: "Mar 2025",
    readingTime: "8 min read",
    tags: ["Node.js", "Redis", "MongoDB", "Architecture"],
    coverImage: {
      src: "/images/blog/scaling-mern-dashboards-with-redis-and-queues.svg",
      alt: "Backend scaling diagram: API Boundary, Redis Cache, Bull Queue, and Workers & SES",
      caption:
        "Decoupling heavy PDF and notification work from synchronous Express request handlers.",
    },
    sections: [
      {
        heading: "Where Synchronous Express Handlers Break Down",
        paragraphs: [
          "When an enterprise portal serves thousands of concurrent members across multiple roles (Superadmin, Admin, Manager, Cashier), synchronous API routes that generate PDF certificates or fire AWS SES emails block the Node.js event loop and spike p95 latency.",
        ],
      },
      {
        heading: "Caching Hot Read Paths with Redis",
        paragraphs: [
          "Master data—like country/state lookups, role permissions, and membership tiers—rarely changes but gets queried on almost every request. Caching these in Redis with explicit invalidation on admin updates cuts MongoDB read load dramatically.",
        ],
      },
      {
        heading: "Offloading Heavy Jobs to BullMQ / Bull Queue",
        paragraphs: [
          "By pushing PDF generation, invoice rendering, and email/SMS dispatches onto a Redis-backed queue, the API responds in milliseconds with a job ID while dedicated workers process retries safely in the background.",
        ],
        code: {
          title: "Enqueuing an idempotent certificate job",
          snippet: `await certificateQueue.add(
  "generate-eco-pdf",
  { applicationId, requestedBy: user.id },
  {
    jobId: \`eco-\${applicationId}\`,
    attempts: 3,
    backoff: { type: "exponential", delay: 2000 },
  },
);`,
        },
      },
    ],
  },
  {
    slug: "server-state-with-tanstack-query-and-zustand",
    title:
      "Separating Server State & Client State with TanStack Query and Zustand",
    summary:
      "Why keeping API caching in TanStack Query and UI state in Zustand eliminates bloated Redux boilerplate and stale data bugs.",
    date: "Feb 2026",
    readingTime: "8 min read",
    tags: ["React", "TanStack Query", "Zustand", "TypeScript"],
    coverImage: {
      src: "/images/blog/server-state-with-tanstack-query-and-zustand.svg",
      alt: "State architecture diagram: REST/GraphQL API -> TanStack Query vs Zustand Store -> TanStack Table",
      caption:
        "Letting TanStack Query own remote cache while Zustand handles lean client UI state.",
    },
    sections: [
      {
        heading: "The Problem with One Giant Global Store",
        paragraphs: [
          "A common mistake in growing React apps is dumping API responses, loading flags, modals, and filter selections into a single global store. You end up re-implementing caching, request deduplication, retry logic, and stale-data invalidation by hand.",
          "Server state and client state have fundamentally different lifecycles: server state is asynchronous, shared, and can become stale at any second, while client state is synchronous and local to the user's browser tab.",
        ],
      },
      {
        heading: "Letting TanStack Query Own Remote Data",
        paragraphs: [
          "TanStack Query handles background refetches, window-focus revalidation, optimistic updates, and query key invalidation out of the box. When a mutation succeeds, a single queryClient.invalidateQueries call keeps every table and counter in sync.",
        ],
        code: {
          title: "Typed query + optimistic invalidation",
          snippet: `export function useProjectsQuery(filter: string) {
  return useQuery({
    queryKey: ["projects", filter],
    queryFn: () => fetchProjects(filter),
    staleTime: 60_000,
  });
}`,
        },
      },
      {
        heading: "Using Zustand for Lean Ephemeral UI State",
        paragraphs: [
          "For sidebar collapse state, multi-step wizard drafts, or active filter drawers, a 15-line Zustand store gives you selector-based subscriptions with zero provider boilerplate—and pairs effortlessly with TanStack Table and React Hook Form + Zod.",
        ],
      },
    ],
  },
  {
    slug: "stateful-ai-agents-with-langgraph-and-openai",
    title: "Building Stateful Multi-Step Agents with LangGraph & OpenAI",
    summary:
      "Moving beyond single-turn prompts using graph nodes, tool retries, human-in-the-loop checkpoints, and structured state.",
    date: "Jan 2026",
    readingTime: "9 min read",
    tags: ["AI", "LangGraph", "OpenAI API", "TypeScript"],
    coverImage: {
      src: "/images/blog/stateful-ai-agents-with-langgraph-and-openai.svg",
      alt: "LangGraph cyclic state machine diagram: Typed GraphState, Planner/LLM, Tool Node, and Checkpoint",
      caption:
        "Explicit cyclic state machines with bounded tool retries and human-in-the-loop checkpoints.",
    },
    sections: [
      {
        heading: "Why Single-Shot Prompts Hit a Ceiling",
        paragraphs: [
          "Single-turn LLM calls work well for summaries or classification, but real workflows—like multi-step research, ticket triage, or automated QA—require branching, tool calls, error recovery, and memory across steps.",
          "Without explicit structure, ad-hoc while-loops around an LLM quickly become impossible to debug when a tool fails halfway through.",
        ],
      },
      {
        heading: "Modeling Agents as Explicit State Graphs",
        paragraphs: [
          "LangGraph models an agent as a typed state machine. Each node receives the current GraphState, executes a focused step (planning, calling an OpenAI tool, or validating results), and returns a partial state update.",
          "Conditional edges inspect the state—such as whether tool calls remain or if a maxSteps ceiling has been reached—and route cleanly to the next node or terminate.",
        ],
        code: {
          title: "Bounded conditional routing in LangGraph",
          snippet: `function shouldContinue(state: AgentState) {
  if (state.steps >= 6) return "finalize";
  const last = state.messages.at(-1);
  return last?.tool_calls?.length ? "tools" : "finalize";
}`,
        },
      },
      {
        heading: "Checkpoints, Human Approval, and Observability",
        paragraphs: [
          "Because state is explicit and serializable, you can pause before destructive actions (like sending an email or mutating a database), ask the user to confirm, and resume from the exact checkpoint.",
        ],
      },
    ],
  },
  {
    slug: "zero-downtime-docker-nginx-github-actions",
    title:
      "Zero-Downtime Node & Next.js Deploys with Docker, Nginx, and GitHub Actions",
    summary:
      "A practical VPS deployment pipeline with multi-stage Docker builds, Nginx reverse proxying, and automated CI checks.",
    date: "Dec 2025",
    readingTime: "8 min read",
    tags: ["Docker", "Nginx", "GitHub Actions", "DevOps"],
    coverImage: {
      src: "/images/blog/zero-downtime-docker-nginx-github-actions.svg",
      alt: "CI/CD deployment pipeline: GitHub Actions, Multi-Stage Docker, Nginx Proxy, and Zero-Downtime reload",
      caption:
        "From gated GitHub Actions CI to slim multi-stage Docker images behind Nginx.",
    },
    sections: [
      {
        heading: "Multi-Stage Docker Builds for Slim Images",
        paragraphs: [
          "Shipping a naive Node.js container often produces a 1GB+ image full of TypeScript compilers and dev dependencies. Using Next.js standalone output inside a multi-stage Dockerfile shrinks the final runtime image to a fraction of the size.",
        ],
        code: {
          title: "Dockerfile — Multi-stage Next.js runner",
          snippet: `FROM node:22-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:22-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static
COPY --from=builder /app/public ./public
CMD ["node", "server.js"]`,
        },
      },
      {
        heading: "Nginx Reverse Proxy & Health Checks",
        paragraphs: [
          "Putting Nginx in front of your app container handles TLS termination, HTTP/2, Brotli/gzip compression, and clean upstream timeouts. Always expose a lightweight /api/health endpoint so your deploy script verifies the new container is healthy before swapping traffic.",
        ],
      },
      {
        heading: "Gating Deploys in GitHub Actions",
        paragraphs: [
          "Every push to main should pass ESLint, Prettier, tsc --noEmit, and unit tests before building and pushing the production image. Automated gates turn Friday deploys from a gamble into a routine.",
        ],
      },
    ],
  },
  {
    slug: "full-stack-testing-with-vitest-and-playwright",
    title: "Pragmatic Testing for Full-Stack Apps with Vitest & Playwright",
    summary:
      "Balancing fast unit/API tests in Vitest with critical-path browser E2E flows in Playwright without slowing down shipping.",
    date: "Nov 2025",
    readingTime: "7 min read",
    tags: ["Vitest", "Playwright", "Testing", "TypeScript"],
    coverImage: {
      src: "/images/blog/full-stack-testing-with-vitest-and-playwright.svg",
      alt: "Testing pyramid diagram: Vitest Unit, API Integration, Playwright E2E, and CI Gate",
      caption:
        "Fast unit feedback in Vitest paired with real-browser confidence in Playwright.",
    },
    sections: [
      {
        heading: "Why 100% Mocked UI Unit Tests Miss Real Bugs",
        paragraphs: [
          "Mocking every hook and DOM node to hit arbitrary coverage numbers makes tests brittle on every refactor—while still missing real integration failures like broken cookies, middleware redirects, or form validation mismatches.",
        ],
      },
      {
        heading: "The Pragmatic Split: Vitest + Playwright",
        paragraphs: [
          "Use Vitest (or Node's native test runner) for pure business logic, Zod schemas, rate limiters, and API route handlers where execution takes milliseconds.",
          "Reserve Playwright for the high-value end-to-end journeys: authentication, contact form submission, command palette navigation, and responsive mobile layouts.",
        ],
        code: {
          title: "tests/contact.spec.ts — Critical-path Playwright check",
          snippet: `import { expect, test } from "@playwright/test";

test("opens command palette and navigates to projects", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Control+k");
  await expect(page.getByPlaceholder("Search...")).toBeVisible();
  await page.getByText("All Works").click();
  await expect(page).toHaveURL(/\\/projects/);
});`,
        },
      },
      {
        heading: "Making CI Fast Enough That Developers Love It",
        paragraphs: [
          "Run typecheck, lint, and Vitest in parallel on every commit, and run Playwright against the production Next.js build on pull requests so regressions never slip into main.",
        ],
      },
    ],
  },
];
