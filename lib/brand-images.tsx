import { ImageResponse } from "next/og";
import type { BrandAssets } from "@/content/types";
import { BrandMark, loadLogo } from "./brand";

/** Square icon: the mark centered on the brand background. Shared by favicons and apple icons. */
export async function brandIcon(
  brand: BrandAssets,
  size: number,
  { radius = 0, markScale = 0.8 }: { radius?: number; markScale?: number } = {},
) {
  const logoSrc = await loadLogo(brand);
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: brand.background,
        borderRadius: radius,
      }}
    >
      <BrandMark
        brand={brand}
        size={Math.round(size * markScale)}
        logoSrc={logoSrc}
      />
    </div>,
    { width: size, height: size },
  );
}
