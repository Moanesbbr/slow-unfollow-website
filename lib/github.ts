import { cacheLife } from "next/cache";
import { SITE } from "./site";

/**
 * Live facts about the project from GitHub's public API: stars, the latest release (version, date,
 * the installer's SHA-256 and whether its notes link a VirusTotal scan), the last change and the
 * latest test run. Fetched on the server and cached for an hour, so visitors' browsers never talk to
 * GitHub (the site stays free of third-party requests). Unauthenticated: 60 calls an hour per IP is
 * plenty at four calls an hour; set GITHUB_TOKEN to lift it. Any failure gives nulls, never an error:
 * the page then shows what it knows from `SITE`.
 */
export type Project = {
  stars: number | null;
  avatar: string | null;
  version: string | null;
  released: string | null;
  sha256: string | null;
  virustotal: string | null;
  lastChange: string | null;
  tests: "passing" | "failing" | null;
  testsUrl: string;
};

const API = `https://api.github.com/repos/${SITE.repo}`;

async function get(path: string): Promise<Record<string, unknown> | null> {
  try {
    const headers: Record<string, string> = { Accept: "application/vnd.github+json", "User-Agent": "slowunfollow-website" };
    if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
    const res = await fetch(`${API}${path}`, { headers, signal: AbortSignal.timeout(5000) });
    return res.ok ? ((await res.json()) as Record<string, unknown>) : null;
  } catch {
    return null;
  }
}

export async function getProject(): Promise<Project> {
  "use cache";
  cacheLife("hours");
  const [repo, release, runs] = await Promise.all([
    get(""),
    get("/releases/latest"),
    get("/actions/workflows/tests.yml/runs?branch=main&per_page=1"),
  ]);
  const assets = (release?.assets as { name: string; digest?: string }[] | undefined) ?? [];
  const digest = assets.find((a) => a.name === SITE.installer)?.digest ?? "";
  const sha256 = digest.startsWith("sha256:") ? digest.slice(7) : null;
  const notes = typeof release?.body === "string" ? release.body : "";
  const run = (runs?.workflow_runs as { conclusion?: string }[] | undefined)?.[0];
  const tag = typeof release?.tag_name === "string" ? release.tag_name : null;
  return {
    stars: typeof repo?.stargazers_count === "number" ? repo.stargazers_count : null,
    avatar: (repo?.owner as { avatar_url?: string } | undefined)?.avatar_url ?? null,
    version: tag ? tag.replace(/^v/, "") : null,
    released: typeof release?.published_at === "string" ? release.published_at.slice(0, 10) : null,
    sha256,
    // only when the release workflow (or the maintainer) put the scan's link in the notes
    virustotal: sha256 && notes.includes(`virustotal.com/gui/file/${sha256}`) ? `https://www.virustotal.com/gui/file/${sha256}` : null,
    lastChange: typeof repo?.pushed_at === "string" ? repo.pushed_at.slice(0, 10) : null,
    tests: run?.conclusion === "success" ? "passing" : run?.conclusion === "failure" ? "failing" : null,
    testsUrl: `${SITE.github}/actions/workflows/tests.yml`,
  };
}

/** "2026-12-01" → "1 Dec 2026", the same on every server (no locale or time zone involved). */
export function prettyDate(iso: string | null): string {
  if (!iso) return "";
  const [y, m, d] = iso.split("-").map(Number);
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  return `${d} ${months[m - 1]} ${y}`;
}
