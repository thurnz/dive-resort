import type { PhotoImage, SiteContent } from "@/content/types";

/**
 * All copy for the Cebu Seaview Dive Resort redesign demo lives here.
 *
 * content_status: client supplied. Facts (rates, rooms, dive times, courses, policies, reviews and
 * contact details) are taken from the client's public site, cebu-seaview.com, as read on
 * 2026-12-25. Headings and sentences are rewritten to fit the copy rules in
 * docs/clients/cebu-seaview/DESIGN.md. Reviews are quoted as published there.
 * TODO(content): confirm with the client:
 * - House reef: the home page says coral gardens start after 30 meters and the reef slopes to about 5 meters;
 *   the Fun Diving page says the drop off is about 40 meters out, after a slope to about 4 meters. We show 30 meters to the coral.
 * - Their driving and bus directions still point to "Love's Beach & Dive Resort"; we leave them out.
 * - The spa has been "soon to come" for years, so it isn't mentioned.
 * - Holiday packages (transfers, room and dives together) have no published prices.
 * - Displayed rates are valid until 2027-09-30.
 */

const asset = (file: string) => `/clients/cebu-seaview/${file}`;

const photos = {
  hero: {
    kind: "photo",
    src: asset("hero-reef-aerial.webp"),
    alt: "The resort from above: turquoise reef and two moored dive boats on one side, the pool and rooms right beside them",
    width: 2000,
    height: 1000,
    focus: "left",
  },
  balcony: {
    kind: "photo",
    src: asset("balcony.webp"),
    alt: "A couple relaxing in wicker chairs on a sunny balcony with palm trees behind them",
    width: 1200,
    height: 800,
    focus: "right",
  },
  turtle: {
    kind: "photo",
    src: asset("turtle-divers.webp"),
    alt: "A green turtle swimming over the reef with two divers watching behind it",
    width: 1000,
    height: 667,
    focus: "center-right",
  },
  training: {
    kind: "photo",
    src: asset("pool-training.webp"),
    alt: "Three student divers practicing underwater in the training pool",
    width: 1000,
    height: 667,
    focus: "center",
  },
  pool: {
    kind: "photo",
    src: asset("infinity-pool.webp"),
    alt: "Three guests talking at the edge of the infinity pool, with the sea and distant hills behind",
    width: 1200,
    height: 800,
    focus: "center",
  },
  sunsetDivers: {
    kind: "photo",
    src: asset("sunset-divers.webp"),
    alt: "Two divers wading ashore in silhouette against a golden sunset",
    width: 1000,
    height: 667,
    focus: "right",
  },
  sardines: {
    kind: "photo",
    src: asset("sardine-ball.webp"),
    alt: "A freediver swimming down through a huge school of sardines in clear blue water",
    width: 1000,
    height: 667,
    focus: "center",
  },
  reefWall: {
    kind: "photo",
    src: asset("reef-wall.webp"),
    alt: "Two divers drifting along a wall covered in coral and small reef fish",
    width: 1000,
    height: 667,
    focus: "center",
  },
  moray: {
    kind: "photo",
    src: asset("moray-eel.webp"),
    alt: "A spotted moray eel looking out from under a coral ledge",
    width: 1000,
    height: 750,
    focus: "center",
  },
  breakfast: {
    kind: "photo",
    src: asset("breakfast.webp"),
    alt: "A couple having breakfast at an outdoor table surrounded by greenery",
    width: 1000,
    height: 667,
    focus: "center",
  },
  diveBoat: {
    kind: "photo",
    src: asset("dive-boat.webp"),
    alt: "The Cebu Fun Divers boat full of divers, photographed from the waterline",
    width: 1000,
    height: 750,
    focus: "center",
  },
  sunsetPool: {
    kind: "photo",
    src: asset("sunset-pool.webp"),
    alt: "",
    width: 2000,
    height: 600,
    focus: "center",
  },
} satisfies Record<string, PhotoImage>;

const home = "/cebu-seaview";
const page = (slug: string) => `${home}/${slug}`;
const phone = { label: "+63 32 474 3759", href: "tel:+63324743759" };
const mobile = "+63 956 502 3011";
const email = "info@cebu-seaview.com";

