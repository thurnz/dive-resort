import {
  AirplaneLandingIcon,
  BasketIcon,
  BoatIcon,
  CalendarCheckIcon,
  CameraIcon,
  CertificateIcon,
  CompassIcon,
  DropIcon,
  LockersIcon,
  ReceiptIcon,
  ShieldCheckIcon,
  TimerIcon,
  TranslateIcon,
  UsersThreeIcon,
  VanIcon,
  WavesIcon,
} from "@phosphor-icons/react/ssr";
import type { Icon } from "@phosphor-icons/react";
import type { Chrome, FeatureIcon, FeaturesSection } from "@/content/types";
import { Section } from "@/components/ui/Section";
import { SectionIntro } from "./SectionIntro";

type FeaturesProps = {
  content: FeaturesSection;
  /** `editorial` swaps the eyebrow header for the hairline header and uses the editorial container. */
  layout?: Chrome;
};

const icons: Record<FeatureIcon, Icon> = {
  "shield-check": ShieldCheckIcon,
  waves: WavesIcon,
  translate: TranslateIcon,
  receipt: ReceiptIcon,
  boat: BoatIcon,
  certificate: CertificateIcon,
  "users-three": UsersThreeIcon,
  compass: CompassIcon,
  drop: DropIcon,
  van: VanIcon,
  camera: CameraIcon,
  lockers: LockersIcon,
  "airplane-landing": AirplaneLandingIcon,
  basket: BasketIcon,
  "calendar-check": CalendarCheckIcon,
  timer: TimerIcon,
};

/** Reasons to choose the client: icon, title and a short proof line each. */
export function Features({ content, layout = "standard" }: FeaturesProps) {
  return (
    <Section
      id="why"
      labelledBy="why-heading"
      container={layout === "editorial" ? "editorial" : "default"}
      tone="band"
    >
      <SectionIntro
        layout={layout}
        id="why-heading"
        eyebrow={content.eyebrow}
        heading={content.heading}
        intro={content.intro}
      />

      <ul className="mt-8 grid gap-4 md:mt-12 md:grid-cols-2 md:gap-6 lg:grid-cols-4">
        {content.items.map((item) => {
          const ItemIcon = icons[item.icon];
          return (
            <li
              key={item.title}
              className="flex flex-col gap-4 rounded-3xl border border-line-subtle bg-card p-8 elevation-card"
            >
              <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-band text-accent">
                <ItemIcon size={24} aria-hidden="true" />
              </span>
              <h3 className="heading-6 text-ink">{item.title}</h3>
              <p className="body text-ink-muted">{item.body}</p>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
