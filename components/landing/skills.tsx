"use client";

import { skillsConfig, skillsSectionConfig } from "@/config/skills";
import type { SkillIcon, SkillItem } from "@/config/types";
import { cn } from "@/lib/utils";
import AiSdk from "@/public/stacks/ai-sdk";
import AuthIcon from "@/public/stacks/auth";
import CursorIcon from "@/public/stacks/cursor";
import JSIcon from "@/public/stacks/js";
import NextjsIcon from "@/public/stacks/nextjs";
import PrismaIcon from "@/public/stacks/prisma";
import ReactIcon from "@/public/stacks/react";
import ShadcnIcon from "@/public/stacks/shadcn";
import TailwindIcon from "@/public/stacks/tailwind";
import TrpcIcon from "@/public/stacks/trcp";
import TSIcon from "@/public/stacks/ts";
import {
  BarChart3,
  Boxes,
  Network,
  Table2,
  Theater,
  Workflow,
} from "lucide-react";
import { useState, type ComponentType, type CSSProperties } from "react";
import { BsClaude } from "react-icons/bs";
import { FaAws } from "react-icons/fa6";
import {
  SiApollographql,
  SiCloudflare,
  SiDocker,
  SiEslint,
  SiExpress,
  SiFigma,
  SiFramer,
  SiGit,
  SiGithub,
  SiGithubactions,
  SiGraphql,
  SiGreensock,
  SiI18Next,
  SiJenkins,
  SiJest,
  SiKubernetes,
  SiLangchain,
  SiLinux,
  SiMongodb,
  SiMui,
  SiMysql,
  SiNginx,
  SiNodedotjs,
  SiOpenai,
  SiOpenapiinitiative,
  SiPnpm,
  SiPostgresql,
  SiPostman,
  SiPrettier,
  SiRadixui,
  SiReacthookform,
  SiReactquery,
  SiReactrouter,
  SiRedis,
  SiRedux,
  SiSocketdotio,
  SiSupabase,
  SiSwagger,
  SiVercel,
  SiVite,
  SiVitest,
  SiVuedotjs,
  SiWebpack,
  SiZod,
} from "react-icons/si";

const skillIconMap: Record<SkillIcon, ComponentType<{ size: string }>> = {
  nextjs: NextjsIcon,
  react: ReactIcon,
  typescript: TSIcon,
  javascript: JSIcon,
  tailwind: TailwindIcon,
  shadcn: ShadcnIcon,
  "better-auth": AuthIcon,
  "ai-sdk": AiSdk,
  claude: BsClaude,
  tanstack: SiReactquery,
  prisma: PrismaIcon,
  trpc: TrpcIcon,
  cursor: CursorIcon,
  nodejs: SiNodedotjs,
  express: SiExpress,
  mongodb: SiMongodb,
  postgresql: SiPostgresql,
  mysql: SiMysql,
  redis: SiRedis,
  redux: SiRedux,
  graphql: SiGraphql,
  socketio: SiSocketdotio,
  mui: SiMui,
  vue: SiVuedotjs,
  vite: SiVite,
  aws: FaAws,
  docker: SiDocker,
  kubernetes: SiKubernetes,
  git: SiGit,
  github: SiGithub,
  vercel: SiVercel,
  figma: SiFigma,
  linux: SiLinux,
  jest: SiJest,
  motion: SiFramer,
  gsap: SiGreensock,
  zustand: Boxes,
  zod: SiZod,
  "react-hook-form": SiReacthookform,
  "rest-api": SiOpenapiinitiative,
  supabase: SiSupabase,
  "github-actions": SiGithubactions,
  playwright: Theater,
  vitest: SiVitest,
  cloudflare: SiCloudflare,
  postman: SiPostman,
  nginx: SiNginx,
  bullmq: Workflow,
  pnpm: SiPnpm,
  "react-router": SiReactrouter,
  "tanstack-table": Table2,
  "radix-ui": SiRadixui,
  recharts: BarChart3,
  "apollo-client": SiApollographql,
  i18next: SiI18Next,
  webpack: SiWebpack,
  jenkins: SiJenkins,
  langchain: SiLangchain,
  openai: SiOpenai,
  langgraph: Network,
  eslint: SiEslint,
  prettier: SiPrettier,
  swagger: SiSwagger,
};

