import type { PhotoImage, SiteContent } from "@/content/types";

/**
 * All copy for the Passion Dive redesign demo lives here.
 *
 * content_status: client supplied. Facts (prices, inclusions, policies, contact details,
 * history, reviews) are taken from the client's public site, passiondivecenter.com, as read
 * on 2026-12-15. Headings and some sentences are rewritten to fit the copy rules in
 * docs/clients/passion-dive/DESIGN.md. Have the client confirm every price before go live.
 * Review quotes are verbatim, including the client's English translations from Korean.
 */

const asset = (file: string) => `/clients/passion-dive/${file}`;

const photos = {
  hero: {
    kind: "photo",
    src: asset("hero-kontiki-house-reef.webp"),
    alt: "Turquoise water off the Passion Dive deck at Kontiki, with a diver below the surface and boats on the horizon",
    width: 1920,
    height: 1200,
    focus: "center",
  },
  introDive: {
    kind: "photo",
    src: asset("intro-dive-shallows.webp"),
    alt: "A group of first time divers with an instructor in the clear shallows below the dive center",
    width: 1280,
    height: 1706,
    focus: "bottom",
  },
  shoreEntry: {
    kind: "photo",
    src: asset("shore-entry.webp"),
    alt: "Certified divers kitting up on the stone steps that lead from the shop into the house reef",
    width: 1280,
    height: 1706,
    focus: "center",
  },
  padiFlag: {
    kind: "photo",
    src: asset("shop-padi-flag.webp"),
    alt: "Students in wetsuits under the PADI member flag at the dive center",
    width: 1280,
    height: 961,
    focus: "left",
  },
  shopFront: {
    kind: "photo",
    src: asset("shop-front.webp"),
    alt: "The sunny shop front of Passion Dive, with a yellow deck, hammocks and loungers",
    width: 1280,
    height: 720,
    focus: "center",
  },
  reefEdge: {
    kind: "photo",
    src: asset("training-reef-edge.webp"),
    alt: "Snorkelers and divers in the shallows at the foot of the dive center's rocky reef edge",
    width: 1280,
    height: 1706,
    focus: "bottom",
  },
  tanks: {
    kind: "photo",
    src: asset("tanks-sea-view.webp"),
    alt: "Filled scuba tanks lined up by the water, ready for the day's dives",
    width: 1280,
    height: 960,
    focus: "center",
  },
  deck: {
    kind: "photo",
    src: asset("deck-view.webp"),
    alt: "The shaded deck looking out over the sea, with loungers and hammocks",
    width: 1280,
    height: 720,
    focus: "center",
  },
  boat: {
    kind: "photo",
    src: asset("boat-fun-diving.webp"),
    alt: "Divers getting ready to enter the water from a banca boat on a Mactan fun dive",
    width: 1920,
    height: 730,
    focus: "left",
  },
  sunkenBus: {
    kind: "photo",
    src: asset("sunken-bus.webp"),
    alt: "The sunken bus artificial reef off Olango Island, about 10 m down on a sandy bottom",
    width: 1920,
    height: 730,
    focus: "center",
  },
  whaleShark: {
    kind: "photo",
    src: asset("oslob-whale-shark.webp"),
    alt: "Whale sharks swimming past divers off Oslob, on a southern Cebu special trip",
    width: 1920,
    height: 730,
    focus: "center",
  },
} satisfies Record<string, PhotoImage>;

const home = "/passion-dive";
const page = (slug: string) => `${home}/${slug}`;
const whatsApp = "https://api.whatsapp.com/send?phone=639952801505";

