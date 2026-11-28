import type { Metadata } from "next";
import { SITE, shareMeta } from "@/lib/site";

const description =
  "This website sets no cookies and runs no analytics. The SlowUnfollow app keeps everything on your PC and sends nothing anywhere.";

export const metadata: Metadata = { title: "Privacy", description, ...shareMeta("/privacy", "Privacy", description) };

export default function Privacy() {
  return (
    <div className="container-page pt-36 md:pt-44">
      <div className="prose-guide mx-auto max-w-[720px]">
        <p className="eyebrow">Privacy</p>
        <h1 className="h-display mt-4 text-5xl">Nothing to collect.</h1>
        <p className="mt-6">Updated {SITE.updated}.</p>

        <h2>This website</h2>
        <p>
          It sets no cookies, runs no analytics or trackers, and has no forms or accounts. Like any website, the host
          (Vercel) processes your IP address to deliver the pages and may keep it in short-lived server logs; this site
          adds nothing on top of that.
        </p>

        <h2>The SlowUnfollow app</h2>
        <p>
          The app has no accounts, servers or telemetry. Your Instagram download is read on your PC. Everything it keeps
          (snapshots, settings, your keep list, what was done, logs) stays in <code>%APPDATA%\SlowUnfollow</code>, and
          Settings → “Delete everything for this account” removes all of it, including the sign-in.
        </p>
        <p>
          It never sees your Instagram password: you type it into Instagram&apos;s own login page, in a Chrome window with its
          own profile on your PC. The app acts on Instagram with that sign-in, which is how it works, and sends it nowhere
          else. “Copy log” for bug reports replaces every username with <code>@user</code>, and copies only when you ask.
        </p>

        <h2>Source code</h2>
        <p>
          Everything above can be checked in the source code:{" "}
          <a href={SITE.github} className="text-accent-bright underline decoration-accent/40 underline-offset-4 hover:text-ink" rel="noopener">{SITE.github}</a>.
        </p>
      </div>
    </div>
  );
}
