# SlowUnfollow website

The website of [SlowUnfollow](https://github.com/Moanesbbr/slow-unfollow), the free, open-source
Windows app that shows who doesn't follow you back on Instagram and unfollows them slowly: one landing page, three guides, a privacy page.
Next.js 16 (App Router, Cache Components), Tailwind CSS 4, fully static. No analytics, no cookies, no
trackers: the app has no telemetry, and its website doesn't either. The live numbers (stars, latest
version and its SHA-256, last change, tests) come from GitHub's public API on the server, cached for an
hour (`lib/github.ts`); visitors' browsers never contact GitHub. Set `GITHUB_TOKEN` on Vercel to lift
GitHub's 60-calls-an-hour limit if builds ever hit it.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # every route is prerendered (○ in the output)
npm run lint
npm run typecheck   # generates the route types first, so it works on a fresh clone
```

## Deploy to Vercel

1. Import this repository in Vercel. Next.js is detected; no other settings needed.
2. Deploy.
3. Optional: set `NEXT_PUBLIC_SITE_URL` to your own domain (e.g. `https://slowunfollow.app`) once you
   add one. Without it, the canonical URLs, sitemap and share images use Vercel's production domain
   (`VERCEL_PROJECT_PRODUCTION_URL`), and `http://localhost:3000` locally.

After the first deploy: add the site to Google Search Console and Bing Webmaster Tools, and submit
`/sitemap.xml`.

## Where things are

| | |
|---|---|
| `lib/site.ts` | **All the words**: name, URL, features, steps, safety rules, FAQ, guides. Edit content here |
| `lib/github.ts` | The live facts from GitHub (stars, latest release, SHA-256, VirusTotal link, tests), cached an hour |
| `lib/llms.ts` | `/llms.txt` and `/llms-full.txt`, built from the same content |
| `app/page.tsx` | The landing page, its sections and its JSON-LD |
| `app/guides/` | The guides (one page per entry in `GUIDES`) |
| `components/` | Nav and footer, the Windows-style screenshot frame, the copyable install command |
| `app/globals.css` | The design tokens (colours, fonts) and the few shared classes |
| `public/screenshots/` | Copies of the app's `assets/screenshots/` (made from demo data, never a real account) |
| `public/videos/` | The hero video and its poster, recorded from the real app (`npm run video`) |
| `scripts/record_app_video.py` | Records that video |
| `public/videos/slow-and-steady-story.*` | The one-minute tortoise-and-hare story beside the headline, 9:16 like a phone story (`slow-and-steady-lineart.*` is its 16:9 cut, not on the page). Its source and renderer are in the app's repository (`video-illustrations/slow-and-steady-v2/`) |

## Motion

Modelled on the two reference sites (dynamicisland.app, keelcharge.app):

| Where | What | Like |
|---|---|---|
| Hero | headline lines rise out of a mask, staggered; the page fades up | Keelcharge's `hero-line` |
| Hero | **a real recording of the app** running a cleanup (`public/videos/`) | SuperIsland's hero video |
| Hero | a floating "live activity" pill cycling through what the cleanup does, with a pulsing glow | SuperIsland's `islandPulse` + `float` |
| Under the hero | a marquee of the key promises (pauses on hover) | SuperIsland's marquee |
| Features | an auto-advancing tour of the app's pages, "01 / 07", with a progress bar, pausing on hover | Keelcharge's dashboard tour |
| Safety | "One day of a cleanup": an animated SVG of a day of actions with uneven gaps and breaks | Keelcharge's Live Current (`ms-flow`) |
| Everywhere | sections and cards reveal as they scroll in; Lenis smooth scrolling | both (Motion, Lenis) |

`prefers-reduced-motion` turns all of it off (and nothing then waits to be revealed). Without
JavaScript every section is simply there: the hidden "waiting" state only applies under `html.js`.

### The hero video

