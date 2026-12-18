import "server-only";

import { insightsConfig } from "@/config/insights";
import type { InsightPoint, InsightReport } from "@/config/types";

const DAY_MS = 86_400_000;

export async function getInsights(): Promise<InsightReport> {
  const today = new Date().toISOString().slice(0, 10);
  const end = Date.parse(`${today}T00:00:00Z`);
  const visitorsSeries = [24, 31, 28, 42, 38, 22, 35];
  const viewsSeries = [88, 112, 96, 148, 134, 74, 118];

  const points: InsightPoint[] = Array.from(
    { length: insightsConfig.days },
    (_, index) => {
      const date = new Date(end - (insightsConfig.days - 1 - index) * DAY_MS)
        .toISOString()
        .slice(0, 10);
      return {
        date,
        visitors: visitorsSeries[index % visitorsSeries.length],
        pageviews: viewsSeries[index % viewsSeries.length],
      };
    },
  );

  const visitors = points.reduce((a, b) => a + b.visitors, 0);
  const pageviews = points.reduce((a, b) => a + b.pageviews, 0);

  return {
    points,
    summary: {
      visitors,
      sessions: Math.round(visitors * 1.15),
      pageviews,
      averageEngagedSeconds: 94,
    },
    previous: {
      visitors: Math.round(visitors * 0.88),
      sessions: Math.round(visitors * 1.02),
      pageviews: Math.round(pageviews * 0.85),
      averageEngagedSeconds: 82,
    },
  };
}
