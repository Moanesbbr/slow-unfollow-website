import type { Metadata } from "next";
import Link from "next/link";
import { CopyCommand } from "@/components/copy-command";
import { getProject } from "@/lib/github";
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

export default async function CodeSigning() {
  const p = await getProject();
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
          <strong className="text-ink">Run anyway</strong>. Signing is planned; this page will say when it happens. Until
          then, the three checks below let you see for yourself that the file is the one built from the public code.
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
          fingerprint{p.sha256 && p.version ? <> (v{p.version}&apos;s is <code className="break-all">{p.sha256}</code>)</> : null}.
          To see your download&apos;s, open PowerShell in your Downloads folder and run:
        </p>
        <div className="not-prose my-5">
          <CopyCommand lines={[`Get-FileHash .\\${SITE.installer} -Algorithm SHA256`]} />
        </div>
        <p>
          The two must match exactly. The app&apos;s own updater does this check by itself: it refuses an installer
          whose SHA-256 doesn&apos;t match the one GitHub lists.
        </p>

        <h2>Check that GitHub built it</h2>
        <p>
          Each release gets a build attestation: a record, signed by GitHub, that says which workflow built the file,
          from which commit of the public code. The{" "}
          <a href={`${SITE.github}/attestations`} className={a} rel="noopener">attestations page</a> lists them. With
          GitHub&apos;s command-line tool (<code>gh</code>) installed, check your file:
        </p>
        <div className="not-prose my-5">
          <CopyCommand lines={[`gh attestation verify .\\${SITE.installer} --repo ${SITE.repo}`]} />
        </div>
        <p>It answers with the workflow and commit that built your file, or fails if the file isn&apos;t one of them.</p>

        <h2>Check it with antivirus engines</h2>
        <p>
          VirusTotal checks a file with about 70 antivirus engines at once.{" "}
          {p.virustotal ? (
            <>v{p.version} was sent there when it was built: <a href={p.virustotal} className={a} rel="noopener">see its scan</a>.</>
          ) : (
            <>Drop the installer on <a href="https://www.virustotal.com/" className={a} rel="noopener">virustotal.com</a> to see what they say.</>
          )}{" "}
          Unsigned new files sometimes get one or two “generic” or “suspicious” flags from engines that distrust anything
          unknown; the report names each engine, so you can judge for yourself.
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
