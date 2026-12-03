import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

describe("nightly data proposals", () => {
  const nightly = readFileSync(".github/workflows/nightly.yml", "utf8");

  it("keeps production writes with the approved release workflow", () => {
    expect(nightly).toContain("  contents: read");
    expect(nightly).toContain("persist-credentials: false");
    expect(nightly).not.toMatch(/contents: write|pages: write|id-token: write|git push|actions\/deploy-pages|actions\/upload-pages-artifact/);
    expect(nightly).toContain("npm run ingest");
    expect(nightly).toContain("npm test");
    expect(nightly).toContain("npm run build");
  });

  it("seals the exact nightly run and only its generated data", () => {
    expect(nightly).toContain("git diff --quiet HEAD");
    expect(nightly).toContain("data/cache/analysis.json data/cache/github.json data/skills.json");
    expect(nightly).toContain("mktemp -d");
    expect(nightly).toContain("total > 48 * 1024 * 1024");
    expect(nightly).toContain("sha256sum base-sha.txt run-id.txt run-attempt.txt");
    expect(nightly).toContain("actions/upload-artifact@ea165f8d65b6e75b540449e92b4886f43607fa02");
  });
});
