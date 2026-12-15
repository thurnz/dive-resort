import { indexBrand } from "@/lib/brand";
import { brandIcon } from "@/lib/brand-images";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return brandIcon(indexBrand, 180, { markScale: 0.67 });
}
