import type { PhotoImage, SiteContent } from "@/content/types";

/**
 * All copy for the Malapascua Exotic Island Dive Resort redesign demo lives here.
 *
 * content_status: client supplied. Facts (rates, rooms, sites, courses, transfers, history and
 * contact details) are taken from the client's public site, malapascua.net, as read on
 * 2026-12-25. Headings and sentences are rewritten to fit the copy rules in
 * docs/clients/malapascua/DESIGN.md.
 * TODO(content): their site disagrees with itself in places; confirm with the client:
 * - Founding year: the home page says 1998, About Us says 1997. We show 1997, which has the full story.
 * - Thresher sharks: the Diving and Dive Sites pages place them at Kemod Shoal now (tiger sharks at
 *   Monad Shoal); About Us and the course page still say Monad Shoal. We show Kemod Shoal.
 * - Kalanggaman entrance fee: 1,000 on the 2026-2027 rate sheet, 500 on the Dive Sites page.
 *   Night dive charge: 300 on the rate sheet, 280 on Dive Sites. We show the rate sheet.
 * - Gato Island: "about an hour" on Attractions, 45 minutes on Dive Sites. We show 45 minutes.
 * - Divemaster course: 4 to 8 weeks on Go Pro, 4 weeks on its own page. Not shown on Home.
 * TODO(content): room rates aren't published on their site, and their Reviews page only embeds a
 * Tripadvisor widget. Ask the client for room rates and a few quotes they're happy to publish.
 */

const asset = (file: string) => `/clients/malapascua/${file}`;

const photos = {
  hero: {
    kind: "photo",
    src: asset("hero-thresher-shark.webp"),
    alt: "A thresher shark with its long, curved tail gliding over a sandy shoal in deep blue water",
    width: 2400,
    height: 1600,
    focus: "center-right",
  },
  octopus: {
    kind: "photo",
    src: asset("blue-ringed-octopus.webp"),
    alt: "A yellow blue-ringed octopus, its bright blue rings showing, drifting over the reef",
    width: 1200,
    height: 1500,
    focus: "center",
  },
  oceanSuite: {
    kind: "photo",
    src: asset("ocean-suite.webp"),
    alt: "The Ocean Suite with a queen bed, a woven bamboo headboard wall and sliding doors to the veranda",
    width: 1490,
    height: 1066,
    focus: "right",
  },
  restaurant: {
    kind: "photo",
    src: asset("resort-restaurant-evening.webp"),
    alt: "The resort entrance and open air restaurant lit up among palm trees at dusk",
    width: 1600,
    height: 1066,
    focus: "center",
  },
  beach: {
    kind: "photo",
    src: asset("beach-banca.webp"),
    alt: "A white outrigger boat moored off the beach, seen through palms and shade trees",
    width: 1600,
    height: 1072,
    focus: "center",
  },
  houseReef: {
    kind: "photo",
    src: asset("house-reef-cuttlefish.webp"),
    alt: "A cuttlefish hovering beside a sunken jeep on the house reef",
    width: 726,
    height: 576,
    focus: "center",
  },
  kalanggaman: {
    kind: "photo",
    src: asset("kalanggaman-sandbar.webp"),
    alt: "Two people walking along the long white sand bar of Kalanggaman Island between turquoise shallows",
    width: 1600,
    height: 1018,
    focus: "center",
  },
  gato: {
    kind: "photo",
    src: asset("gato-island.webp"),
    alt: "Gato Island, a steep green rock rising straight out of the sea",
    width: 1200,
    height: 804,
    focus: "center",
  },
  whiteTips: {
    kind: "photo",
    src: asset("white-tip-sharks.webp"),
    alt: "White tip reef sharks resting under a coral overhang",
    width: 1000,
    height: 662,
    focus: "center",
  },
  pygmySeahorse: {
    kind: "photo",
    src: asset("pygmy-seahorse.webp"),
    alt: "A pink pygmy seahorse almost invisible against a sea fan of the same color",
    width: 1200,
    height: 1176,
    focus: "center",
  },
  nudibranch: {
    kind: "photo",
    src: asset("nudibranch.webp"),
    alt: "An orange nudibranch with a white rippled edge crawling over the reef",
    width: 1200,
    height: 678,
    focus: "center",
  },
  beachEvening: {
    kind: "photo",
    src: asset("beach-evening.webp"),
    alt: "",
    width: 2000,
    height: 1334,
    focus: "center",
  },
} satisfies Record<string, PhotoImage>;

