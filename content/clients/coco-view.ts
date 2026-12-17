import type { PhotoImage, SiteContent } from "@/content/types";

/**
 * All copy for the CoCo View Resort redesign demo lives here.
 *
 * content_status: client supplied. Facts (rates, rooms, diving, policies, stats, reviews,
 * contact details) are taken from the client's public site, cocoviewresort.com, as read on
 * 2026-12-15. Headings and sentences are rewritten to fit the copy rules in
 * docs/clients/coco-view/DESIGN.md. Review quotes are verbatim excerpts.
 * TODO(content): their site disagrees with itself in places; confirm with the client:
 * - Fleet size: "6 dive boats, four 50 ft" (Diving page) vs "7 dive boats, five 50 ft" (Dive boats page).
 * - Returning guests: "2012" Coconuts (home page) vs "over 1600" (About page).
 * - Boat dives per day: "3 daily guided boat dives" (home page) vs "2 boat dives daily" (Rates page).
 */

const asset = (file: string) => `/clients/coco-view/${file}`;

const photos = {
  hero: {
    kind: "photo",
    src: asset("hero-turtle.webp"),
    alt: "A hawksbill turtle gliding over sea fans and coral on the reef off CoCo View",
    width: 1920,
    height: 1440,
    focus: "center",
  },
  frontYard: {
    kind: "photo",
    src: asset("front-yard-divers.webp"),
    alt: "Two divers over a coral reef in clear blue water, bubbles rising",
    width: 1024,
    height: 768,
    focus: "left",
  },
  boats: {
    kind: "photo",
    src: asset("dive-boats-dock.webp"),
    alt: "CoCo View's yellow, blue and red dive boats tied up along the resort dock",
    width: 1024,
    height: 768,
    focus: "left",
  },
  overwater: {
    kind: "photo",
    src: asset("overwater-aerial.webp"),
    alt: "Aerial view of the overwater cabanas and bungalows linked by wooden walkways above turquoise water",
    width: 1024,
    height: 768,
    focus: "center",
  },
  resort: {
    kind: "photo",
    src: asset("resort-aerial.webp"),
    alt: "Aerial view of CoCo View Resort on its small key, with the dock, dive boats and overwater cabanas",
    width: 864,
    height: 664,
    focus: "center",
  },
  reefEdge: {
    kind: "photo",
    src: asset("reef-edge-aerial.webp"),
    alt: "",
    width: 1024,
    height: 768,
    focus: "center",
  },
  eagleRay: {
    kind: "photo",
    src: asset("eagle-ray.webp"),
    alt: "A spotted eagle ray flying through open blue water",
    width: 1024,
    height: 768,
    focus: "center",
  },
  seahorse: {
    kind: "photo",
    src: asset("seahorse-diver.webp"),
    alt: "A diver in a pink wetsuit looking at a seahorse clinging to a sea fan",
    width: 1024,
    height: 768,
    focus: "center",
  },
  wreck: {
    kind: "photo",
    src: asset("wreck.webp"),
    alt: "A small wreck on a sandy bottom, its hull covered in growth",
    width: 1024,
    height: 768,
    focus: "center",
  },
  grunts: {
    kind: "photo",
    src: asset("grunts.webp"),
    alt: "Two yellow striped grunts facing each other with mouths open over the reef",
    width: 1024,
    height: 768,
    focus: "center",
  },
  shrimp: {
    kind: "photo",
    src: asset("cleaner-shrimp.webp"),
    alt: "A tiny cleaner shrimp perched on the tentacle of an anemone",
    width: 1024,
    height: 768,
    focus: "center",
  },
} satisfies Record<string, PhotoImage>;

const home = "/coco-view";
const page = (slug: string) => `${home}/${slug}`;
const tollFree = { label: "1-800-510-8164", href: "tel:+18005108164" };
const reservationsEmail = "dro@cocoviewresort.com";

