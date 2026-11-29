import type { Metadata } from "next";
import Link from "next/link";
import { SITE, shareMeta } from "@/lib/site";

const description =
  "How SlowUnfollow's Windows installers are built and signed: from the public source code by GitHub Actions, with free code signing by SignPath.";

export const metadata: Metadata = {
  title: "Code signing policy",
  description,
  ...shareMeta("/code-signing", "Code signing policy", description),
};

const a = "text-accent-bright underline decoration-accent/40 underline-offset-4 hover:text-ink";
const MAINTAINER = "https://github.com/Moanesbbr";

export default function CodeSigning() {
  return (
    <div className="container-page pt-36 md:pt-44">
      <div className="prose-guide mx-auto max-w-[720px]">
        <p className="eyebrow">Code signing policy</p>
        <h1 className="h-display mt-4 text-5xl">Built in the open, signed by a third party.</h1>
        <p className="mt-6">Updated {SITE.updated}.</p>

        <p className="mt-6">
          Free code signing provided by{" "}
          <a href="https://about.signpath.io" className={a} rel="noopener">SignPath.io</a>, certificate by{" "}
          <a href="https://signpath.org" className={a} rel="noopener">SignPath Foundation</a>.
        </p>
        <p>
          Status: applied for on 2026-11-29. Until the application is approved, installers are not signed and Windows may
          show “Windows protected your PC” (click More info → Run anyway). Once approved, every release is signed.
        </p>

        <h2>What is signed</h2>
        <p>
          The Windows installer <code>SlowUnfollow-&lt;version&gt;-setup.exe</code> (also published as{" "}
          <code>{SITE.installer}</code>) and the app it installs, <code>SlowUnfollow.exe</code>. Nothing else is signed
          with this certificate.
        </p>

        <h2>How a release is built</h2>
        <ul className="list-disc space-y-2 pl-6">
          <li>
            Only from the public source code in{" "}
            <a href={SITE.github} className={a} rel="noopener">{SITE.github.replace("https://", "")}</a>, by GitHub
            Actions (<a href={`${SITE.github}/blob/main/.github/workflows/release.yml`} className={a} rel="noopener">release workflow</a>),
            when a version tag is pushed. Nothing is built or signed on a personal computer.
          </li>
          <li>The build runs the full test suite first; a failing test stops the release.</li>
          <li>Every signing request is approved by hand by an approver (below) before anything is signed.</li>
          <li>The project contains no proprietary code. Its dependencies are open source and come from PyPI.</li>
        </ul>

        <h2>Team roles</h2>
        <ul className="list-disc space-y-2 pl-6">
          <li>
            <strong className="text-ink">Committers and reviewers:</strong>{" "}
            <a href={MAINTAINER} className={a} rel="noopener">Moanesbbr</a> (maintainer). Changes from anyone else
            (pull requests) are reviewed by a committer before they are merged.
          </li>
          <li>
            <strong className="text-ink">Approvers:</strong>{" "}
            <a href={MAINTAINER} className={a} rel="noopener">Moanesbbr</a> (maintainer). Approves each signing request.
          </li>
        </ul>
        <p>Everyone with one of these roles uses multi-factor authentication on GitHub and on SignPath.</p>

        <h2>Privacy</h2>
        <p>
          The app sends nothing about you to the project or anyone else. It talks to Instagram because that is its job
          (in its own Chrome window, with your own sign-in), checks GitHub once a day for a new version (you can turn this
          off), and fetches the ChromeDriver it needs from Google. Every connection, and the privacy policies of those
          services, are listed in the <Link href="/privacy" className={a}>privacy policy</Link>.
        </p>

        <h2>Installing and removing</h2>
        <p>
          The installer works without administrator rights and says what it changes (the app&apos;s folder, Start menu
          entry, and the optional desktop and “Start with Windows” shortcuts). Windows&apos; Installed apps list removes all
          of it; your data is only deleted if you choose so.
        </p>

        <h2>Reporting a problem</h2>
        <p>
          If you think a signed SlowUnfollow file is not what this page describes, report it privately on{" "}
          <a href={`${SITE.github}/security/advisories/new`} className={a} rel="noopener">GitHub</a>, and to SignPath at
          support@signpath.io.
        </p>
      </div>
    </div>
  );
}
