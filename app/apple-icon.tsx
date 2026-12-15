import { ImageResponse } from "next/og";
import { brandColors, WavesMark } from "@/lib/brand";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: brandColors.abyss,
      }}
    >
      <WavesMark size={120} />
    </div>,
    size,
  );
}