export const cocoView: SiteContent = {
  slug: "coco-view",
  status: "client supplied",
  chrome: "editorial",
  name: "CoCo View Resort",
  shortName: "CoCo View",
  title: "CoCo View Resort · Dive resort on the reef in Roatan, Honduras",
  description:
    "Unlimited shore diving in our Front Yard, guided boat dives and 29 rooms on or over the water on Roatan's south shore. Since 1982.",
  locale: "en_US",
  // No logo file: the nav sets "CoCo View" as a wordmark (DESIGN.md §7, §10).
  // Mirrors docs/clients/coco-view/DESIGN.md §2 (reef night, paper, shallows).
  brand: {
    background: "#0B3A45",
    foreground: "#FBF8F2",
    muted: "#B9CCCF",
    accent: "#9FE3DD",
    mark: { kind: "waves" },
  },

  primaryAction: { label: "Check availability", href: `${home}#book` },

  nav: [
    { label: "Diving", href: page("diving") },
    { label: "Front Yard", href: page("front-yard") },
    { label: "Rooms", href: page("rooms") },
    { label: "Rates", href: page("rates") },
    { label: "Explore Roatan", href: page("explore") },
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
      heading: "This page drifted off the reef",
      body: "The page you're looking for isn't here. Head back to the home page, or tell us your dates and we'll check availability.",
    },
  },

  home: [
    {
      type: "editorialHero",
      content: {
        headline: ["The reef starts", "at your door."],
        subline:
          "CoCo View sits on the edge of the world's second largest barrier reef. Shore dive our Front Yard any hour, day or night, or take a custom boat to Roatan's best sites.",
        proof: {
          text: "The most returned to dive resort in the world",
          star: false,
        },
        image: photos.hero,
      },
    },
    {
      type: "editorialTagline",
      content: {
        lead: "Dive, relax, dine and sleep.",
        rest: "And repeat.",
      },
    },
    {
      type: "editorialServices",
      content: {
        heading: "Everything is a few fin kicks away",
        intro:
          "Your room, the Clubhouse, the dock and the reef are all on one small key, reached only by boat.",
        items: [
          {
            title: "The Front Yard",
            href: page("front-yard"),
            price: "Shore diving 24 hours a day",
            description:
              "Walk in from the dock to CoCo View Wall, Newman's Wall and the 140 ft wreck of the Prince Albert. At dawn, at noon or after dark.",
            linkLabel: "Explore the Front Yard",
            image: photos.frontYard,
          },
          {
            title: "Boat diving",
            href: page("diving"),
            price: "3 guided boat dives a day",
            description:
              "Custom 50 ft boats rebuilt from US Navy hulls, with a mid ship entry straight up through the keel. Moored and drop dives on Roatan's best sites.",
            linkLabel: "See the dive schedule",
            image: photos.boats,
          },
          {
            title: "Sleep over the water",
            href: page("rooms"),
            price: "29 rooms on or over the water",
            description:
              "Overwater bungalows and cabanas, oceanfront rooms, treehouse rooms and beach houses. Every room has a hammock and a view.",
            linkLabel: "Compare rooms",
            image: photos.overwater,
          },
        ],
      },
    },
    {
      type: "features",
      content: {
        eyebrow: "Diving made easy",
        heading: "The easiest place to dive in Roatan",
        intro:
          "Our dive staff make your diving as easy and enjoyable as possible. All that's missing is you.",
        items: [
          {
            icon: "lockers",
            title: "Everything on the dock",
            body: "Dive shop, compressor room, tanks, Nitrox, rinse tanks, showers and your own gear locker, steps from your boat.",
          },
          {
            icon: "waves",
            title: "Unlimited shore diving",
            body: "Air is always ready at our 150 tank rack. Grab a tank and go, whenever you like.",
          },
          {
            icon: "certificate",
            title: "PADI 5 Star on site",
            body: "Dockside Dive Center runs small classes, one on one when possible, and rents gear. Reserve gear ahead.",
          },
          {
            icon: "camera",
            title: "Free photo workshops",
            body: "Photo pro Mickey Charteris hosts free underwater photography workshops for guests on set weeks.",
          },
        ],
      },
    },
    {
      type: "pricing",
      content: {
        eyebrow: "2027 rates",
        heading: "Seven nights, diving included",
        intro:
          "Diver packages per person, based on double occupancy, in US dollars. Choose your room; the diving and meals are the same.",
        includesLabel: "Included",
        groups: [
          {
            title: "Ocean view and Treehouse",
            audience:
              "Ocean view rooms and treehouse rooms among the palms, ideal for solo travelers.",
            rows: [
              {
                label: "High season",
                detail:
                  "Jan 2 to Sept 17 · 14 nights $3,728 · extra night $277",
                price: "$1,914",
                note: "7 nights",
              },
              {
                label: "Value season",
                detail:
                  "Sept 18 to Dec 31 · 14 nights $3,328 · extra night $248",
                price: "$1,714",
                note: "7 nights",
              },
            ],
            includes: [
              "All meals at the Clubhouse",
              "Unlimited shore diving, day and night",
              "Guided boat dives every day",
              "Rooms 22 and 23 have a limited view",
            ],
          },
          {
            title: "Oceanfront",
            audience:
              "Rooms at the water's edge, a few steps from the Clubhouse and dock.",
            rows: [
              {
                label: "High season",
                detail:
                  "Jan 2 to Sept 17 · 14 nights $3,828 · extra night $285",
                price: "$1,964",
                note: "7 nights",
              },
              {
                label: "Value season",
                detail:
                  "Sept 18 to Dec 31 · 14 nights $3,428 · extra night $256",
                price: "$1,764",
                note: "7 nights",
              },
            ],
            includes: [
              "All meals at the Clubhouse",
              "Unlimited shore diving, day and night",
              "Guided boat dives every day",
              "Private patio or deck with a hammock",
            ],
          },
          {
            title: "Over the water",
            audience:
              "Bungalows and cabanas on the water, the Mango Suite and Canal Cottage.",
            rows: [
              {
                label: "High season",
                detail:
                  "Jan 2 to Sept 17 · 14 nights $4,128 · extra night $306",
                price: "$2,114",
                note: "7 nights",
              },
              {
                label: "Value season",
                detail:
                  "Sept 18 to Dec 31 · 14 nights $3,728 · extra night $277",
                price: "$1,914",
                note: "7 nights",
              },
            ],
            includes: [
              "All meals at the Clubhouse",
              "Unlimited shore diving, day and night",
              "Guided boat dives every day",
              "French doors to a private porch over the water",
            ],
          },
        ],
        footnotes: [
          "Rates do not include 19% hotel tax. Non divers deduct $100. CoCo Casa and CoCo Villa beach houses: call for pricing.",
          "Free airport transfers for stays of 5 nights or more. A $200 per person deposit holds your room.",
        ],
        link: { label: "See all rates and seasons", href: page("rates") },
      },
    },
    {
      type: "editorialProof",
      content: {
        heading: "Why guests keep coming back",
        stats: [
          {
            value: "2,012",
            label: "Coconuts: guests who've stayed 5 or more times",
          },
          { value: "425", label: "Species of fish identified at CoCo View" },
          { value: "621", label: "Years our staff have worked here, together" },
          { value: "1,918", label: "Tanks filled in an average week" },
        ],
        // Their reviews carry a headline, not a name, and no guest photo, so the featured review has no avatar.
        featured: {
          quote:
            "Summer camp for scuba divers is the perfect description of this resort. We stayed in bungalow D and thoroughly enjoyed having a porch over the water…The staff is OUTSTANDING and always willing to go above and beyond.",
          name: "Summer camp for divers",
          details: ["Guest review"],
        },
        testimonials: [
          {
            quote:
              "This little place is a hidden gem!…The reef is right outside your front door that you can simply walk off to….The staff treat you special, as if you are family.",
            name: "A hidden gem",
            details: ["Guest review"],
          },
          {
            quote:
              "As a new diver, I felt safe and completely cared for during the dives. Beautiful waters, reefs, and ocean life. The shore diving options were great along with the 2 boat dives offered during the day.",
            name: "Highly recommend and will return",
            details: ["Guest review"],
          },
        ],
      },
    },
    {
      type: "editorialAbout",
      content: {
        heading: "Roatan's most returned to dive resort",
        paragraphs: [
          "Bill and Evelyn Evans founded CoCo View in 1982. For over 40 years we've kept the same tradition of laid back comfort and excellent diving, and kept refining the dive operation around our guests.",
          "We sit on Roatan's protected south shore, where the coral grows in shallow water and the trade winds keep a gentle breeze blowing. A short boat ride separates our small key from the main island, so it stays quiet and secure.",
          "Between dives, the Clubhouse is the heart of the resort: hearty buffets, a well stocked bar, a games room and a lending library, with local musicians and dancers some evenings.",
        ],
        link: { label: "Read our story", href: page("about") },
        mainImage: photos.resort,
        detailImage: photos.boats,
        badge: { label: "Since", value: "1982" },
      },
    },
    {
      type: "gallery",
      content: {
        eyebrow: "Life on the reef",
        heading: "Our dive masters know where they hide",
        intro:
          "Seahorses, frogfish, eagle rays and cleaner shrimp. Bring your camera; there's a camera room and shop by the dock.",
        images: [
          photos.eagleRay,
          photos.seahorse,
          photos.wreck,
          photos.grunts,
          photos.shrimp,
        ],
      },
    },
    {
      type: "editorialFaq",
      content: {
        heading: "Before you come to CoCo View",
        help: {
          before: "Still have a question?",
          link: { label: "Contact us", href: page("contact") },
          // Non-breaking hyphens keep the number on one line.
          after: `or call toll free ${tollFree.label.replace(/-/g, "\u2011")}.`,
        },
        items: [
          {
            question: "How do I get from the airport to the resort?",
            answer:
              "We meet you at Roatan's international airport (RTB), take you by private bus to the landing, then by boat to the resort. Transfers are free for stays of 5 nights or more; send your flight details to our reservation office.",
          },
          {
            question: "Is the shore diving really unlimited?",
            answer:
              "Yes. The Front Yard is open 24 hours a day, seven days a week, to CoCo View Wall, Newman's Wall and the wreck of the Prince Albert. Air is always ready at the tank rack.",
          },
          {
            question: "How does orientation work?",
            answer:
              "Orientation is Saturday at 6 PM upstairs in the Clubhouse, with a short video before dinner. On Sunday at 8:30 AM you do an easy orientation shore dive with a dive master to check your gear and weights. Arriving early on Saturday? You can do the orientation dive that afternoon for $10.",
          },
          {
            question: "Can I rent dive or snorkel gear?",
            answer:
              "Yes, from Dockside Dive Center on our dock. Demand is high, so reserve well before your stay; gear that isn't reserved can't be guaranteed.",
          },
          {
            question: "Can I wear dive gloves?",
            answer:
              "No. We've had a no gloves policy for over 20 years, and our reefs are much better for it.",
          },
          {
            question: "How warm is the water?",
            answer:
              "Between 76 and 86°F through the year. If you're prepared for 78°F, you should be comfortable.",
          },
          {
            question: "Are children welcome?",
            answer:
              "Children 10 and older are welcome, under parental supervision at all times.",
          },
          {
            question: "What are the deposit and cancellation terms?",
            answer:
              "A deposit of $200 per person holds your room and becomes non refundable 120 days before travel. Full payment is due 60 days before travel, and penalties rise as your date gets closer. We strongly recommend trip insurance.",
          },
        ],
      },
    },
    {
      type: "editorialCta",
      content: {
        heading: ["Come see why", "guests keep coming back."],
        subline:
          "Tell us your dates. Our reservation office will reply with room availability, rates for your group and a free airfare quote if you'd like one.",
        footnote: "Free airport transfers for stays of 5 nights or more.",
        secondary: {
          label: `Or call toll free ${tollFree.label}`,
          href: tollFree.href,
        },
        image: { ...photos.reefEdge, alt: "" },
        form: {
          kind: "booking",
          title: "Check availability",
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
            { value: "8", label: "8 or more" },
          ],
          certificationOptions: [
            { value: "none", label: "Snorkeler or non diver" },
            { value: "open-water", label: "Open Water" },
            { value: "advanced", label: "Advanced Open Water" },
            { value: "rescue", label: "Rescue Diver" },
            { value: "pro", label: "Divemaster or higher" },
          ],
          submitLabel: "Check availability",
          submittingLabel: "Checking availability…",
          errors: {
            arrival: "Choose your arrival date.",
            departure: "Choose your departure date.",
            departureOrder: "Departure needs to be after arrival.",
            divers: "Choose how many guests are coming.",
            certification: "Choose the highest certification in your group.",
            email:
              "Enter an email address so we can reply, like name@example.com.",
            server: `We couldn't send your request. Please try again, or call us toll free on ${tollFree.label}.`,
          },
          successTitle: "Request received",
          successMessage:
            "Thanks. Our reservation office will reply to {email} with availability and rates.",
        },
      },
    },
  ],

  footer: {
    brand: "CoCo View Resort",
    description:
      "A dive resort on the edge of the reef, on Roatan's south shore, Honduras. Since 1982.",
    columns: [
      {
        heading: "Dive and stay",
        links: [
          { label: "Diving", href: page("diving") },
          { label: "The Front Yard", href: page("front-yard") },
          { label: "Rooms", href: page("rooms") },
          { label: "Explore Roatan", href: page("explore") },
        ],
      },
      {
        heading: "Plan your trip",
        links: [
          { label: "Rates", href: page("rates") },
          { label: "Getting here", href: page("getting-here") },
          { label: "FAQ", href: page("faq") },
          { label: "About us", href: page("about") },
          { label: "Contact us", href: page("contact") },
        ],
      },
    ],
    visit: {
      heading: "Reservations",
      address: [
        "Direct Reservation Office",
        "CoCo View Resort, Roatan, Honduras",
      ],
      contact: [
        `Toll free (US and Canada) ${tollFree.label}`,
        "Phone 304-948-7506",
        reservationsEmail,
      ],
    },
    copyright:
      "© 2026 CoCo View Resort. Photos by Tim Blanton, Steve Harms, Gerry Wilson, Mark Maddox and our guests.",
    legalLabel: "Policies and social",
    legal: [
      { label: "Deposits and cancellations", href: page("terms") },
      { label: "Privacy policy", href: page("privacy") },
    ],
    social: [
      { label: "Facebook", href: "https://www.facebook.com/CoCoViewResort" },
      {
        label: "CoCo View Divers group",
        href: "https://www.facebook.com/groups/65004045271/",
      },
    ],
  },

  pages: {
    diving: {
      title: "Diving at CoCo View",
      description:
        "Guided morning and afternoon boat dives on custom 50 ft boats, unlimited shore diving and a PADI 5 Star dive center on site in Roatan.",
      eyebrow: "Diving",
      heading: "Diving at CoCo View",
      body: "Our dive schedule, boats, dive sites and courses are coming to this page. Until then, tell us your dates and we'll check availability.",
    },
    "front-yard": {
      title: "The Front Yard",
      description:
        "Walk in, walk out shore diving and snorkeling 24/7 to CoCo View Wall, Newman's Wall and the Prince Albert wreck.",
      eyebrow: "The Front Yard",
      heading: "Walk in, walk out",
      body: "A guide to CoCo View Wall, Newman's Wall and the Prince Albert, by day and by night, is coming to this page.",
    },
    rooms: {
      title: "Rooms",
      description:
        "Overwater bungalows and cabanas, oceanfront rooms, the Mango Suite, treehouse rooms, Canal Cottage and two beach houses.",
      eyebrow: "Rooms",
      heading: "Bungalows, cabanas and oceanfront rooms",
      body: "Photos and details for every room type are coming to this page. All 29 rooms are on or over the water, with air conditioning, a mini fridge and a hammock.",
    },
    rates: {
      title: "Rates",
      description:
        "2026 to 2028 diver and non diver package rates at CoCo View Resort, per person, by room type and season.",
      eyebrow: "Reservations and rates",
      heading: "Rates and seasons",
      body: "The full rate table for 2026 to 2028 is coming to this page. The home page shows every 2027 diver package, and our reservation office is happy to quote your group.",
    },
    explore: {
      title: "Explore Roatan",
      description:
        "Island tours, canopy zip lines, dolphin and shark encounters, sunset cruises and more, booked through the CoCo View front office.",
      eyebrow: "Explore Roatan",
      heading: "A day off the reef",
      body: "Tours and excursions around Roatan, from canopy zip lines to a day trip to Copán, are coming to this page. Our front office books them for you.",
    },
    "getting-here": {
      title: "Getting here",
      description:
        "Direct flights to Roatan (RTB) from Houston, Dallas, Miami, Atlanta, Denver and Toronto, about 2.5 hours from the US.",
      eyebrow: "Getting here",
      heading: "Getting to CoCo View is easy",
      body: "Flights, passports and what to pack are coming to this page. Our reservation office can also give you a free airfare quote.",
    },
    faq: {
      title: "FAQ",
      description:
        "Answers about travel, the resort and diving at CoCo View Resort in Roatan.",
      eyebrow: "FAQ",
      heading: "Questions before you travel",
      body: "The full list of travel, resort and diving questions is coming to this page. The home page answers the most common ones.",
    },
    about: {
      title: "About us",
      description:
        "CoCo View Resort was founded in 1982 on Roatan's south shore and is known as the most returned to dive resort in the world.",
      eyebrow: "About us",
      heading: "There is nothing like CoCo View",
      body: "Our story, from 1982 to today, and the staff who've been here for decades, are coming to this page.",
    },
    contact: {
      title: "Contact us",
      description:
        "Call our Direct Reservation Office toll free on 1-800-510-8164 or email dro@cocoviewresort.com.",
      eyebrow: "Contact us",
      heading: "Talk to our reservation office",
      body: `Call toll free on ${tollFree.label} (US and Canada), 304-948-7506, or email ${reservationsEmail}. Front desk and dive center contacts are coming to this page.`,
    },
    terms: {
      title: "Deposits and cancellations",
      description:
        "Deposit, payment and cancellation terms for stays at CoCo View Resort.",
      eyebrow: "Policies",
      heading: "Deposits and cancellations",
      body: "A $200 per person deposit becomes non refundable 120 days before travel, and full payment is due 60 days before. The full penalty schedule is coming to this page.",
    },
    privacy: {
      title: "Privacy policy",
      description: "How CoCo View Resort handles your personal data.",
      eyebrow: "Policies",
      heading: "Privacy policy",
      // TODO(content): client supplied privacy policy.
      body: "We'll publish our privacy policy here before the site goes live.",
    },
  },
};
