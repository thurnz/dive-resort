import type { Certification, DiverCount, InquiryInterest } from "@/lib/schemas";

/** `sample` means facts are placeholders until the client supplies them. `client supplied` means they came from the client or their public site. */
export type ContentStatus = "sample" | "client supplied";

export type Action = {
  label: string;
  href: string;
};

/* ------------------------------------------------------------------ Images */

/** Tint for a neutral image placeholder (DESIGN.md §2, "Image placeholders"). */
export type PlaceholderTone = "reef" | "1" | "2" | "3";

export type PlaceholderImage = {
  kind: "placeholder";
  /** Describes the photo that belongs here. Shown on the placeholder until a real asset arrives. */
  description: string;
  tone: PlaceholderTone;
};

/** Which part of the photo stays in frame when it is cropped. */
export type ImageFocus =
  "center" | "center-right" | "top" | "bottom" | "left" | "right";

export type PhotoImage = {
  kind: "photo";
  /** Path under /public, for example /clients/passion-dive/hero.webp */
  src: string;
  /** Empty string for decorative images. */
  alt: string;
  width: number;
  height: number;
  focus?: ImageFocus;
};

export type ImageSlot = PlaceholderImage | PhotoImage;

/* ---------------------------------------------------------------- Sections */

export type Hero = {
  eyebrow: string;
  /** One entry per line; break where the thought breaks. */
  headline: string[];
  subline: string;
  /** Short proof line next to the primary action. Stars only when there is a real rating behind it. */
  proof?: { text: string; stars: boolean };
  image: ImageSlot;
};

export type Tagline = {
  /** Always shown in full ink. */
  lead: string;
  /** Revealed word by word on scroll. */
  rest: string;
};

export type Service = {
  title: string;
  href: string;
  price: string;
  description: string;
  linkLabel: string;
  /** Featured card shows the price line in `highlight` with this tag in front of it. */
  featuredTag?: string;
  image: ImageSlot;
};

export type ServicesSection = {
  eyebrow: string;
  heading: string;
  intro: string;
  items: Service[];
};

/** Phosphor icons available to feature items. Add a name here and in components/sections/Features.tsx together. */
export type FeatureIcon =
  | "shield-check"
  | "waves"
  | "translate"
  | "receipt"
  | "boat"
  | "certificate"
  | "users-three"
  | "compass"
  | "drop"
  | "van"
  | "camera"
  | "lockers"
  | "airplane-landing"
  | "basket"
  | "calendar-check"
  | "timer";

export type Feature = {
  icon: FeatureIcon;
  title: string;
  body: string;
};

export type FeaturesSection = {
  /** Shown in the standard layout only. */
  eyebrow?: string;
  heading: string;
  intro: string;
  items: Feature[];
};

export type PriceRow = {
  label: string;
  /** Second line under the label, for group size breaks or what changes the price. */
  detail?: string;
  price: string;
  /** Small tag after the price, such as "Promo" or "per person". */
  note?: string;
};

export type PriceGroup = {
  title: string;
  /** Who it is for, shown under the title. */
  audience: string;
  rows: PriceRow[];
  /** What every price in the group includes. */
  includes: string[];
};

export type PricingSection = {
  /** Shown in the standard layout only. */
  eyebrow?: string;
  heading: string;
  intro: string;
  groups: PriceGroup[];
  includesLabel: string;
  footnotes: string[];
  link: Action;
};

export type Stat = {
  value: string;
  label: string;
};

export type Testimonial = {
  quote: string;
  name: string;
  /** Joined with " · " under the name, for example role and city, or review source. */
  details: string[];
};

export type SocialProofSection = {
  eyebrow?: string;
  heading: string;
  /** Hidden headings still give the section an accessible name. */
  headingVisible: boolean;
  stats: Stat[];
  testimonials: Testimonial[];
};

export type AboutSection = {
  eyebrow: string;
  heading: string;
  paragraphs: string[];
  link: Action;
  image: ImageSlot;
};

