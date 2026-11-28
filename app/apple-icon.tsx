import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** Home-screen icon: the mark on a full square (iOS rounds the corners itself). */
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #a092ff, #6d5dfc)",
        }}
      >
        <svg width="132" height="132" viewBox="0 0 64 64">
          <circle cx="24" cy="32" r="12" fill="none" stroke="#fff" strokeWidth="5" />
          <circle cx="40" cy="32" r="12" fill="none" stroke="#fff" strokeWidth="5" />
        </svg>
      </div>
    ),
    size,
  );
}
