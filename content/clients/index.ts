import type { SiteContent } from "@/content/types";
import { cebuSeaview } from "./cebu-seaview";
import { cocoView } from "./coco-view";
import { malapascua } from "./malapascua";
import { passionDive } from "./passion-dive";
import { pirateDivers } from "./pirate-divers";
import { talimPoint } from "./talim-point";
import { tropicalDivers } from "./tropical-divers";
import { wallToWall } from "./wall-to-wall";

/** Every client demo, keyed by URL slug. Add a client here and it gets /<slug> and its sub pages. */
export const clients = {
  "talim-point": talimPoint,
  "passion-dive": passionDive,
  "pirate-divers": pirateDivers,
  "coco-view": cocoView,
  "tropical-divers": tropicalDivers,
  "wall-to-wall": wallToWall,
  malapascua,
  "cebu-seaview": cebuSeaview,
} satisfies Record<string, SiteContent>;

export type ClientSlug = keyof typeof clients;

export const clientSlugs = Object.keys(clients) as ClientSlug[];

function isClientSlug(slug: string): slug is ClientSlug {
  return slug in clients;
}

export function getClient(slug: string): SiteContent | undefined {
  return isClientSlug(slug) ? clients[slug] : undefined;
}

/** First section of a given type on the client's home page. */
export function findHomeSection<T extends SiteContent["home"][number]["type"]>(
  site: SiteContent,
  type: T,
) {
  return site.home.find(
    (section): section is Extract<SiteContent["home"][number], { type: T }> =>
      section.type === type,
  );
}
