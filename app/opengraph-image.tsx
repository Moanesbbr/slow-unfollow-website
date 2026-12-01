import { ImageResponse } from "next/og";

export const alt = "SlowUnfollow: see who doesn't follow you back on Instagram, then unfollow them slowly. A free Windows app that never sees your password.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** The share card: dark, the violet glow, the mark, the promise. Built at build time. */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#050506",
          backgroundImage:
            "radial-gradient(circle at 78% 18%, rgba(109,93,252,0.55), transparent 45%), radial-gradient(circle at 10% 110%, rgba(165,200,255,0.18), transparent 40%)",
          color: "#f4f4f5",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <svg width="72" height="72" viewBox="0 0 64 64">
            <defs>
              <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#a092ff" />
                <stop offset="1" stopColor="#6d5dfc" />
              </linearGradient>
            </defs>
            <rect x="2" y="2" width="60" height="60" rx="16" fill="url(#g)" />
            <circle cx="24" cy="32" r="12" fill="none" stroke="#fff" strokeWidth="5" />
            <circle cx="40" cy="32" r="12" fill="none" stroke="#fff" strokeWidth="5" />
          </svg>
          <div style={{ display: "flex", fontSize: 40 }}>
            <span style={{ color: "#9b9ba5" }}>slow</span>
            <span style={{ fontWeight: 700 }}>unfollow</span>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 84, fontWeight: 700, letterSpacing: "-0.04em", lineHeight: 1.02 }}>
            Who doesn&apos;t follow you back?
          </div>
          <div style={{ marginTop: 28, fontSize: 32, color: "#c9c9cf", lineHeight: 1.35, maxWidth: 940 }}>
            See who doesn&apos;t follow you back and every request you sent. Unfollow them slowly, from Instagram&apos;s own download.
          </div>
        </div>
        <div style={{ display: "flex", gap: 14, fontSize: 24, color: "#c9c9cf" }}>
          {["Free, code anyone can read", "Windows 10 & 11", "Never sees your password"].map((t) => (
            <div
              key={t}
              style={{
                display: "flex",
                padding: "10px 22px",
                borderRadius: 999,
                border: "1px solid rgba(255,255,255,0.16)",
                background: "rgba(255,255,255,0.04)",
              }}
            >
              {t}
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
