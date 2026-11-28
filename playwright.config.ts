import { defineConfig, devices } from "@playwright/test";

/**
 * End-to-end tests against a real production build (`next build` + `next start`).
 *
 * Browsers: the installed Google Chrome and Microsoft Edge (channels), Playwright's Firefox and WebKit.
 * Run: `npm run test:e2e` (all) or `npx playwright test --project=chrome`.
 */
const PORT = 3210;
const BASE = `http://localhost:${PORT}`;
const desktop = { viewport: { width: 1440, height: 900 } };
const all = ["pages", "home"].map((f) => `**/${f}.spec.ts`);

export default defineConfig({
  testDir: "e2e",
  fullyParallel: true,
  // eight browser setups at once on one PC starve each other's timers: keep it to four
  workers: process.env.CI ? 2 : 4,
  timeout: 60_000,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: [["list"], ["html", { open: "never", outputFolder: "e2e-report" }]],
  outputDir: "e2e-results",
  use: { baseURL: BASE, trace: "retain-on-failure", screenshot: "only-on-failure", navigationTimeout: 45_000 },
  webServer: {
    command: `npm run build && npx next start -p ${PORT}`,
    url: BASE,
    timeout: 240_000,
    reuseExistingServer: false,
    env: { NEXT_PUBLIC_SITE_URL: BASE, NEXT_TELEMETRY_DISABLED: "1" },
  },
  projects: [
    // every browser: pages load cleanly, the home page works and moves
    { name: "chrome", testMatch: [...all, "**/links.spec.ts", "**/seo.spec.ts", "**/a11y.spec.ts"],
      use: { ...devices["Desktop Chrome"], ...desktop, channel: "chrome" } },
    { name: "edge", testMatch: all, use: { ...devices["Desktop Edge"], ...desktop, channel: "msedge" } },
    { name: "firefox", testMatch: all, use: { ...devices["Desktop Firefox"], ...desktop } },
    { name: "webkit", testMatch: all, use: { ...devices["Desktop Safari"], ...desktop } },
    // phones
    { name: "mobile-chrome", testMatch: [...all, "**/mobile.spec.ts", "**/a11y.spec.ts"],
      use: { ...devices["Pixel 7"], channel: "chrome" } },
    { name: "mobile-safari", testMatch: [...all, "**/mobile.spec.ts"], use: { ...devices["iPhone 14"] } },
    // visitors who asked for less motion, and visitors without JavaScript
    { name: "reduced-motion", testMatch: "**/reduced-motion.spec.ts",
      use: { ...devices["Desktop Chrome"], ...desktop, channel: "chrome", contextOptions: { reducedMotion: "reduce" } } },
    { name: "no-js", testMatch: "**/no-js.spec.ts",
      use: { ...devices["Desktop Chrome"], ...desktop, channel: "chrome", javaScriptEnabled: false } },
  ],
});
