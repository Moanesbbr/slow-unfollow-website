import Link from "next/link";
import { SITE } from "@/lib/site";
import { StarCount } from "./star";
import { GithubMark, Logo } from "./ui";

const LINKS = [
  { href: "/#how", label: "How it works" },
  { href: "/#features", label: "Features" },
  { href: "/#safety", label: "Safety" },
  { href: "/guides", label: "Guides" },
  { href: "/#faq", label: "FAQ" },
];

/** Floating pill navigation; on phones the links fold into a <details> menu (no JavaScript). */
export function Nav() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 md:pt-4">
      <nav
        aria-label="Main"
        className="mx-auto flex h-14 max-w-[1120px] items-center justify-between rounded-full bg-[#0b0b0d]/70 px-2 pl-4 shadow-[inset_0_0_0_1px_rgb(255_255_255/0.08),0_8px_30px_-12px_rgb(0_0_0/0.8)] backdrop-blur-xl"
      >
        <Link href="/" className="flex items-center gap-2.5 text-[15px] font-semibold text-ink" aria-label="SlowUnfollow home">
          <Logo size={26} />
          <span>
            <span className="font-normal text-muted">slow</span>unfollow
          </span>
        </Link>
        <ul className="hidden items-center gap-1 md:flex">
          {LINKS.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="rounded-full px-3.5 py-2 text-[14px] text-muted transition-colors hover:bg-white/[0.05] hover:text-ink">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-1.5">
          <a href={SITE.github} className="hidden h-10 items-center gap-2 rounded-full px-3.5 text-[14px] text-muted shadow-[inset_0_0_0_1px_rgb(255_255_255/0.1)] transition-colors hover:bg-white/[0.06] hover:text-ink sm:flex"
             aria-label="Star SlowUnfollow on GitHub" rel="noopener">
            <GithubMark className="size-4" />
            <span>Star</span>
            <StarCount />
          </a>
          <Link href="/#get" className="btn btn-primary h-10 px-4 text-[14px]">
            Get it free
          </Link>
          <details className="group relative md:hidden">
            <summary className="grid size-10 cursor-pointer list-none place-items-center rounded-full text-muted hover:text-ink [&::-webkit-details-marker]:hidden"
                     aria-label="Menu">
              <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
                <path d="M2 5h14M2 9h14M2 13h14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </summary>
            <ul className="absolute right-0 top-12 w-56 rounded-2xl bg-[#0b0b0d] p-2 shadow-[inset_0_0_0_1px_rgb(255_255_255/0.1),0_20px_50px_-10px_rgb(0_0_0/0.9)]">
              {[...LINKS, { href: SITE.github, label: "GitHub" }].map((l, i) => (
                <li key={l.href}>
                  <a href={l.href} rel={l.href.startsWith("http") ? "noopener" : undefined}
                     className="flex items-baseline gap-3 rounded-xl px-3 py-2.5 text-[15px] text-body hover:bg-white/[0.05] hover:text-ink">
                    <span className="font-mono text-[11px] text-faint">0{i + 1}</span>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </details>
        </div>
      </nav>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="mt-32 border-t border-line">
      <div className="container-page grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Link href="/" className="flex items-center gap-2.5 font-semibold text-ink">
            <Logo size={24} />
            SlowUnfollow
          </Link>
          <p className="mt-4 max-w-sm text-[14px] leading-relaxed text-muted">
            Free, and anyone can read its code (open source, MIT). Requires {SITE.requirements}. Nothing about you leaves your PC: no accounts, no servers,
            no telemetry.
          </p>
        </div>
        <div>
          <p className="eyebrow">Product</p>
          <ul className="mt-4 space-y-2.5 text-[14px]">
            <li><Link className="text-muted hover:text-ink" href="/#how">How it works</Link></li>
            <li><Link className="text-muted hover:text-ink" href="/#features">Features</Link></li>
            <li><Link className="text-muted hover:text-ink" href="/#safety">How it lowers the risk</Link></li>
            <li><Link className="text-muted hover:text-ink" href="/#trust">Why trust it</Link></li>
            <li><Link className="text-muted hover:text-ink" href="/#faq">FAQ</Link></li>
          </ul>
        </div>
        <div>
          <p className="eyebrow">More</p>
          <ul className="mt-4 space-y-2.5 text-[14px]">
            <li><Link className="text-muted hover:text-ink" href="/guides">Guides</Link></li>
            <li><a className="text-muted hover:text-ink" href={SITE.github} rel="noopener">★ Star it on GitHub</a></li>
            <li><Link className="text-muted hover:text-ink" href="/#help">Help it grow</Link></li>
            <li><a className="text-muted hover:text-ink" href={`${SITE.github}/issues`} rel="noopener">Report a bug</a></li>
            <li><Link className="text-muted hover:text-ink" href="/privacy">Privacy policy</Link></li>
            <li><Link className="text-muted hover:text-ink" href="/code-signing">Verify the installer</Link></li>
          </ul>
        </div>
      </div>
      <div className="container-page">
        <div className="flex flex-col gap-3 border-t border-line py-6 text-[12.5px] text-faint md:flex-row md:items-center md:justify-between">
          <p>© 2026 SlowUnfollow contributors · MIT License</p>
          <p className="max-w-2xl md:text-right">
            SlowUnfollow is an independent open-source project, not affiliated with, endorsed by or connected to Instagram
            or Meta. “Instagram” is a trademark of Meta Platforms, Inc.
          </p>
        </div>
      </div>
    </footer>
  );
}
