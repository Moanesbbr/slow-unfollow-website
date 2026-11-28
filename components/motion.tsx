"use client";

import Lenis from "lenis";
import { Check, Clock, PauseCircle, Star, UserCheck, type LucideIcon } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties, type ElementType, type ReactNode } from "react";

/** True when the visitor asked for less motion: every animation here then stays still. */
function reducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** Smooth, eased scrolling (Lenis), like the reference sites. Off with reduced motion. */
export function SmoothScroll() {
  useEffect(() => {
    if (reducedMotion()) return;
    const lenis = new Lenis({ autoRaf: true, anchors: { offset: -88 }, lerp: 0.11, allowNestedScroll: true });
    return () => lenis.destroy();
  }, []);
  return null;
}

/**
 * Fades and lifts its content in the first time it scrolls into view. Without JavaScript, or with
 * reduced motion, the content is simply there: the waiting state only hides it under `html.js`
 * and `prefers-reduced-motion: no-preference`.
 */
export function Reveal({
  children,
  delay = 0,
  className = "",
  as: Tag = "div",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: ElementType;
}) {
  const ref = useRef<HTMLElement>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    // with reduced motion nothing is hidden in the first place (see globals.css), so nothing to do
    if (!el || reducedMotion()) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <Tag ref={ref} data-reveal={shown ? "in" : "wait"} style={{ "--d": `${delay}ms` } as CSSProperties} className={className}>
      {children}
    </Tag>
  );
}

type Activity = { icon: LucideIcon; tone: string; title: string; detail: string };

const ACTIVITY: Activity[] = [
  { icon: Check, tone: "text-green bg-green/12", title: "Removed @luna.studio", detail: "Checked live first · just now" },
  { icon: UserCheck, tone: "text-sky bg-sky/12", title: "Kept @noah.daily", detail: "Follows you back now" },
  { icon: Star, tone: "text-amber bg-amber/12", title: "Skipped @mila.art", detail: "You starred this account" },
  { icon: Clock, tone: "text-accent-bright bg-accent-soft", title: "Taking a 7 min break", detail: "Every 8–15 actions" },
  { icon: Check, tone: "text-green bg-green/12", title: "Unfollowed @kai.travels", detail: "Doesn't follow you back" },
  { icon: PauseCircle, tone: "text-amber bg-amber/12", title: "Paused for 48 h", detail: "At the first sign of a block" },
];

/** A floating "live activity" pill that cycles through what the cleanup does, island style. */
export function LiveActivity() {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (reducedMotion()) return;
    const t = setInterval(() => setI((n) => (n + 1) % ACTIVITY.length), 2800);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="island-float">
      <div
        className="island-pulse flex min-w-[290px] items-center gap-3 rounded-[22px] bg-[#0b0b0d]/90 py-2.5 pl-2.5 pr-5 backdrop-blur-md"
        role="status"
        aria-live="off"
      >
        <div className="relative grid size-10 shrink-0 place-items-center">
          {ACTIVITY.map((a, n) => {
            const Icon = a.icon;
            return (
              <span key={n} className={`activity-swap absolute grid size-10 place-items-center rounded-2xl ${a.tone}`}
                    data-on={n === i}>
                <Icon className="size-[18px]" />
              </span>
            );
          })}
        </div>
        <div className="relative h-10 flex-1 overflow-hidden">
          {ACTIVITY.map((a, n) => (
            <div key={n} className="activity-swap absolute inset-0 flex flex-col justify-center" data-on={n === i}>
              <p className="truncate text-[13.5px] font-medium text-ink">{a.title}</p>
              <p className="truncate text-[12px] text-muted">{a.detail}</p>
            </div>
          ))}
        </div>
        <span className="ml-1 size-2 shrink-0 rounded-full bg-green shadow-[0_0_10px_#4ade80] [animation:blink_2.4s_ease-in-out_infinite]" />
      </div>
    </div>
  );
}

export type TourStop = { key: string; label: string; src: string; alt: string; caption: string };

/** The app, page by page: tabs that advance by themselves (pausing on hover), with a progress bar. */
export function Tour({ stops, every = 5000 }: { stops: TourStop[]; every?: number }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused || reducedMotion()) return;
    const t = setTimeout(() => setI((n) => (n + 1) % stops.length), every);
    return () => clearTimeout(t);
  }, [i, paused, every, stops.length]);
  const cur = stops[i];
  return (
    <div onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
         onFocusCapture={() => setPaused(true)} onBlurCapture={() => setPaused(false)}>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div role="tablist" aria-label="Pages of the app" className="flex flex-wrap gap-1.5">
          {stops.map((s, n) => (
            <button
              key={s.key}
              role="tab"
              type="button"
              id={`tour-tab-${s.key}`}
              aria-selected={n === i}
              aria-controls="tour-panel"
              onClick={() => setI(n)}
              className="relative overflow-hidden rounded-full px-3.5 py-1.5 text-[13px] text-muted transition-colors hover:text-ink aria-selected:bg-white/[0.07] aria-selected:text-ink"
            >
              {s.label}
              {n === i && (
                <span key={`${i}-${paused}`} aria-hidden="true"
                      className="tour-progress absolute inset-x-0 bottom-0 h-[2px] origin-left bg-accent-bright"
                      style={{ animationDuration: `${every}ms`, animationPlayState: paused ? "paused" : "running" }} />
              )}
            </button>
          ))}
        </div>
        <p className="font-mono text-[12px] tabular-nums text-faint" aria-hidden="true">
          {String(i + 1).padStart(2, "0")} / {String(stops.length).padStart(2, "0")}
        </p>
      </div>
      <div id="tour-panel" role="tabpanel" aria-labelledby={`tour-tab-${cur.key}`} className="mt-5">
        <div className="relative aspect-[1280/856] overflow-hidden rounded-[14px] bg-[#0e0f13] shadow-[0_0_0_1px_rgb(255_255_255/0.1),0_30px_80px_-20px_rgb(0_0_0/0.8)]">
          {stops.map((s, n) => (
            <Image key={s.key} src={s.src} alt={n === i ? s.alt : ""} aria-hidden={n !== i} width={1280} height={820}
                   sizes="(min-width: 1160px) 1040px, 92vw" loading={n === 0 ? "eager" : "lazy"}
                   className="tour-shot absolute inset-x-0 bottom-0 h-auto w-full" data-on={n === i} />
          ))}
          <div className="absolute inset-x-0 top-0 flex h-9 items-center border-b border-white/[0.06] bg-[#08090b] px-3.5 text-[12px] text-muted">
            SlowUnfollow · {cur.label}
          </div>
        </div>
        <p className="mt-4 min-h-[1.5em] text-[15px] text-muted" aria-live="polite">{cur.caption}</p>
      </div>
    </div>
  );
}

