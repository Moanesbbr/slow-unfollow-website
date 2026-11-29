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
  // external links: the project itself, its code signing (SignPath requires these links) and the privacy
  // policies of the services the app talks to. No trackers, no third-party embeds.
  const allowed = [
    /^https:\/\/github\.com\/Moanesbbr(\/slow-unfollow|\/?$)/,
    /^https:\/\/about\.signpath\.io\/?$/,
    /^https:\/\/signpath\.org\/?$/,
    /^https:\/\/privacycenter\.instagram\.com\/policy\/?$/,
    /^https:\/\/docs\.github\.com\/en\/site-policy\/privacy-policies\/github-general-privacy-statement$/,
    /^https:\/\/policies\.google\.com\/privacy$/,
    /^https:\/\/discord\.com\/privacy$/,
    /^https:\/\/vercel\.com\/legal\/privacy-policy$/,
  ];
  for (const href of external) expect(allowed.some((r) => r.test(href)), href).toBe(true);
});
