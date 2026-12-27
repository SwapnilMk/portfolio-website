import "server-only";

import type { Contribution } from "@/lib/github/github";
import {
  mapExternalPrNodes,
  type GithubExternalPr,
  type RawGraphQLExternalPrNode,
} from "@/lib/github/external-prs";

export interface GithubRepoItem {
  name: string;
  description: string | null;
  url: string;
  stargazerCount: number;
  forkCount: number;
  primaryLanguage: {
    name: string;
    color: string | null;
  } | null;
}

export interface GithubLanguageStat {
  name: string;
  color: string;
  percentage: number;
}

export interface GithubRecentEvent {
  id: string;
  repo: string;
  repoUrl: string;
  title: string;
  type: "commit" | "pr" | "repo" | "release";
  relativeTime: string;
}

export interface GithubAchievement {
  id: string;
  name: string;
  imageUrl: string;
  tier?: string;
  url: string;
}

export interface GithubProfileInsights {
  publicRepos: number;
  totalStars: number;
  followers: number;
  pinnedOrTopRepos: GithubRepoItem[];
  topLanguages: GithubLanguageStat[];
  recentActivity: GithubRecentEvent[];
  achievements: GithubAchievement[];
  externalPrs: GithubExternalPr[];
}

interface GraphQLResponse {
  data?: {
    search?: {
      nodes?: Array<RawGraphQLExternalPrNode | null>;
    };
    user?: {
      followers?: { totalCount?: number };
      repositories?: {
        totalCount?: number;
        nodes?: Array<{
          name: string;
          description: string | null;
          url: string;
          stargazerCount: number;
          forkCount: number;
          isFork: boolean;
          primaryLanguage: { name: string; color: string | null } | null;
          languages?: {
            edges?: Array<{
              size: number;
              node: { name: string; color: string | null };
            }>;
          };
        }>;
      };
      pinnedItems?: {
        nodes?: Array<{
          name?: string;
          description?: string | null;
          url?: string;
          stargazerCount?: number;
          forkCount?: number;
          primaryLanguage?: { name: string; color: string | null } | null;
        }>;
      };
    };
  };
}

function formatRelativeTime(isoDate: string): string {
  const diffMs = Date.now() - new Date(isoDate).getTime();
  if (!Number.isFinite(diffMs) || diffMs < 0) return "just now";
  const mins = Math.floor(diffMs / 60_000);
  if (mins < 60) return `${Math.max(1, mins)}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 30) return `${days}d ago`;
  const months = Math.floor(days / 30);
  return `${months}mo ago`;
}

/**
 * Computes the current daily contribution streak (consecutive active days
 * ending today or yesterday) from the contribution calendar.
 */
export function calculateCurrentStreak(days: Contribution[]): number {
  if (days.length === 0) return 0;
  const sorted = [...days].sort((a, b) => a.date.localeCompare(b.date));
  let idx = sorted.length - 1;

  // Allow today to be 0 if the user hasn't committed yet today.
  if (sorted[idx]?.count === 0 && idx > 0) {
    idx -= 1;
  }

  let streak = 0;
  while (idx >= 0 && sorted[idx].count > 0) {
    streak += 1;
    idx -= 1;
  }
  return streak;
}

async function fetchLiveAchievements(
  username: string,
): Promise<GithubAchievement[]> {
  const profileUrl = `https://github.com/${encodeURIComponent(username)}?tab=achievements`;
  try {
    const res = await fetch(profileUrl, {
      headers: {
        "User-Agent": "Mozilla/5.0",
        Accept: "text/html",
      },
      next: { revalidate: 3600 },
    });
    if (!res.ok) return [];
    const html = await res.text();

    const seen = new Set<string>();
    const results: GithubAchievement[] = [];

    // Match achievement cards in the ?tab=achievements grid
    const anchorRegex =
      /<a[^>]+href="[^"]*\?achievement=([^"&]+)[^"]*"[^>]*>([\s\S]*?)<\/a>/g;
    let match: RegExpExecArray | null;
    while ((match = anchorRegex.exec(html)) !== null) {
      const slug = match[1];
      if (!slug || seen.has(slug)) continue;

      const block = match[2];
      const imgMatch =
        block.match(
          /<img[^>]+src="([^"]+)"[^>]*alt="Achievement:\s*([^"]+)"/i,
        ) ??
        block.match(/<img[^>]+alt="Achievement:\s*([^"]+)"[^>]*src="([^"]+)"/i);

      if (!imgMatch) continue;
      const isSrcFirst = block.indexOf("src=") < block.indexOf("alt=");
      const imageUrl = isSrcFirst ? imgMatch[1] : imgMatch[2];
      const name = (isSrcFirst ? imgMatch[2] : imgMatch[1]).trim();
      const tierMatch = block.match(
        /achievement-tier-label[^>]*>\s*([^<\s]+)\s*</i,
      );

      seen.add(slug);
      results.push({
        id: slug,
        name,
        imageUrl,
        tier: tierMatch?.[1]?.trim(),
        url: profileUrl,
      });
    }

    return results;
  } catch {
    return [];
  }
}

