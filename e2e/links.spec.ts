import { expect, PAGES, test } from "./helpers";

test("every link on every page goes somewhere real", async ({ page, request, baseURL }) => {
  const internal = new Set<string>();
  const external = new Set<string>();
  for (const path of PAGES) {
    await page.goto(path);
    const links = await page.locator("a[href]").evaluateAll((as) =>
      as.map((a) => ({ href: (a as HTMLAnchorElement).href, raw: a.getAttribute("href")!, rel: a.getAttribute("rel") })));
    for (const l of links) {
      if (l.href.startsWith(baseURL!)) internal.add(l.href);
      else {
        external.add(l.href);
        expect(l.rel ?? "", `${path}: external link without rel=noopener: ${l.raw}`).toContain("noopener");
      }
    }
  }
  for (const href of internal) {
    const [url, hash] = href.split("#");
    const res = await request.get(url);
    expect(res.status(), href).toBe(200);
    if (hash) {                                     // the anchor exists on that page
      await page.goto(url);
      await expect(page.locator(`#${hash}`), href).toHaveCount(1);
    }
  }
  // external links are only to the project itself (no trackers, no third-party embeds)
  for (const href of external) expect(href, href).toMatch(/^https:\/\/github\.com\/Moanesbbr\/slow-unfollow/);
});
