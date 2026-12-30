import { GitHubActivity } from "@/components/landing/github-activity";
import { PortfolioSticker } from "@/components/shared/portfolio-sticker";
import { ArrowUpRight } from "@/components/shared/site-icons";
import { githubSectionConfig } from "@/config/github";
import { siteConfig } from "@/config/site";
import { fetchGithubData } from "@/lib/github/github";
import {
  buildActivityCalendar,
  encodeCompactCalendar,
} from "@/lib/github/github-activity";
import {
  calculateCurrentStreak,
  fetchGithubProfileInsights,
} from "@/lib/github/github-profile";
import {
  GitCommitHorizontal,
  GitFork,
  GitPullRequest,
  Star,
} from "lucide-react";

export async function GitHubSection() {
  const username = siteConfig.personal.githubUsername;
  const [contributions, profile] = await Promise.all([
    fetchGithubData(username),
    fetchGithubProfileInsights(username),
  ]);

  const calendar = buildActivityCalendar(
    contributions,
    githubSectionConfig.minWeeks,
  );
  if (!calendar) {
    return null;
  }

  const compact = encodeCompactCalendar(calendar, githubSectionConfig.minWeeks);
  const totalContributions = contributions
    ? contributions.reduce((sum, d) => sum + d.count, 0)
    : 0;
  const currentStreak = contributions
    ? calculateCurrentStreak(contributions)
    : 0;

  return (
    <div className="border-t border-dashed">
      {/* 1. Summary Stats Strip */}
      <div className="grid grid-cols-2 divide-x divide-y border-b sm:grid-cols-4 sm:divide-y-0">
        <div className="px-4 py-3 sm:px-6">
          <p className="text-muted-foreground flex items-center gap-1.5 font-mono text-[11px]">
            <PortfolioSticker name="git" size={18} />
            <span>Contributions</span>
          </p>
          <p className="text-foreground mt-0.5 font-mono text-lg font-semibold tabular-nums">
            {totalContributions.toLocaleString("en-US")}
          </p>
        </div>
        <div className="px-4 py-3 sm:px-6">
          <p className="text-muted-foreground font-mono text-[11px]">
            Current streak
          </p>
          <p className="text-foreground mt-0.5 font-mono text-lg font-semibold tabular-nums">
            {currentStreak}d
          </p>
        </div>
        <div className="px-4 py-3 sm:px-6">
          <p className="text-muted-foreground font-mono text-[11px]">
            Total stars
          </p>
          <p className="text-foreground mt-0.5 font-mono text-lg font-semibold tabular-nums">
            {profile.totalStars}
          </p>
        </div>
        <div className="px-4 py-3 sm:px-6">
          <p className="text-muted-foreground font-mono text-[11px]">
            Public repos
          </p>
          <p className="text-foreground mt-0.5 font-mono text-lg font-semibold tabular-nums">
            {profile.publicRepos}
          </p>
        </div>
      </div>

      {/* 2. Contribution Heatmap */}
      <div className="p-2">
        <GitHubActivity key={compact.end} compact={compact} />
      </div>

      {/* 3. Top Languages Bar */}
      {profile.topLanguages.length > 0 && (
        <div className="border-t border-dashed px-4 py-4 sm:px-6">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-foreground font-mono text-xs font-medium">
              Top Languages
            </span>
            <span className="text-muted-foreground font-mono text-[11px]">
              Across {profile.publicRepos} repositories
            </span>
          </div>
          <div className="bg-muted flex h-2 w-full overflow-hidden rounded-full">
            {profile.topLanguages.map((lang) => (
              <div
                key={lang.name}
                title={`${lang.name} (${lang.percentage}%)`}
                style={{
                  width: `${lang.percentage}%`,
                  backgroundColor: lang.color,
                }}
              />
            ))}
          </div>
          <div className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1.5">
            {profile.topLanguages.map((lang) => (
              <span
                key={lang.name}
                className="text-muted-foreground inline-flex items-center gap-1.5 font-mono text-[11px]"
              >
                <span
                  className="size-2 rounded-full"
                  style={{ backgroundColor: lang.color }}
                />
                <span className="text-foreground">{lang.name}</span>
                <span>{lang.percentage}%</span>
              </span>
            ))}
          </div>
        </div>
      )}

      {/* 4. Pinned / Top Repositories (2x2) */}
      {profile.pinnedOrTopRepos.length > 0 && (
        <div className="border-t border-dashed px-4 py-4 sm:px-6">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-foreground font-mono text-xs font-medium">
              Pinned &amp; Top Repositories
            </span>
            <a
              href={`https://github.com/${username}?tab=repositories`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1 font-mono text-xs transition-colors"
            >
              All repos
              <ArrowUpRight className="size-3.5" />
            </a>
          </div>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {profile.pinnedOrTopRepos.map((repo) => (
              <a
                key={repo.name}
                href={repo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group border-border bg-card/50 hover:bg-muted/30 flex flex-col justify-between gap-2 rounded-lg border p-3 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-foreground group-hover:text-primary truncate text-xs font-semibold transition-colors">
                      {repo.name}
                    </span>
                    <ArrowUpRight className="text-muted-foreground size-3.5 shrink-0 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                  </div>
                  {repo.description && (
                    <p className="text-muted-foreground mt-1 line-clamp-1 text-[11px]">
                      {repo.description}
                    </p>
                  )}
                </div>
                <div className="text-muted-foreground flex items-center gap-3 font-mono text-[11px]">
                  {repo.primaryLanguage && (
                    <span className="inline-flex items-center gap-1">
                      <span
                        className="size-2 rounded-full"
                        style={{
                          backgroundColor:
                            repo.primaryLanguage.color ?? "#71717a",
                        }}
                      />
                      {repo.primaryLanguage.name}
                    </span>
                  )}
                  <span className="inline-flex items-center gap-1">
                    <Star className="size-3" />
                    {repo.stargazerCount}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <GitFork className="size-3" />
                    {repo.forkCount}
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      )}

      {/* 5. Recent Commits / Public Activity */}
      {profile.recentActivity.length > 0 && (
        <div className="border-t border-dashed px-4 py-4 sm:px-6">
          <div className="mb-2.5 flex items-center justify-between">
            <span className="text-foreground font-mono text-xs font-medium">
              Recent Activity
            </span>
            <a
              href={`https://github.com/${username}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1 font-mono text-xs transition-colors"
            >
              Profile
              <ArrowUpRight className="size-3.5" />
            </a>
          </div>
          <div className="divide-y rounded-lg border">
            {profile.recentActivity.map((event) => (
              <a
                key={event.id}
                href={event.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:bg-muted/20 flex items-center justify-between gap-3 px-3 py-2 text-xs transition-colors"
              >
                <div className="flex min-w-0 items-center gap-2">
                  <GitCommitHorizontal className="text-muted-foreground size-3.5 shrink-0" />
                  <span className="text-foreground shrink-0 font-mono text-[11px] font-medium">
                    {event.repo}
                  </span>
                  <span className="text-muted-foreground truncate text-[11px]">
                    {event.title}
                  </span>
                </div>
                <span className="text-muted-foreground shrink-0 font-mono text-[10px]">
                  {event.relativeTime}
                </span>
              </a>
            ))}
          </div>
        </div>
      )}

      {/* 5b. Open Source Contributions (External PRs) */}
      {profile.externalPrs.length > 0 && (
        <div className="border-t border-dashed px-4 py-4 sm:px-6">
          <div className="mb-2.5 flex items-center justify-between">
            <span className="text-foreground font-mono text-xs font-medium">
              Open Source Contributions
            </span>
            <a
              href={`https://github.com/pulls?q=is%3Apr+author%3A${username}+-user%3A${username}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1 font-mono text-xs transition-colors"
            >
              All PRs
              <ArrowUpRight className="size-3.5" />
            </a>
          </div>
          <div className="divide-y rounded-lg border">
            {profile.externalPrs.map((pr) => (
              <a
                key={pr.id}
                href={pr.url}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:bg-muted/20 flex items-center justify-between gap-3 px-3 py-2 text-xs transition-colors"
              >
                <div className="flex min-w-0 items-center gap-2">
                  <GitPullRequest
                    className={
                      pr.state === "MERGED"
                        ? "size-3.5 shrink-0 text-purple-500"
                        : "size-3.5 shrink-0 text-emerald-500"
                    }
                  />
                  <span className="text-foreground shrink-0 font-mono text-[11px] font-medium">
                    {pr.repo}#{pr.number}
                  </span>
                  <span className="text-muted-foreground truncate text-[11px]">
                    {pr.title}
                  </span>
                </div>
                <span className="text-muted-foreground shrink-0 font-mono text-[10px]">
                  {pr.state === "MERGED" ? "Merged" : "Open"}
                </span>
              </a>
            ))}
          </div>
        </div>
      )}

      {/* 6. Dynamic GitHub Achievements */}
      {profile.achievements.length > 0 && (
        <div className="border-t border-dashed px-4 py-4 sm:px-6">
          <div className="mb-3 flex items-center justify-between gap-2">
            <span className="text-foreground font-mono text-xs font-medium">
              Achievements
            </span>
            <a
              href={`https://github.com/${username}?tab=achievements`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1 font-mono text-xs transition-colors"
            >
              View on GitHub
              <ArrowUpRight className="size-3.5" />
            </a>
          </div>
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {profile.achievements.map((badge) => (
              <a
                key={badge.id}
                href={badge.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group border-border bg-card/50 hover:bg-muted/30 flex items-center gap-2.5 rounded-lg border px-2.5 py-2 transition-colors"
              >
                <div className="relative size-9 shrink-0">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={badge.imageUrl}
                    alt={`GitHub Achievement: ${badge.name}`}
                    referrerPolicy="no-referrer"
                    className="size-full object-contain transition-transform duration-200 group-hover:scale-105"
                  />
                  {badge.tier && (
                    <span className="absolute -right-1 -bottom-0.5 rounded-full bg-amber-600 px-1 font-mono text-[9px] leading-tight font-bold text-white shadow-sm">
                      {badge.tier}
                    </span>
                  )}
                </div>
                <div className="min-w-0">
                  <p className="text-foreground truncate text-xs font-medium">
                    {badge.name}
                  </p>
                  <p className="text-muted-foreground truncate font-mono text-[10px]">
                    {badge.tier ? `Tier ${badge.tier}` : "Unlocked"}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
