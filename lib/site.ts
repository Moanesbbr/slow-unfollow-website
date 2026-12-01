/**
 * Everything the site says, in one place: the name, the URL, and the content of every section.
 * Facts come from the project's README and docs; keep the wording honest ("never sees your
 * password", "lower the risk"; never "safe", "no ban" or "undetectable").
 */

function siteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL; // set by Vercel at build time
  const url = explicit || (vercel ? `https://${vercel}` : "http://localhost:3000");
  return url.replace(/\/+$/, "");
}

export const SITE = {
  name: "SlowUnfollow",
  url: siteUrl(),
  title: "SlowUnfollow: see who doesn't follow you back on Instagram",
  /** The slogan, in simple English for visitors whose first language isn't English (the hero, the
   *  share images and the app's README say the same). */
  tagline: "Who doesn't follow you back? Unfollow them slowly.",
  // ≤160 characters: what search results show in full
  description:
    "Free Windows app: see who doesn't follow you back on Instagram and every request you sent, then unfollow slowly. Never sees your password.",
  /** Shown when GitHub can't be asked; the live version comes from the latest release (lib/github.ts). */
  version: "0.3.0",
  updated: "2026-12-01",
  repo: "Moanesbbr/slow-unfollow",
  github: "https://github.com/Moanesbbr/slow-unfollow",
  /** Always the newest installer (the release carries a copy without the version in its name). */
  download: "https://github.com/Moanesbbr/slow-unfollow/releases/latest/download/SlowUnfollow-setup.exe",
  releases: "https://github.com/Moanesbbr/slow-unfollow/releases",
  installer: "SlowUnfollow-setup.exe",
  license: "MIT",
  requirements: "Windows 10 or 11 and Google Chrome",
  keywords: [
    "Instagram unfollow app",
    "who doesn't follow me back Instagram",
    "unfollow non followers Instagram",
    "remove followers Instagram",
    "see sent follow requests Instagram",
    "cancel pending follow requests Instagram",
    "Instagram mass unfollow slowly",
    "Instagram cleanup tool Windows",
    "Instagram data download",
    "open source Instagram tool",
  ],
} as const;

/** The hero's checklist under "Who doesn't follow you back?": five ticks, in simple English. */
export const HERO_POINTS = [
  "Find them all, from Instagram's own data download",
  "Unfollow them slowly, in the background, while you work",
  "See every follow request you sent that is still waiting",
  "Free, with no account to create",
  "Never sees your password",
];

/** "Why trust it": said plainly for people who don't know what open source means. */
export const TRUST_DOES = [
  "Reads the data download you request yourself, on Instagram's own page",
  "Works on your PC, in its own Chrome window, signed in by you",
  "Checks each person live on Instagram right before it acts",
  "Asks GitHub once a day whether a new version is out (nothing about you in it)",
];
export const TRUST_NEVER = [
  "See your password: you type it on Instagram's own login page",
  "Send your lists or your data anywhere: no accounts, servers or trackers",
  "Cost anything, show ads or upsell a paid plan",
  "Hide anything: every line of its code is public, so anyone can check",
];

/** Who makes it, so visitors see a real person behind the app. Written in the maker's own voice. */
export const MAKER = {
  name: "Moanesbbr",
  github: "https://github.com/Moanesbbr",
  story: [
    "I wrote a small script to tidy my own Instagram slowly, because fast unfollow tools ask for your password and act in bursts. It ran on my own account for weeks, and every safety rule in SlowUnfollow comes from what that taught me.",
    "Then I turned it into an app anyone can use, and made it free and open: I wanted the tool to exist, not to sell it. Questions and bug reports on GitHub reach me directly.",
  ],
};

/** Installing the app: what the download page and llms-full.txt say. */
export const INSTALL_STEPS = [
  "Download SlowUnfollow-setup.exe (about 50 MB).",
  "Run it. The installer isn't code-signed yet, so Windows may say “Windows protected your PC”: click More info → Run anyway.",
  "Leave “Start SlowUnfollow with Windows” ticked, so the cleanup carries on after a restart. No administrator rights or Python needed.",
  "SlowUnfollow opens, and a 4-step setup walks you through the rest.",
];

/** Running it from the source code instead (developers). */
export const INSTALL = [
  `git clone ${SITE.github}.git`,
  "cd slow-unfollow",
  "pip install -r requirements.txt",
  "pythonw -m slowunfollow app",
];

export type Feature = { icon: string; title: string; text: string; tone: string };

