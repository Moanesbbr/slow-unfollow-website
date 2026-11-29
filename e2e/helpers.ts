import { expect, test as base, type Page } from "@playwright/test";

export const PAGES = [
  "/",
  "/guides",
  "/guides/see-follow-requests-you-sent-on-instagram",
  "/guides/see-who-doesnt-follow-you-back-on-instagram",
  "/guides/download-your-instagram-data",
  "/privacy",
  "/code-signing",
];

/** Every test fails on a console error, an uncaught exception or a failed request on our own origin. */
export const test = base.extend<{ problems: string[] }>({
  problems: [
    async ({ page, baseURL }, use) => {
      const problems: string[] = [];
      page.on("console", (m) => {
        // the browser logs the 404 of the not-found test itself: that one is expected
        if (m.type() === "error" && !m.location().url.includes("/missing-page") && !/status of 404/.test(m.text()))
          problems.push(`console: ${m.text()}`);
      });
      page.on("pageerror", (e) => problems.push(`exception: ${e.message}`));
      page.on("requestfailed", (r) => {
        const err = r.failure()?.errorText ?? "";
        // a request cut short by navigating away (or a video range request being replaced) isn't a failure
        // ...nor is a script the browser refuses to load because JavaScript is off ("csp")
        if (r.url().startsWith(baseURL!) && !/ABORTED|NS_BINDING_ABORTED|cancelled|interrupted|^csp$/i.test(err))
          problems.push(`request failed: ${r.url()} ${err}`);
      });
      page.on("response", (r) => {
        if (r.url().startsWith(baseURL!) && r.status() >= 400 && !r.url().endsWith("/missing-page"))
          problems.push(`HTTP ${r.status()}: ${r.url()}`);
      });
      await use(problems);
      expect(problems, problems.join("\n")).toEqual([]);
    },
    { auto: true },
  ],
});

export { expect };

/** Scroll the whole page slowly, so scroll-triggered content gets its chance to appear. */
export async function scrollThrough(page: Page) {
  const height = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y <= height; y += 500) {
    await page.evaluate((top) => window.scrollTo(0, top), y);   // not the wheel: mobile WebKit has none
    await page.waitForTimeout(60);
  }
  await page.waitForTimeout(1200);
}