const skillBrandColorMap: Record<SkillIcon, string> = {
  nextjs: "var(--foreground)",
  react: "#0ea5e9",
  typescript: "#3178c6",
  javascript: "#ca8a04",
  tailwind: "#06b6d4",
  shadcn: "var(--foreground)",
  "better-auth": "var(--foreground)",
  "ai-sdk": "var(--foreground)",
  claude: "#d97757",
  tanstack: "#ff4154",
  prisma: "#0c344b",
  trpc: "#2596be",
  cursor: "var(--foreground)",
  nodejs: "#339933",
  express: "var(--foreground)",
  mongodb: "#47a248",
  postgresql: "#4169e1",
  mysql: "#4479a1",
  redis: "#dc382d",
  redux: "#764abc",
  graphql: "#e10098",
  socketio: "var(--foreground)",
  mui: "#007fff",
  vue: "#42b883",
  vite: "#646cff",
  aws: "#ff9900",
  docker: "#2496ed",
  kubernetes: "#326ce5",
  git: "#f05032",
  github: "var(--foreground)",
  vercel: "var(--foreground)",
  figma: "#f24e1e",
  linux: "#d97706",
  jest: "#c21325",
  motion: "#0055ff",
  gsap: "#16a34a",
  zustand: "#b45309",
  zod: "#3e67b1",
  "react-hook-form": "#ec5990",
  "rest-api": "#6ba539",
  supabase: "#3ecf8e",
  "github-actions": "#2088ff",
  playwright: "#2ead33",
  vitest: "#6e9f18",
  cloudflare: "#f38020",
  postman: "#ff6c37",
  nginx: "#009639",
  bullmq: "#e11d48",
  pnpm: "#f69220",
  "react-router": "#ca4245",
  "tanstack-table": "#ff4154",
  "radix-ui": "var(--foreground)",
  recharts: "#22b5bf",
  "apollo-client": "#311c87",
  i18next: "#26a69a",
  webpack: "#8dd6f9",
  jenkins: "#d24939",
  langchain: "#1c3c3c",
  openai: "var(--foreground)",
  langgraph: "#10b981",
  eslint: "#4b32c3",
  prettier: "#f7b93e",
  swagger: "#85ea2d",
};

const enabledSkills = skillsConfig
  .filter((skill) => skill.enabled !== false)
  .sort((a, b) => a.order - b.order);

function SkillChip({
  skill,
  active,
  onToggle,
}: {
  skill: SkillItem;
  active: boolean;
  onToggle: () => void;
}) {
  const Icon = skillIconMap[skill.icon];
  const color = skillBrandColorMap[skill.icon];

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={active}
      aria-label={skill.name}
      style={{ "--skill-color": color } as CSSProperties}
      className={cn(
        "no-js-visible inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-dashed px-3 py-1 text-sm transition-colors duration-200 select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--skill-color)]",
        "hover:border-[var(--skill-color)]/60 hover:bg-[var(--skill-color)]/10 hover:text-[var(--skill-color)]",
        active
          ? "border-solid border-[var(--skill-color)]/70 bg-[var(--skill-color)]/12 text-[var(--skill-color)]"
          : "text-muted-foreground",
      )}
    >
      <Icon size="18" />
      <span className="font-medium">{skill.name}</span>
    </button>
  );
}

export function Skills() {
  const skills = enabledSkills;
  const categories = skillsSectionConfig.categories;
  const [selectedIds, setSelectedIds] = useState<Record<string, boolean>>({});

  const toggleSkill = (id: string) => {
    setSelectedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section className="cv-auto border-t border-dashed pt-6">
      <h2 className="no-js-visible section-heading">
        {skillsSectionConfig.title}
      </h2>
      {categories.map((category, groupIndex) => {
        const categorySkills = skills.filter(
          (skill) => skill.category === category.id,
        );

        if (categorySkills.length === 0) return null;

        return (
          <div
            key={category.id}
            className={cn(
              "flex flex-col gap-2.5 border-b px-6 py-3.5 sm:flex-row sm:items-center sm:gap-6",
              groupIndex === categories.length - 1 ? "border-none" : "",
            )}
          >
            <span className="text-muted-foreground w-36 shrink-0 font-mono text-xs tracking-wider">
              {`0${groupIndex + 1}`.padStart(2, "0") + " " + category.label}
            </span>

            <div className="flex flex-1 flex-wrap gap-2">
              {categorySkills.map((skill) => (
                <SkillChip
                  key={skill.id}
                  skill={skill}
                  active={Boolean(selectedIds[skill.id])}
                  onToggle={() => toggleSkill(skill.id)}
                />
              ))}
            </div>
          </div>
        );
      })}
    </section>
  );
}
