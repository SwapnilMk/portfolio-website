/**
 * Generators for the `llms.txt` index and the `llms-full.txt` single-file dump.
 * Derived entirely from `config/`.
 */

import { experienceConfig } from "@/config/experience";
import { projectsConfig } from "@/config/projects";
import { siteConfig } from "@/config/site";
import { siteUrl } from "@/config/site-client";
import { skillsConfig, skillsSectionConfig } from "@/config/skills";
import { socialsConfig } from "@/config/socials";
import type { Project } from "@/config/types";

function dedash(input: string): string {
  return input.replace(/\u2014/g, "-").replace(/\u2013/g, "-");
}

function oneLine(input: string): string {
  return dedash(input).replace(/\s+/g, " ").trim();
}

function projectUrl(project: Project): string {
  return `${siteUrl}/project/${project.id}`;
}

function enabledProjects(): Project[] {
  return [...projectsConfig]
    .filter((p) => p.enabled !== false)
    .sort((a, b) => a.order - b.order);
}

function stackLines(): string[] {
  return skillsSectionConfig.categories.map((category) => {
    const names = [...skillsConfig]
      .filter((s) => s.enabled !== false && s.category === category.id)
      .sort((a, b) => a.order - b.order)
      .map((s) => s.name);
    return names.length > 0
      ? `- ${category.label}: ${names.join(", ")}`
      : `- ${category.label}: none listed`;
  });
}

function contactLines(): string[] {
  return [...socialsConfig]
    .filter((s) => s.enabled !== false)
    .sort((a, b) => a.order - b.order)
    .map((s) => {
      const target = s.href ?? s.copyValue ?? s.handle;
      return target
        ? `- ${s.platform}: ${s.handle} (${target})`
        : `- ${s.platform}: ${s.handle}`;
    });
}

function projectIndexLines(): string[] {
  return enabledProjects().map(
    (p) =>
      `- [${oneLine(p.title)}](${projectUrl(p)}): ${oneLine(p.description)}`,
  );
}

export function buildLlmsTxt(): string {
  const { meta, personal, about, services } = siteConfig;

  const sections: string[] = [
    `# ${personal.fullName}`,
    "",
    `> ${oneLine(meta.description)}`,
    "",
    `Full-stack developer based in ${personal.location.label}.`,
    "",
    "## About",
    "",
    oneLine(about.body),
    "",
    "## Services",
    "",
    ...services.items.map((item) => `- ${oneLine(item)}`),
    "",
    "## Projects",
    "",
    ...projectIndexLines(),
    "",
    "## Stack",
    "",
    ...stackLines(),
    "",
    "## Experience",
    "",
    ...experienceConfig
      .filter((e) => e.enabled !== false)
      .sort((a, b) => a.order - b.order)
      .map(
        (e) =>
          `- ${oneLine(e.role)}, ${oneLine(e.company)} (${oneLine(e.period)}): ${oneLine(e.summary)}`,
      ),
    "",
    "## Contact",
    "",
    ...contactLines(),
    "",
    "## Optional",
    "",
    `- [Full plain-text version of this site](${siteUrl}/llms-full.txt)`,
    `- [Sitemap](${siteUrl}/sitemap.xml)`,
  ];

  return `${sections.join("\n")}\n`;
}

export async function buildLlmsFullTxt(): Promise<string> {
  const { meta, personal, about, services } = siteConfig;

  const sections: string[] = [
    `# ${personal.fullName}`,
    "",
    `> ${oneLine(meta.description)}`,
    "",
    `Full-stack developer based in ${personal.location.label}.`,
    "",
    "## About",
    "",
    dedash(about.body),
    "",
    "## Stack",
    "",
    ...stackLines(),
    "",
    "## Experience",
    "",
  ];

  for (const item of experienceConfig
    .filter((e) => e.enabled !== false)
    .sort((a, b) => a.order - b.order)) {
    sections.push(
      `### ${oneLine(item.role)}, ${oneLine(item.company)} (${oneLine(item.period)})`,
      "",
      dedash(item.summary),
      "",
      ...(item.highlights ?? []).map((h) => `- ${dedash(h)}`),
      "",
    );
  }

  sections.push("## Projects", "");

  for (const project of enabledProjects()) {
    const links = [
      project.liveUrl ? `- Live: ${project.liveUrl}` : null,
      project.githubUrl ? `- Source: ${project.githubUrl}` : null,
      `- Case study: ${projectUrl(project)}`,
    ].filter((l): l is string => l !== null);

    sections.push(
      `### ${oneLine(project.title)}`,
      "",
      `${oneLine(project.description)}`,
      "",
      `Year: ${project.year} | Status: ${project.status} | Category: ${project.category} | Tags: ${project.tags.join(", ")}`,
      "",
      ...links,
      "",
      dedash(project.content ?? ""),
      "",
    );
  }

  sections.push("## Services", "");
  for (const item of services.items) {
    sections.push(`- ${dedash(item)}`);
  }

  sections.push("", "## Contact", "", ...contactLines(), "");

  return `${sections
    .join("\n")
    .replace(/\n{3,}/g, "\n\n")
    .trimEnd()}\n`;
}
