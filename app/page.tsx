import {
  ArrowRight,
  CalendarDays,
  Check,
  ChevronDown,
  CodeXml,
  Download,
  EyeOff,
  Hammer,
  Hash,
  Image as ImageIcon,
  Lightbulb,
  Lock,
  MessageCircle,
  Moon,
  ScanSearch,
  Send,
  Share2,
  ShieldCheck,
  Star,
  UserRound,
  Users,
  X,
  type LucideIcon,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { CopyCommand } from "@/components/copy-command";
import { CopyLink } from "@/components/copy-link";
import { LiveActivity, Reveal, Tour, type TourStop } from "@/components/motion";
import { PaceDiagram } from "@/components/pace-diagram";
import { StarButton } from "@/components/star";
import { GithubMark, JsonLd, SectionHead, TONE, WindowFrame } from "@/components/ui";
import { getProject, prettyDate } from "@/lib/github";
import {
  FAQ, FEATURES, FOOTPRINT, GUIDES, HERO_POINTS, INSTALL, INSTALL_STEPS, MAKER, SAFETY, SITE, STEPS, TRUST_DOES, TRUST_NEVER,
} from "@/lib/site";

const ICONS: Record<string, LucideIcon> = {
  send: Send,
  users: Users,
  star: Star,
  message: MessageCircle,
  calendar: CalendarDays,
  image: ImageIcon,
  shield: ShieldCheck,
  moon: Moon,
};

const pageJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "SoftwareApplication",
      "@id": `${SITE.url}/#app`,
      name: SITE.name,
      description: SITE.description,
      url: `${SITE.url}/`,
      applicationCategory: "UtilitiesApplication",
      applicationSubCategory: "Social media management",
      operatingSystem: "Windows 10, Windows 11",
      softwareVersion: SITE.version,
      softwareRequirements: SITE.requirements,
      license: "https://opensource.org/licenses/MIT",
      isAccessibleForFree: true,
      downloadUrl: SITE.download,
      installUrl: `${SITE.url}/#get`,
      screenshot: [`${SITE.url}/screenshots/dark-01-home.png`, `${SITE.url}/screenshots/dark-03-requests.png`],
      featureList: FEATURES.map((f) => f.title),
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      publisher: { "@id": `${SITE.url}/#organization` },
    },
    {
      "@type": "SoftwareSourceCode",
      "@id": `${SITE.url}/#source`,
      name: `${SITE.name} source code`,
      codeRepository: SITE.github,
      programmingLanguage: "Python",
      runtimePlatform: "Windows",
      license: "https://opensource.org/licenses/MIT",
      targetProduct: { "@id": `${SITE.url}/#app` },
    },
    {
      "@type": "HowTo",
      "@id": `${SITE.url}/#how`,
      name: "How to clean up your Instagram following list slowly with SlowUnfollow",
      description: "A 4-step setup: your data, your goal, who stays, sign in.",
      step: STEPS.map((s, i) => ({ "@type": "HowToStep", position: i + 1, name: s.title, text: s.text })),
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE.url}/#faq`,
      mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ],
};

export default function Home() {
  return (
    <>
      <JsonLd data={pageJsonLd} />
      <Hero />
      <Marquee />
      <Facts />
      <Why />
      <How />
      <Requests />
      <Features />
      <Safety />
      <Footprint />
      <Trust />
      <Get />
      <Grow />
      <Faq />
      <Closing />
    </>
  );
}

/* ---------------------------------------------------------------- hero */

