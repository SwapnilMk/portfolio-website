export interface GithubExternalPr {
  id: string;
  repo: string;
  number: number;
  title: string;
  url: string;
  state: "MERGED" | "OPEN";
  stars: number;
}

export interface RawGraphQLExternalPrNode {
  number?: number;
  title?: string;
  url?: string;
  state?: "OPEN" | "MERGED" | "CLOSED";
  repository?: {
    nameWithOwner?: string;
    stargazerCount?: number;
  };
}

/**
 * Normalize and filter GitHub GraphQL PR search nodes to open/merged external PRs.
 */
export function mapExternalPrNodes(
  nodes: Array<RawGraphQLExternalPrNode | null | undefined>,
  username: string,
  limit = 6,
): GithubExternalPr[] {
  const ownerPrefix = `${username.toLowerCase()}/`;
  const results: GithubExternalPr[] = [];

  for (const node of nodes) {
    if (!node || !node.number || !node.url || !node.title) continue;
    if (node.state !== "MERGED" && node.state !== "OPEN") continue;
    const repo = node.repository?.nameWithOwner;
    if (!repo || repo.toLowerCase().startsWith(ownerPrefix)) continue;

    results.push({
      id: `${repo}#${node.number}`,
      repo,
      number: node.number,
      title: node.title,
      url: node.url,
      state: node.state,
      stars: node.repository?.stargazerCount ?? 0,
    });

    if (results.length >= limit) break;
  }

  return results;
}