async function fetchRecentPublicEvents(
  username: string,
  headers: HeadersInit,
): Promise<GithubRecentEvent[]> {
  try {
    const res = await fetch(
      `https://api.github.com/users/${encodeURIComponent(username)}/events/public?per_page=20`,
      { headers, next: { revalidate: 900 } },
    );
    if (!res.ok) return [];

    const events = (await res.json()) as Array<{
      id: string;
      type: string;
      created_at: string;
      repo: { name: string };
      payload?: {
        action?: string;
        commits?: Array<{ message?: string }>;
        issue?: { number?: number; title?: string };
        pull_request?: {
          number?: number;
          title?: string;
          head?: { ref?: string };
        };
        ref_type?: string;
        release?: { tag_name?: string };
      };
    }>;

    const items: GithubRecentEvent[] = [];
    for (const ev of events) {
      if (items.length >= 6) break;
      const repoShort = ev.repo.name.replace(`${username}/`, "");
      const repoUrl = `https://github.com/${ev.repo.name}`;
      const relativeTime = formatRelativeTime(ev.created_at);

      if (ev.type === "PushEvent") {
        const msg =
          ev.payload?.commits?.[0]?.message?.split("\n")[0]?.trim() ||
          "Pushed commits";
        items.push({
          id: ev.id,
          repo: repoShort,
          repoUrl,
          title: msg,
          type: "commit",
          relativeTime,
        });
      } else if (ev.type === "PullRequestEvent" && ev.payload?.pull_request) {
        const pr = ev.payload.pull_request;
        const prLabel =
          pr.title ||
          (pr.number ? `PR #${pr.number}` : "Opened pull request");
        items.push({
          id: ev.id,
          repo: repoShort,
          repoUrl: pr.number
            ? `${repoUrl}/pull/${pr.number}`
            : repoUrl,
          title: pr.title ? `PR: ${pr.title}` : prLabel,
          type: "pr",
          relativeTime,
        });
      } else if (ev.type === "ReleaseEvent" && ev.payload?.release?.tag_name) {
        items.push({
          id: ev.id,
          repo: repoShort,
          repoUrl,
          title: `Released ${ev.payload.release.tag_name}`,
          type: "release",
          relativeTime,
        });
      } else if (
        ev.type === "CreateEvent" &&
        ev.payload?.ref_type === "repository"
      ) {
        items.push({
          id: ev.id,
          repo: repoShort,
          repoUrl,
          title: "Created repository",
          type: "repo",
          relativeTime,
        });
      } else if (ev.type === "ForkEvent") {
        items.push({
          id: ev.id,
          repo: repoShort,
          repoUrl,
          title: "Forked repository",
          type: "repo",
          relativeTime,
        });
      } else if (ev.type === "IssueCommentEvent" && ev.payload?.issue?.number) {
        items.push({
          id: ev.id,
          repo: repoShort,
          repoUrl: `${repoUrl}/issues/${ev.payload.issue.number}`,
          title: `Commented on #${ev.payload.issue.number}`,
          type: "pr",
          relativeTime,
        });
      } else if (ev.type === "IssuesEvent" && ev.payload?.issue?.number) {
        items.push({
          id: ev.id,
          repo: repoShort,
          repoUrl: `${repoUrl}/issues/${ev.payload.issue.number}`,
          title: ev.payload.issue.title
            ? `Issue: ${ev.payload.issue.title}`
            : `Issue #${ev.payload.issue.number}`,
          type: "pr",
          relativeTime,
        });
      }
    }

    return items;
  } catch {
    return [];
  }
}

