import type { Metadata } from "next";
import Link from "next/link";
import { SITE, shareMeta } from "@/lib/site";

const description =
  "Privacy policy of SlowUnfollow and this website: no cookies, no analytics, no accounts. The app keeps your data on your PC; every connection it makes is listed here.";

export const metadata: Metadata = { title: "Privacy policy", description, ...shareMeta("/privacy", "Privacy policy", description) };

const a = "text-accent-bright underline decoration-accent/40 underline-offset-4 hover:text-ink";

const CONNECTIONS = [
  {
    who: "Instagram (Meta)",
    when: "When you sign in, and while the cleanup runs: the app's own Chrome window opens instagram.com and acts on your account, as you asked it to.",
    what: "What any browser sends to Instagram while you use it, from your own sign-in.",
    policy: { href: "https://privacycenter.instagram.com/policy", label: "Instagram's privacy policy" },
  },
  {
    who: "GitHub",
    when: "Once a day, to ask whether a new version is out (Settings → Check for updates turns it off), and when you install an update. Help → Send feedback and Report a problem open GitHub in your browser; you post there yourself.",
    what: "One request with nothing about you in it. GitHub sees your IP address, as for any web page.",
    policy: { href: "https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement", label: "GitHub's privacy statement" },
  },
  {
    who: "Google",
    when: "When the cleanup starts Chrome and needs a matching ChromeDriver (the part that lets the app drive Chrome), it is looked up and downloaded from Google's Chrome for Testing site. Chrome itself also talks to Google as it always does (updates, Safe Browsing).",
    what: "Your Chrome version and Windows version.",
    policy: { href: "https://policies.google.com/privacy", label: "Google's privacy policy" },
  },
  {
    who: "Discord (only if you set it up)",
    when: "If you paste a Discord webhook in Settings → Notifications, the app sends its notifications there.",
    what: "The notification texts: pauses, daily summaries with counts, and a few that name an account (yours, or one that came back after it was handled).",
    policy: { href: "https://discord.com/privacy", label: "Discord's privacy policy" },
  },
];

export default function Privacy() {
  return (
    <div className="container-page pt-36 md:pt-44">
      <div className="prose-guide mx-auto max-w-[720px]">
        <p className="eyebrow">Privacy policy</p>
        <h1 className="h-display mt-4 text-5xl">Nothing to collect.</h1>
        <p className="mt-6">Updated {SITE.updated}. Applies to the SlowUnfollow app and to this website.</p>

        <h2>In short</h2>
        <ul className="list-disc space-y-2 pl-6">
          <li>No accounts, no servers, no analytics, no telemetry. The project collects nothing about you.</li>
          <li>Your Instagram data, settings and sign-in stay on your PC, and you can delete all of it.</li>
          <li>The app never sees your Instagram password.</li>
          <li>Every connection the app makes is listed below.</li>
        </ul>

        <h2>Who is responsible</h2>
        <p>
          SlowUnfollow is a free, open-source project (MIT), maintained on{" "}
          <a href={SITE.github} className={a} rel="noopener">GitHub</a>. It is independent and not affiliated with Instagram
          or Meta. Questions about privacy: open an issue on GitHub, or for anything private, use GitHub&apos;s{" "}
          <a href={`${SITE.github}/security/advisories/new`} className={a} rel="noopener">private report</a>.
        </p>

        <h2>The app: what stays on your PC</h2>
        <p>
          Everything the app keeps is in <code>%APPDATA%\SlowUnfollow</code> on your PC: the lists read from your
          Instagram download (reduced to a few hundred KB), your settings and keep list, what was done and when, logs, and
          the app&apos;s own Chrome profile with your Instagram sign-in. With the full download it also keeps a summary
          (counts, dates, where each chat is in the zip), never message text: Messages reads a chat from the zip while you
          look at it. Nothing of this is sent to the project or anyone else.
        </p>
        <p>
          You sign in on Instagram&apos;s own login page, in that Chrome window; the app never sees or stores your password.
          It acts on Instagram with that sign-in, which is how it works, and sends the sign-in nowhere else.
        </p>
        <p>
          To delete it: Settings → “Delete everything for this account” removes all of it, including the sign-in.
          Uninstalling asks whether to delete it too.
        </p>

        <h2>The app: every connection it makes</h2>
        {CONNECTIONS.map((c) => (
          <div key={c.who} className="mt-6">
            <p><strong className="text-ink">{c.who}.</strong> {c.when}</p>
            <p className="mt-1">
              Sent: {c.what} See <a href={c.policy.href} className={a} rel="noopener">{c.policy.label}</a>.
            </p>
          </div>
        ))}
        <p className="mt-6">
          Nothing else. In particular, no usage statistics: the tool the app uses to start Chrome (Selenium Manager) would
          report anonymous usage statistics (browser, Windows and Selenium version) to plausible.io, and the app turns that
          off. Version 0.1.0 didn&apos;t yet; it&apos;s off from version 0.1.1.
        </p>
        <p>
          Bug reports: “Copy log” and Help → Report a problem copy the end of the logs to your clipboard with every username
          replaced by <code>@user</code>, only when you ask. You decide whether to paste it anywhere.
        </p>

        <h2>The installer</h2>
        <p>
          It installs for your Windows user only, without administrator rights, and changes nothing outside the app&apos;s
          folder, its Start menu entry, an optional desktop shortcut and, if you leave it ticked, a “Start with Windows”
          shortcut. The uninstaller removes all of it. Installers are built from the public source code by GitHub Actions;
          see <Link href="/code-signing" className={a}>how to verify the installer</Link>.
        </p>

        <h2>This website</h2>
        <p>
          It sets no cookies, runs no analytics or trackers, and has no forms or accounts. Like any website, its host{" "}
          (<a href="https://vercel.com/legal/privacy-policy" className={a} rel="noopener">Vercel</a>) processes your IP
          address to deliver the pages and may keep it in short-lived server logs; this site adds nothing on top of that.
          Downloads come from GitHub.
        </p>

        <h2>Changes</h2>
        <p>
          When the app or this site starts doing anything new with data, this page changes first, with a new date at the
          top. Everything here can be checked in the{" "}
          <a href={SITE.github} className={a} rel="noopener">source code</a>.
        </p>
      </div>
    </div>
  );
}
