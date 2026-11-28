import { expect, PAGES, test } from "./helpers";

/** Width and height from a PNG's header. */
function pngSize(buf: Buffer) {
  expect(buf.subarray(1, 4).toString()).toBe("PNG");
  return [buf.readUInt32BE(16), buf.readUInt32BE(20)];
}

const head = (page: import("@playwright/test").Page, sel: string, attr = "content") =>
  page.locator(`head ${sel}`).first().getAttribute(attr);

test("every page has its own title, description, canonical URL and share card", async ({ page, baseURL, request }) => {
  const titles = new Set<string>();
  for (const path of PAGES) {
    await page.goto(path);
    const title = await page.title();
    expect(title.length, path).toBeGreaterThan(10);
    expect(title.length, `${path}: title too long for search results`).toBeLessThanOrEqual(70);
    titles.add(title);
    const desc = await head(page, 'meta[name="description"]');
    expect(desc!.length, path).toBeGreaterThan(70);
    expect(desc!.length, `${path}: description too long`).toBeLessThanOrEqual(200);
    expect(await head(page, 'link[rel="canonical"]', "href")).toBe(`${baseURL}${path === "/" ? "" : path}`);
    expect(await head(page, 'meta[name="robots"]')).toBe("index, follow");
    expect(await head(page, 'meta[property="og:title"]')).toBeTruthy();
    expect(await head(page, 'meta[property="og:url"]')).toBe(`${baseURL}${path === "/" ? "" : path}`);
    expect(await head(page, 'meta[name="twitter:card"]')).toBe("summary_large_image");
    const og = await head(page, 'meta[property="og:image"]');
    expect(og, `${path}: no share image`).toMatch(new RegExp(`^${baseURL}/opengraph-image`));
    const img = await request.get(og!);
    expect(img.headers()["content-type"]).toBe("image/png");
    expect(pngSize(await img.body())).toEqual([1200, 630]);
    expect(await page.locator("html").getAttribute("lang")).toBe("en");
  }
  expect(titles.size, "two pages share a title").toBe(PAGES.length);
});

test("structured data parses and says what each page is", async ({ page }) => {
  const types = async (path: string) => {
    await page.goto(path);
    const blocks = await page.locator('script[type="application/ld+json"]').allTextContents();
    return blocks.flatMap((b) => {
      const d = JSON.parse(b);
      expect(d["@context"]).toBe("https://schema.org");
      return (d["@graph"] ?? [d]).map((x: { "@type": string }) => x["@type"]);
    });
  };
  expect(await types("/")).toEqual(expect.arrayContaining(
    ["Organization", "WebSite", "SoftwareApplication", "SoftwareSourceCode", "HowTo", "FAQPage"]));
  expect(await types("/guides")).toEqual(expect.arrayContaining(["CollectionPage"]));
  expect(await types("/guides/download-your-instagram-data")).toEqual(
    expect.arrayContaining(["Article", "BreadcrumbList", "HowTo"]));

  // the FAQ in the structured data is the FAQ on the page, question for question
  await page.goto("/");
  const graph = JSON.parse((await page.locator('script[type="application/ld+json"]').nth(1).textContent())!)["@graph"];
  const faq = graph.find((x: { "@type": string }) => x["@type"] === "FAQPage");
  const onPage = await page.locator("#faq summary h3").allTextContents();
  expect(faq.mainEntity.map((q: { name: string }) => q.name)).toEqual(onPage);
  const app = graph.find((x: { "@type": string }) => x["@type"] === "SoftwareApplication");
  expect(app.offers.price).toBe("0");
  expect(app.operatingSystem).toContain("Windows");
});

test("robots.txt, sitemap.xml, manifest and the llms files", async ({ request, baseURL }) => {
  const robots = await (await request.get("/robots.txt")).text();
  expect(robots).toContain("User-Agent: *\nAllow: /");
  expect(robots).toMatch(/GPTBot[\s\S]*ClaudeBot[\s\S]*PerplexityBot/);
  expect(robots).toContain(`Sitemap: ${baseURL}/sitemap.xml`);

  const sitemap = await (await request.get("/sitemap.xml")).text();
  const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  expect(urls.sort()).toEqual(PAGES.map((p) => `${baseURL}${p === "/" ? "/" : p}`).sort());
  for (const u of urls) expect((await request.get(u)).status(), u).toBe(200);

  const manifest = await (await request.get("/manifest.webmanifest")).json();
  expect(manifest.name).toBe("SlowUnfollow");
  for (const icon of manifest.icons) expect((await request.get(icon.src)).status(), icon.src).toBe(200);

  const llms = await request.get("/llms.txt");
  expect(llms.headers()["content-type"]).toContain("text/markdown");
  const text = await llms.text();
  expect(text.startsWith("# SlowUnfollow\n\n> ")).toBe(true);
  for (const p of PAGES.filter((p) => p.startsWith("/guides/"))) expect(text).toContain(`${baseURL}${p}`);
  const full = await (await request.get("/llms-full.txt")).text();
  expect(full).toContain("## FAQ");
  expect(full).toContain("### Does it see my Instagram password?");
});

test("security headers and no framework fingerprint", async ({ request }) => {
  const h = (await request.get("/")).headers();
  expect(h["x-content-type-options"]).toBe("nosniff");
  expect(h["x-frame-options"]).toBe("DENY");
  expect(h["referrer-policy"]).toBe("strict-origin-when-cross-origin");
  expect(h["strict-transport-security"]).toContain("max-age=");
  expect(h["permissions-policy"]).toContain("camera=()");
  expect(h["x-powered-by"]).toBeUndefined();
});

test("honest wording: none of the words the project rules out", async ({ request }) => {
  const banned = [/\bundetectable\b/i, /\bno ban\b/i, /\bban-?proof\b/i, /\b100% safe\b/i, /\bsafe to use\b/i, /\bno password\b/i,
                  /\bguarantee(d)? (your|the) account\b/i];
  for (const p of [...PAGES, "/llms-full.txt"]) {
    const body = (await (await request.get(p)).text()).replace(/<[^>]+>/g, " ");
    for (const rx of banned) expect(body, `${p} says ${rx}`).not.toMatch(rx);
    if (p === "/") expect(body.toLowerCase()).toContain("never sees your password");
  }
});