export const FEATURES: Feature[] = [
  {
    icon: "send",
    title: "Requests, both ways",
    text: "Every follow request you sent that is still waiting, some for years. Instagram's app doesn't show this list. Cancel exactly what you filter, slowly.",
    tone: "sky",
  },
  {
    icon: "users",
    title: "Everyone in one list",
    text: "Who goes and why, who stays and why, what's done, and who stopped following you since your last download.",
    tone: "violet",
  },
  {
    icon: "star",
    title: "Keep anyone",
    text: "One star keeps a person for good, even mid-cleanup. Mutuals and Close Friends are kept automatically.",
    tone: "amber",
  },
  {
    icon: "message",
    title: "Keep who you talk to",
    text: "With your full download, keep people you liked, commented on or messaged in the last N months.",
    tone: "pink",
  },
  {
    icon: "calendar",
    title: "Year by year",
    text: "Followers, likes, comments and messages per year, who you message most, and who you lost touch with.",
    tone: "lime",
  },
  {
    icon: "image",
    title: "Messages & Memories",
    text: "Every chat and your own stories and posts, read straight from the zip while you look. Never copied.",
    tone: "violet",
  },
  {
    icon: "shield",
    title: "Security check-up",
    text: "Two-factor, password age, new devices, connected apps and what Instagram tracks, each with a link to fix it.",
    tone: "green",
  },
  {
    icon: "moon",
    title: "Dark & light",
    text: "A calm dashboard in both themes, with a sidebar that folds to icons. It lives in the tray.",
    tone: "sky",
  },
];

export const STEPS = [
  {
    n: "01",
    title: "Your data",
    text: "Download “Followers and following” from Instagram (JSON, all time). It usually arrives in minutes. The app finds the zip in your Downloads folder.",
    image: "/screenshots/dark-setup-2-data.png",
  },
  {
    n: "02",
    title: "Your goal",
    text: "Keep only mutuals, unfollow people who don't follow back, or remove followers you don't follow, each with how many people it means.",
    image: "/screenshots/dark-setup-3-goal.png",
  },
  {
    n: "03",
    title: "Who stays",
    text: "Everyone the cleanup would touch, in one list. Star anyone you want to keep. Mutuals and Close Friends stay automatically.",
    image: "/screenshots/dark-setup-4-keep.png",
  },
  {
    n: "04",
    title: "Sign in",
    text: "A Chrome window opens on Instagram's own login page. You sign in there; the app never sees your password.",
    image: "/screenshots/dark-setup-5-signin.png",
  },
];

export const SAFETY = [
  {
    title: "Two checks must agree",
    text: "The download says the account qualifies, and a live check right before the action agrees. A follower is only removed if their row shows “Follow” next to “Remove”.",
  },
  {
    title: "It checks who is signed in",
    text: "Every time its browser starts, before any action: the right account, and Instagram shown in English. Otherwise it clicks nothing and tells you.",
  },
  {
    title: "Limits per hour and per 24 h",
    text: "150–200 actions a day at most on the normal pace (60–100 on gentle). Irregular gaps, breaks every 8–15 actions, a different rhythm each day.",
  },
  {
    title: "It stops on any sign of trouble",
    text: "An “action blocked” message, or two clicks with no visible effect: a 48 h pause, then half speed for 3 days. Login pages and security checks are left to you.",
  },
  {
    title: "Self-tests",
    text: "Every 10 actions a known mutual must be found in both of your lists, and the last removed account must still be gone. If Instagram quietly undoes actions, it pauses.",
  },
  {
    title: "Your keep list wins",
    text: "Every star is re-read before every single action. Removals ask you to type how many first, because Instagram has no undo for them.",
  },
];

export const FOOTPRINT = [
  { what: "App in the tray", ram: "10 MB", cpu: "0.00 %", note: "always" },
  { what: "Cleanup engine", ram: "33 MB", cpu: "0.00 % between actions", note: "~26 MB written a day" },
  { what: "Its Chrome window (hidden)", ram: "~600 MB", cpu: "~1 % of one core", note: "~4.5 h a day, in short sittings" },
];