async function Hero() {
  const version = (await getProject()).version ?? SITE.version;
  return (
    <section className="relative isolate overflow-hidden pb-10 pt-36 md:pt-44">
      <div className="grid-fade absolute inset-0 -z-10" aria-hidden="true" />
      <div className="glow -z-10 left-1/2 top-24 h-[420px] w-[760px] -translate-x-1/2 bg-[radial-gradient(closest-side,#6d5dfc,transparent)]" aria-hidden="true" />
      <div className="container-page grid items-center gap-x-14 gap-y-14 lg:grid-cols-[minmax(0,1fr)_320px]">
      <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
        <p className="pill animate-rise">
          <span className="size-1.5 rounded-full bg-green shadow-[0_0_10px_#4ade80]" />
          Free · Anyone can check the code · v{version}
        </p>
        <h1 className="h-display mt-7 max-w-4xl text-[clamp(2.75rem,7vw,5.5rem)] lg:text-[clamp(3.25rem,5.6vw,4.75rem)]">
          <span className="line-mask"><span style={{ "--d": "80ms" } as CSSProperties}>Who doesn&apos;t follow</span></span>
          <span className="line-mask">
            <span style={{ "--d": "190ms" } as CSSProperties}>
              <span className="serif-accent text-accent-bright">you</span> back?
            </span>
          </span>
        </h1>
        <ul className="mt-8 grid w-fit max-w-full animate-rise gap-3 text-left [animation-delay:160ms]" aria-label="What it does">
          {HERO_POINTS.map((t, i) => {
            const last = i === HERO_POINTS.length - 1;
            return (
              <li key={t} className={`flex items-start gap-3 text-[clamp(1rem,1.5vw,1.15rem)] leading-snug ${last ? "font-medium text-ink" : "text-body"}`}>
                <span className={`mt-px grid size-6 shrink-0 place-items-center rounded-full ${last ? "bg-accent/20 text-accent-bright" : "bg-green/15 text-green"}`}>
                  {last ? <Lock className="size-3.5" /> : <Check className="size-3.5" strokeWidth={3} />}
                </span>
                {t}
              </li>
            );
          })}
        </ul>
        <div className="mt-9 flex animate-rise flex-wrap items-center justify-center gap-3 [animation-delay:240ms] lg:justify-start">
          <Link href="#get" className="btn btn-primary">
            Get it free for Windows <ArrowRight className="size-4" />
          </Link>
          <Link href="#trust" className="btn btn-secondary">
            <ShieldCheck className="size-4" /> Why you can trust it
          </Link>
        </div>
        <p className="mt-5 animate-rise font-mono text-[12px] text-faint [animation-delay:300ms]">
          v{version} · Windows 10 &amp; 11 · free, no account · nothing about you leaves your PC
        </p>
      </div>
      {/* The story, shaped like a phone story (9:16): the tortoise and the hare in one minute. Made in the
          app's repository (video-illustrations/slow-and-steady-v2, fmt=story). */}
      <figure className="mx-auto w-[min(300px,78vw)] animate-rise [animation-delay:300ms] lg:w-full">
        <div className="overflow-hidden rounded-[2rem] bg-[#08080b] shadow-[0_0_0_1px_rgb(255_255_255/0.12),0_40px_90px_-40px_rgb(139_124_246/0.6)]">
          <video className="block aspect-[9/16] h-auto w-full" autoPlay muted loop playsInline preload="metadata"
                 poster="/videos/slow-and-steady-story-poster.jpg"
                 aria-label="A one-minute line drawing with captions: a hare asks for a password, sprints through a row of balloons and runs into a wall that says Action blocked; a tortoise checks each balloon before letting it go, keeps the starred one, and reaches the finish flag on day 24.">
            <source src="/videos/slow-and-steady-story.webm" type="video/webm" />
            <source src="/videos/slow-and-steady-story.mp4" type="video/mp4" />
          </video>
        </div>
        <figcaption className="mt-3 text-center text-[12px] text-faint">The slow way, in one minute. The numbers are examples.</figcaption>
      </figure>
      </div>
      <div className="container-page relative mt-16 animate-rise [animation-delay:360ms] md:mt-20">
        <WindowFrame src="/videos/app-demo-poster.jpg" video={{ mp4: "/videos/app-demo.mp4", webm: "/videos/app-demo.webm" }}
                     alt="SlowUnfollow running: Home shows the cleanup working through the list at a human pace, then the People and Requests pages (made-up data)" />
        <div className="absolute -bottom-8 right-6 hidden md:block lg:right-12">
          <LiveActivity />
        </div>
      </div>
    </section>
  );
}

function Marquee() {
  const items = ["Never sees your password", "150–200 actions a day at most", "A live check before every click",
    "48 h pause at the first sign of a block", "Quit stops everything", "Your keep list wins, always",
    "Every request you sent, even from 2016", "Your data stays on your PC", "Free, and anyone can read the code", "Windows 10 & 11"];
  const row = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center gap-10 pr-10" aria-hidden={hidden || undefined}>
      {items.map((t) => (
        <li key={t} className="flex items-center gap-10 whitespace-nowrap text-[15px] text-muted">
          {t}
          <span className="size-1 rounded-full bg-accent/60" />
        </li>
      ))}
    </ul>
  );
  return (
    <section aria-label="In short" className="marquee mt-20 overflow-hidden border-y border-line py-5 md:mt-24">
      <div className="marquee-track">{row(false)}{row(true)}</div>
    </section>
  );
}