const home = "/malapascua";
const page = (slug: string) => `${home}/${slug}`;
const phone = { label: "+63 917 307 0150", href: "tel:+639173070150" };
const whatsapp = {
  label: "+63 917 327 6689",
  href: "https://wa.me/639173276689",
};
const email = "exoticdivers@gmail.com";

export const malapascua: SiteContent = {
  slug: "malapascua",
  status: "client supplied",
  chrome: "editorial",
  name: "Malapascua Exotic Island Dive Resort",
  shortName: "Malapascua Exotic",
  title: "Malapascua Exotic · Thresher shark diving and beach resort in Cebu",
  description:
    "Dive with thresher sharks all year and stay on Bounty Beach. The first dive resort on Malapascua Island, Cebu, and a PADI 5 Star IDC Resort.",
  locale: "en_PH",
  // Their red "Exotic" wordmark, as supplied (DESIGN.md §7, §10).
  logo: {
    src: asset("logo.png"),
    alt: "Malapascua Exotic Island Dive Resort, home",
    wordmark: { width: 600, height: 198 },
  },
  // Mirrors docs/clients/malapascua/DESIGN.md §2 (drop off, first light, spray, sunrise).
  brand: {
    background: "#0A1420",
    foreground: "#F7F9FB",
    muted: "#A9B8C8",
    accent: "#FFD2BF",
    mark: { kind: "logo", file: "clients/malapascua/logo-mark.png" },
  },

  primaryAction: { label: "Book your stay", href: `${home}#book` },

  nav: [
    { label: "Diving", href: page("diving") },
    { label: "Rooms", href: page("rooms") },
    { label: "Go pro", href: page("go-pro") },
    { label: "Food and drink", href: page("restaurant-bar") },
    { label: "Getting here", href: page("getting-here") },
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
      heading: "This page has drifted off",
      body: "The page you're looking for isn't here. Head back to the home page, or tell us your dates and book your stay.",
    },
  },

  home: [
    {
      type: "editorialHero",
      content: {
        headline: ["Wake up early.", "Meet the threshers."],
        subline:
          "Malapascua is one of the few places where divers see thresher sharks all year. Stay on the beach with the resort that has dived with them from the start.",
        proof: {
          text: "The first dive resort on the island, since 1997",
          star: false,
        },
        image: photos.hero,
      },
    },
    {
      type: "editorialTagline",
      content: {
        lead: "Come for the diving.",
        rest: "Stay for the island. Return for the Exotic experience.",
      },
    },
    {
      type: "editorialServices",
      content: {
        heading: "Dive, sleep and eat on one beach",
        intro:
          "The dive center, the rooms and the restaurants all sit together on Bounty Beach, so your day runs from boat to lunch to veranda on foot.",
        items: [
          {
            title: "Diving",
            href: page("diving"),
            price: "From ₱1,900 a dive",
            description:
              "Thresher sharks at Kemod Shoal, white tips at Gato Island, and reefs full of frogfish, seahorses and blue-ringed octopus.",
            linkLabel: "See the diving",
            image: photos.octopus,
          },
          {
            title: "Rooms",
            href: page("rooms"),
            price: "Breakfast included",
            description:
              "Five room types from 16 to 30 sqm, each with a private veranda, hot shower, minibar and free WiFi.",
            linkLabel: "Compare rooms",
            image: photos.oceanSuite,
          },
          {
            title: "Food and drink",
            href: page("restaurant-bar"),
            price: "Happy hour, 2 to 6 PM",
            description:
              "Filipino, Asian and European dishes at the Exotic Restaurant, pizza at the Osteria, and draft beer at the One Up Bar.",
            linkLabel: "Dine with us",
            image: photos.restaurant,
          },
        ],
      },
    },
    {
      type: "features",
      content: {
        eyebrow: "Why Exotic",
        heading: "The people who know these waters",
        intro:
          "Our founders explored the reefs here with a portable compressor before the island had a dive shop. We've been diving them ever since.",
        items: [
          {
            icon: "waves",
            title: "Threshers all year",
            body: "Kemod Shoal is an hour away by boat, and the sharks can be seen there within recreational depth limits.",
          },
          {
            icon: "compass",
            title: "Our own house reef",
            body: "Five minutes from the resort: sunken jeeps, swim throughs and macro life at 5 to 15 meters. Dive it by day, then again at night.",
          },
          {
            icon: "certificate",
            title: "PADI 5 Star IDC Resort",
            body: "Learn here from your first breath underwater to instructor, with a multimedia classroom, nitrox and a fleet of dive boats.",
          },
          {
            icon: "van",
            title: "Door to door transfers",
            body: "We can collect you from the airport or your Cebu hotel, with a private boat waiting at Maya for the last stretch.",
          },
        ],
      },
    },
    {
      type: "pricing",
      content: {
        eyebrow: "Rates",
        heading: "Dive more, pay less per dive",
        intro: "Per person, in Philippine pesos. Dive rates for 2026 to 2027.",
        includesLabel: "Good to know",
        groups: [
          {
            title: "Dives with your own gear",
            audience: "For certified divers, on air.",
            rows: [
              { label: "1 dive", price: "₱1,900" },
              { label: "2 dives", price: "₱3,500" },
              { label: "5 dives", price: "₱8,500" },
              { label: "10 dives", price: "₱16,500" },
              { label: "20 dives", price: "₱32,000" },
            ],
            includes: [
              "Nitrox is ₱420 extra per dive",
              "Nitrox packages start at 8 dives",
              "Night dives are ₱300 extra",
            ],
          },
          {
            title: "Dives with rental gear",
            audience: "For certified divers, on air.",
            rows: [
              { label: "1 dive", price: "₱2,295" },
              { label: "2 dives", price: "₱4,290" },
              { label: "5 dives", price: "₱10,475" },
              { label: "10 dives", price: "₱20,450" },
              { label: "20 dives", price: "₱39,900" },
            ],
            includes: [
              "Rental equipment is in the price",
              "Dive computers are ₱560 a day",
              "Underwater torches are ₱300 per dive",
            ],
          },
          {
            title: "PADI courses",
            audience: "Minimum age 10 or 12, depending on the course.",
            rows: [
              {
                label: "Discover Scuba Diving",
                detail: "3 hours",
                price: "₱4,500",
              },
              {
                label: "Open Water Diver",
                detail: "4 days",
                price: "₱19,500",
              },
              {
                label: "Advanced Open Water",
                detail: "2 days, 5 dives",
                price: "₱17,000",
              },
              {
                label: "Enriched Air Nitrox",
                detail: "Half a day",
                price: "₱10,900",
              },
              { label: "Rescue Diver", detail: "4 days", price: "₱20,900" },
            ],
            includes: [
              "Open Water includes gear and certification",
              "Nitrox includes 2 fun dives",
              "PADI eLearning is available",
            ],
          },
        ],
        footnotes: [
          "Government tax is ₱300 per diving day. Monad and Kemod Shoal have a ₱100 fee per dive.",
          "Fuel charge: ₱500 a trip to Kemod Shoal or Gato Island, ₱1,500 to Kalanggaman, plus its ₱1,000 entrance fee.",
        ],
        link: { label: "See all dive rates", href: page("dive-rates") },
      },
    },
    {
      type: "editorialProof",
      content: {
        heading: "A long history on a small island",
        stats: [
          { value: "1997", label: "The year Dik and Cora opened the resort" },
          { value: "2001", label: "The year we began building our house reef" },
          { value: "2008", label: "Project AWARE environmental award" },
          { value: "16", label: "Dive sites on our list, from 5 minutes away" },
        ],
        // TODO(content): add a featured review and testimonials once the client supplies current reviews.
      },
    },
    {
      type: "editorialAbout",
      content: {
        heading: "It started with a travel guide and a compressor",
        paragraphs: [
          "In 1996 Dik de Boer and his wife Cora read about a small island in northern Cebu. They visited, fell for the white beaches, and heard local stories of sharks and Japanese wartime wrecks.",
          "They came back in 1997 with a portable compressor to see for themselves, and opened the island's first dive resort. Around that time Dik and his friend Mikael Person made one of the early dives with the thresher sharks that later made Malapascua famous.",
          "In 2001 they began sinking jeeps and concrete thresher sharks to create a home for marine life. That house reef earned an Environmental Achievement Award from Project AWARE in 2008.",
        ],
        link: { label: "Read our story", href: page("about") },
        mainImage: photos.beach,
        detailImage: photos.houseReef,
        badge: { label: "Since", value: "1997" },
      },
    },
    {
      type: "gallery",
      content: {
        eyebrow: "Around the island",
        heading: "White sand, sleeping sharks and tiny things",
        intro:
          "Take a day trip to Kalanggaman's sand bar, swim with white tips at Gato Island, or slow down and look for pygmy seahorses and nudibranchs.",
        images: [
          photos.kalanggaman,
          photos.gato,
          photos.whiteTips,
          photos.pygmySeahorse,
          photos.nudibranch,
        ],
      },
    },
    {
      type: "editorialFaq",
      content: {
        heading: "Before you pack",
        help: {
          before: "Still have a question?",
          link: { label: "Contact us", href: page("contact") },
          // Non-breaking spaces keep the phone number on one line.
          after: `or call ${phone.label.replace(/ /g, "\u00a0")}.`,
        },
        items: [
          {
            question: "Can I see thresher sharks as an Open Water diver?",
            answer:
              "Yes. Kemod Shoal, where the threshers are now seen, is open to Open Water divers. Monad Shoal asks for Advanced Open Water, with options for divers who don't have it yet.",
          },
          {
            question: "When is thresher shark season?",
            answer: "There isn't one. The sharks can be seen all year.",
          },
          {
            question: "How do I get to the resort?",
            answer:
              "Fly to Mactan Cebu International Airport, travel by road to Maya, then cross by boat, about 30 to 45 minutes. We can arrange a private car or van and a private boat for the whole way.",
          },
          {
            question: "What time should my flight land?",
            answer:
              "By 12:30 PM if you want to reach the resort the same day with our private transfer. If you land later, we recommend a night in the city first.",
          },
          {
            question: "Can I use public transport?",
            answer:
              "Yes. Buses leave the Cebu North Bus Terminal for Maya about every 30 minutes and take 4 to 5 hours. Public boats cross from 8 AM to 5 PM; there are no night crossings.",
          },
          {
            question: "Can I learn to dive with you?",
            answer:
              "Yes, from age 10. Discover Scuba Diving takes 3 hours, and the full Open Water course takes 4 days. You can also do the theory online with PADI before you arrive.",
          },
          {
            question: "What can non divers do?",
            answer:
              "Join a day trip to Kalanggaman Island, known for its white sand bar and turquoise water, 1.5 to 2 hours away by boat. It needs at least 10 divers to run, so ask us about dates.",
          },
          {
            question: "What do the rooms include?",
            answer:
              "Breakfast, free WiFi, a private veranda, an en suite bathroom with a hot shower, cable TV, a minibar and an electric kettle. The Ocean Suite looks out over the sea.",
          },
        ],
      },
    },
    {
      type: "editorialCta",
      content: {
        heading: ["Your place", "on the beach."],
        subline:
          "Tell us your dates and how you dive. We'll reply with available rooms and help you plan your dives and transfer.",
        footnote: `WhatsApp ${whatsapp.label.replace(/ /g, "\u00a0")}`,
        secondary: {
          label: `Or call ${phone.label}`,
          href: phone.href,
        },
        image: photos.beachEvening,
        form: {
          kind: "booking",
          title: "Book your stay",
          labels: {
            arrival: "Arrival",
            departure: "Departure",
            divers: "Guests",
            certification: "Certification",
            email: "Email",
          },
          emailPlaceholder: "you@email.com",
          diverOptions: [
            { value: "1", label: "1 guest" },
            { value: "2", label: "2 guests" },
            { value: "3", label: "3 guests" },
            { value: "4", label: "4 guests" },
            { value: "5", label: "5 guests" },
            { value: "6", label: "6 guests" },
            { value: "7", label: "7 guests" },
            { value: "8", label: "8 guests" },
          ],
          certificationOptions: [
            { value: "none", label: "Not certified yet" },
            { value: "open-water", label: "Open Water" },
            { value: "advanced", label: "Advanced Open Water" },
            { value: "rescue", label: "Rescue Diver" },
            { value: "pro", label: "Divemaster or higher" },
          ],
          submitLabel: "Book your stay",
          submittingLabel: "Sending your request…",
          errors: {
            arrival: "Choose your arrival date.",
            departure: "Choose your departure date.",
            departureOrder: "Your departure needs to be after your arrival.",
            divers: "Choose how many guests are coming.",
            certification: "Choose the highest certification in your group.",
            email:
              "Enter an email address so we can reply, like name@example.com.",
            server: `We couldn't send your request. Please try again, or call us on ${phone.label}.`,
          },
          successTitle: "Request received",
          successMessage:
            "Thanks. We'll reply to {email} with available rooms for your dates.",
        },
      },
    },
  ],

  footer: {
    brand: "Malapascua Exotic",
    description:
      "Island dive resort on Bounty Beach, Malapascua. Diving with thresher sharks since the beginning.",
    columns: [
      {
        heading: "The resort",
        links: [
          { label: "Diving", href: page("diving") },
          { label: "Dive rates", href: page("dive-rates") },
          { label: "Go pro", href: page("go-pro") },
          { label: "Rooms", href: page("rooms") },
          { label: "Food and drink", href: page("restaurant-bar") },
        ],
      },
      {
        heading: "Plan your trip",
        links: [
          { label: "Getting here", href: page("getting-here") },
          { label: "Day trips", href: page("attractions") },
          { label: "About us", href: page("about") },
          { label: "Contact us", href: page("contact") },
        ],
      },
    ],
    visit: {
      heading: "Visit us",
      address: [
        "Bounty Beach, Sitio Pasil, Logon",
        "Malapascua, Daanbantayan, Cebu 6013",
      ],
      contact: [phone.label, whatsapp.label, "+63 999 997 6601", email],
    },
    copyright: "© 2026 Malapascua Exotic Island Dive Resort.",
    legalLabel: "Policies and social",
    legal: [{ label: "Privacy policy", href: page("privacy") }],
    social: [
      { label: "Facebook", href: "https://www.facebook.com/malapascua.net/" },
      {
        label: "Instagram",
        href: "https://www.instagram.com/malapascuaexotic/",
      },
    ],
  },

  // Home page only for now: these are the shared placeholder pages, so every link resolves.
  pages: {
    diving: {
      title: "Diving",
      description:
        "Thresher sharks at Kemod Shoal, Gato Island, our own house reef and macro diving around Malapascua Island.",
      eyebrow: "Diving",
      heading: "Diving around Malapascua",
      body: "Our dive sites, with depths, travel times and the certification each one needs, are coming to this page.",
    },
    "dive-rates": {
      title: "Dive rates",
      description:
        "Dive packages, nitrox, equipment rental and extra charges at Malapascua Exotic, in Philippine pesos.",
      eyebrow: "Dive rates",
      heading: "Dive rates",
      body: "The full rate list is coming to this page. The home page shows our dive packages and most popular courses.",
    },
    "go-pro": {
      title: "Go pro",
      description:
        "PADI Divemaster, Instructor Development Course, EFR Instructor, MSDT Prep and IDC Staff Instructor on Malapascua.",
      eyebrow: "Go pro",
      heading: "Make diving your job",
      body: "Our professional courses, from Divemaster to IDC Staff Instructor, are coming to this page.",
    },
    rooms: {
      title: "Rooms",
      description:
        "Superior, Deluxe and Premier rooms, the Seaview Suite and the Ocean Suite on Bounty Beach, breakfast included.",
      eyebrow: "Rooms",
      heading: "Rooms by the beach",
      body: "Photos and details of our five room types are coming to this page. Until then, tell us your dates and we'll reply with what's available.",
    },
    "restaurant-bar": {
      title: "Food and drink",
      description:
        "The Exotic Restaurant, Osteria Pizzeria and One Up Bar on Malapascua Island.",
      eyebrow: "Food and drink",
      heading: "Where to eat and drink",
      body: "Menus for the Exotic Restaurant, the Osteria Pizzeria and the One Up Bar are coming to this page.",
    },
    "getting-here": {
      title: "Getting here",
      description:
        "How to reach Malapascua Island from Mactan Cebu International Airport by private transfer, bus and boat.",
      eyebrow: "Getting here",
      heading: "Getting to Malapascua",
      body: "Step by step directions for private and public transport are coming to this page. The questions on the home page cover the essentials.",
    },
    attractions: {
      title: "Day trips",
      description:
        "Day trips from Malapascua to Gato Island and the white sand bar of Kalanggaman Island.",
      eyebrow: "Day trips",
      heading: "Gato and Kalanggaman",
      body: "Details of our two favourite day trips are coming to this page.",
    },
    about: {
      title: "About us",
      description:
        "How Dik and Cora de Boer opened the first dive resort on Malapascua Island in 1997.",
      eyebrow: "About us",
      heading: "Our story",
      body: "The full story of the resort and the team is coming to this page.",
    },
    contact: {
      title: "Contact us",
      description: `Call ${phone.label} or email ${email}. Bounty Beach, Malapascua Island, Cebu, Philippines.`,
      eyebrow: "Contact us",
      heading: "Get in touch",
      body: `Call us on ${phone.label}, message us on WhatsApp at ${whatsapp.label}, or email ${email}.`,
    },
    privacy: {
      title: "Privacy policy",
      description:
        "How Malapascua Exotic Island Dive Resort handles your personal data.",
      eyebrow: "Policies",
      heading: "Privacy policy",
      // TODO(content): client supplied privacy policy.
      body: "We'll publish our privacy policy here before the site goes live.",
    },
  },
};
