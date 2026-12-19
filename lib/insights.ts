import "server-only";

import type { InsightPoint, InsightReport, InsightSummary } from "@/config/types";
import crypto from "node:crypto";

const OAUTH_TOKEN_URL = "https://oauth2.googleapis.com/token";
const GA4_SCOPE = "https://www.googleapis.com/auth/analytics.readonly";

interface Ga4RunReportResponse {
  rows?: Array<{
    dimensionValues?: Array<{ value?: string }>;
    metricValues?: Array<{ value?: string }>;
  }>;
}

function base64UrlEncode(input: string | Buffer): string {
  return Buffer.from(input)
    .toString("base64")
    .replace(/=/g, "")
    .replace(/\+/g, "-")
    .replace(/\//g, "_");
}

async function getGoogleAccessToken(
  clientEmail: string,
  privateKey: string,
): Promise<string | null> {
  const now = Math.floor(Date.now() / 1000);
  const header = base64UrlEncode(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const payload = base64UrlEncode(
    JSON.stringify({
      iss: clientEmail,
      scope: GA4_SCOPE,
      aud: OAUTH_TOKEN_URL,
      exp: now + 3600,
      iat: now,
    }),
  );

  const signingInput = `${header}.${payload}`;
  const signer = crypto.createSign("RSA-SHA256");
  signer.update(signingInput);
  signer.end();

  const normalizedKey = privateKey.replace(/\\n/g, "\n");
  const signature = base64UrlEncode(signer.sign(normalizedKey));
  const assertion = `${signingInput}.${signature}`;

  const res = await fetch(OAUTH_TOKEN_URL, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion,
    }),
    cache: "no-store",
  });

  if (!res.ok) return null;
  const data = (await res.json()) as { access_token?: string };
  return data.access_token ?? null;
}

function toIsoDate(yyyymmdd: string): string {
  if (yyyymmdd.length !== 8) return yyyymmdd;
  return `${yyyymmdd.slice(0, 4)}-${yyyymmdd.slice(4, 6)}-${yyyymmdd.slice(6, 8)}`;
}

function buildLast7DaysSkeleton(): string[] {
  const days: string[] = [];
  const today = new Date();
  for (let offset = 6; offset >= 0; offset--) {
    const d = new Date(
      Date.UTC(
        today.getUTCFullYear(),
        today.getUTCMonth(),
        today.getUTCDate() - offset,
      ),
    );
    days.push(d.toISOString().slice(0, 10));
  }
  return days;
}

function parseSummaryRow(
  metricValues: Array<{ value?: string }> | undefined,
): InsightSummary {
  const visitors = Math.round(Number(metricValues?.[0]?.value ?? 0));
  const sessions = Math.round(Number(metricValues?.[1]?.value ?? 0));
  const pageviews = Math.round(Number(metricValues?.[2]?.value ?? 0));
  const rawDuration = Number(metricValues?.[3]?.value ?? NaN);
  const averageEngagedSeconds = Number.isFinite(rawDuration)
    ? Math.round(rawDuration)
    : null;

  return {
    visitors,
    sessions,
    pageviews,
    averageEngagedSeconds,
  };
}

/**
 * Fetches 7-day visitors, sessions, pageviews, and average session duration
 * from the Google Analytics 4 Data API when GA4 credentials are configured.
 */
export async function getInsights(): Promise<InsightReport | null> {
  const propertyId = process.env.GA4_PROPERTY_ID?.trim();
  const clientEmail = process.env.GA4_CLIENT_EMAIL?.trim();
  const privateKey = process.env.GA4_PRIVATE_KEY?.trim();

  if (!propertyId || !clientEmail || !privateKey) {
    return null;
  }

  try {
    const token = await getGoogleAccessToken(clientEmail, privateKey);
    if (!token) return null;

    const endpoint = `https://analyticsdata.googleapis.com/v1beta/properties/${encodeURIComponent(propertyId)}:runReport`;
    const headers = {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    };

    const [dailyRes, summaryRes] = await Promise.all([
      fetch(endpoint, {
        method: "POST",
        headers,
        body: JSON.stringify({
          dateRanges: [{ startDate: "6daysAgo", endDate: "today" }],
          dimensions: [{ name: "date" }],
          metrics: [{ name: "activeUsers" }, { name: "screenPageViews" }],
          orderBys: [{ dimension: { dimensionName: "date" } }],
        }),
        next: { revalidate: 3600 },
      }),
      fetch(endpoint, {
        method: "POST",
        headers,
        body: JSON.stringify({
          dateRanges: [
            { startDate: "6daysAgo", endDate: "today" },
            { startDate: "13daysAgo", endDate: "7daysAgo" },
          ],
          metrics: [
            { name: "activeUsers" },
            { name: "sessions" },
            { name: "screenPageViews" },
            { name: "averageSessionDuration" },
          ],
        }),
        next: { revalidate: 3600 },
      }),
    ]);

    if (!dailyRes.ok || !summaryRes.ok) {
      return null;
    }

    const dailyData = (await dailyRes.json()) as Ga4RunReportResponse;
    const summaryData = (await summaryRes.json()) as Ga4RunReportResponse;

    const byDate = new Map<string, { visitors: number; pageviews: number }>();
    for (const row of dailyData.rows ?? []) {
      const rawDate = row.dimensionValues?.[0]?.value;
      if (!rawDate) continue;
      byDate.set(toIsoDate(rawDate), {
        visitors: Math.round(Number(row.metricValues?.[0]?.value ?? 0)),
        pageviews: Math.round(Number(row.metricValues?.[1]?.value ?? 0)),
      });
    }

    const points: InsightPoint[] = buildLast7DaysSkeleton().map((date) => {
      const hit = byDate.get(date);
      return {
        date,
        visitors: hit?.visitors ?? 0,
        pageviews: hit?.pageviews ?? 0,
      };
    });

    // When two dateRanges are requested with no dimensions, GA4 returns
    // one row per dateRange keyed by date_range_0 / date_range_1 in dimensionValues[0].
    let currentRow = summaryData.rows?.[0];
    let previousRow = summaryData.rows?.[1];
    for (const row of summaryData.rows ?? []) {
      const rangeTag = row.dimensionValues?.[0]?.value;
      if (rangeTag === "date_range_0") currentRow = row;
      if (rangeTag === "date_range_1") previousRow = row;
    }

    const summary = parseSummaryRow(currentRow?.metricValues);
    const previous = parseSummaryRow(previousRow?.metricValues);

    return { points, summary, previous };
  } catch {
    return null;
  }
}
