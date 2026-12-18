import { NextRequest } from "next/server";
import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { proxy } from "@/proxy";

function makeRequest(pathname: string, ip: string): NextRequest {
  return new NextRequest(`https://swapnil-portfolioweb.vercel.app${pathname}`, {
    headers: { "x-forwarded-for": `10.0.0.1, ${ip}` },
  });
}

describe("proxy rate limiting", () => {
  it("enforces the 30-request rate limit on /api/* paths", async () => {
    const apiIp = "198.51.100.20";
    for (let i = 0; i < 30; i += 1) {
      const response = proxy(makeRequest("/api/discord-status", apiIp));
      assert.equal(response.status, 200);
    }

    const blocked = proxy(makeRequest("/api/discord-status", apiIp));
    assert.equal(blocked.status, 429);
    assert.equal(blocked.headers.get("Retry-After"), "60");
    const body = (await blocked.json()) as { error?: string };
    assert.match(body.error ?? "", /too many requests/i);
  });

  it("tracks rate-limit buckets per client IP and bypasses non-API routes", () => {
    const exhaustedIp = "198.51.100.30";
    const freshIp = "198.51.100.31";

    for (let i = 0; i < 30; i += 1) {
      assert.equal(
        proxy(makeRequest("/api/discord-status", exhaustedIp)).status,
        200,
      );
    }
    assert.equal(
      proxy(makeRequest("/api/discord-status", exhaustedIp)).status,
      429,
    );

    // A different IP still has a full bucket.
    assert.equal(
      proxy(makeRequest("/api/discord-status", freshIp)).status,
      200,
    );

    // Non-API paths bypass the rate limiter even for an exhausted IP.
    assert.equal(proxy(makeRequest("/", exhaustedIp)).status, 200);
  });
});
