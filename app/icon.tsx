import { indexBrand } from "@/lib/brand";
import { brandIcon } from "@/lib/brand-images";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

/** Favicon for the demo index. Client routes use app/[client]/icon.tsx. */
export default function Icon() {
  return brandIcon(indexBrand, 32, { radius: 8 });
}