export const FAQ = [
  {
    q: "What is SlowUnfollow?",
    a: "A free, open-source (MIT) Windows app for Instagram. It reads Instagram's official data download to show who doesn't follow you back and every follow request you sent that is still waiting, then unfollows, removes followers or cancels requests at a slow, human pace, from your own PC.",
  },
  {
    q: "Is it free?",
    a: "Yes. It is open source under the MIT license, with no pricing, no accounts, no servers and no telemetry. Everything runs and stays on your PC.",
  },
  {
    q: "What does “open source” mean, and why should I trust it?",
    a: "It means the app's complete code is public: anyone can read it, check what it does and build it themselves. Nothing can be hidden in it, like a tracker or something that grabs your password, without people being able to see it. Every installer is also built by GitHub from that public code, never on someone's own computer, and you can check that the file you downloaded is that one (see Verify the installer).",
  },
  {
    q: "How do I install and update it?",
    a: "Download SlowUnfollow-setup.exe and run it: no Python or administrator rights needed. Once a day the app asks GitHub whether a new version is out (nothing about you is sent) and offers to install it with one click; the cleanup pauses for the update and carries on after it. You can turn the check off in Settings.",
  },
  {
    q: "Why does Windows say “Windows protected your PC”?",
    a: "The installer isn't code-signed yet, so Windows doesn't know it. Click More info → Run anyway. Every installer is built from the public source code by GitHub Actions, and you can check yours (Verify the installer). Free signing for open-source projects goes to projects people already know: GitHub stars help it qualify.",
  },
  {
    q: "Does it see my Instagram password?",
    a: "No. You type it into Instagram's own login page, in a Chrome window the app uses only for this. Instagram's sign-in cookie then stays in that window's profile folder on your PC. The app can act with that sign-in, which is how it works; it never sends it anywhere.",
  },
  {
    q: "Will my account get banned?",
    a: "Nobody can promise it won't: Instagram's terms don't allow automated actions and Instagram publishes no limits. SlowUnfollow is built to lower the risk: at most 150–200 actions a day with breaks and quiet hours, a live check before every click, and a 48-hour pause at the first sign of a block. You use it on your own account, at your own risk.",
  },
  {
    q: "How do I see the follow requests I sent on Instagram?",
    a: "Instagram's app doesn't show a list of the follow requests you've sent. They only appear in your data download (pending_follow_requests). SlowUnfollow reads that file and shows every request that's still waiting and since when, and can cancel them slowly, one by one.",
  },
  {
    q: "Why do I need to download my data from Instagram?",
    a: "It is the only complete, official list of who follows you and who you follow, with dates. Reading it is fast and costs no Instagram traffic, so the cleanup only spends actions on real work. Ask only for “Followers and following”: it usually arrives within minutes.",
  },
  {
    q: "How long does a cleanup take?",
    a: "Weeks, not minutes: about 4,000 actions take 3–4 weeks at the normal pace, and it only works while your PC is on. That slowness is the point.",
  },
  {
    q: "Does Instagram have to be in English?",
    a: "Yes, for the cleanup: its checks read Instagram's English buttons. If your Instagram is in another language, it stops and asks you to switch (Settings → Language on instagram.com). Your lists, sent requests and keep list work in any language.",
  },
  {
    q: "Can I stop it, or watch it closely?",
    a: "Yes. Pause on Home (or in the tray) holds it; Quit in the tray menu stops everything until you press Start again. To go slower, pick the Gentle pace in Settings (60–100 actions a day); Home and the activity log show every lookup and action with its time."
  },
  {
    q: "Does it work on Mac or Linux?",
    a: "The app is for Windows 10 and 11 only. From the source code, the insights and the command line run anywhere Python runs; the cleanup, the tray and starting with your PC are Windows only.",
  },
  {
    q: "Can I undo an unfollow?",
    a: "Not yet in the app (it's on the roadmap). Every account handled is listed in done.txt in your data folder, so you can follow people again by hand. Removed followers and cancelled requests can't be undone by anyone.",
  },
];

export type Guide = {
  slug: string;
  title: string;
  /** For search results and the browser tab: they show about 60 characters. */
  short: string;
  description: string;
  answer: string;
  sections: { heading: string; paragraphs?: string[]; steps?: string[] }[];
};

