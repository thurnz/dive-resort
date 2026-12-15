import type { Certification, DiverCount } from "@/lib/schemas";

/** `sample` means every fact below is a placeholder until the client supplies it. */
export type ContentStatus = "sample" | "client supplied";

export type Action = {
  label: string;
  href: string;
};

/** Tint for a neutral image placeholder (DESIGN.md §2, "Image placeholders"). */
export type PlaceholderTone = "reef" | "1" | "2" | "3";

export type ImageSlot = {
  /** Describes the photo that belongs here. Shown on the placeholder until a real asset arrives. */
  description: string;
  tone: PlaceholderTone;
};

export type Hero = {
  eyebrow: string;
  /** One entry per line; break where the thought breaks. */
  headline: string[];
  subline: string;
  rating: string;
  image: ImageSlot;
};

export type Tagline = {
  /** Always shown in full foam. */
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
  /** Featured card shows the price line in `sun` with this tag in front of it. */
  featuredTag?: string;
  image: ImageSlot;
};

export type ServicesSection = {
  eyebrow: string;
  heading: string;
  intro: string;
  items: Service[];
};

export type Stat = {
  value: string;
  label: string;
};

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  city: string;
};

export type SocialProofSection = {
  /** Visually hidden heading so the section has an accessible name. */
  heading: string;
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

export type FaqItem = {
  question: string;
  answer: string;
};

export type FaqSection = {
  heading: string;
  items: FaqItem[];
};

export type Option<T extends string> = {
  value: T;
  label: string;
};

export type BookingFormContent = {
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

export type CtaSection = {
  heading: string[];
  subline: string;
  guarantee: string;
  secondary: Action;
  image: ImageSlot;
  form: BookingFormContent;
};

export type FooterColumn = {
  heading: string;
  links: Action[];
};

export type FooterContent = {
  brand: string;
  description: string;
  columns: FooterColumn[];
  visit: {
    heading: string;
    address: string[];
    phone: string;
    email: string;
  };
  copyright: string;
  legal: Action[];
  social: Action[];
  legalLabel: string;
};

export type PlaceholderPageContent = {
  path: string;
  title: string;
  description: string;
  eyebrow: string;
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

export type SiteContent = {
  status: ContentStatus;
  name: string;
  shortName: string;
  title: string;
  description: string;
  primaryAction: Action;
  nav: Action[];
  ui: UiStrings;
  hero: Hero;
  tagline: Tagline;
  services: ServicesSection;
  socialProof: SocialProofSection;
  about: AboutSection;
  faq: FaqSection;
  cta: CtaSection;
  footer: FooterContent;
  pages: Record<
    | "diving"
    | "courses"
    | "stay"
    | "gallery"
    | "about"
    | "contact"
    | "privacy"
    | "terms",
    PlaceholderPageContent
  >;
};
