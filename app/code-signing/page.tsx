import type { Metadata } from "next";
import Link from "next/link";
import { CopyCommand } from "@/components/copy-command";
import { SITE, shareMeta } from "@/lib/site";

const description =
  "How SlowUnfollow's Windows installer is built (from the public source code, by GitHub Actions) and how to check that the file you downloaded is that one.";

export const metadata: Metadata = {
  title: "Verify the installer",
  description,
  ...shareMeta("/code-signing", "Verify the installer", description),
};

const a = "text-accent-bright underline decoration-accent/40 underline-offset-4 hover:text-ink";
const MAINTAINER = "https://github.com/Moanesbbr";

export default function CodeSigning() {
  return (
    <div className="container-page pt-36 md:pt-44">
      <div className="prose-guide mx-auto max-w-[720px]">
        <p className="eyebrow">Verify the installer</p>
        <h1 className="h-display mt-4 text-5xl">Built in the open. Check it yourself.</h1>
        <p className="mt-6">Updated {SITE.updated}.</p>

        <h2>Is the installer signed?</h2>
        <p>
          Not yet. A code-signing certificate costs money every year, and the free ones for open-source projects go to
          projects that are already widely known. Until SlowUnfollow has one, Windows may show “Windows protected your
          PC” the first time: click <strong className="text-ink">More info</strong> →{" "}
          <strong className="text-ink">Run anyway</strong>. Signing is planned; this page will say when it happens.
        </p>

        <h2>How a release is built</h2>
        <ul className="list-disc space-y-2 pl-6">
          <li>
            Only from the public source code in{" "}
            <a href={SITE.github} className={a} rel="noopener">{SITE.github.replace("https://", "")}</a>, by GitHub
            Actions (<a href={`${SITE.github}/blob/main/.github/workflows/release.yml`} className={a} rel="noopener">release workflow</a>),
            when a version tag is pushed. Nothing is built on a personal computer.
          </li>
          <li>The full test suite runs first; a failing test stops the release.</li>
          <li>
            The built app then checks itself (every part it needs is there, and it can start Chrome) before an installer
            is made. A build that fails is never published.
          </li>
          <li>The project contains no proprietary code. Its dependencies are open source and come from PyPI.</li>
        </ul>

        <h2>Check that your file is the published one</h2>
        <p>
          Every file on the <a href={SITE.releases} className={a} rel="noopener">releases page</a> shows its SHA-256
          fingerprint. To see your download&apos;s, open PowerShell in your Downloads folder and run:
        </p>
        <div className="not-prose my-5">
          <CopyCommand lines={[`Get-FileHash .\\${SITE.installer} -Algorithm SHA256`]} />
        </div>
        <p>
          The two must match exactly. The app&apos;s own updater does this check by itself: it refuses an installer
          whose SHA-256 doesn&apos;t match the one GitHub lists.
        </p>

        <h2>Who builds it</h2>
        <p>
          <a href={MAINTAINER} className={a} rel="noopener">Moanesbbr</a> (maintainer) writes and reviews the code and
          publishes each release by hand after checking it. Changes from anyone else (pull requests) are reviewed before
          they are merged. The maintainer&apos;s GitHub account uses two-factor authentication.
        </p>

        <h2>Privacy</h2>
        <p>
          The app sends nothing about you to the project or anyone else. Every connection it makes is listed in the{" "}
          <Link href="/privacy" className={a}>privacy policy</Link>.
        </p>

        <h2>Installing and removing</h2>
        <p>
          The installer works without administrator rights and says what it changes (the app&apos;s folder, Start menu
          entry, and the optional desktop and “Start with Windows” shortcuts). Windows&apos; Installed apps list removes all
          of it; your data is only deleted if you choose so.
        </p>

        <h2>Reporting a problem</h2>
        <p>
          If you think a SlowUnfollow file is not what this page describes, report it privately on{" "}
          <a href={`${SITE.github}/security/advisories/new`} className={a} rel="noopener">GitHub</a>.
        </p>
      </div>
    </div>
  );
}
