import { expect, test } from "./helpers";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

test("hero: the headline rises in, the checklist shows, both calls to action work", async ({ page }) => {
  const h1 = page.locator("h1");
  await expect(h1).toHaveText(/Who doesn't follow\s*you back\?/);
  // the masked lines finish their rise (no transform left once the animation is done)
  await expect.poll(() => h1.locator(".line-mask > span").first().evaluate((e) => getComputedStyle(e).transform),
                    { timeout: 4000 }).toMatch(/^(none|matrix\(1, 0, 0, 1, 0, 0\))$/);
  await expect(page.getByText(/Free · Anyone can check the code · v\d/)).toBeVisible();
  await expect(page.getByRole("list", { name: "What it does" }).locator("li")).toHaveCount(5);
  await page.getByRole("link", { name: /Get it free for Windows/ }).click();
  await expect(page.locator("#get")).toBeInViewport({ ratio: 0.3 });
  // the second call to action: checked by where it points (the nav test scrolls to sections; a second
  // click here would land while the smooth scroll to #get is still moving)
  await expect(page.getByRole("link", { name: "Why you can trust it" })).toHaveAttribute("href", "#trust");
  await expect(page.locator("#trust")).toHaveCount(1);
});

test("hero: the app video plays by itself, muted and looping", async ({ page, browserName }) => {
  const video = page.locator('video[poster="/videos/app-demo-poster.jpg"]'); // the story video beside the headline is another one
  await expect(video).toHaveAttribute("poster", "/videos/app-demo-poster.jpg");
  // playsinline as an attribute: Firefox has no playsInline property, and iOS Safari reads the attribute
  expect(await video.evaluate((v: HTMLVideoElement) => v.muted && v.loop && v.autoplay && v.hasAttribute("playsinline")))
    .toBe(true);
  // Playwright's WebKit build on Windows has no video codecs: there the poster stands in
  test.skip(browserName === "webkit", "no media codecs in Playwright's Windows WebKit");
  await expect.poll(() => video.evaluate((v: HTMLVideoElement) => v.currentTime), { timeout: 8000 }).toBeGreaterThan(0.5);
  expect(await video.evaluate((v: HTMLVideoElement) => v.paused)).toBe(false);
  const size = await video.evaluate((v: HTMLVideoElement) => [v.videoWidth, v.videoHeight]);
  expect(size).toEqual([1280, 800]);
});

test("hero: the live pill cycles through what the cleanup does", async ({ page, isMobile }) => {
  test.skip(isMobile, "the pill is a desktop flourish");
  const current = () => page.locator('.activity-swap[data-on="true"] p').first().textContent();
  const first = await current();
  await expect.poll(current, { timeout: 4000 }).not.toBe(first);
});

test("marquee scrolls", async ({ page }) => {
  const track = page.locator(".marquee-track");
  const x = () => track.evaluate((e) => new DOMMatrix(getComputedStyle(e).transform).m41);
  const a = await x();
  // watch for movement (one fixed sample can miss it while eight browsers share the machine)
  await expect.poll(x, { timeout: 4000 }).toBeLessThan(a);
});

test("sections reveal as they scroll into view", async ({ page }) => {
  const card = page.locator("#safety [data-reveal]").first();
  await expect(card).toHaveAttribute("data-reveal", "wait");
  await card.scrollIntoViewIfNeeded();
  await expect(card).toHaveAttribute("data-reveal", "in");
  await expect.poll(() => card.evaluate((e) => Number(getComputedStyle(e).opacity)), { timeout: 3000 }).toBe(1);
});

test("the app tour advances by itself, follows clicks and pauses on hover", async ({ page, isMobile }) => {
  const tabs = page.getByRole("tab");
  await expect(tabs).toHaveCount(7);
  await page.locator("#features").scrollIntoViewIfNeeded();
  const selected = () => page.locator('[role="tab"][aria-selected="true"]').textContent();
  await page.mouse.move(0, 0);
  await expect.poll(selected, { timeout: 8000 }).not.toBe("Home");
  await page.getByRole("tab", { name: "Security" }).click();
  await expect(page.getByRole("tab", { name: "Security" })).toHaveAttribute("aria-selected", "true");
  await expect(page.getByRole("tabpanel")).toContainText("Security: a check-up");
  await expect(page.locator('.tour-shot[data-on="true"]')).toHaveAttribute("alt", /Security check-up/);
  if (!isMobile) {
    await page.getByRole("tabpanel").hover();               // hovering holds the tour still
    await page.waitForTimeout(6000);
    expect(await selected()).toBe("Security");
  }
});

test("the pace diagram is alive", async ({ page }) => {
  const diagram = page.getByRole("img", { name: /A day of actions/ });
  await diagram.scrollIntoViewIfNeeded();
  await expect(diagram).toBeVisible();
  expect(await diagram.locator(".pace-tick").count()).toBeGreaterThan(30);
  const cursor = diagram.locator(".pace-cursor");
  const x = () => cursor.evaluate((e) => e.getBoundingClientRect().x);
  const a = await x();
  await expect.poll(x, { timeout: 4000 }).not.toBe(a);
});

test("the FAQ opens and closes", async ({ page }) => {
  const q = page.locator("#faq details").filter({ hasText: "Does it see my Instagram password?" });
  await q.locator("summary").scrollIntoViewIfNeeded();
  await q.locator("summary").click();
  await expect(q).toHaveAttribute("open", "");
  await expect(q.getByText("Instagram's own login page")).toBeVisible();
  await q.locator("summary").click();
  await expect(q).not.toHaveAttribute("open", "");
});

test("the install commands copy in one click", async ({ page, context, browserName }) => {
  test.skip(browserName !== "chromium", "only Chromium lets a test read the clipboard");
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.locator("#get").scrollIntoViewIfNeeded();
  await page.locator("#get summary").click();                 // folded under the installer steps
  await page.getByRole("button", { name: "Copy the install commands" }).click();
  await expect(page.getByRole("button", { name: "Copy the install commands" })).toContainText("Copied");
  const text = await page.evaluate(() => navigator.clipboard.readText());
  expect(text.split(/\r?\n/)).toEqual([          // Windows' clipboard turns \n into \r\n
    "git clone https://github.com/Moanesbbr/slow-unfollow.git",
    "cd slow-unfollow",
    "pip install -r requirements.txt",
    "pythonw -m slowunfollow app",
  ]);
});

test("nav links reach their sections", async ({ page, isMobile }) => {
  test.skip(isMobile, "phones use the menu (mobile.spec.ts)");
  for (const [name, id] of [["How it works", "#how"], ["Features", "#features"], ["Safety", "#safety"], ["FAQ", "#faq"]]) {
    await page.locator("header").getByRole("link", { name, exact: true }).click();
    await expect(page.locator(id)).toBeInViewport({ ratio: 0.05, timeout: 4000 });
  }
  await page.locator("header").getByRole("link", { name: "Guides", exact: true }).click();
  await expect(page).toHaveURL(/\/guides$/);
  // Next keeps the page it came from mounted but hidden (React <Activity>): look at what is shown
  await expect(page.locator("h1:visible")).toContainText("Plain answers");
});
