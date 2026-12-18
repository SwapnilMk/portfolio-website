import type { SkillCategoryConfig, SkillItem } from "@/config/types";

export const skillsSectionConfig = {
  title: "Stack",
  categories: [
    { id: "language", label: "Language" },
    { id: "frontend", label: "Frontend" },
    { id: "backend", label: "Backend & DB" },
    { id: "workflow-ai", label: "Cloud & Tools" },
  ] as SkillCategoryConfig[],
};

export const skillsConfig: SkillItem[] = [
  // Language
  { id: "typescript", name: "TypeScript", icon: "typescript", category: "language", order: 1, enabled: true },
  { id: "javascript", name: "JavaScript", icon: "javascript", category: "language", order: 2, enabled: true },

  // Frontend
  { id: "react", name: "React", icon: "react", category: "frontend", order: 3, enabled: true },
  { id: "nextjs", name: "Next.js", icon: "nextjs", category: "frontend", order: 4, enabled: true },
  { id: "tailwind", name: "Tailwind CSS", icon: "tailwind", category: "frontend", order: 5, enabled: true },
  { id: "shadcn", name: "shadcn/ui", icon: "shadcn", category: "frontend", order: 6, enabled: true },
  { id: "tanstack", name: "TanStack", icon: "tanstack", category: "frontend", order: 7, enabled: true },
  { id: "redux", name: "Redux", icon: "redux", category: "frontend", order: 8, enabled: true },
  { id: "mui", name: "Material UI", icon: "mui", category: "frontend", order: 9, enabled: true },
  { id: "vue", name: "Vue.js", icon: "vue", category: "frontend", order: 10, enabled: true },
  { id: "vite", name: "Vite", icon: "vite", category: "frontend", order: 11, enabled: true },

  // Backend & DB
  { id: "nodejs", name: "Node.js", icon: "nodejs", category: "backend", order: 12, enabled: true },
  { id: "express", name: "Express.js", icon: "express", category: "backend", order: 13, enabled: true },
  { id: "mongodb", name: "MongoDB", icon: "mongodb", category: "backend", order: 14, enabled: true },
  { id: "postgresql", name: "PostgreSQL", icon: "postgresql", category: "backend", order: 15, enabled: true },
  { id: "mysql", name: "MySQL", icon: "mysql", category: "backend", order: 16, enabled: true },
  { id: "prisma", name: "Prisma ORM", icon: "prisma", category: "backend", order: 17, enabled: true },
  { id: "redis", name: "Redis", icon: "redis", category: "backend", order: 18, enabled: true },
  { id: "graphql", name: "GraphQL", icon: "graphql", category: "backend", order: 19, enabled: true },
  { id: "socketio", name: "Socket.IO", icon: "socketio", category: "backend", order: 20, enabled: true },

  // Cloud & Tools
  { id: "aws", name: "AWS", icon: "aws", category: "workflow-ai", order: 21, enabled: true },
  { id: "docker", name: "Docker", icon: "docker", category: "workflow-ai", order: 22, enabled: true },
  { id: "kubernetes", name: "Kubernetes", icon: "kubernetes", category: "workflow-ai", order: 23, enabled: true },
  { id: "git", name: "Git", icon: "git", category: "workflow-ai", order: 24, enabled: true },
  { id: "github", name: "GitHub", icon: "github", category: "workflow-ai", order: 25, enabled: true },
  { id: "vercel", name: "Vercel", icon: "vercel", category: "workflow-ai", order: 26, enabled: true },
  { id: "linux", name: "Linux", icon: "linux", category: "workflow-ai", order: 27, enabled: true },
  { id: "jest", name: "Jest", icon: "jest", category: "workflow-ai", order: 28, enabled: true },
  { id: "figma", name: "Figma", icon: "figma", category: "workflow-ai", order: 29, enabled: true },
];
