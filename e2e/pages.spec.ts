import { expect, PAGES, scrollThrough, test } from "./helpers";

for (const path of PAGES) {
  test(`${path} loads cleanly`, async ({ page }) => {
    const res = await page.goto(path);
    expect(res?.status()).toBe(200);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator("h1")).toBeVisible();
    await expect(page.locator("header nav")).toBeVisible();
    await expect(page.locator("footer")).toContainText("not affiliated with");

    // nothing is wider than the screen (a classic phone-layout bug)
    const overflow = await page.evaluate((w) => document.documentElement.scrollWidth - w, page.viewportSize()!.width);
    expect(overflow).toBeLessThanOrEqual(1);

    // every image loads once you get to it, and says what it shows (lazy images load near the
    // screen, so each one is brought into view: a fast fling past them doesn't count in WebKit)
    await scrollThrough(page);
    for (const img of await page.locator("img").all()) {
      await img.scrollIntoViewIfNeeded();
      const src = await img.evaluate((i: HTMLImageElement) => i.currentSrc || i.src);
      await expect.poll(() => img.evaluate((i: HTMLImageElement) => i.complete && i.naturalWidth > 0),
                        { message: `image did not load: ${src}`, timeout: 10_000 }).toBe(true);
      if ((await img.getAttribute("aria-hidden")) !== "true")
        expect(await img.getAttribute("alt"), `image without alt: ${src}`).toBeTruthy();
    }
  });
}

test("an unknown page is a real 404 with a way back", async ({ page }) => {
  const res = await page.goto("/missing-page");
  expect(res?.status()).toBe(404);
  await expect(page.locator("h1")).toContainText("Nothing here");
  await page.getByRole("link", { name: "Home", exact: true }).click();
  await expect(page).toHaveURL(/\/$/);
});
