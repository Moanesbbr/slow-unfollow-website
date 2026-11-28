import type { CSSProperties } from "react";

/** A fixed pseudo-random sequence, so the diagram is the same on every build and every visit. */
function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 1103515245 + 12345) % 2147483648;
    return s / 2147483648;
  };
}

const W = 1000;
const TRACK_Y = 84;
const X0 = 30;
const X1 = 970;

type Sitting = { from: number; to: number };
// a day: start, three sittings with a short break inside each, long breaks between, stop
const SITTINGS: Sitting[] = [
  { from: 0.06, to: 0.34 },
  { from: 0.47, to: 0.74 },
  { from: 0.82, to: 0.94 },
];

function ticks() {
  const rnd = seeded(7);
  const out: { x: number; h: number; at: number }[] = [];
  for (const s of SITTINGS) {
    let t = s.from;
    let sinceBreak = 0;
    let breakAfter = 8 + Math.floor(rnd() * 8);
    while (t < s.to) {
      out.push({ x: X0 + (X1 - X0) * t, h: 16 + rnd() * 22, at: t });
      sinceBreak += 1;
      // a skewed gap: mostly short, sometimes long; a short break every 8-15 actions
      let gap = 0.006 + Math.pow(rnd(), 2.2) * 0.02;
      if (sinceBreak >= breakAfter) {
        gap += 0.025 + rnd() * 0.02;
        sinceBreak = 0;
        breakAfter = 8 + Math.floor(rnd() * 8);
      }
      t += gap;
    }
  }
  return out;
}

const TICKS = ticks();
const px = (t: number) => X0 + (X1 - X0) * t;

/** One day of the cleanup, animated: actions appear as the day goes by, with uneven gaps and breaks. */
export function PaceDiagram() {
  return (
    <figure className="card overflow-hidden p-6 md:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <figcaption className="font-display text-lg font-semibold tracking-tight text-ink">One day of a cleanup</figcaption>
        <p className="flex items-center gap-2 font-mono text-[12px] text-muted">
          <span className="pace-blink size-2 rounded-full bg-green shadow-[0_0_10px_#4ade80]" /> simulated · normal pace
        </p>
      </div>
      <svg viewBox={`0 0 ${W} 132`} className="mt-6 w-full" role="img"
           aria-label="A day of actions: three sittings of irregularly spaced actions with short breaks inside them and long breaks between them, starting and stopping at a different time each day">
        <defs>
          <linearGradient id="pace-track" x1="0" x2="1">
            <stop offset="0" stopColor="#8b7cf6" stopOpacity="0" />
            <stop offset="0.15" stopColor="#8b7cf6" stopOpacity="0.8" />
            <stop offset="0.85" stopColor="#a5c8ff" stopOpacity="0.8" />
            <stop offset="1" stopColor="#a5c8ff" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="pace-cursor" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#a092ff" stopOpacity="0" />
            <stop offset="1" stopColor="#a092ff" stopOpacity="0.9" />
          </linearGradient>
        </defs>

        {/* sittings and breaks */}
        {SITTINGS.map((s, i) => (
          <rect key={i} x={px(s.from) - 6} y={TRACK_Y - 46} width={px(s.to) - px(s.from) + 12} height={52} rx={10}
                fill="rgb(139 124 246 / 0.06)" stroke="rgb(255 255 255 / 0.06)" />
        ))}
        <text x={px(0.405)} y={TRACK_Y - 18} textAnchor="middle" className="fill-faint font-mono text-[12px]">break 20–75 min</text>
        <text x={px(0.78)} y={TRACK_Y - 18} textAnchor="middle" className="fill-faint font-mono text-[12px]">break</text>

        {/* the flowing track */}
        <line x1={X0} x2={X1} y1={TRACK_Y + 6} y2={TRACK_Y + 6} stroke="rgb(255 255 255 / 0.08)" strokeWidth={2} />
        <line x1={X0} x2={X1} y1={TRACK_Y + 6} y2={TRACK_Y + 6} stroke="url(#pace-track)" strokeWidth={2} className="flow-line" />

        {/* actions */}
        {TICKS.map((t, i) => (
          <rect key={i} x={t.x - 1.5} y={TRACK_Y - t.h} width={3} height={t.h} rx={1.5} fill="#a092ff"
                className="pace-tick" style={{ "--at": t.at.toFixed(3) } as CSSProperties} />
        ))}

        {/* now */}
        <g className="pace-cursor" style={{ "--track": `${X1 - X0}px` } as CSSProperties}>
          <rect x={X0 - 1} y={TRACK_Y - 60} width={2} height={70} fill="url(#pace-cursor)" />
          <circle cx={X0} cy={TRACK_Y + 6} r={4} fill="#a092ff" />
        </g>

        {/* the day's edges */}
        <text x={X0} y={124} className="fill-muted font-mono text-[12px]">starts 08:00–09:15</text>
        <text x={X1} y={124} textAnchor="end" className="fill-muted font-mono text-[12px]">stops by 22:00–23:30</text>
        <text x={W / 2} y={124} textAnchor="middle" className="fill-faint font-mono text-[12px]">
          a sketch: each bar is an action · never the same gap twice
        </text>
      </svg>
      <ul className="mt-6 flex flex-wrap gap-2 text-[13px]">
        {["~1 min gaps, uneven", "a short break every 8–15", "a long break every 25–60", "150–200 a day at most",
          "a lighter day now and then"].map((t) => (
          <li key={t} className="pill">{t}</li>
        ))}
      </ul>
    </figure>
  );
}