export async function fetchGithubProfileInsights(
  username: string,
): Promise<GithubProfileInsights> {
  const token = process.env.GITHUB_TOKEN?.trim();
  const headers: HeadersInit = {
    Accept: "application/vnd.github+json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };

  const [achievements, recentActivity, graphqlData] = await Promise.all([
    fetchLiveAchievements(username),
    fetchRecentPublicEvents(username, headers),
    (async (): Promise<GraphQLResponse | null> => {
      if (!token) return null;
      try {
        const res = await fetch("https://api.github.com/graphql", {
          method: "POST",
          headers: {
            ...headers,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            query: `query($login: String!, $prQuery: String!) {
              search(query: $prQuery, type: ISSUE, first: 10) {
                nodes {
                  ... on PullRequest {
                    number
                    title
                    url
                    state
                    repository {
                      nameWithOwner
                      stargazerCount
                    }
                  }
                }
              }
              user(login: $login) {
                followers { totalCount }
                pinnedItems(first: 4, types: REPOSITORY) {
                  nodes {
                    ... on Repository {
                      name
                      description
                      url
                      stargazerCount
                      forkCount
                      primaryLanguage { name color }
                    }
                  }
                }
                repositories(first: 50, ownerAffiliations: OWNER, isFork: false, orderBy: { field: STARGAZERS, direction: DESC }) {
                  totalCount
                  nodes {
                    name
                    description
                    url
                    stargazerCount
                    forkCount
                    isFork
                    primaryLanguage { name color }
                    languages(first: 5, orderBy: { field: SIZE, direction: DESC }) {
                      edges {
                        size
                        node { name color }
                      }
                    }
                  }
                }
              }
            }`,
            variables: {
              login: username,
              prQuery: `is:pr author:${username} -user:${username} sort:updated-desc`,
            },
          }),
          next: { revalidate: 3600 },
        });
        if (!res.ok) return null;
        return (await res.json()) as GraphQLResponse;
      } catch {
        return null;
      }
    })(),
  ]);

  const user = graphqlData?.data?.user;
  const repoNodes = user?.repositories?.nodes ?? [];
  const publicRepos = user?.repositories?.totalCount ?? 0;
  const followers = user?.followers?.totalCount ?? 0;
  const totalStars = repoNodes.reduce(
    (sum, r) => sum + (r.stargazerCount ?? 0),
    0,
  );

  // Pinned repos first; fill up to 4 from top non-fork repos if needed.
  const pinnedNodes = (user?.pinnedItems?.nodes ?? []).filter(
    (
      n,
    ): n is Required<Pick<GithubRepoItem, "name" | "url">> &
      Partial<GithubRepoItem> => Boolean(n.name && n.url),
  );
  const pinnedSet = new Set(pinnedNodes.map((n) => n.name));
  const pinnedOrTopRepos: GithubRepoItem[] = [
    ...pinnedNodes.map((n) => ({
      name: n.name,
      description: n.description ?? null,
      url: n.url,
      stargazerCount: n.stargazerCount ?? 0,
      forkCount: n.forkCount ?? 0,
      primaryLanguage: n.primaryLanguage ?? null,
    })),
    ...repoNodes
      .filter((r) => !pinnedSet.has(r.name))
      .slice(0, Math.max(0, 4 - pinnedNodes.length))
      .map((r) => ({
        name: r.name,
        description: r.description,
        url: r.url,
        stargazerCount: r.stargazerCount,
        forkCount: r.forkCount,
        primaryLanguage: r.primaryLanguage,
      })),
  ].slice(0, 4);

  // Aggregate language bytes across repositories
  const langMap = new Map<string, { size: number; color: string }>();
  let totalBytes = 0;
  for (const repo of repoNodes) {
    for (const edge of repo.languages?.edges ?? []) {
      const name = edge.node.name;
      const color = edge.node.color ?? "#71717a";
      const prev = langMap.get(name);
      langMap.set(name, {
        size: (prev?.size ?? 0) + edge.size,
        color,
      });
      totalBytes += edge.size;
    }
  }

  const topLanguages: GithubLanguageStat[] =
    totalBytes > 0
      ? [...langMap.entries()]
          .sort((a, b) => b[1].size - a[1].size)
          .slice(0, 5)
          .map(([name, info]) => ({
            name,
            color: info.color,
            percentage: Math.round((info.size / totalBytes) * 1000) / 10,
          }))
      : [];

  const externalPrs = mapExternalPrNodes(
    graphqlData?.data?.search?.nodes ?? [],
    username,
    6,
  );

  return {
    publicRepos,
    totalStars,
    followers,
    pinnedOrTopRepos,
    topLanguages,
    recentActivity,
    achievements,
    externalPrs,
  };
}