export const GUIDES: Guide[] = [
  {
    slug: "see-follow-requests-you-sent-on-instagram",
    title: "How to see the follow requests you sent on Instagram",
    short: "See the follow requests you sent on Instagram",
    description:
      "Instagram's app doesn't list the follow requests you sent. Here is where they are, and how to see and cancel the ones still waiting.",
    answer:
      "Instagram's app doesn't show the follow requests you've sent. They are in your Instagram data download, in the file pending_follow_requests inside connections/followers_and_following. Export “Followers and following” (JSON, all time) from Accounts Center → Your information and permissions → Export your information, then open that file, or open the zip with SlowUnfollow to see every waiting request with its date.",
    sections: [
      {
        heading: "Where the list is",
        paragraphs: [
          "Every request you sent to a private account that hasn't answered stays pending, sometimes for years. Instagram keeps the list but its app has no screen for it. The only place it appears is your data download, in connections/followers_and_following/pending_follow_requests.json.",
        ],
      },
      {
        heading: "Get it in a few minutes",
        steps: [
          "Open Instagram's Export your information page (Accounts Center → Your information and permissions → Export your information).",
          "Press Create export → your Instagram account → Export to device.",
          "Customize information: keep only Followers and following.",
          "Set Date range to All time and Format to JSON (Instagram picks Last year and HTML), then Start export.",
          "Usually within minutes it's under Available downloads on the same page, and Instagram emails you. Press Download.",
        ],
      },
      {
        heading: "See and cancel them",
        paragraphs: [
          "SlowUnfollow finds the zip in your Downloads folder and lists every request still waiting, oldest first, with how long it has waited. Filter by age, year, bot-like names or words, then cancel exactly what you see. It cancels them slowly, one by one, and skips anyone you star.",
        ],
      },
    ],
  },
  {
    slug: "see-who-doesnt-follow-you-back-on-instagram",
    title: "How to see who doesn't follow you back on Instagram, without giving your password",
    short: "See who doesn't follow you back on Instagram",
    description:
      "Use Instagram's own data download to find who doesn't follow you back and which followers you don't follow, without handing your password to any app.",
    answer:
      "Download “Followers and following” from Instagram (JSON, all time) and compare the two lists: accounts in following but not in followers don't follow you back. SlowUnfollow does this from the zip on your PC in about a second, shows everyone with why they're listed, and never sees your password.",
    sections: [
      {
        heading: "Why the data download",
        paragraphs: [
          "Instagram's official download is the complete list of who follows you and who you follow, with dates. Reading it costs no Instagram traffic, and no app ever sees your password: you request it yourself on Instagram's own page.",
        ],
      },
      {
        heading: "Compare the lists",
        steps: [
          "Request “Followers and following” from Instagram's Export your information page: Date range All time, Format JSON.",
          "Open SlowUnfollow: it finds the zip in your Downloads folder.",
          "Read the numbers: mutuals, people who don't follow you back, and followers you don't follow back.",
          "Star anyone you want to keep. Mutuals and Close Friends stay automatically.",
        ],
      },
      {
        heading: "Clean up slowly, if you want to",
        paragraphs: [
          "If you start a cleanup, it works at 150–200 actions a day at most, with breaks and quiet hours, checking every account live right before acting. Pick the Gentle pace if you want it even slower.",
        ],
      },
    ],
  },
  {
    slug: "download-your-instagram-data",
    title: "How to download your Instagram followers and following list (JSON)",
    short: "Download your Instagram followers list (JSON)",
    description:
      "Step by step: request only the followers and following part of your Instagram data, in JSON, so it arrives in minutes instead of days.",
    answer:
      "In Instagram go to Accounts Center → Your information and permissions → Export your information → Create export → your account → Export to device. Under Customize information keep only Followers and following, set Date range to All time and Format to JSON, and press Start export. It usually arrives within minutes as a zip named like instagram-yourname-YYYY-MM-DD.zip.",
    sections: [
      {
        heading: "The steps",
        steps: [
          "Open Export your information: accountscenter.instagram.com/info_and_permissions/dyi/ (or in the app: Settings → Accounts Center → Your information and permissions).",
          "Press Create export → your Instagram account → Export to device.",
          "Customize information: keep only Followers and following.",
          "Date range: All time. Format: JSON.",
          "Press Start export. Instagram emails you when it's ready.",
          "Back on the same page, under Available downloads, press Download. The zip lands in your Downloads folder.",
        ],
      },
      {
        heading: "Two defaults to change",
        paragraphs: [
          "Instagram picks HTML and Last year. HTML is made for reading in a browser, and SlowUnfollow can't read it. With Last year, everyone who followed you before that is missing from the list, so they would look like people who don't follow you back. SlowUnfollow refuses both and says why, but it saves you a second request to get them right the first time.",
        ],
      },
      {
        heading: "The full download, once a year",
        paragraphs: [
          "“All available information” is gigabytes and can take days. It unlocks Year by year, Messages, Memories and the security check-up in SlowUnfollow, but the follower lists alone are all a cleanup needs. Weekly lists are fine: you request them yourself on Instagram's own page.",
        ],
      },
    ],
  },
];

/** Open Graph and Twitter fields for a sub-page. A page's own `openGraph` replaces the root's
 *  entirely, so the share image has to be named again here. */
export function shareMeta(path: string, title: string, description: string, type: "website" | "article" = "website") {
  const image = { url: "/opengraph-image", width: 1200, height: 630, alt: `${title} · SlowUnfollow` };
  return {
    alternates: { canonical: path },
    openGraph: { type, url: path, siteName: SITE.name, locale: "en_US", title, description, images: [image] },
    twitter: { card: "summary_large_image" as const, title, description, images: [image.url] },
  };
}
