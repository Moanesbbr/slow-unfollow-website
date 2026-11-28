import Image from "next/image";
import type { ReactNode } from "react";
import { Reveal } from "./motion";

/** The app's mark: two linked rings on the violet tile (same as assets/logo.svg). */
export function Logo({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <defs>
        <linearGradient id="logo-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#a092ff" />
          <stop offset="1" stopColor="#6d5dfc" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="60" height="60" rx="16" fill="url(#logo-g)" />
      <circle cx="24" cy="32" r="12" fill="none" stroke="#fff" strokeWidth="5" />
      <circle cx="40" cy="32" r="12" fill="none" stroke="#fff" strokeWidth="5" />
    </svg>
  );
}

/** Structured data for search engines and AI answers. `<` is escaped so no string can close the tag. */
export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

/** A screenshot in a Windows 11 style window: the app runs on Windows, so no traffic lights. */
export function WindowFrame({
  src,
  alt,
  title = "SlowUnfollow",
  priority = false,
  className = "",
  video,
  sizes = "(min-width: 1160px) 1100px, 100vw",
}: {
  src: string;
  alt: string;
  title?: string;
  priority?: boolean;
  className?: string;
  /** A looping, muted clip instead of the picture (the picture is its poster). */
  video?: { mp4: string; webm: string };
  /** How wide it is shown, so phones and high-DPI screens don't fetch a bigger file than they need. */
  sizes?: string;
}) {
  return (
    <figure
      className={`overflow-hidden rounded-[14px] bg-[#0e0f13] shadow-[0_0_0_1px_rgb(255_255_255/0.1),0_30px_80px_-20px_rgb(0_0_0/0.8),0_0_120px_-40px_rgb(139_124_246/0.45)] ${className}`}
    >
      <div className="flex h-9 items-center justify-between border-b border-white/[0.06] bg-[#08090b] pl-3.5 text-[12px] text-muted">
        <div className="flex items-center gap-2">
          <Logo size={14} />
          <span>{title}</span>
        </div>
        <div className="flex h-full items-stretch text-faint" aria-hidden="true">
          <span className="grid w-11 place-items-center">
            <svg width="10" height="10" viewBox="0 0 10 10"><path d="M0 5h10" stroke="currentColor" /></svg>
          </span>
          <span className="grid w-11 place-items-center">
            <svg width="10" height="10" viewBox="0 0 10 10"><rect x="0.5" y="0.5" width="9" height="9" fill="none" stroke="currentColor" /></svg>
          </span>
          <span className="grid w-11 place-items-center">
            <svg width="10" height="10" viewBox="0 0 10 10"><path d="M0 0l10 10M10 0L0 10" stroke="currentColor" /></svg>
          </span>
        </div>
      </div>
      {video ? (
        <video className="block aspect-[1280/800] h-auto w-full bg-[#0e0f13]" autoPlay muted loop playsInline
               preload="auto" poster={src} aria-label={alt}>
          <source src={video.webm} type="video/webm" />
          <source src={video.mp4} type="video/mp4" />
        </video>
      ) : (
        <Image src={src} alt={alt} width={1280} height={820} priority={priority} className="block h-auto w-full"
               sizes={sizes} />
      )}
    </figure>
  );
}

/** "01 · Label" over a large heading, like the numbered sections of the reference design. */
export function SectionHead({
  n,
  label,
  title,
  intro,
  center = false,
}: {
  n: string;
  label: string;
  title: ReactNode;
  intro?: ReactNode;
  center?: boolean;
}) {
  return (
    <Reveal className={center ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <p className="eyebrow">
        <span className="text-accent-bright">{n}</span> · {label}
      </p>
      <h2 className="h-display mt-4 text-4xl md:text-5xl">{title}</h2>
      {intro && <p className="mt-5 text-[17px] leading-relaxed text-muted">{intro}</p>}
    </Reveal>
  );
}

export const TONE: Record<string, string> = {
  violet: "text-accent-bright bg-accent-soft",
  pink: "text-pink bg-pink/10",
  lime: "text-lime bg-lime/10",
  sky: "text-sky bg-sky/10",
  green: "text-green bg-green/10",
  amber: "text-amber bg-amber/10",
};

/** GitHub's mark (lucide no longer ships brand icons). */
export function GithubMark({ className = "size-[18px]" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2.2c-3.3.7-4-1.4-4-1.4-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4.7 18.3 5 18.3 5c.7 1.7.3 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .5Z" />
    </svg>
  );
}
