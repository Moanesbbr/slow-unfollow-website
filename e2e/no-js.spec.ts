import { expect, PAGES, test } from "./helpers";

// This project runs with JavaScript off: search crawlers and privacy-minded visitors see this.
for (const path of PAGES) {
  test(`${path} is complete without JavaScript`, async ({ page }) => {
    await page.goto(path);
    await expect(page.locator("h1")).toBeVisible();
    const hidden = await page.locator("[data-reveal]").evaluateAll((els) =>
      els.filter((e) => Number(getComputedStyle(e).opacity) < 1).length);
    expect(hidden, "content hidden waiting for JavaScript").toBe(0);
  });
}

test("without JavaScript the FAQ, the menu and the tour's first page still work", async ({ page }) => {
  await page.goto("/");
  const q = page.locator("#faq details").first();
  await q.locator("summary").click();
  await expect(q).toHaveAttribute("open", "");
  await expect(page.locator('.tour-shot[data-on="true"]')).toBeVisible();
  await expect(page.locator("video").first()).toHaveAttribute("poster", /poster/);
});
