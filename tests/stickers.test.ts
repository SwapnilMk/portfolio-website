import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { describe, it } from "node:test";

const ROOT = process.cwd();
const SOURCE_DIRS = ["app", "components", "config"].map((dir) =>
  path.join(ROOT, dir),
);

function collectFiles(dir: string, exts: string[]): string[] {
  const results: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...collectFiles(fullPath, exts));
    } else if (exts.some((ext) => entry.name.endsWith(ext))) {
      results.push(fullPath);
    }
  }
  return results;
}

function collectUsedSiteStickers(sourceTexts: string[]): Set<string> {
  const used = new Set<string>();
  const siteStickerRegex = /<SiteSticker\b[^>]*\bname=["']([^"']+)["']/g;
  const heroArrayRegex =
    /(?:HERO_STICKERS|PARTY_STICKERS)\b[^=]*=\s*\[([^\]]+)\]/g;

  for (const text of sourceTexts) {
    for (const match of text.matchAll(siteStickerRegex)) {
      used.add(match[1]);
    }
    for (const arrMatch of text.matchAll(heroArrayRegex)) {
      for (const lit of arrMatch[1].matchAll(/["']([a-z0-9-]+)["']/g)) {
        used.add(lit[1]);
      }
    }
    if (
      text.includes("<PeaceHandSticker") ||
      text.includes("PeaceHandSticker")
    ) {
      // PeaceHandSticker renders SiteSticker name="peace-hand"
      if (!text.includes("export function PeaceHandSticker")) {
        used.add("peace-hand");
      }
    }
  }

  // githubRepoStickers array in config/github.ts
  const githubConfigPath = path.join(ROOT, "config", "github.ts");
  const githubConfig = fs.readFileSync(githubConfigPath, "utf8");
  const arrayMatch = githubConfig.match(
    /githubRepoStickers[^=]*=\s*\[([^\]]+)\]/,
  );
  if (arrayMatch) {
    for (const itemMatch of arrayMatch[1].matchAll(/["']([^"']+)["']/g)) {
      used.add(itemMatch[1]);
    }
  }

  return used;
}

function collectUsedPortfolioStickers(sourceTexts: string[]): Set<string> {
  const used = new Set<string>();
  const jsxRegex = /<PortfolioSticker\b[^>]*\bname=["']([^"']+)["']/g;
  const jsxExprRegex = /<PortfolioSticker\b[^>]*\bname=\{([^}]+)\}/g;
  const serviceArrayRegex = /serviceStickers\s*=\s*\[([^\]]+)\]/;
  const navRegex = /createNavigationIcon\(\s*["']([^"']+)["']\s*\)/g;
  const activityRegex = /["'](activity-[a-z0-9-]+)["']/g;
  const workRegex = /["'](work-(?:open|closed))["']/g;

  for (const text of sourceTexts) {
    for (const match of text.matchAll(jsxRegex)) {
      used.add(match[1]);
    }
    for (const match of text.matchAll(jsxExprRegex)) {
      for (const lit of match[1].matchAll(/["']([a-z0-9-]+)["']/g)) {
        used.add(lit[1]);
      }
    }
    const serviceMatch = text.match(serviceArrayRegex);
    if (serviceMatch) {
      for (const lit of serviceMatch[1].matchAll(/["']([a-z0-9-]+)["']/g)) {
        used.add(lit[1]);
      }
    }
    for (const match of text.matchAll(navRegex)) {
      used.add(match[1]);
    }
    if (text.includes("PortfolioSticker")) {
      for (const match of text.matchAll(activityRegex)) {
        used.add(match[1]);
      }
      for (const match of text.matchAll(workRegex)) {
        used.add(match[1]);
      }
    }
  }

  return used;
}

describe("sticker and icon assets", () => {
  const sourceFiles = SOURCE_DIRS.flatMap((dir) =>
    collectFiles(dir, [".ts", ".tsx"]),
  );
  const sourceTexts = sourceFiles.map((file) => fs.readFileSync(file, "utf8"));

  it("uses every SVG in public/images/stickers on the website", () => {
    const stickerDir = path.join(ROOT, "public", "images", "stickers");
    const files = fs
      .readdirSync(stickerDir)
      .filter((f) => f.endsWith(".svg"))
      .map((f) => f.replace(/\.svg$/, ""));

    const used = collectUsedSiteStickers(sourceTexts);
    const unused = files.filter((name) => !used.has(name));

    assert.deepEqual(
      unused,
      [],
      `Unused stickers in public/images/stickers: ${unused.join(", ")}`,
    );
  });

  it("uses every SVG in public/images/portfolio-stickers on the website", () => {
    const stickerDir = path.join(
      ROOT,
      "public",
      "images",
      "portfolio-stickers",
    );
    const files = fs
      .readdirSync(stickerDir)
      .filter((f) => f.endsWith(".svg"))
      .map((f) => f.replace(/\.svg$/, ""));

    const used = collectUsedPortfolioStickers(sourceTexts);
    const unused = files.filter((name) => !used.has(name));

    assert.deepEqual(
      unused,
      [],
      `Unused stickers in public/images/portfolio-stickers: ${unused.join(", ")}`,
    );
  });

  it("ensures every sticker SVG has a valid viewBox", () => {
    for (const folder of ["stickers", "portfolio-stickers"]) {
      const dir = path.join(ROOT, "public", "images", folder);
      for (const file of fs
        .readdirSync(dir)
        .filter((f) => f.endsWith(".svg"))) {
        const svg = fs.readFileSync(path.join(dir, file), "utf8");
        assert.match(
          svg,
          /\bviewBox=["'][^"']+["']/,
          `${folder}/${file} is missing a viewBox attribute`,
        );
      }
    }
  });
});
