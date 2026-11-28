import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/ui";
import { GUIDES, SITE, shareMeta } from "@/lib/site";

export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: PageProps<"/guides/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const g = GUIDES.find((x) => x.slug === slug);
  if (!g) return {};
  return { title: g.short, description: g.description, ...shareMeta(`/guides/${g.slug}`, g.title, g.description, "article") };
}

export default async function GuidePage({ params }: PageProps<"/guides/[slug]">) {
  const { slug } = await params;
  const g = GUIDES.find((x) => x.slug === slug);
  if (!g) notFound();
  const url = `${SITE.url}/guides/${g.slug}`;
  const steps = g.sections.flatMap((s) => s.steps ?? []);
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${url}#article`,
        headline: g.title,
        description: g.description,
        url,
        mainEntityOfPage: url,
        inLanguage: "en",
        datePublished: SITE.updated,
        dateModified: SITE.updated,
        author: { "@id": `${SITE.url}/#organization` },
        publisher: { "@id": `${SITE.url}/#organization` },
        about: { "@id": `${SITE.url}/#app` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE.url}/` },
          { "@type": "ListItem", position: 2, name: "Guides", item: `${SITE.url}/guides` },
          { "@type": "ListItem", position: 3, name: g.title, item: url },
        ],
      },
      ...(steps.length
        ? [{
            "@type": "HowTo",
            name: g.title,
            description: g.answer,
            step: steps.map((text, i) => ({ "@type": "HowToStep", position: i + 1, text })),
          }]
        : []),
    ],
  };
  const others = GUIDES.filter((x) => x.slug !== g.slug);

  return (
    <article className="container-page pt-36 md:pt-44">
      <JsonLd data={jsonLd} />
      <div className="mx-auto max-w-[720px]">
        <nav aria-label="Breadcrumb" className="text-[13px] text-faint">
          <Link href="/guides" className="inline-flex items-center gap-1.5 hover:text-ink">
            <ArrowLeft className="size-3.5" /> Guides
          </Link>
        </nav>
        <h1 className="h-display mt-6 text-4xl md:text-5xl">{g.title}</h1>
        <p className="mt-4 font-mono text-[12px] text-faint">
          Updated <time dateTime={SITE.updated}>{SITE.updated}</time> · SlowUnfollow
        </p>

        {/* The short answer first: what search snippets and AI answers quote. */}
        <section aria-label="Short answer" className="card mt-10 p-7">
          <p className="eyebrow text-accent-bright">Short answer</p>
          <p className="mt-3 text-[17px] leading-relaxed text-ink [overflow-wrap:anywhere]">{g.answer}</p>
        </section>

        <div className="prose-guide mt-4">
          {g.sections.map((s) => (
            <section key={s.heading}>
              <h2>{s.heading}</h2>
              {s.paragraphs?.map((p) => <p key={p}>{p}</p>)}
              {s.steps && (
                <ol className="mt-4 space-y-3">
                  {s.steps.map((step, i) => (
                    <li key={step} className="flex gap-4">
                      <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full bg-accent-soft font-mono text-[12px] text-accent-bright">
                        {i + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              )}
            </section>
          ))}
        </div>

        <aside className="card mt-14 flex flex-col gap-5 p-7 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-display text-lg font-semibold text-ink">SlowUnfollow does this for you</p>
            <p className="mt-1 text-[14.5px] text-muted">Free and open source, for Windows. Never sees your password.</p>
          </div>
          <Link href="/#get" className="btn btn-primary shrink-0">
            Get it free <ArrowRight className="size-4" />
          </Link>
        </aside>

        <nav aria-label="More guides" className="mt-14">
          <p className="eyebrow">More guides</p>
          <ul className="mt-4 space-y-2">
            {others.map((o) => (
              <li key={o.slug}>
                <Link href={`/guides/${o.slug}`} className="text-[15px] text-accent-bright hover:text-ink">{o.title}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </article>
  );
}