`npm run video` records the real app with made-up data. It needs the
[app's repository](https://github.com/Moanesbbr/slow-unfollow) cloned **next to this folder** (or
`SLOWUNFOLLOW_APP` set to its path) with its requirements installed, and `pip install imageio-ffmpeg`.
It runs in the same sandbox as the app's `tests/qa/app_walkthrough.py`: its own data, APPDATA and
Downloads folders, nothing launched, and a pretend Instagram. It writes `public/videos/app-demo.{webm,mp4}`
and the poster. Re-record it when the app's look changes, and copy fresh screenshots from the app's
`assets/screenshots/` (made with `python -m slowunfollow.app.preview`).

## End-to-end tests

```bash
npm run test:e2e        # builds, starts the production server on :3210, runs everything (~7 min)
npx playwright test --project=chrome     # one browser
npx playwright show-report e2e-report    # after a run
```

Playwright with axe-core, against the production build, in eight setups: the installed **Chrome** and
**Edge**, **Firefox** and **WebKit** (desktop), **Pixel 7** and **iPhone 14**, **reduced motion**,
and **no JavaScript**.

What they check:

- **Pages:**
  - Every page loads with one `h1`, without a console error, exception or failed request.
  - Nothing is wider than the screen, measured against the device's own width.
  - Every image loads and has alt text.
  - Unknown pages are real 404s.
- **Home:**
  - The headline's rise completes.
  - The video plays muted and looping.
  - The live pill, the marquee and the pace diagram move.
  - Sections reveal on scroll.
  - The tour advances, follows clicks and pauses on hover.
  - The FAQ opens and closes.
  - The install commands copy to the clipboard.
  - Nav links reach their sections.
  - On phones, the menu works.
- **SEO and GEO:**
  - Each page has its own title (≤70 characters), description (≤200) and canonical URL.
  - Each page has a share card (1200×630 PNG).
  - The JSON-LD parses, with the right types; the FAQ data matches the page.
  - `robots.txt`, `sitemap.xml` (every URL answers 200), the manifest and the `llms` files are right.
  - Security headers are present.
  - None of the words the project rules out appear.
- **Links:** every internal link and anchor resolves, and external links go only to the project's
  GitHub repository, the privacy policies the privacy page names, and VirusTotal, with `rel="noopener"`.
- **Accessibility:**
  - No serious or critical axe findings (WCAG 2.1 AA) on any page, desktop and phone.
  - The skip link works from the keyboard.
- **Reduced motion and no JavaScript:**
  - Everything is visible at once.
  - Nothing moves; no animation runs at all.
  - Without JavaScript, the FAQ still works.

If `npx playwright install` fails with `SELF_SIGNED_CERT_IN_CHAIN` (a network that inspects TLS),
the Chrome and Edge projects still run on the installed browsers.

## SEO and GEO (AI answers)

- **Search:** per-page title, description and canonical URL; Open Graph and Twitter cards with a
  generated 1200×630 image; `robots.txt`, `sitemap.xml` and a web manifest; favicon, SVG icon and
  Apple touch icon.
- **Structured data:**
  - Every page: `Organization` and `WebSite`.
  - Home: `SoftwareApplication` (free, Windows 10/11), `SoftwareSourceCode`, `HowTo` and `FAQPage`.
  - Guides: `Article`, `BreadcrumbList` and `HowTo`.
- **AI answer engines (GEO):**
  - Every guide opens with a short, quotable answer.
  - The FAQ is plain text, not hidden behind scripts.
  - `/llms.txt` and `/llms-full.txt` follow llmstxt.org.
  - `robots.txt` welcomes AI crawlers.
- **Headers:** `nosniff`, `DENY` framing, a strict referrer policy, a permissions policy and HSTS.
  `X-Powered-By` is off.

## Wording rules

Same as the app's (see `CLAUDE.md` in the app's repository):
- Say "never sees your password", not "no password".
- Say "lower the risk", never "safe", "no ban" or "undetectable".
- Use only made-up usernames.
- Keep the "not affiliated with Instagram or Meta" line in the footer.