export type GallerySection = {
  /** Shown in the standard layout only. */
  eyebrow?: string;
  heading: string;
  intro: string;
  /** Five images fill the mosaic: the first is the large one. Placeholders stand in until a photo is large enough. */
  images: ImageSlot[];
};

export type FaqItem = {
  question: string;
  answer: string;
};

export type FaqSection = {
  heading: string;
  items: FaqItem[];
};

/* ------------------------------------------------------ Editorial sections */
/* The editorial layout (Talim Point, DESIGN.md §7): hairlines and photography instead of cards. */

export type EditorialHero = {
  /** One entry per line; break where the thought breaks. */
  headline: string[];
  subline: string;
  /** Short proof line next to the primary action. One star only when there is a real rating behind it. */
  proof?: { text: string; star: boolean };
  image: ImageSlot;
};

export type EditorialServicesSection = {
  heading: string;
  intro: string;
  items: Service[];
};

export type FeaturedTestimonial = Testimonial & {
  /** 48px round portrait of the guest. Leave out when there is none: the name then stands alone. */
  avatar?: ImageSlot;
};

export type EditorialProofSection = {
  /** Gives the section an accessible name. Shown only when there is no featured review. */
  heading: string;
  /** Leave out when the client has no reviews: the heading and stats list then stand alone. */
  featured?: FeaturedTestimonial;
  stats: Stat[];
  /** The smaller reviews below, two columns. */
  testimonials?: Testimonial[];
};

export type EditorialAboutSection = {
  heading: string;
  paragraphs: string[];
  link: Action;
  /** Landscape photo, top right of the collage. */
  mainImage: ImageSlot;
  /** Portrait detail photo overlapping it bottom left. */
  detailImage: ImageSlot;
  /** Round badge, for example "Est." over "2014". */
  badge: { label: string; value: string };
};

export type EditorialFaqSection = {
  heading: string;
  /** Help line under the heading: `before`, an inline link, then `after`. */
  help: { before: string; link: Action; after: string };
  items: FaqItem[];
};

export type EditorialCtaSection = {
  heading: string[];
  subline: string;
  /** Footnote under the booking bar, followed by `secondary` as a link. */
  footnote: string;
  secondary: Action;
  image: ImageSlot;
  /** A booking form renders as the one row bar; an inquiry form as a centered glass panel. */
  form: CtaFormContent;
};

/* ------------------------------------------------------------------- Forms */

export type Option<T extends string> = {
  value: T;
  label: string;
};

export type BookingFormContent = {
  kind: "booking";
  title: string;
  labels: {
    arrival: string;
    departure: string;
    divers: string;
    certification: string;
    email: string;
  };
  emailPlaceholder: string;
  diverOptions: Option<DiverCount>[];
  certificationOptions: Option<Certification>[];
  submitLabel: string;
  submittingLabel: string;
  errors: {
    arrival: string;
    departure: string;
    departureOrder: string;
    divers: string;
    certification: string;
    email: string;
    server: string;
  };
  successTitle: string;
  /** `{email}` is replaced with the address the guest entered. */
  successMessage: string;
};

export type InquiryFormContent = {
  kind: "inquiry";
  title: string;
  labels: {
    name: string;
    email: string;
    interest: string;
    date: string;
    party: string;
    message: string;
  };
  /** Appended to the label of optional fields. */
  optionalLabel: string;
  placeholders: {
    name: string;
    email: string;
    message: string;
  };
  interestPrompt: string;
  interestOptions: Option<InquiryInterest>[];
  partyOptions: Option<DiverCount>[];
  submitLabel: string;
  submittingLabel: string;
  errors: {
    name: string;
    email: string;
    interest: string;
    date: string;
    party: string;
    message: string;
    server: string;
  };
  successTitle: string;
  /** `{name}` and `{email}` are replaced with what the guest entered. */
  successMessage: string;
};

export type CtaFormContent = BookingFormContent | InquiryFormContent;

