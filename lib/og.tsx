import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

/** Branded 1200×630 social card: milk background, burgundy→orange accent, neural-node motif. */
export async function ogImage({
  eyebrow,
  title,
  footer = "cognibrisk.com",
}: {
  eyebrow: string;
  title: string;
  footer?: string;
}) {
  const font = await readFile(
    join(/*turbopackIgnore: true*/ process.cwd(), "assets", "og", "GeneralSans-Semibold.ttf"),
  );
  const size = title.length > 70 ? 54 : title.length > 45 ? 64 : 76;

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: "#FAF7F2",
        padding: "64px 72px",
        fontFamily: "General Sans",
        position: "relative",
      }}
    >
      {/* glow + orb */}
      <div
        style={{
          position: "absolute",
          right: -120,
          top: -120,
          width: 620,
          height: 620,
          borderRadius: 9999,
          background:
            "radial-gradient(circle, rgba(93,183,232,0.45), rgba(242,107,58,0.18) 45%, rgba(250,247,242,0) 70%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          right: 110,
          top: 150,
          width: 230,
          height: 230,
          borderRadius: 9999,
          background: "radial-gradient(circle at 38% 35%, #B8446A, #7A1F3D 55%, #4E1027)",
        }}
      />
      {Array.from({ length: 22 }, (_, i) => {
        const a = (i / 22) * Math.PI * 2;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: 1015 + Math.cos(a) * 175,
              top: 265 + Math.sin(a) * 175,
              width: i % 5 === 0 ? 14 : 9,
              height: i % 5 === 0 ? 14 : 9,
              borderRadius: 9999,
              background: i % 5 === 0 ? "#F26B3A" : "#5DB7E8",
            }}
          />
        );
      })}

      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        <svg width="56" height="56" viewBox="0 0 40 40">
          <path
            d="M29.64 8.51 A15 15 0 1 0 29.64 31.49"
            stroke="#7A1F3D"
            strokeWidth="3.4"
            fill="none"
            strokeLinecap="round"
          />
          <circle cx="13.5" cy="20" r="2.6" fill="#7A1F3D" />
          <circle cx="20.5" cy="13.5" r="2.2" fill="#7A1F3D" />
          <circle cx="20.5" cy="26.5" r="2.2" fill="#7A1F3D" />
          <circle cx="27" cy="20" r="2.8" fill="#F26B3A" />
        </svg>
        <div style={{ display: "flex", fontSize: 38, color: "#1C1A1F", letterSpacing: -1 }}>
          Cogni<span style={{ color: "#7A1F3D" }}>brisk</span>
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", maxWidth: 820 }}>
        <div
          style={{ fontSize: 24, letterSpacing: 4, textTransform: "uppercase", color: "#7A1F3D" }}
        >
          {eyebrow}
        </div>
        <div
          style={{
            marginTop: 18,
            fontSize: size,
            lineHeight: 1.05,
            letterSpacing: -2,
            color: "#1C1A1F",
          }}
        >
          {title}
        </div>
      </div>

      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div
          style={{
            display: "flex",
            height: 8,
            width: 220,
            borderRadius: 8,
            background: "linear-gradient(90deg, #7A1F3D, #F26B3A)",
          }}
        />
        <div style={{ fontSize: 24, color: "#6B6570" }}>{footer}</div>
      </div>
    </div>,
    { ...ogSize, fonts: [{ name: "General Sans", data: font, weight: 600, style: "normal" }] },
  );
}