function Facts() {
  const facts = [
    { k: "150–200", v: "actions a day at most, with breaks and quiet hours" },
    { k: "48 h", v: "pause at the first sign of a block, then half speed" },
    { k: "0", v: "passwords seen, and no accounts, servers or trackers" },
    { k: "10 MB", v: "of memory while it waits in the tray" },
  ];
  return (
    <section aria-label="In numbers" className="container-page mt-16 md:mt-20">
      <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl bg-line md:grid-cols-4">
        {facts.map((f, i) => (
          <Reveal key={f.k} delay={i * 90} className="bg-bg p-6 md:p-7">
            <dt className="h-display text-3xl md:text-4xl">{f.k}</dt>
            <dd className="mt-2 text-[14px] leading-snug text-muted">{f.v}</dd>
          </Reveal>
        ))}
      </dl>
    </section>
  );
}

/* ---------------------------------------------------------------- why */

function Why() {
  const items = [
    {
      icon: EyeOff,
      title: "Instagram hides a list",
      text: "Its app doesn't show the follow requests you sent. Some have waited for years. Your data download has every one.",
    },
    {
      icon: ShieldCheck,
      title: "Fast tools get noticed",
      text: "Instagram limits accounts that act in bursts. A slow, irregular pace with breaks lowers the risk. It can't remove it.",
    },
    {
      icon: Lock,
      title: "Your password stays yours",
      text: "You sign in on Instagram's own page. The lists come from the official download, read on your PC in about a second.",
    },
  ];
  return (
    <section className="container-page mt-32 md:mt-40" aria-labelledby="why-title">
      <SectionHead n="01" label="Why slow" title={<span id="why-title">Cleaning up shouldn&apos;t cost you your account.</span>}
                   intro="Most unfollow tools ask for your password and race through thousands of accounts. SlowUnfollow works the other way round." />
      <div className="mt-12 grid gap-4 md:grid-cols-3">
        {items.map(({ icon: Icon, title, text }, i) => (
          <Reveal as="article" key={title} delay={i * 110} className="card card-hover p-7">
            <span className="grid size-11 place-items-center rounded-2xl bg-accent-soft text-accent-bright"><Icon className="size-5" /></span>
            <h3 className="mt-6 font-display text-xl font-semibold tracking-tight text-ink">{title}</h3>
            <p className="mt-2.5 text-[15px] leading-relaxed text-muted">{text}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- how */

function How() {
  return (
    <section id="how" className="container-page mt-32 md:mt-40" aria-labelledby="how-title">
      <SectionHead n="02" label="How it works" title={<span id="how-title">Set up in four steps. Then forget it.</span>}
                   intro="It explains what will happen before anything does. Then it works from the tray, starts with Windows, and carries on after a restart." />
      <ol className="mt-12 grid gap-4 md:grid-cols-2">
        {STEPS.map((s, i) => (
          <Reveal as="li" key={s.n} delay={(i % 2) * 120} className="card card-hover group overflow-hidden">
            <div className="p-7 pb-0">
              <p className="font-mono text-[12px] text-accent-bright">{s.n}</p>
              <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight text-ink">{s.title}</h3>
              <p className="mt-2.5 max-w-md text-[15px] leading-relaxed text-muted">{s.text}</p>
            </div>
            <div className="mt-7 translate-y-2 px-7 transition-transform duration-500 group-hover:translate-y-0">
              <WindowFrame src={s.image} alt={`Setup step ${s.n}, ${s.title}`} className="rounded-b-none"
                           sizes="(min-width: 768px) 480px, 92vw" />
            </div>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}

/* ---------------------------------------------------------------- requests */

function Requests() {
  return (
    <section className="relative isolate mt-32 overflow-x-clip md:mt-40" aria-labelledby="req-title">
      <div className="glow -z-10 right-0 top-40 h-[360px] w-[520px] bg-[radial-gradient(closest-side,#a5c8ff,transparent)] opacity-20" aria-hidden="true" />
      <div className="container-page grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <SectionHead n="03" label="The list Instagram hides" title={<span id="req-title">Every request you sent. <span className="serif-accent text-sky">Still waiting.</span></span>} />
          <p className="mt-5 text-[17px] leading-relaxed text-muted">
            Requests to private accounts that never answered stay pending, some for years. Instagram&apos;s app has no screen
            for them; your data download does. Filter by how long they&apos;ve waited, the year, who follows you, bot-like names
            or words, then cancel exactly what you see.
          </p>
          <ul className="mt-7 space-y-3 text-[15px]">
            {[
              "Oldest first, with how long each has waited",
              "Quick picks: everything older than a year, or three",
              "Received requests too: accept people you follow, decline bot-like names (Beta)",
              "Anyone you star is skipped",
            ].map((t) => (
              <li key={t} className="flex gap-3 text-body">
                <Check className="mt-0.5 size-4 shrink-0 text-sky" /> {t}
              </li>
            ))}
          </ul>
          <Link href="/guides/see-follow-requests-you-sent-on-instagram" className="mt-8 inline-flex items-center gap-1.5 text-[15px] text-accent-bright hover:text-ink">
            How to see the requests you sent <ArrowRight className="size-4" />
          </Link>
        </div>
        <Reveal delay={150}>
          <WindowFrame src="/screenshots/dark-03-requests.png" sizes="(min-width: 1024px) 600px, 92vw"
                       alt="The Requests page: every follow request you sent that is still waiting, oldest first, with filters on the left" />
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- features */

const TOUR: TourStop[] = [
  { key: "home", label: "Home", src: "/screenshots/dark-01-home.png", alt: "Home: what the cleanup is doing, progress, today against the daily limit and recent actions",
    caption: "Home: progress and days left, today against the daily limit, recent actions in plain words." },
  { key: "people", label: "People", src: "/screenshots/dark-02-people.png", alt: "People: goals and filters beside everyone, each with a pill saying what happens",
    caption: "People: who goes and why, who stays and why. Every filter sits beside the list." },
  { key: "requests", label: "Requests", src: "/screenshots/dark-03-requests.png", alt: "Requests: every follow request you sent that is still waiting, oldest first",
    caption: "Requests: every request you sent that is still waiting, and the ones you received." },
  { key: "years", label: "Year by year", src: "/screenshots/dark-04-years.png", alt: "Year by year: followers, likes and messages per year, and who you engage with most",
    caption: "Year by year: your Instagram from your own data, with who you lost touch with." },
  { key: "messages", label: "Messages", src: "/screenshots/dark-05-messages.png", alt: "Messages: every chat from your download, searchable",
    caption: "Messages: every chat, read from the zip while you look. Search one chat or all of them." },
  { key: "memories", label: "Memories", src: "/screenshots/dark-06-memories.png", alt: "Memories: your own stories and posts by year, with On this day",
    caption: "Memories: your stories and posts, On this day, and save them all to a folder." },
  { key: "security", label: "Security", src: "/screenshots/dark-07-security.png", alt: "Security check-up: two-factor, password age, new devices and what Instagram tracks",
    caption: "Security: a check-up from Instagram's own records, each fix one click away." },
];

function Features() {
  return (
    <section id="features" className="container-page mt-32 md:mt-40" aria-labelledby="feat-title">
      <SectionHead n="04" label="Features" title={<span id="feat-title">More than a cleanup.</span>}
                   intro="The quick download (“Followers and following”, minutes to arrive) is all the cleanup needs. Instagram's full download unlocks the rest, read from the zip while you look." />
      <Reveal className="card mt-12 p-5 md:p-8">
        <Tour stops={TOUR} />
      </Reveal>
      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {FEATURES.map((f, i) => {
          const Icon = ICONS[f.icon];
          return (
            <Reveal as="article" key={f.title} delay={(i % 4) * 90} className="card card-hover p-7">
              <span className={`grid size-11 place-items-center rounded-2xl ${TONE[f.tone]}`}><Icon className="size-5" /></span>
              <h3 className="mt-6 font-display text-xl font-semibold tracking-tight text-ink">{f.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">{f.text}</p>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- safety */

function Safety() {
  return (
    <section id="safety" className="container-page mt-32 md:mt-40" aria-labelledby="safety-title">
      <SectionHead n="05" label="Built to lower the risk" title={<span id="safety-title">Careful by design, <span className="serif-accent text-green">at every click.</span></span>}
                   intro="Every rule below comes from real use of the original bot. None of them can promise your account's safety; together they keep the cleanup well below what a busy person does by hand." />
      <Reveal className="mt-12">
        <PaceDiagram />
      </Reveal>
      <div className="mt-4 grid gap-px overflow-hidden rounded-3xl bg-line md:grid-cols-2 lg:grid-cols-3">
        {SAFETY.map((s, i) => (
          <Reveal as="article" key={s.title} delay={(i % 3) * 90} className="bg-bg p-7">
            <p className="font-mono text-[12px] text-faint">{String(i + 1).padStart(2, "0")}</p>
            <h3 className="mt-3 font-display text-lg font-semibold tracking-tight text-ink">{s.title}</h3>
            <p className="mt-2 text-[14.5px] leading-relaxed text-muted">{s.text}</p>
          </Reveal>
        ))}
      </div>
      <aside className="mt-6 flex gap-4 rounded-3xl bg-amber/[0.06] p-6 shadow-[inset_0_0_0_1px_rgb(251_191_36/0.18)]">
        <ShieldCheck className="mt-0.5 size-5 shrink-0 text-amber" />
        <p className="text-[14.5px] leading-relaxed text-body">
          <strong className="font-semibold text-ink">Plainly:</strong> Instagram&apos;s terms don&apos;t allow automated actions,
          and Instagram may limit or block accounts that use them. SlowUnfollow is built to lower that risk, but no tool can
          promise your account&apos;s safety. You use it on your own account, at your own risk. Want it even slower? Pick
          the <strong className="font-semibold text-ink">Gentle</strong> pace in Settings.
        </p>
      </aside>
    </section>
  );
}

/* ---------------------------------------------------------------- footprint */

function Footprint() {
  return (
    <section className="container-page mt-32 md:mt-40" aria-labelledby="fp-title">
      <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
        <SectionHead n="06" label="Light on your PC" title={<span id="fp-title">Start it. Forget it&apos;s there.</span>}
                     intro="Measured with a 4,000-action cleanup. Chrome is the only heavy part, and it is open only in short sittings." />
        <Reveal className="card overflow-x-auto">
          {/* focusable: a region that scrolls sideways must be reachable by keyboard */}
          <table tabIndex={0} className="w-full min-w-[520px] text-left text-[14.5px]">
            <caption className="sr-only">Memory and CPU use of SlowUnfollow</caption>
            <thead>
              <tr className="border-b border-line text-[12px] uppercase tracking-[0.08em] text-faint">
                <th scope="col" className="px-6 py-4 font-mono font-normal">Part</th>
                <th scope="col" className="px-6 py-4 font-mono font-normal">RAM</th>
                <th scope="col" className="px-6 py-4 font-mono font-normal">CPU</th>
                <th scope="col" className="px-6 py-4 font-mono font-normal">When</th>
              </tr>
            </thead>
            <tbody>
              {FOOTPRINT.map((r) => (
                <tr key={r.what} className="border-b border-line last:border-0">
                  <th scope="row" className="px-6 py-4 font-medium text-ink">{r.what}</th>
                  <td className="whitespace-nowrap px-6 py-4 font-mono tabular-nums text-body">{r.ram}</td>
                  <td className="px-6 py-4 text-body">{r.cpu}</td>
                  <td className="px-6 py-4 text-muted">{r.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- privacy */

const linkCls = "inline-flex items-center gap-1.5 text-[14px] text-accent-bright hover:text-ink";

async function Trust() {
  const p = await getProject();
  const version = p.version ?? SITE.version;
  const checks: { icon: LucideIcon; title: string; text: ReactNode; link: ReactNode }[] = [
    {
      icon: Hammer,
      title: "Built by GitHub, in public",
      text: "Every installer is built on GitHub's servers from the public code, never on someone's own computer. GitHub keeps a signed record of each build that anyone can check.",
      link: <a href={`${SITE.github}/attestations`} className={linkCls} rel="noopener">See the build records <ArrowRight className="size-4" /></a>,
    },
    {
      icon: Hash,
      title: "Its fingerprint must match",
      text: (
        <>
          Every file has a SHA-256 fingerprint: change one byte and it no longer matches. v{version}&apos;s is{" "}
          <code className="break-all font-mono text-[12.5px] text-body">{p.sha256 ?? "listed on the releases page"}</code>.
        </>
      ),
      link: <Link href="/code-signing" className={linkCls}>Check yours in one command <ArrowRight className="size-4" /></Link>,
    },
    {
      icon: ScanSearch,
      title: "Checked by ~70 antivirus engines",
      text: p.virustotal
        ? `v${version} was sent to VirusTotal, which checks a file with about 70 antivirus engines at once. See what they say.`
        : "VirusTotal checks a file with about 70 antivirus engines at once. Drop the installer on its page to see what they say.",
      link: p.virustotal
        ? <a href={p.virustotal} className={linkCls} rel="noopener">See this version&apos;s scan <ArrowRight className="size-4" /></a>
        : <a href="https://www.virustotal.com/" className={linkCls} rel="noopener">Open VirusTotal <ArrowRight className="size-4" /></a>,
    },
  ];
  const alive = [
    { k: p.stars === null ? "–" : p.stars.toLocaleString("en-US"), v: "people starred it on GitHub", href: `${SITE.github}/stargazers` },
    { k: `v${version}`, v: p.released ? `latest version, out ${prettyDate(p.released)}` : "latest version", href: SITE.releases },
    { k: p.lastChange ? prettyDate(p.lastChange) : "–", v: "last change to the code", href: `${SITE.github}/commits/main` },
    { k: p.tests === "passing" ? "Passing" : p.tests === "failing" ? "Being fixed" : "–", v: "its tests, run on every change", href: p.testsUrl },
  ];
  return (
    <section id="trust" className="container-page mt-32 md:mt-40" aria-labelledby="trust-title">
      <SectionHead n="07" label="Why trust it"
        title={<span id="trust-title">Nothing hidden. <span className="serif-accent text-green">Check it yourself.</span></span>}
        intro="Open source means the app's whole code is public: anyone can read exactly what it does. So you don't have to take anyone's word for it. Here is what it does, what it never does, and how to check." />

      <div className="mt-12 grid gap-4 md:grid-cols-2">
        <Reveal as="article" className="card p-7">
          <h3 className="font-display text-lg font-semibold tracking-tight text-ink">What it does</h3>
          <ul className="mt-5 space-y-3.5">
            {TRUST_DOES.map((t) => (
              <li key={t} className="flex gap-3 text-[15px] leading-snug text-body">
                <span className="mt-px grid size-5 shrink-0 place-items-center rounded-full bg-green/15 text-green"><Check className="size-3" strokeWidth={3} /></span>
                {t}
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal as="article" delay={110} className="card p-7">
          <h3 className="font-display text-lg font-semibold tracking-tight text-ink">What it never does</h3>
          <ul className="mt-5 space-y-3.5">
            {TRUST_NEVER.map((t) => (
              <li key={t} className="flex gap-3 text-[15px] leading-snug text-body">
                <span className="mt-px grid size-5 shrink-0 place-items-center rounded-full bg-pink/15 text-pink"><X className="size-3" strokeWidth={3} /></span>
                {t}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>

      <h3 className="mt-16 font-display text-2xl font-semibold tracking-tight text-ink">Check the download</h3>
      <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-muted">
        Three free ways to know the file you got is the one built from the public code, and nothing else.
      </p>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {checks.map(({ icon: Icon, title, text, link }, i) => (
          <Reveal as="article" key={title} delay={i * 110} className="card card-hover flex flex-col p-7">
            <span className="grid size-11 place-items-center rounded-2xl bg-accent-soft text-accent-bright"><Icon className="size-5" /></span>
            <h4 className="mt-6 font-display text-lg font-semibold tracking-tight text-ink">{title}</h4>
            <p className="mt-2 flex-1 text-[14.5px] leading-relaxed text-muted">{text}</p>
            <div className="mt-5">{link}</div>
          </Reveal>
        ))}
      </div>

      <h3 className="mt-16 font-display text-2xl font-semibold tracking-tight text-ink">Alive and looked after</h3>
      <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-muted">Straight from GitHub, updated every hour.</p>
      <ul className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-3xl bg-line md:grid-cols-4">
        {alive.map((f, i) => (
          <Reveal as="li" key={f.v} delay={i * 90} className="bg-bg">
            <a href={f.href} rel="noopener" className="block h-full p-6 transition-colors hover:bg-white/[0.03] md:p-7">
              <span className="block h-display text-2xl md:text-3xl">{f.k}</span>
              <span className="mt-2 block text-[14px] leading-snug text-muted">{f.v}</span>
            </a>
          </Reveal>
        ))}
      </ul>

      <Reveal as="article" className="card mt-4 grid gap-6 p-7 md:grid-cols-[auto_1fr] md:p-9">
        {p.avatar ? (
          <Image src={p.avatar} alt={`${MAKER.name}, who makes SlowUnfollow`} width={88} height={88}
                 className="size-[88px] rounded-full shadow-[0_0_0_1px_rgb(255_255_255/0.12)]" />
        ) : (
          <span className="grid size-[88px] place-items-center rounded-full bg-accent-soft text-accent-bright"><UserRound className="size-9" /></span>
        )}
        <div>
          <p className="eyebrow">Who makes it</p>
          <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight text-ink">
            A real person, <span className="serif-accent text-accent-bright">not a company.</span>
          </h3>
          {MAKER.story.map((t) => (
            <p key={t} className="mt-3 max-w-2xl text-[15px] leading-relaxed text-muted">{t}</p>
          ))}
          <p className="mt-4 text-[15px] text-body">
            <a href={MAKER.github} className="font-medium text-ink hover:text-accent-bright" rel="noopener">{MAKER.name}</a>
            <span className="text-faint"> · maker of SlowUnfollow</span>
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <a href={`${SITE.github}/issues/new/choose`} className="btn btn-secondary h-10 px-4 text-[14px]" rel="noopener">
              <MessageCircle className="size-4" /> Ask me something
            </a>
            <a href={MAKER.github} className="btn btn-secondary h-10 px-4 text-[14px]" rel="noopener">
              <GithubMark className="size-4" /> GitHub profile
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

/* ---------------------------------------------------------------- help it grow */

function Grow() {
  const ways = [
    {
      icon: Star,
      title: "Star it on GitHub",
      text: "Stars are how people find a free tool like this. They also help it qualify for a free code-signing certificate, so Windows stops warning when you install it.",
      cta: <StarButton why size="sm" />,
    },
    {
      icon: Lightbulb,
      title: "Ask for what's missing",
      text: "An idea, a screen that confused you, a bug. Every issue is read, and the app's Help menu fills in the form for you.",
      cta: <a href={`${SITE.github}/issues/new/choose`} className="btn btn-secondary h-10 px-4 text-[14px]" rel="noopener">Open an issue</a>,
    },
    {
      icon: Share2,
      title: "Tell a friend",
      text: "Know someone with a messy following list, or years of follow requests nobody answered? Send them the link.",
      cta: <CopyLink url={`${SITE.url}/`} />,
    },
    {
      icon: CodeXml,
      title: "Improve the code",
      text: "Python and Qt, with a test suite that runs on every change. Pull requests are welcome; the contributing guide explains how.",
      cta: <a href={`${SITE.github}/blob/main/docs/CONTRIBUTING.md`} className="btn btn-secondary h-10 px-4 text-[14px]" rel="noopener">How to contribute</a>,
    },
  ];
  return (
    <section id="help" className="container-page mt-32 md:mt-40" aria-labelledby="help-title">
      <SectionHead n="09" label="Help it grow"
        title={<span id="help-title">Free, and made better <span className="serif-accent text-accent-bright">by you.</span></span>}
        intro="No ads, no accounts, no paid plan. If SlowUnfollow saved you an afternoon, these take a minute." />
      <div className="mt-12 grid gap-4 md:grid-cols-2">
        {ways.map(({ icon: Icon, title, text, cta }, i) => (
          <Reveal as="article" key={title} delay={i * 90} className="card card-hover flex flex-col p-7">
            <Icon className="size-5 text-accent-bright" />
            <h3 className="mt-5 font-display text-lg font-semibold tracking-tight text-ink">{title}</h3>
            <p className="mt-2 flex-1 text-[14.5px] leading-relaxed text-muted">{text}</p>
            <div className="mt-5">{cta}</div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- get it */

function Get() {
  return (
    <section id="get" className="relative isolate mt-32 overflow-x-clip md:mt-40" aria-labelledby="get-title">
      <div className="glow -z-10 left-1/2 top-10 h-[360px] w-[680px] -translate-x-1/2 bg-[radial-gradient(closest-side,#6d5dfc,transparent)] opacity-40" aria-hidden="true" />
      <div className="container-page">
        <Reveal className="card grid gap-10 p-8 md:p-12 lg:grid-cols-[1fr_1.1fr] lg:items-center">
          <div>
            <p className="eyebrow"><span className="text-accent-bright">08</span> · Get it</p>
            <h2 id="get-title" className="h-display mt-4 text-4xl md:text-5xl">Free. For Windows 10 and 11.</h2>
            <p className="mt-5 text-[16.5px] leading-relaxed text-muted">
              You need <span className="text-body">Google Chrome</span>. One installer, no Python and no administrator
              rights. It updates itself, and a 4-step setup walks you through the rest, in plain words.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href={SITE.download} className="btn btn-primary" rel="noopener">
                <Download className="size-4" /> Download for Windows
              </a>
              <Link href="/guides/download-your-instagram-data" className="btn btn-secondary">
                Get your Instagram data
              </Link>
            </div>
            <p className="mt-4 font-mono text-[12px] text-faint">
              {SITE.installer} · v{SITE.version} · ~50 MB ·{" "}
              <a href={SITE.releases} className="underline decoration-line underline-offset-4 hover:text-ink" rel="noopener">all versions</a> ·{" "}
              <Link href="/code-signing" className="underline decoration-line underline-offset-4 hover:text-ink">Verify the installer</Link> ·{" "}
              <Link href="/privacy" className="underline decoration-line underline-offset-4 hover:text-ink">Privacy policy</Link>
            </p>
            <aside className="mt-6 rounded-2xl bg-amber/[0.06] p-5 shadow-[inset_0_0_0_1px_rgb(251_191_36/0.18)]">
              <p className="text-[14px] font-semibold text-ink">Windows may warn you the first time</p>
              <ol className="mt-3 flex flex-wrap items-center gap-2 text-[13px]" aria-label="What to click">
                {["“Windows protected your PC”", "More info", "Run anyway"].map((s, i) => (
                  <li key={s} className="flex items-center gap-2">
                    {i > 0 && <ArrowRight className="size-3.5 text-faint" aria-hidden="true" />}
                    <span className={`rounded-lg px-2.5 py-1 ${i ? "bg-white/[0.08] font-medium text-ink" : "text-muted"}`}>{s}</span>
                  </li>
                ))}
              </ol>
              <p className="mt-3 text-[13px] leading-relaxed text-muted">
                The installer isn&apos;t code-signed yet: a certificate costs money every year, and the free ones for
                open-source projects go to projects people already know. It&apos;s built from the public code by GitHub,
                and you can <Link href="/code-signing" className="underline decoration-line underline-offset-4 hover:text-ink">check
                that yours is that one</Link>. Each <a href={SITE.github} className="underline decoration-line underline-offset-4 hover:text-ink" rel="noopener">GitHub
                star</a> brings free signing closer.
              </p>
            </aside>
            <p className="mt-3 text-[13.5px] text-muted">
              Free, with no paid plan. If it helps you,{" "}
              <a href={SITE.github} className="text-accent-bright underline decoration-accent/40 underline-offset-4 hover:text-ink" rel="noopener">a ★ on GitHub</a>{" "}
              helps other people find it.
            </p>
          </div>
          <div className="w-full min-w-0 max-w-xl">
            <ol className="space-y-4">
              {INSTALL_STEPS.map((step, i) => (
                <li key={step} className="flex gap-4">
                  <span className="grid size-7 shrink-0 place-items-center rounded-full bg-accent/15 font-mono text-[12px] text-accent-bright">
                    {i + 1}
                  </span>
                  <p className="pt-0.5 text-[15px] leading-relaxed text-body">{step}</p>
                </li>
              ))}
            </ol>
            <details className="group mt-7">
              <summary className="flex cursor-pointer list-none items-center gap-2 text-[14px] text-muted hover:text-ink [&::-webkit-details-marker]:hidden">
                <ChevronDown className="size-4 transition-transform duration-300 group-open:rotate-180" />
                <GithubMark className="size-4" /> From the source code (Python 3.11+)
              </summary>
              <div className="mt-4">
                <CopyCommand lines={INSTALL} />
              </div>
            </details>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- faq */

function Faq() {
  return (
    <section id="faq" className="container-page mt-32 md:mt-40" aria-labelledby="faq-title">
      <div className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr]">
        <div>
          <SectionHead n="10" label="Questions" title={<span id="faq-title">Asked plainly, answered plainly.</span>} />
          <p className="mt-5 text-[15px] leading-relaxed text-muted">
            More in the{" "}
            <Link href="/guides" className="text-accent-bright underline decoration-accent/40 underline-offset-4 hover:text-ink">guides</Link> and the{" "}
            <a href={SITE.github} className="text-accent-bright underline decoration-accent/40 underline-offset-4 hover:text-ink" rel="noopener">README</a>.
          </p>
        </div>
        <Reveal className="divide-y divide-line border-y border-line">
          {FAQ.map((f) => (
            <details key={f.q} className="group py-1">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-left font-display text-[17px] font-medium text-ink [&::-webkit-details-marker]:hidden">
                <h3>{f.q}</h3>
                <ChevronDown className="size-5 shrink-0 text-faint transition-transform duration-300 group-open:rotate-180" />
              </summary>
              <p className="pb-6 pr-10 text-[15px] leading-relaxed text-muted">{f.a}</p>
            </details>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- closing */

function Closing() {
  return (
    <section className="relative isolate mt-36 overflow-hidden md:mt-44" aria-labelledby="close-title">
      <div className="grid-fade absolute inset-0 -z-10 rotate-180" aria-hidden="true" />
      <Reveal className="container-page flex flex-col items-center text-center">
        <h2 id="close-title" className="h-display max-w-3xl text-[clamp(2.5rem,6vw,4.5rem)]">
          Your following list deserves a <span className="serif-accent text-accent-bright">slow</span> cleanup.
        </h2>
        <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-muted">
          It takes weeks, not minutes, and only works while your PC is on. That slowness is the point.
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <Link href="#get" className="btn btn-primary">Get it free <ArrowRight className="size-4" /></Link>
          <Link href="/guides" className="btn btn-secondary">Read the guides</Link>
        </div>
        <ul className="mt-12 flex flex-wrap justify-center gap-x-8 gap-y-3 text-[14px] text-muted">
          {GUIDES.map((g) => (
            <li key={g.slug}>
              <Link href={`/guides/${g.slug}`} className="hover:text-ink">{g.title}</Link>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