export type CtaSection = {
  heading: string[];
  subline: string;
  guarantee: string;
  secondary: Action & { icon: "chat" | "whatsapp" | "phone" };
  image: ImageSlot;
  form: CtaFormContent;
};

/* ----------------------------------------------------------- Page assembly */

/** Home page sections, rendered in the order the client config lists them. */
export type HomeSection =
  | { type: "hero"; content: Hero }
  | { type: "tagline"; content: Tagline }
  | { type: "services"; content: ServicesSection }
  | { type: "features"; content: FeaturesSection }
  | { type: "pricing"; content: PricingSection }
  | { type: "socialProof"; content: SocialProofSection }
  | { type: "about"; content: AboutSection }
  | { type: "gallery"; content: GallerySection }
  | { type: "faq"; content: FaqSection }
  | { type: "cta"; content: CtaSection }
  | { type: "editorialHero"; content: EditorialHero }
  | { type: "editorialTagline"; content: Tagline }
  | { type: "editorialServices"; content: EditorialServicesSection }
  | { type: "editorialProof"; content: EditorialProofSection }
  | { type: "editorialAbout"; content: EditorialAboutSection }
  | { type: "editorialFaq"; content: EditorialFaqSection }
  | { type: "editorialCta"; content: EditorialCtaSection };

export type FooterColumn = {
  heading: string;
  links: Action[];
};

export type FooterContent = {
  /** Brand name; the editorial footer sets it as a large wordmark. */
  brand: string;
  description: string;
  columns: FooterColumn[];
  visit: {
    heading: string;
    address: string[];
    /** Phone, email and opening hours, one per line. */
    contact: string[];
  };
  copyright: string;
  legal: Action[];
  social: Action[];
  legalLabel: string;
};

export type PlaceholderPageContent = {
  title: string;
  description: string;
  /** Shown above the heading in the standard layout. The editorial layout has no eyebrows. */
  eyebrow?: string;
  heading: string;
  body: string;
};

export type UiStrings = {
  skipLink: string;
  navLabel: string;
  openMenu: string;
  closeMenu: string;
  homeLink: string;
  notFound: PlaceholderPageContent;
};

/**
 * Values for generated images (favicon, apple icon, Open Graph). ImageResponse can't read
 * Tailwind classes, so the client's DESIGN.md colors are repeated here.
 */
export type BrandAssets = {
  background: string;
  foreground: string;
  muted: string;
  accent: string;
  /** `waves` draws the Phosphor mark; `logo` embeds a file from /public. */
  mark: { kind: "waves" } | { kind: "logo"; file: string };
};

/**
 * Which nav, footer and sub page layout the client uses. `standard` is the floating pill nav;
 * `editorial` is the full width ruled nav and wordmark footer (Talim Point, DESIGN.md §7).
 */
export type Chrome = "standard" | "editorial";

export type SiteContent = {
  /** URL segment and theme name: /<slug>, data-theme="<slug>". */
  slug: string;
  /** Defaults to `standard`. */
  chrome?: Chrome;
  status: ContentStatus;
  name: string;
  shortName: string;
  title: string;
  description: string;
  /** Open Graph locale, for example en_PH. */
  locale: string;
  /** Nav logo image. Without one the nav shows the waves mark. */
  logo?: {
    src: string;
    alt: string;
    /**
     * A wide logo that already spells the name: shown on its own at nav height, with `alt`
     * as its accessible name. Without it the logo is a 32px round mark next to the name.
     */
    wordmark?: { width: number; height: number };
  };
  /** Small uppercase line under the name in the editorial nav, for example "Dive resort". */
  wordmarkSub?: string;
  brand: BrandAssets;
  primaryAction: Action;
  nav: Action[];
  ui: UiStrings;
  home: HomeSection[];
  footer: FooterContent;
  /** Placeholder sub pages, served at /<slug>/<key>. */
  pages: Record<string, PlaceholderPageContent>;
};
