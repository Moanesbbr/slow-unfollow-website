import { expect, test } from "./helpers";

test("the phone menu opens, lists every page and navigates", async ({ page }) => {
  await page.goto("/");
  const desktopLinks = page.locator("header nav ul.md\\:flex");
  await expect(desktopLinks).toBeHidden();
  const menu = page.locator("header details");
  await menu.locator("summary").click();
  await expect(menu).toHaveAttribute("open", "");
  for (const name of ["How it works", "Features", "Safety", "Guides", "FAQ", "GitHub"])
    await expect(menu.getByRole("link", { name: new RegExp(name) })).toBeVisible();
  await menu.getByRole("link", { name: /Guides/ }).click();
  await expect(page).toHaveURL(/\/guides$/);
});

test("on a phone the hero fits and the call to action is in reach", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("link", { name: /Get it free for Windows/ })).toBeInViewport();
  const overflow = await page.evaluate((w) => document.documentElement.scrollWidth - w, page.viewportSize()!.width);
  expect(overflow).toBeLessThanOrEqual(1);
  // tap targets: the main buttons are at least 40 px tall
  for (const b of await page.locator(".btn").all()) {
    if (await b.isVisible()) expect((await b.boundingBox())!.height).toBeGreaterThanOrEqual(40);
  }
});
