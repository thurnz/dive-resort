import type { PhotoImage, SiteContent } from "@/content/types";

/**
 * All copy for the Tropical Divers Resort redesign demo lives here.
 *
 * content_status: client supplied. Facts (rates, offers, rooms, diving, policies, reviews,
 * team and contact details) are taken from the client's public site, tropicaldiversbonaire.com,
 * as read on 2026-12-15. Headings and sentences are rewritten to fit the copy rules in
 * docs/clients/tropical-divers/DESIGN.md. Review quotes are verbatim excerpts.
 * TODO(content): their site disagrees with itself in places; confirm with the client:
 * - Tripadvisor rating: "4.8 out of 5" (Dive, Drive & Stay page) vs "5 out of 5" (offer pages). We show 4.8.
 * - Course prices: Diving page (Basic Diver $105, Open Water $450) vs Rates page ($115, $475). Not shown on Home.
 * - Cancellation: deposit refunded in full (FAQ) vs refunded minus a 4% transaction fee (offer terms).
 * - Director's name: "Gerd" (team card, reviews) vs "Gert" (team bio). We use Gerd.
 * - Email: info@tropicaldiversbonaire.com (footer) vs Info@tropical-divers.com (About page). We use the footer address.
 * TODO(content): the Winter buddy and Early bird offers can only be booked until 2026-12-31.
 * Remove both price groups after that date, or replace them with the client's next offers.
 */

const asset = (file: string) => `/clients/tropical-divers/${file}`;

const photos = {
  hero: {
    kind: "photo",
    src: asset("hero-pool-fins.webp"),
    alt: "Yellow fins and a dive mask on the edge of the resort pool, with guests relaxing in the water under the palms",
    width: 1920,
    height: 1440,
    focus: "center",
  },
  shoreEntry: {
    kind: "photo",
    src: asset("shore-entry.webp"),
    alt: "Two divers walking into clear turquoise water from a small sandy cove on Bonaire's coast",
    width: 1440,
    height: 960,
    focus: "center",
  },
  apartment: {
    kind: "photo",
    src: asset("garden-apartment.webp"),
    alt: "A mango yellow apartment with a shaded porch and table, among palms in the resort garden",
    width: 1440,
    height: 960,
    focus: "center",
  },
  truck: {
    kind: "photo",
    src: asset("pickup-truck-diver.webp"),
    alt: "A smiling diver in a wetsuit giving an okay sign from the back of a pickup truck loaded with tanks, by the sea",
    width: 1440,
    height: 1080,
    focus: "left",
  },
  team: {
    kind: "photo",
    src: asset("team-roger.webp"),
    alt: "The Tropical Divers team in matching blue shirts by the pool, with Roger the resort dog and another pup",
    width: 1440,
    height: 1080,
    focus: "center",
  },
  turtle: {
    kind: "photo",
    src: asset("green-turtle.webp"),
    alt: "A green sea turtle swimming over coral in shallow blue water",
    width: 1440,
    height: 1080,
    focus: "center",
  },
  sponges: {
    kind: "photo",
    src: asset("tube-sponges.webp"),
    alt: "Purple tube sponges rising from a coral reef, with small fish swimming past",
    width: 1200,
    height: 900,
    focus: "left",
  },
  loungers: {
    kind: "photo",
    src: asset("pool-loungers.webp"),
    alt: "A row of blue and white loungers at the edge of the pool, shaded by trees",
    width: 1200,
    height: 800,
    focus: "center",
  },
  town: {
    kind: "photo",
    src: asset("kralendijk-facades.webp"),
    alt: "Pink and mint green colonial facades with balconies in Kralendijk",
    width: 1200,
    height: 800,
    focus: "right",
  },
  room: {
    kind: "photo",
    src: asset("hotel-room-bed.webp"),
    alt: "A made bed with navy covers, a rolled striped towel and a red hibiscus flower",
    width: 1200,
    height: 800,
    focus: "center",
  },
  poolAerial: {
    kind: "photo",
    src: asset("pool-aerial.webp"),
    alt: "",
    width: 1440,
    height: 959,
    focus: "center",
  },
} satisfies Record<string, PhotoImage>;

