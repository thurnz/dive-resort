import { ImageResponse } from "next/og";
import { site } from "@/content/site";
import { brandColors, WavesMark } from "@/lib/brand";

export const alt = site.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Shared Open Graph image for every page. TODO(asset): swap for a hero photo once the client supplies one. */
export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 80,
        background: brandColors.abyss,
        color: brandColors.foam,
      }}
    >
      <div
        style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 36 }}
      >
        <WavesMark size={48} />
        {site.shortName}
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        <div style={{ fontSize: 72, lineHeight: 1, letterSpacing: "-0.02em" }}>
          {site.hero.headline.join(" ")}
        </div>
        <div style={{ fontSize: 28, color: brandColors.mist }}>
          {site.hero.eyebrow}
        </div>
      </div>
    </div>,
    size,
  );
}