export const cebuSeaview: SiteContent = {
  slug: "cebu-seaview",
  status: "client supplied",
  chrome: "editorial",
  name: "Cebu Seaview Dive Resort",
  shortName: "Cebu Seaview",
  title: "Cebu Seaview Dive Resort · Beachfront diving in Moalboal, Cebu",
  description:
    "A quiet beachfront dive resort in Moalboal, Cebu, with 20 rooms, an infinity pool, a PADI 5 Star Dive Center and a house reef full of turtles.",
  locale: "en_PH",
  // Their sunset logo, as supplied: black lettering, so it sits on the light nav plate (DESIGN.md §7, §10).
  logo: {
    src: asset("logo.png"),
    alt: "Cebu Seaview Dive Resort, home",
    wordmark: { width: 1000, height: 641 },
  },
  // Mirrors docs/clients/cebu-seaview/DESIGN.md §2 (nightfall, linen, footer muted, low sun).
  brand: {
    background: "#122130",
    foreground: "#FFFDFB",
    muted: "#B3C0CC",
    accent: "#FFC678",
    mark: { kind: "logo", file: "clients/cebu-seaview/logo-mark.png" },
  },

  primaryAction: { label: "Make a reservation", href: `${home}#book` },

  nav: [
    { label: "Rooms", href: page("rooms") },
    { label: "Diving", href: page("diving") },
    { label: "PADI courses", href: page("courses") },
    { label: "Dining", href: page("dining") },
    { label: "Rates", href: page("rates") },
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
      heading: "Nothing but open water here",
      body: "The page you're looking for isn't here. Head back to the home page, or tell us your dates and make a reservation.",
    },
  },

  home: [
    {
      type: "editorialHero",
      content: {
        headline: ["The reef starts", "where the resort ends."],
        subline:
          "A quiet beachfront resort in Moalboal, Cebu, with 20 rooms, an infinity pool and its own PADI 5 Star Dive Center. Walk in from the shore and the coral is 30 meters out.",
        proof: { text: "Rooms from PHP 4,700, with breakfast", star: false },
        image: photos.hero,
      },
    },
    {
      type: "editorialTagline",
      content: {
        lead: "Built by divers, for divers.",
        rest: "And for anyone who likes a sunset over the sea.",
      },
    },
    {
      type: "editorialServices",
      content: {
        heading: "Your room, the dive center, the sea",
        intro:
          "Everything is a few steps apart, on quiet grounds close to Moalboal's lively beach strip.",
        items: [
          {
            title: "Rooms",
            href: page("rooms"),
            price: "From PHP 4,700",
            description:
              "Garden and sea view rooms of 25 to 28 sqm, each with its own veranda or balcony, air conditioning and free coffee and tea.",
            linkLabel: "See rooms",
            image: photos.balcony,
          },
          {
            title: "Diving",
            href: page("diving"),
            price: "From PHP 1,900",
            description:
              "Shore dives with turtles, 3 to 4 boat dives a day, and Pescador Island about 15 minutes away, with our in house team, Cebu Fun Divers.",
            linkLabel: "See diving",
            image: photos.turtle,
          },
          {
            title: "Learn to dive",
            href: page("courses"),
            price: "From PHP 3,950",
            description:
              "Practice in our dive pool, then take it to the reef out front. From a first try to Open Water, Rescue and beyond.",
            linkLabel: "See courses",
            image: photos.training,
          },
        ],
      },
    },
    {
      type: "features",
      content: {
        eyebrow: "Why Cebu Seaview",
        heading: "Made for days in the water",
        intro:
          "Good diving close by, and a comfortable place to come back to when you've rinsed your gear.",
        items: [
          {
            icon: "waves",
            title: "Turtles on the house reef",
            body: "Our reef is often called the Turtle Point of Moalboal. It slopes gently, then drops to more than 50 meters.",
          },
          {
            icon: "compass",
            title: "The sardines are close",
            body: "Moalboal's famous sardine ball gathers just around the corner, sometimes with jackfish and tuna hunting at the edges.",
          },
          {
            icon: "drop",
            title: "A pool without chlorine",
            body: "Copper ions and UV light keep the infinity pool clear, and cut chemical use by more than 80%.",
          },
          {
            icon: "basket",
            title: "Dinner by the water",
            body: "Filipino and international dishes in the open air restaurant, and cocktails at Sharky's Bar as the sun goes down.",
          },
        ],
      },
    },
    {
      type: "pricing",
      content: {
        eyebrow: "Rates",
        heading: "Rates for 2026 and 2027",
        intro: "In Philippine pesos. Valid until September 30, 2027.",
        includesLabel: "Included",
        groups: [
          {
            title: "Rooms",
            audience: "Per room, per night, for 2 people.",
            rows: [
              {
                label: "Deluxe Garden",
                detail: "25 sqm, garden view",
                price: "PHP 4,700",
              },
              {
                label: "Deluxe Sea View",
                detail: "25 sqm, balcony",
                price: "PHP 5,200",
              },
              {
                label: "Premium Sea View",
                detail: "28 sqm, veranda and garden",
                price: "PHP 5,700",
              },
              {
                label: "Extra person",
                detail: "Extra mattress, selected rooms only",
                price: "PHP 900",
              },
            ],
            includes: [
              "Breakfast, coffee and tea",
              "Infinity pool and free WiFi",
              "Tax and service charge",
            ],
          },
          {
            title: "Dives",
            audience: "Per person, for certified divers.",
            rows: [
              { label: "Shore dive", price: "PHP 1,900" },
              { label: "Boat dive", price: "PHP 2,100" },
              { label: "5 dives", price: "PHP 9,975" },
              { label: "10 dives", price: "PHP 18,900" },
              { label: "20 dives", price: "PHP 35,700" },
            ],
            includes: ["Dive guide", "Air tank", "Weights"],
          },
          {
            title: "PADI courses",
            audience: "Per person, taught by Cebu Fun Divers.",
            rows: [
              { label: "Discover Scuba", price: "PHP 3,950" },
              {
                label: "Open Water Diver",
                detail: "3 days",
                price: "PHP 24,900",
              },
              {
                label: "Advanced Open Water",
                detail: "2 days",
                price: "PHP 20,900",
              },
              { label: "Enriched Air Nitrox", price: "PHP 12,550" },
              {
                label: "Rescue Diver",
                detail: "3 days",
                price: "PHP 25,900",
              },
            ],
            includes: [
              "PADI eLearning and certification fees",
              "Equipment rental",
              "Marine park fees",
            ],
          },
        ],
        footnotes: [
          "For dives, add the marine park fee of PHP 100 per dive. A full set of rental gear is PHP 350 per dive; nitrox is PHP 300 per tank.",
          "Private transfer from the airport or Cebu City: PHP 4,000 one way by car for 1 to 2 divers, PHP 6,500 by van for 3 to 6.",
        ],
        link: { label: "See all rates", href: page("rates") },
      },
    },
    {
      type: "editorialProof",
      content: {
        heading: "What guests say",
        stats: [
          { value: "20", label: "Rooms, so it stays quiet" },
          { value: "30 m", label: "From the shore to the coral gardens" },
          { value: "15 min", label: "By boat to Pescador Island" },
          { value: "13", label: "Dive sites on our list" },
        ],
        featured: {
          quote:
            "Amazing! Completed our PADI Open Water here, our instructor Rene was a legend and even did our qualifying dive with millions of sardines!",
          name: "Elizabeth",
          details: ["Guest review"],
        },
        testimonials: [
          {
            quote:
              "Very friendly staff with nice crisp new facilities. Quiet place, set slightly out of the hustle and bustle but still very close to local restaurants and beach.",
            name: "Brinley",
            details: ["United Kingdom"],
          },
          {
            quote:
              "The team (housekeeping, kitchen, dive centre) is exceptional. They’re absolutely a fun yet professional bunch.",
            name: "Lin",
            details: ["Singapore"],
          },
        ],
      },
    },
    {
      type: "editorialAbout",
      content: {
        heading: "Quiet grounds on the sunset side of Cebu",
        paragraphs: [
          "Cebu Seaview sits right on the shore of Moalboal, on Cebu's west coast, looking out over the Tañon Strait Protected Seascape.",
          "The buildings are spread over wide tropical gardens, and the water's edge is only footsteps from your room and the dive center. It's calm here, yet the bars and restaurants of Panagsama Beach are close by.",
          "Not diving today? Snorkel from the shore, go island hopping on an outrigger boat, join a canyoning tour, or stay by the pool with a drink.",
        ],
        link: { label: "About the resort", href: page("about") },
        mainImage: photos.pool,
        detailImage: photos.sunsetDivers,
        badge: { label: "PADI", value: "5 Star" },
      },
    },
    {
      type: "gallery",
      content: {
        eyebrow: "Moalboal",
        heading: "Between the sardines and breakfast",
        intro:
          "Coral walls, thousands of sardines, shy morays, and a table in the garden when you're back.",
        images: [
          photos.sardines,
          photos.reefWall,
          photos.moray,
          photos.diveBoat,
          photos.breakfast,
        ],
      },
    },
    {
      type: "editorialFaq",
      content: {
        heading: "Before you book",
        help: {
          before: "Still have a question?",
          link: { label: "Contact us", href: page("contact") },
          // Non-breaking spaces keep the phone number on one line.
          after: `or call ${phone.label.replace(/ /g, "\u00a0")}.`,
        },
        items: [
          {
            question: "How do I get to the resort?",
            answer:
              "Fly to Mactan Cebu International Airport. We can arrange a private transfer from the airport, the port or your hotel in Cebu City straight to our door: PHP 4,000 one way for 1 to 2 divers, or PHP 6,500 for 3 to 6.",
          },
          {
            question: "What time do the boats leave?",
            answer:
              "Regular boat dives go at 9 AM, 12 noon and 2:30 PM. Sunset and night dives run on request. Most dive sites are 10 to 20 minutes away.",
          },
          {
            question: "Can I dive the house reef on my own?",
            answer:
              "Yes, with a buddy, an advanced certification and an orientation dive with one of our team first. You also file a dive plan at the front desk and should carry a surface marker buoy.",
          },
          {
            question: "I've never dived. Can I try it?",
            answer:
              "Yes. Discover Scuba runs daily: we cover the basics, practice a few skills in the dive pool, then go out to the reef together.",
          },
          {
            question: "How long does the Open Water course take?",
            answer:
              "Three days, depending on how you get on, plus a day to rest before you fly. You can start the PADI eLearning at home. The minimum age is 10.",
          },
          {
            question: "What does it take to confirm a room?",
            answer: "A 20% deposit. The rest is due 14 days before you arrive.",
          },
          {
            question: "What if I need to cancel my room?",
            answer:
              "Cancel 15 days or more before arrival for a full refund, minus bank charges. From 14 to 8 days before, the fee is 20%. From 7 days before, there is no refund. Dives and courses have their own policy.",
          },
          {
            question: "When are check in and check out?",
            answer: "Check in from 2 PM and check out by 11 AM.",
          },
        ],
      },
    },
    {
      type: "editorialCta",
      content: {
        heading: ["Stay for", "the sunset."],
        subline:
          "Tell us your dates and how you dive. We'll reply with available rooms and help you plan your dives and transfer.",
        footnote: "Our team answers 7 days a week",
        secondary: {
          label: `Or call ${phone.label}`,
          href: phone.href,
        },
        image: photos.sunsetPool,
        form: {
          kind: "booking",
          title: "Make a reservation",
          labels: {
            arrival: "Check in",
            departure: "Check out",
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
          submitLabel: "Make a reservation",
          submittingLabel: "Sending your request…",
          errors: {
            arrival: "Choose your check in date.",
            departure: "Choose your check out date.",
            departureOrder: "Check out needs to be after check in.",
            divers: "Choose how many guests are coming.",
            certification: "Choose the highest certification in your group.",
            email:
              "Enter an email address so we can reply, like name@example.com.",
            server: `We couldn't send your request. Please try again, or call us on ${phone.label}.`,
          },
          successTitle: "Request received",
          successMessage:
            "Thanks. We'll reply to {email} with available rooms and how to confirm with a deposit.",
        },
      },
    },
  ],

  footer: {
    brand: "Cebu Seaview",
    description:
      "Beachfront dive resort in Moalboal, Cebu. Home of Cebu Fun Divers, a PADI 5 Star Dive Center.",
    columns: [
      {
        heading: "The resort",
        links: [
          { label: "Rooms", href: page("rooms") },
          { label: "Diving", href: page("diving") },
          { label: "PADI courses", href: page("courses") },
          { label: "Dining", href: page("dining") },
        ],
      },
      {
        heading: "Plan your trip",
        links: [
          { label: "Rates", href: page("rates") },
          { label: "Things to do", href: page("leisure") },
          { label: "About us", href: page("about") },
          { label: "Contact us", href: page("contact") },
        ],
      },
    ],
    visit: {
      heading: "Visit us",
      address: ["Sitio Talisay, Panagsama Beach", "Moalboal, Cebu 6032"],
      contact: [phone.label, mobile, email],
    },
    copyright: "© 2026 Cebu Seaview Dive Resort.",
    legalLabel: "Policies and social",
    legal: [
      { label: "Booking and cancellation", href: page("booking-policy") },
      { label: "Privacy policy", href: page("privacy") },
    ],
    social: [
      { label: "Facebook", href: "https://www.facebook.com/cebuseaview" },
    ],
  },

  // Home page only for now: these are the shared placeholder pages, so every link resolves.
  pages: {
    rooms: {
      title: "Rooms",
      description:
        "Deluxe Garden, Deluxe Sea View and Premium Sea View rooms in Moalboal, Cebu, with breakfast and a private veranda or balcony.",
      eyebrow: "Rooms",
      heading: "Rooms by the sea",
      body: "Photos and details of our three room types are coming to this page. Until then, tell us your dates and we'll reply with what's available.",
    },
    diving: {
      title: "Diving",
      description:
        "House reef, sardine ball and Pescador Island dives in Moalboal with Cebu Fun Divers, our PADI 5 Star Dive Center.",
      eyebrow: "Diving",
      heading: "Diving in Moalboal",
      body: "Our dive sites, boat times and shore diving guidelines are coming to this page.",
    },
    courses: {
      title: "PADI courses",
      description:
        "Discover Scuba, Open Water, Advanced, Rescue and specialty PADI courses in Moalboal, Cebu.",
      eyebrow: "PADI courses",
      heading: "Learn to dive in Moalboal",
      body: "Course details and prerequisites are coming to this page. The home page shows our most popular courses and their rates.",
    },
    dining: {
      title: "Dining",
      description:
        "The open air restaurant and Sharky's Bar at Cebu Seaview Dive Resort, with sea and sunset views.",
      eyebrow: "Dining",
      heading: "Restaurant and Sharky's Bar",
      body: "Our menus and opening hours are coming to this page.",
    },
    rates: {
      title: "Rates",
      description:
        "Room, dive, course and transfer rates at Cebu Seaview Dive Resort, valid until September 30, 2027.",
      eyebrow: "Rates",
      heading: "Rates",
      body: "The full rate list is coming to this page. The home page shows our rooms, dives and most popular courses.",
    },
    leisure: {
      title: "Things to do",
      description:
        "Canyoning, trekking, bike tours, snorkeling and island hopping around Moalboal, Cebu.",
      eyebrow: "Things to do",
      heading: "Days out of the water",
      body: "Canyoning, trekking and electric bike tours with Planet Action Adventure are coming to this page.",
    },
    about: {
      title: "About us",
      description:
        "Cebu Seaview Dive Resort is a quiet beachfront resort on the Tañon Strait in Moalboal, Cebu.",
      eyebrow: "About us",
      heading: "About the resort",
      body: "More about the resort, the team and how to get here is coming to this page.",
    },
    contact: {
      title: "Contact us",
      description: `Call ${phone.label} or email ${email}. Sitio Talisay, Panagsama Beach, Moalboal, Cebu.`,
      eyebrow: "Contact us",
      heading: "Get in touch",
      body: `Call us on ${phone.label} or ${mobile}, or email ${email}. Our team answers 7 days a week.`,
    },
    "booking-policy": {
      title: "Booking and cancellation",
      description:
        "Deposit, payment and cancellation terms for rooms at Cebu Seaview Dive Resort.",
      eyebrow: "Policies",
      heading: "Booking and cancellation policy",
      body: "The full policy is coming to this page. The questions on the home page cover deposits and cancellations for rooms.",
    },
    privacy: {
      title: "Privacy policy",
      description: "How Cebu Seaview Dive Resort handles your personal data.",
      eyebrow: "Policies",
      heading: "Privacy policy",
      // TODO(content): client supplied privacy policy.
      body: "We'll publish our privacy policy here before the site goes live.",
    },
  },
};
