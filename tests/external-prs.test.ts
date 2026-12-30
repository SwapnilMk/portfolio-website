import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { mapExternalPrNodes } from "@/lib/github/external-prs";

describe("mapExternalPrNodes", () => {
  it("keeps open and merged external PRs and excludes self-owned or closed PRs", () => {
    const mapped = mapExternalPrNodes(
      [
        {
          number: 6752,
          title: "fix(table-core): return empty array",
          url: "https://github.com/TanStack/table/pull/6752",
          state: "OPEN",
          repository: {
            nameWithOwner: "TanStack/table",
            stargazerCount: 28912,
          },
        },
        {
          number: 12,
          title: "self repo PR",
          url: "https://github.com/SwapnilMk/portfolio-website/pull/12",
          state: "MERGED",
          repository: {
            nameWithOwner: "SwapnilMk/portfolio-website",
            stargazerCount: 5,
          },
        },
        {
          number: 99,
          title: "closed without merge",
          url: "https://github.com/org/repo/pull/99",
          state: "CLOSED",
          repository: { nameWithOwner: "org/repo", stargazerCount: 100 },
        },
        {
          number: 42,
          title: "merged external PR",
          url: "https://github.com/hoppscotch/hoppscotch/pull/42",
          state: "MERGED",
          repository: {
            nameWithOwner: "hoppscotch/hoppscotch",
            stargazerCount: 70000,
          },
        },
      ],
      "SwapnilMk",
    );

    assert.deepEqual(mapped, [
      {
        id: "TanStack/table#6752",
        repo: "TanStack/table",
        number: 6752,
        title: "fix(table-core): return empty array",
        url: "https://github.com/TanStack/table/pull/6752",
        state: "OPEN",
        stars: 28912,
      },
      {
        id: "hoppscotch/hoppscotch#42",
        repo: "hoppscotch/hoppscotch",
        number: 42,
        title: "merged external PR",
        url: "https://github.com/hoppscotch/hoppscotch/pull/42",
        state: "MERGED",
        stars: 70000,
      },
    ]);
  });
});
