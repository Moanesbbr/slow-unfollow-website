import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/ui";
import { GUIDES, SITE, shareMeta } from "@/lib/site";

const description =
  "Short, plain guides: see the follow requests you sent on Instagram, find who doesn't follow you back without giving your password, and download your Instagram data.";

export const metadata: Metadata = { title: "Guides", description, ...shareMeta("/guides", "Guides", description) };

export default function Guides() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "SlowUnfollow guides",
    url: `${SITE.url}/guides`,
    hasPart: GUIDES.map((g) => ({ "@type": "Article", headline: g.title, url: `${SITE.url}/guides/${g.slug}` })),
  };
  return (
    <div className="container-page pt-36 md:pt-44">
      <JsonLd data={jsonLd} />
      <p className="eyebrow">Guides</p>
      <h1 className="h-display mt-4 max-w-3xl text-5xl md:text-6xl">
        Plain answers about your <span className="serif-accent text-accent-bright">Instagram</span> lists.
      </h1>
      <p className="mt-6 max-w-2xl text-[17px] leading-relaxed text-muted">
        Everything here works from Instagram&apos;s own data download, so none of it needs your password.
      </p>
      <ul className="mt-14 grid gap-4 md:grid-cols-3">
        {GUIDES.map((g, i) => (
          <li key={g.slug}>
            <Link href={`/guides/${g.slug}`} className="card group flex h-full flex-col p-7 transition-shadow hover:shadow-[inset_0_0_0_1px_rgb(255_255_255/0.16)]">
              <span className="font-mono text-[12px] text-accent-bright">{String(i + 1).padStart(2, "0")}</span>
              <h2 className="mt-4 font-display text-xl font-semibold tracking-tight text-ink">{g.title}</h2>
              <p className="mt-3 flex-1 text-[15px] leading-relaxed text-muted">{g.description}</p>
              <span className="mt-6 inline-flex items-center gap-1.5 text-[14px] text-accent-bright">
                Read <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