export const passionDive: SiteContent = {
  slug: "passion-dive",
  // Home sections, nav and footer follow docs/design/mockup-home.png; colors, type and radius stay Passion's.
  chrome: "editorial",
  status: "client supplied",
  name: "Passion Dive",
  shortName: "Passion Dive",
  title: "Passion Dive · PADI and SSI dive center in Mactan, Cebu",
  description:
    "Intro dives, fun dives and SSI courses from the waterfront at Kontiki Marina, Mactan. Gear rental and fees included, multilingual instructors, since 2011.",
  locale: "en_PH",
  logo: { src: asset("logo.jpg"), alt: "" },
  // Mirrors docs/clients/passion-dive/DESIGN.md §2 (trident, shell, spray, mango).
  brand: {
    background: "#0B2545",
    foreground: "#FFFFFF",
    muted: "#B8C7DA",
    accent: "#FFB020",
    mark: { kind: "logo", file: "clients/passion-dive/logo.jpg" },
  },

  primaryAction: { label: "Plan your dive", href: `${home}#book` },

  nav: [
    { label: "About", href: page("about") },
    { label: "Pricing", href: page("services-pricing") },
    { label: "Fun diving", href: page("fun-diving") },
    { label: "Group trips", href: page("group-diving") },
    { label: "Island hopping", href: page("island-hopping") },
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
      heading: "This page swam away",
      body: "The page you're looking for isn't here. Head back to the home page, or tell us your dates and we'll plan your dive.",
    },
  },

  home: [
    {
      type: "editorialHero",
      content: {
        headline: ["Step off our deck", "and onto the reef."],
        subline:
          "Passion Dive is a PADI and SSI dive center right on the water in Mactan. Try your first dive, explore the house reef and marine sanctuaries, or get certified in two days.",
        proof: {
          text: "Instructors in English, Tagalog, Visaya and Korean",
          star: false,
        },
        image: photos.hero,
      },
    },
    {
      type: "editorialTagline",
      content: {
        lead: "Feel the depth of the ocean,",
        rest: "not the barrier of language.",
      },
    },
    {
      type: "editorialServices",
      content: {
        heading: "Three ways into the water",
        intro:
          "First breath underwater or hundredth dive, gear rental and the necessary fees are in every price.",
        items: [
          {
            title: "Intro diving",
            href: page("services-pricing"),
            price: "₱2,000 per person · Promo price",
            description:
              "First time? No experience needed. An instructor guides you through your first dive, with photos when conditions allow.",
            linkLabel: "See what's included",
            image: photos.introDive,
          },
          {
            title: "Fun diving",
            href: page("fun-diving"),
            price: "From ₱2,000 per dive",
            description:
              "Already certified? Dive the Kontiki house reef straight from our shop, or join a boat trip to Mactan's marine sanctuaries.",
            linkLabel: "Explore fun diving",
            image: photos.shoreEntry,
          },
          {
            title: "SSI certification",
            href: page("services-pricing"),
            price: "From ₱16,000 · 2 days",
            description:
              "Open Water, Advanced Open Water and Stress and Rescue, each in two days, with a Korean style lunch box both days.",
            linkLabel: "Compare courses",
            image: photos.reefEdge,
          },
        ],
      },
    },
    {
      type: "features",
      content: {
        heading: "More than a dive shop",
        intro: "We are your trusted, professional partners in the water.",
        items: [
          {
            icon: "shield-check",
            title: "Trusted experts since 2011",
            body: "Over a decade of diving Mactan. Our veteran team puts your safety and your fun first, on every dive.",
          },
          {
            icon: "waves",
            title: "Right on the beachfront",
            body: "We sit on the waterfront at Kontiki Marina. Walk from the shop into the Kontiki house reef with no boat transfer.",
          },
          {
            icon: "translate",
            title: "A multilingual pro team",
            body: "Dive in English, Tagalog, Visaya or Korean, with PADI and SSI instructors for different programs.",
          },
          {
            icon: "receipt",
            title: "Clear, all inclusive pricing",
            body: "Scuba gear rental and the necessary fees are in every price, so there are no surprises on the day.",
          },
        ],
      },
    },
    {
      type: "pricing",
      content: {
        heading: "Clear prices, gear included",
        intro:
          "Every price is per person, in Philippine pesos (PHP). Bigger groups pay less on boat trips.",
        includesLabel: "Included",
        groups: [
          {
            title: "Intro diving",
            audience: "For first timers. No experience needed.",
            rows: [
              {
                label: "Intro dive",
                detail: "Regular price ₱2,500",
                price: "₱2,000",
                note: "Promo",
              },
            ],
            includes: [
              "Full equipment rental",
              "Environmental fee",
              "Underwater photos, when conditions allow",
              "No booking needed, walk in any day",
            ],
          },
          {
            title: "Fun diving",
            audience: "For certified divers, from the beach or the boat.",
            rows: [
              {
                label: "Kontiki house reef",
                detail: "2 dives for ₱3,000",
                price: "₱2,000",
                note: "1 dive",
              },
              {
                label: "Boat trip, 2 dives",
                detail: "₱4,500 for 4+ divers · ₱3,500 for 8+",
                price: "₱4,800",
                note: "2 divers",
              },
              {
                label: "Boat trip, 3 dives",
                detail: "₱5,500 for 4+ divers · ₱5,000 for 8+",
                price: "₱6,000",
                note: "2 divers",
              },
            ],
            includes: [
              "Guide, tanks and full gear rental",
              "Sanctuary and environmental fees",
              "Drinks and underwater photos",
              "Lunch box, fruit and towel on 3 dive trips",
            ],
          },
          {
            title: "SSI certification",
            audience: "Two day courses for a lifetime certification.",
            rows: [
              { label: "Open Water Diver", price: "₱16,000", note: "2 days" },
              {
                label: "Advanced Open Water Diver",
                price: "₱16,000",
                note: "2 days",
              },
              {
                label: "Diver Stress and Rescue",
                price: "₱20,000",
                note: "2 days",
              },
            ],
            includes: [
              "All scuba equipment rental and tank fills",
              "Korean style lunch box on both days",
              "Free transfers for 2 or more students",
            ],
          },
        ],
        footnotes: [
          "Free pickup and drop off for 2 or more divers within Mactan. Cordova, Punta Engaño and areas near the airport are excluded.",
          "Fun diving and courses need a deposit to confirm. Intro dives need no reservation.",
        ],
        link: {
          label: "Booking and cancellation policy",
          href: page("booking-policy"),
        },
      },
    },
    {
      type: "editorialProof",
      content: {
        heading: "What our happy divers say",
        featured: {
          quote:
            "The best dive shop ever in Cebu. All staffs are kindly welcoming me. I took free diving lessons and successfully got one. Anyone looking for dive shop here, that could be best choice for sure.",
          name: "Roy Kim",
          details: ["Google review"],
          // TODO(asset): reviewer photo, with their consent. Avatars use placeholder-2 (DESIGN.md §2).
          avatar: {
            kind: "placeholder",
            description: "Portrait of Roy Kim",
            tone: "2",
          },
        },
        stats: [
          { value: "15+", label: "Years diving Mactan, since 2011" },
          { value: "4", label: "Languages spoken by our team" },
          { value: "5", label: "Boat dive sites around Mactan" },
          { value: "2", label: "Training agencies: PADI and SSI" },
        ],
        testimonials: [
          {
            quote:
              "We got our freediving certification here with our 13-month-old baby! The instructors (Luna) even helped care for our baby so we could learn together… The sea is right in front, and there are so many fish… Plus, this place is a real Korean food restaurant!",
            name: "Yumin Ji",
            details: ["Google review", "Translated from Korean"],
          },
          {
            quote:
              "I took the Open Water + Advanced course. Nick is a star instructor! I was a total non-swimmer, but I completed it… Also, the food is so delicious… the daily Korean lunch was amazing.",
            name: "Goojikgoojik",
            details: ["Google review", "Translated from Korean"],
          },
        ],
      },
    },
    {
      type: "editorialAbout",
      content: {
        heading: "A decade of passion, a lifetime of trust",
        paragraphs: [
          "Since 2011, we've grown from a small shop in Tambuli into the Passion Dive Center you see today. We're not just a dive shop; we're a home for divers, built on safety, professionalism and a true passion for the sea.",
          "We moved to Kontiki in 2014 for better facilities, and in 2018 changed our name from Poseidon to Passion Dive. Our commitment to safe, professional and unforgettable diving in Mactan has never wavered.",
        ],
        link: { label: "Read our full story", href: page("about") },
        mainImage: photos.shopFront,
        // The boat photo is also the CTA backdrop; cropped to a portrait it frames the divers on deck.
        detailImage: { ...photos.boat, focus: "center" },
        badge: { label: "Since", value: "2011" },
      },
    },
    {
      type: "gallery",
      content: {
        heading: "The reef starts at our steps",
        intro:
          "Clear water below the deck, tanks filled before you arrive, and boat trips out to the sanctuaries and beyond.",
        images: [
          photos.padiFlag,
          photos.tanks,
          photos.deck,
          photos.sunkenBus,
          photos.whaleShark,
        ],
      },
    },
    {
      type: "editorialFaq",
      content: {
        heading: "Before you dive with us",
        help: {
          before: "Still have a question?",
          link: { label: "Contact us", href: page("contact") },
          after: "and our team will get back to you.",
        },
        items: [
          {
            question: "Do I need a diving certification?",
            answer:
              "Not for an intro dive. Fun diving, from the beach or the boat, is for certified divers only (PADI, SSI or any internationally recognized agency). Not certified yet? Our SSI Open Water course takes two days.",
          },
          {
            question: "Do I need to book an intro dive?",
            answer:
              "No. Intro dives need no reservation or deposit. Walk in any day between 9 AM and 5 PM.",
          },
          {
            question: "Is equipment rental included?",
            answer:
              "Yes. Full scuba gear rental is included in every package. If you'd rather use your own equipment, tell us when you get in touch.",
          },
          {
            question: "Are underwater photos included?",
            answer:
              "Yes, at no extra cost on beach and boat dives. Photos may be limited or unavailable on days with strong currents, low visibility or other safety concerns.",
          },
          {
            question: "Is lunch included?",
            answer:
              "The 3 dive boat package includes a Korean style lunch box, fruit and drinks. The 2 dive package includes drinks only; ask and we'll do our best to add lunch. Courses include lunch on both days.",
          },
          {
            question: "Can you pick us up from our hotel?",
            answer:
              "Free transfers are available for 2 or more divers within Mactan. Cordova, Punta Engaño and areas near the airport are excluded. Mention where you're staying when you get in touch.",
          },
          {
            question: "What if I need to cancel?",
            answer:
              "We refund 50% of your deposit if you cancel 7 or more days before, 30% at 4 to 6 days, and nothing within 3 days. If weather or sea conditions cancel the dive, choose a new date or a full refund.",
          },
        ],
      },
    },
    {
      type: "editorialCta",
      content: {
        heading: ["Your Cebu", "adventure awaits."],
        subline:
          "Tell us your dates and group size. Our multilingual team will reply with availability and the best package for your group.",
        footnote: "Intro dives need no booking. Walk in daily, 9 AM to 5 PM.",
        secondary: {
          label: "Or chat on WhatsApp",
          href: whatsApp,
        },
        image: { ...photos.boat, alt: "" },
        form: {
          kind: "inquiry",
          title: "Plan your dive",
          labels: {
            name: "Name",
            email: "Email",
            interest: "I'm interested in",
            date: "Preferred date",
            party: "Group size",
            message: "Message",
          },
          optionalLabel: "optional",
          placeholders: {
            name: "Your name",
            email: "you@email.com",
            message:
              "Where you're staying, your certification level, anything we should know",
          },
          interestPrompt: "Choose one",
          interestOptions: [
            { value: "intro", label: "Intro diving" },
            { value: "fun-diving", label: "Fun diving" },
            { value: "course", label: "SSI certification course" },
            { value: "island-hopping", label: "Island hopping tour" },
            { value: "general", label: "General question" },
          ],
          partyOptions: [
            { value: "1", label: "1 person" },
            { value: "2", label: "2 people" },
            { value: "3", label: "3 people" },
            { value: "4", label: "4 people" },
            { value: "5", label: "5 people" },
            { value: "6", label: "6 people" },
            { value: "7", label: "7 people" },
            { value: "8", label: "8 or more" },
          ],
          submitLabel: "Send inquiry",
          submittingLabel: "Sending inquiry…",
          errors: {
            name: "Enter your name so we know who to reply to.",
            email:
              "Enter an email address so we can reply, like name@example.com.",
            interest: "Choose what you'd like to do.",
            date: "Pick a date from the calendar, or leave it empty.",
            party: "Choose how many people are coming.",
            message: "Keep your message under 1,000 characters.",
            server:
              "We couldn't send your inquiry. Please try again, or message us on WhatsApp.",
          },
          successTitle: "Inquiry sent",
          successMessage:
            "Thanks, {name}. We'll reply to {email} with availability and prices.",
        },
      },
    },
  ],

  footer: {
    brand: "Passion Dive",
    description:
      "PADI and SSI dive center at Kontiki Marina, Mactan, Cebu. Diving with you since 2011.",
    columns: [
      {
        heading: "Dive",
        links: [
          { label: "Services and pricing", href: page("services-pricing") },
          { label: "Fun diving", href: page("fun-diving") },
          { label: "Group trips", href: page("group-diving") },
          { label: "Island hopping", href: page("island-hopping") },
        ],
      },
      {
        heading: "Dive center",
        links: [
          { label: "About us", href: page("about") },
          { label: "Contact us", href: page("contact") },
          { label: "Plan your dive", href: `${home}#book` },
        ],
      },
    ],
    visit: {
      heading: "Visit us",
      address: [
        "Kontiki Marina, Datag Maribago",
        "Lapu-Lapu City, Cebu 6015, Philippines",
      ],
      contact: [
        "+63 32 492 3869",
        "+63 995 280 1505 (WhatsApp)",
        "poseidoncebuoffice@gmail.com",
        "Open daily, 9 AM to 5 PM",
      ],
    },
    copyright: "© 2011 to 2026 Passion Dive Center Inc.",
    legalLabel: "Policies and social",
    legal: [
      { label: "Booking and cancellation", href: page("booking-policy") },
      { label: "Privacy policy", href: page("privacy") },
    ],
    social: [
      {
        label: "Facebook",
        href: "https://www.facebook.com/profile.php?id=61581543820598",
      },
      { label: "Instagram", href: "https://www.instagram.com/passion.dive/" },
      { label: "YouTube", href: "https://www.youtube.com/@passiondive" },
      { label: "TikTok", href: "https://www.tiktok.com/@passiondivecebu" },
    ],
  },

  pages: {
    about: {
      title: "About us",
      description:
        "Passion Dive has guided divers in Mactan, Cebu since 2011, with PADI and SSI instructors in four languages.",
      heading: "Our story, team and promise",
      body: "The full story of our journey from Tambuli to Kontiki, and the instructors who'll dive with you, is coming to this page. Until then, tell us your dates and we'll plan your dive.",
    },
    "services-pricing": {
      title: "Services and pricing",
      description:
        "Intro diving from ₱2,000, fun dives from ₱2,000 and SSI courses from ₱16,000 in Mactan, Cebu. Gear rental included.",
      heading: "Every dive, every price",
      body: "The full price list is on its way to this page. The home page already shows every current price, and we're happy to quote your group directly.",
    },
    "fun-diving": {
      title: "Fun diving",
      description:
        "Beach dives on the Kontiki house reef and boat dives to Hilutungan, Nalusuan, Olango, Bus Point and Buyong Point.",
      heading: "Beach and boat dives around Mactan",
      body: "Dive site guides for Hilutungan, Nalusuan, Olango, Bus Point and Buyong Point are coming here. Until then, tell us your dates and certification level.",
    },
    "group-diving": {
      title: "Group diving",
      description:
        "A group diving program for 5 or more divers, with BBQ dinner and free transfers included.",
      heading: "Dive trips for clubs and groups",
      body: "Our program for 5 or more divers runs at least 2 days, with a BBQ dinner, free transfers and an itinerary built around your group. Details are coming to this page.",
    },
    "island-hopping": {
      title: "Island hopping",
      description:
        "Private island hopping tours from our shop, with snorkeling, Korean style lunch and free GoPro or Insta360 photos.",
      heading: "A day on the turquoise water",
      body: "Private tours with snorkeling, a Korean style lunch and free GoPro or Insta360 photos. Routes and prices are coming to this page; ask us for a quote in the meantime.",
    },
    contact: {
      title: "Contact us",
      description:
        "Find Passion Dive at Kontiki Marina, Mactan. Call, email or message us on WhatsApp, KakaoTalk, LINE or WeChat.",
      heading: "Find us at Kontiki Marina",
      body: "Look for the ‘Poseidon Dive (Passion Dive)’ sign as you enter Kontiki. It's an easy Grab or taxi ride. A map and all our messaging channels are coming to this page.",
    },
    "booking-policy": {
      title: "Booking and cancellation policy",
      description:
        "Deposits, refunds and weather cancellations for fun diving and courses at Passion Dive.",
      heading: "Booking and cancellation policy",
      body: "Fun diving and courses need a deposit. We refund 50% of it if you cancel 7 or more days before, 30% at 4 to 6 days, and nothing within 3 days. Weather cancellations can be moved or fully refunded.",
    },
    privacy: {
      title: "Privacy policy",
      description: "How Passion Dive handles your personal data.",
      heading: "Privacy policy",
      // TODO(content): client supplied privacy policy.
      body: "We'll publish our privacy policy here before the site goes live.",
    },
  },
};
