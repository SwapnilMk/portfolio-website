import { blogPosts } from "@/config/blog";
import { projectsConfig } from "@/config/projects";
import { siteConfig } from "@/config/site";
import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseEntries: MetadataRoute.Sitemap = siteConfig.meta.sitemap.map(
    (item) => ({
      ...item,
    }),
  );

  const extraEntries: MetadataRoute.Sitemap = [
    {
      url: `${siteConfig.meta.url}/blog`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    },
    {
      url: `${siteConfig.meta.url}/guestbook`,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    },
    {
      url: `${siteConfig.meta.url}/resume`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    },
    ...blogPosts.map((post) => ({
      url: `${siteConfig.meta.url}/blog/${post.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];

  const projectEntries: MetadataRoute.Sitemap = projectsConfig
    .filter((p) => p.enabled !== false)
    .map((p) => ({
      url: `${siteConfig.meta.url}/project/${p.id}`,
      ...(p.updatedAt
        ? { lastModified: new Date(`${p.updatedAt}T00:00:00Z`) }
        : {}),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    }));

  return [...baseEntries, ...extraEntries, ...projectEntries];
}
