import "server-only";

import type { InsightReport } from "@/config/types";

/**
 * Live 7-day Insights are not connected to an external read API
 * (analytics are tracked via Vercel Analytics and Google Analytics 4).
 */
export async function getInsights(): Promise<InsightReport | null> {
  return null;
}
