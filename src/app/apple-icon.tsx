import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** Home-screen icon: the same arch-and-spire "A" monogram as icon.svg, on a full-bleed square. */
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#172d29" }}>
        <svg width="180" height="180" viewBox="0 0 64 64">
          <path d="M13 55V31Q13 18 32 7Q51 18 51 31V55" fill="none" stroke="#cf9677" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M21 51L32 21L43 51" fill="none" stroke="#f7f5ef" strokeWidth="4.5" strokeLinejoin="miter" />
          <path d="M26 41H38" stroke="#f7f5ef" strokeWidth="3.5" />
          <path d="M32 22V14" stroke="#cf9677" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      </div>
    ),
    size,
  );
}
