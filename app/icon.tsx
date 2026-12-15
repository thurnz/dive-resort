import { ImageResponse } from "next/og";
import { brandColors, WavesMark } from "@/lib/brand";

export const size = { width: 32, height: 32 };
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
        borderRadius: 8,
      }}
    >
      <WavesMark size={26} />
    </div>,
    size,
  );
}
