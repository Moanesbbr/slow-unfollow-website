import { expect, test } from "./helpers";

// This project runs with prefers-reduced-motion: reduce.
test("with reduced motion everything is there at once and holds still", async ({ page }) => {
  test.setTimeout(60_000);
  await page.goto("/");
  // nothing waits to be revealed: content far below the fold is already fully visible
  const far = page.locator("#faq [data-reveal]").first();
  expect(await far.evaluate((e) => Number(getComputedStyle(e).opacity))).toBe(1);
  // no smooth-scroll hijacking
  expect(await page.locator("html").getAttribute("class")).not.toMatch(/\blenis\b/);
  // the tour and the live pill don't move by themselves
  await page.locator("#features").scrollIntoViewIfNeeded();
  const selected = () => page.locator('[role="tab"][aria-selected="true"]').textContent();
  const pill = () => page.locator('.activity-swap[data-on="true"] p').first().textContent();
  const [tab, line] = [await selected(), await pill()];
  await page.waitForTimeout(6500);
  expect(await selected()).toBe(tab);
  expect(await pill()).toBe(line);
  // and no CSS animation runs
  const running = await page.evaluate(() => document.getAnimations().filter((a) => a.playState === "running").length);
  expect(running).toBe(0);
});