const home = "/tropical-divers";
const page = (slug: string) => `${home}/${slug}`;
const phone = { label: "+599 717 5111", href: "tel:+5997175111" };
const whatsapp = "https://wa.me/5997175111";
const email = "info@tropicaldiversbonaire.com";

export const tropicalDivers: SiteContent = {
  slug: "tropical-divers",
  status: "client supplied",
  chrome: "editorial",
  name: "Tropical Divers Resort",
  shortName: "Tropical Divers",
  title: "Tropical Divers Resort · Dive, drive and stay on Bonaire",
  description:
    "A family run dive resort with an SSI dive center in Kralendijk, Bonaire. Rooms in a tropical garden, unlimited shore diving, pickup trucks and free airport pickup.",
  locale: "en_US",
  // Their script logo, cut out of its white background (DESIGN.md §7, §10).
  logo: {
    src: asset("logo.png"),
    alt: "Tropical Divers Resort Bonaire, home",
    wordmark: { width: 449, height: 168 },
  },
  // Mirrors docs/clients/tropical-divers/DESIGN.md §2 (night dive, coral sand, foam, sunshine).
  // The wide script logo doesn't fit a favicon, so generated images use the waves mark.
  brand: {
    background: "#0C1450",
    foreground: "#FFFDF8",
    muted: "#BCC4EA",
    accent: "#FFD45C",
    mark: { kind: "waves" },
  },

  primaryAction: { label: "Request a quote", href: `${home}#book` },

  nav: [
    { label: "Diving", href: page("diving") },
    { label: "Rooms", href: page("stay") },
    { label: "Offers", href: page("offers") },
    { label: "Rates", href: page("rates") },
    { label: "About us", href: page("about") },
    { label: "Contact", href: page("contact") },
  ],

  ui: {
    skipLink: "Skip to content",
    navLabel: "Main",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    homeLink: "Back to home",
    notFound: {
      title: "Page not found",
      description: "This page isn't here.",
      eyebrow: "Error 404",
      heading: "This page swam off the reef",
      body: "The page you're looking for isn't here. Head back to the home page, or tell us your dates and we'll send you a quote.",
    },
  },

  home: [
    {
      type: "editorialHero",
      content: {
        headline: ["Dive, drive and stay", "on Bonaire."],
        subline:
          "Shore dive Bonaire at your own pace. We pick you up at the airport, hand you the keys to your pickup truck and keep tanks ready around the clock.",
        proof: {
          text: "4.8 out of 5 from 180+ Tripadvisor reviews",
          star: true,
        },
        image: photos.hero,
      },
    },
    {
      type: "editorialTagline",
      content: {
        lead: "Book your flight.",
        rest: "We'll take care of the rest.",
      },
    },
    {
      type: "editorialServices",
      content: {
        heading: "Your whole dive trip, in one place",
        intro:
          "A dive center and resort combined, in a lush tropical garden. Town, restaurants and the ocean are a short stroll away.",
        items: [
          {
            title: "Shore diving",
            href: page("diving"),
            price: "Free Nitrox · tanks ready 24/7",
            description:
              "Our SSI Diamond dive center is on the property. Pick up tanks any hour from the secure dive locker; Calabas Reef, our closest site, is one minute away.",
            linkLabel: "See dive prices",
            image: photos.shoreEntry,
          },
          {
            title: "Apartments and hotel rooms",
            href: page("stay"),
            price: "From $125 a night",
            description:
              "12 private rooms in the garden by the pool, each with its own porch. Apartments add a full kitchen; hotel rooms have a fridge and a kettle.",
            linkLabel: "Compare rooms",
            image: photos.apartment,
          },
          {
            title: "Dive, Drive & Stay",
            href: page("offers"),
            price: "From $1,886 for 2 divers, 7 nights",
            description:
              "Your room, a pickup truck with full coverage insurance, unlimited diving and the airport transfer, all in one booking.",
            linkLabel: "See what's included",
            image: photos.truck,
          },
        ],
      },
    },
    {
      type: "features",
      content: {
        eyebrow: "Book direct",
        heading: "Reasons to book directly with us",
        intro:
          "We guarantee our best rate, personal service and a few extras when you book with us instead of a booking site.",
        items: [
          {
            icon: "airplane-landing",
            title: "Free airport pickup",
            body: "We meet you at the airport and drive you to the resort ourselves. It's on us.",
          },
          {
            icon: "receipt",
            title: "Best price, every time",
            body: "Book direct for our lowest rate. Spot a better price for the same stay and we'll match it.",
          },
          {
            icon: "basket",
            title: "Groceries in your fridge",
            body: "Landing in the evening? Tell us ahead and we'll stock some basics before the supermarkets close.",
          },
          {
            icon: "calendar-check",
            title: "Flexible cancellation",
            body: "Plans change. Cancel more than 21 days before your trip and your deposit comes back.",
          },
        ],
      },
    },
    {
      type: "pricing",
      content: {
        eyebrow: "Packages and offers",
        heading: "One booking, everything sorted",
        intro:
          "Example prices for two divers, in US dollars. Tell us your dates and room type and we'll quote your exact trip.",
        includesLabel: "Included",
        groups: [
          {
            title: "Dive, Drive & Stay",
            audience:
              "Always bookable. Room, truck, diving and airport transfer in one booking.",
            rows: [
              {
                label: "Hotel room",
                detail: "2 divers · 7 nights · unlimited diving",
                price: "$1,886",
                note: "from, for two",
              },
              {
                label: "Apartment",
                detail: "Full kitchen · longer stays welcome",
                price: "On request",
              },
            ],
            includes: [
              "Your room for the whole stay",
              "Pickup truck with full coverage insurance",
              "Unlimited diving with tanks and weights",
              "Free airport transfer on arrival",
            ],
          },
          {
            title: "Winter buddy special",
            audience:
              "Book by December 31, 2026, for stays from November 1, 2026 to January 31, 2027.",
            rows: [
              {
                label: "Hotel room",
                detail: "2 divers · 7 nights · 6 days diving",
                price: "$1,778.50",
                note: "from, for two",
              },
            ],
            includes: [
              "Your buddy's diving at half price",
              "Unlimited shore diving",
              "Pickup truck with full coverage insurance",
              "Free airport transfer",
            ],
          },
          {
            title: "Early bird summer",
            audience:
              "Book by December 31, 2026, for stays from June 1 to August 31, 2027.",
            rows: [
              {
                label: "Hotel room",
                detail: "2 divers · 7 nights · 6 days diving",
                price: "$1,711",
                note: "from, for two",
              },
            ],
            includes: [
              "20% off your accommodation",
              "Unlimited shore diving",
              "Pickup truck with full coverage insurance",
              "Free airport transfer",
            ],
          },
        ],
        footnotes: [
          "Room only: hotel room $125 and apartment $145 a night. Pickup truck $70 a day, $105 from December 15 to January 8.",
          "Not included: the $40 STINAPA nature fee every diver needs, and Bonaire's visitor entry tax ($75 per adult, $10 per child). A 30% deposit confirms your booking. Offers can't be combined.",
        ],
        link: { label: "See all rates", href: page("rates") },
      },
    },
    {
      type: "editorialProof",
      content: {
        heading: "What our guests say",
        stats: [
          { value: "4.8", label: "Out of 5 on Tripadvisor, from 180+ reviews" },
          { value: "12", label: "Private rooms in a tropical garden" },
          { value: "80+", label: "Shore dive sites on Bonaire" },
          { value: "1 min", label: "To Calabas Reef, our closest dive site" },
        ],
        featured: {
          quote:
            "One of the cleanest accommodations we've ever stayed in, friendly staff, centrally located, and they arranged everything: the room, the rental vehicle, and our diving.",
          name: "Donna F.",
          details: ["Tripadvisor"],
        },
        testimonials: [
          {
            quote:
              "The simplicity of having a wonderful place to stay, truck rental, tanks and gear rental and guides all at the same location with rides to and from the airport made traveling to Bonaire really feel like a true vacation, it was so smooth!",
            name: "Staying at Tropical Divers was a dream",
            details: ["Guest review"],
          },
          {
            quote:
              "We stayed at this place and had an excellent time; it had everything we needed. Prisca, Sylvia, and Gerd were spectacular with us. They were very responsive, provided us with all the information we needed, and their recommendations were spot on.",
            name: "I want to come back",
            details: ["Guest review"],
          },
        ],
      },
    },
    {
      type: "editorialAbout",
      content: {
        heading: "Meet Gerd, Sylvia, Prisca and Roger",
        paragraphs: [
          "Tropical Divers is a small, family run dive resort in Kralendijk. Our owners look after you personally, from your first email to the ride back to the airport.",
          "Gerd, our director and assistant instructor, always dreamed of sharing his love for diving and Bonaire; underwater photography is his favourite. Sylvia is most likely your first contact when you plan your trip. Prisca answers your questions in English, Dutch, German or French, and has the best tips for the island.",
          "And Roger, our resort pup, greets every guest at reception with a wagging tail. We check the luggage to make sure nobody takes him home.",
        ],
        link: { label: "Meet the team", href: page("about") },
        mainImage: photos.team,
        // Also the booking background; there it is decorative, here it has its alt text.
        detailImage: photos.poolAerial,
        badge: { label: "Rated", value: "4.8" },
      },
    },
    {
      type: "gallery",
      content: {
        eyebrow: "Life on Bonaire",
        heading: "Reefs by day, a garden to come home to",
        intro:
          "Turtles and tube sponges off the shore, a pool among the palms and the colorful streets of Kralendijk a short walk away.",
        images: [
          photos.turtle,
          photos.sponges,
          photos.loungers,
          photos.town,
          photos.room,
        ],
      },
    },
    {
      type: "editorialFaq",
      content: {
        heading: "Before you come to Bonaire",
        help: {
          before: "Still have a question?",
          link: { label: "Contact us", href: page("contact") },
          // Non-breaking spaces keep the number on one line.
          after: `or WhatsApp us on ${phone.label.replace(/ /g, "\u00a0")}.`,
        },
        items: [
          {
            question: "Do I really need a pickup truck?",
            answer:
              "We really recommend one. Most of Bonaire's dive sites are marked along the coast: you drive up, gear up and walk in, at your own pace. A truck or SUV is also the only way to visit the national park without booking a tour.",
          },
          {
            question: "What fees do I pay before I travel?",
            answer:
              "Every diver needs a STINAPA Nature Tag ($40, valid for the calendar year), and every visitor pays Bonaire's visitor entry tax ($75 per adult, $10 per child). Pay both online before you travel to avoid waiting at the airport.",
          },
          {
            question: "Is the resort on the ocean?",
            answer:
              "No. We're not oceanfront and there's no beach on site, but the ocean is a short walk away. Calabas Reef, our closest dive site and a guest favourite for night dives, is one minute from the resort.",
          },
          {
            question: "Can I get tanks at any time?",
            answer:
              "Yes. Your gear is stored in our secure dive locker, and we share the code with you so you can pick up tanks and dive whenever you like. Nitrox is free.",
          },
          {
            question: "Do your tanks have DIN or INT valves?",
            answer:
              "All our tanks are DIN. If your regulator is international, we have inserts.",
          },
          {
            question: "Is breakfast included?",
            answer:
              "No. Apartments have a full kitchen, and hotel rooms have a small fridge and a kettle. Book direct and we'll have groceries waiting, or have breakfast at a small resort a 7 minute walk away, for an extra fee.",
          },
          {
            question: "Do I need to be certified to book?",
            answer:
              "No. Book a Dive, Drive & Stay package and get certified with us during your stay. Our SSI Open Water course includes free e-learning.",
          },
          {
            question: "What are your payment and cancellation terms?",
            answer:
              "A 30% deposit confirms your booking, and the rest is due at check in. Cancel in writing more than 21 days before arrival and your deposit is refunded. Within 21 days, or if you don't show, the deposit is kept.",
          },
        ],
      },
    },
    {
      type: "editorialCta",
      content: {
        heading: ["Tell us your dates.", "We'll plan the rest."],
        subline:
          "Sylvia or Prisca will reply with a quote for your room, pickup truck and diving, matched to your dates. In English, Dutch, German or French.",
        footnote: "Free airport pickup when you book directly with us.",
        secondary: {
          label: `Or WhatsApp ${phone.label}`,
          href: whatsapp,
        },
        image: { ...photos.poolAerial, alt: "" },
        form: {
          kind: "booking",
          title: "Request a quote",
          labels: {
            arrival: "Arrival",
            departure: "Departure",
            divers: "Divers",
            certification: "Certification",
            email: "Email",
          },
          emailPlaceholder: "you@email.com",
          diverOptions: [
            { value: "1", label: "1 diver" },
            { value: "2", label: "2 divers" },
            { value: "3", label: "3 divers" },
            { value: "4", label: "4 divers" },
            { value: "5", label: "5 divers" },
            { value: "6", label: "6 divers" },
            { value: "7", label: "7 divers" },
            { value: "8", label: "8 or more" },
          ],
          certificationOptions: [
            { value: "none", label: "Not certified yet" },
            { value: "open-water", label: "Open Water" },
            { value: "advanced", label: "Advanced Open Water" },
            { value: "rescue", label: "Rescue Diver" },
            { value: "pro", label: "Divemaster or higher" },
          ],
          submitLabel: "Request a quote",
          submittingLabel: "Sending your request…",
          errors: {
            arrival: "Choose your arrival date.",
            departure: "Choose your departure date.",
            departureOrder: "Departure needs to be after arrival.",
            divers: "Choose how many divers are coming.",
            certification: "Choose the highest certification in your group.",
            email:
              "Enter an email address so we can reply, like name@example.com.",
            server: `We couldn't send your request. Please try again, or WhatsApp us on ${phone.label}.`,
          },
          successTitle: "Request received",
          successMessage:
            "Thanks. We'll reply to {email} with a quote for your dates, usually within a couple of hours during business hours.",
        },
      },
    },
  ],

  footer: {
    brand: "Tropical Divers Resort",
    description:
      "A family run dive resort and SSI dive center in Kralendijk, Bonaire.",
    columns: [
      {
        heading: "Dive and stay",
        links: [
          { label: "Diving", href: page("diving") },
          { label: "Rooms", href: page("stay") },
          { label: "Offers", href: page("offers") },
          { label: "Activities", href: page("activities") },
        ],
      },
      {
        heading: "Plan your trip",
        links: [
          { label: "Rates", href: page("rates") },
          { label: "FAQ", href: page("faq") },
          { label: "About us", href: page("about") },
          { label: "Contact us", href: page("contact") },
        ],
      },
    ],
    visit: {
      heading: "Visit us",
      address: ["J.A. Abraham Blvd. 87", "Kralendijk, Bonaire"],
      contact: [`Phone and WhatsApp ${phone.label}`, email],
    },
    copyright: "© 2026 Tropical Divers Resort, Kralendijk, Bonaire.",
    legalLabel: "Policies and social",
    legal: [
      { label: "Booking terms", href: page("terms") },
      { label: "Privacy policy", href: page("privacy") },
    ],
    social: [
      { label: "Facebook", href: "https://facebook.com/tropicaldiversbonaire" },
      {
        label: "Instagram",
        href: "https://www.instagram.com/tropicaldiversresort",
      },
      {
        label: "Tripadvisor",
        href: "https://www.tripadvisor.com/Hotel_Review-g147268-d670331-Reviews-Tropical_Divers_Resort-Kralendijk_Bonaire.html",
      },
    ],
  },

  pages: {
    diving: {
      title: "Diving",
      description:
        "Tanks, free Nitrox, gear rental, guided shore dives and SSI courses at our SSI Diamond dive center in Kralendijk, Bonaire.",
      eyebrow: "Diving",
      heading: "The SSI dive center on Bonaire",
      body: "Air packages, gear rental, guided dives and SSI courses are coming to this page. Until then, tell us your dates and we'll send you a quote.",
    },
    stay: {
      title: "Rooms",
      description:
        "Hotel rooms and one bedroom apartments around the pool, in a lush tropical garden in Kralendijk.",
      eyebrow: "Rooms",
      heading: "Apartments and hotel rooms",
      body: "Photos and details for our hotel rooms and one bedroom apartments are coming to this page. Every room has air conditioning, Wi-Fi, a safe and its own porch.",
    },
    offers: {
      title: "Offers and packages",
      description:
        "Dive, Drive & Stay packages and seasonal offers when you book directly with Tropical Divers.",
      eyebrow: "Offers",
      heading: "Dive, Drive & Stay",
      body: "Full package details and our current offers are coming to this page. The home page shows example prices for two divers.",
    },
    rates: {
      title: "Rates",
      description:
        "Room, pickup truck, air package, gear rental and SSI course rates at Tropical Divers Resort.",
      eyebrow: "Rates",
      heading: "Rates",
      body: "Room, truck, tank, gear and course rates are coming to this page. The home page shows our packages and room rates.",
    },
    activities: {
      title: "Activities",
      description:
        "Landsailing, mangrove kayaking, cave tours and sail and grill trips on Bonaire, booked through Tropical Divers.",
      eyebrow: "Activities",
      heading: "Bonaire beyond diving",
      body: "Landsailing, mangrove kayak tours, cave tours and sail and grill trips are coming to this page. We're happy to book them for you.",
    },
    faq: {
      title: "FAQ",
      description:
        "Answers about Bonaire, the resort and diving with Tropical Divers.",
      eyebrow: "FAQ",
      heading: "Questions before you travel",
      body: "The full list of Bonaire, hotel and diving questions is coming to this page. The home page answers the most common ones.",
    },
    about: {
      title: "About us",
      description:
        "Meet Gerd, Sylvia, Prisca, Mirla and Roger, the family run team behind Tropical Divers Resort on Bonaire.",
      eyebrow: "About us",
      heading: "Your Tropical Divers team",
      body: "Our team's story is coming to this page. Until then, say hello on WhatsApp; we answer in English, Dutch, German and French.",
    },
    contact: {
      title: "Contact us",
      description: `Call or WhatsApp ${phone.label}, or email ${email}. J.A. Abraham Blvd. 87, Kralendijk, Bonaire.`,
      eyebrow: "Contact us",
      heading: "Talk to us",
      body: `Call or WhatsApp us on ${phone.label}, or email ${email}. You'll find us at J.A. Abraham Blvd. 87 in Kralendijk.`,
    },
    terms: {
      title: "Booking terms",
      description:
        "Deposit, payment and cancellation terms for stays at Tropical Divers Resort.",
      eyebrow: "Policies",
      heading: "Booking terms",
      body: "A 30% deposit confirms your booking and the rest is due at check in. Cancel in writing more than 21 days before arrival for a refund of your deposit. The full terms are coming to this page.",
    },
    privacy: {
      title: "Privacy policy",
      description: "How Tropical Divers Resort handles your personal data.",
      eyebrow: "Policies",
      heading: "Privacy policy",
      // TODO(content): client supplied privacy policy.
      body: "We'll publish our privacy policy here before the site goes live.",
    },
  },
};
