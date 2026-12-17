import type { PhotoImage, SiteContent } from "@/content/types";

/**
 * All copy for the Wall to Wall Diving redesign demo lives here.
 *
 * content_status: client supplied. Facts (rates, boats, courses, dive times, crew, sites and
 * contact details) are taken from the client's public site, walltowalldiving.com, as read on
 * 2026-12-15. Headings and sentences are rewritten to fit the copy rules in
 * docs/clients/wall-to-wall/DESIGN.md.
 * TODO(content): their site disagrees with itself in places; confirm with the client:
 * - Prices: the Rates page and the online Reservation form differ (2 tank dive $135 vs $130,
 *   2 x 2 tank package $260 vs $250, Discover Scuba $140 vs $130, full Open Water $700 vs $650,
 *   2 tank charter for 6 or fewer $850 vs $800, 3 tank charter $1,500 vs $1,300). We show the Rates page.
 * - BCD and regulator day rates are missing on the Rates page ($15 each on the Reservation form).
 * TODO(content): no current reviews on their site, only a 2021 Tripadvisor widget image
 * (217 reviews). Ask the client for current review numbers and a few quotes they're happy to publish.
 */

const asset = (file: string) => `/clients/wall-to-wall/${file}`;

const photos = {
  hero: {
    kind: "photo",
    src: asset("hero-eagle-ray-wall.webp"),
    alt: "A spotted eagle ray gliding past a coral covered wall into deep blue water",
    width: 1920,
    height: 1440,
    focus: "right",
  },
  boatDeck: {
    kind: "photo",
    src: asset("boat-deck-underway.webp"),
    alt: "Divers relaxing on the shaded deck of a Wall to Wall boat as it speeds over turquoise water",
    width: 1440,
    height: 953,
    focus: "center",
  },
  porthole: {
    kind: "photo",
    src: asset("porthole-diver.webp"),
    alt: "A diver smiling through a round porthole inside a wreck",
    width: 1440,
    height: 1080,
    focus: "center",
  },
  tursiops: {
    kind: "photo",
    src: asset("tursiops-beach.webp"),
    alt: "The dive boat Tursiops anchored in clear shallow water off a beach, guests on board",
    width: 1440,
    height: 1080,
    focus: "center",
  },
  giles: {
    kind: "photo",
    src: asset("giles.webp"),
    alt: "Giles Charlton-Jones, founder of Wall to Wall Diving, smiling in a Wall to Wall shirt",
    width: 800,
    height: 800,
    focus: "top",
  },
  kittiwake: {
    kind: "photo",
    src: asset("kittiwake-jacks.webp"),
    alt: "A school of horse eye jacks swirling around the mast of the Kittiwake wreck, sunlight above",
    width: 1440,
    height: 1080,
    focus: "center",
  },
  hawksbill: {
    kind: "photo",
    src: asset("hawksbill.webp"),
    alt: "A hawksbill turtle swimming over sand and coral",
    width: 1200,
    height: 876,
    focus: "center",
  },
  bristleStar: {
    kind: "photo",
    src: asset("bristle-star.webp"),
    alt: "A bright red brittle star spread across a brown sponge",
    width: 1200,
    height: 840,
    focus: "center",
  },
  shrimp: {
    kind: "photo",
    src: asset("cleaner-shrimp.webp"),
    alt: "A spotted cleaner shrimp perched in a green anemone",
    width: 1200,
    height: 798,
    focus: "center",
  },
  eagleRay: {
    kind: "photo",
    src: asset("eagle-ray-blue.webp"),
    alt: "A spotted eagle ray flying through open blue water",
    width: 1200,
    height: 900,
    focus: "center",
  },
  aerial: {
    kind: "photo",
    src: asset("chelonia-kittiwake-aerial.webp"),
    alt: "",
    width: 1440,
    height: 1080,
    focus: "center",
  },
} satisfies Record<string, PhotoImage>;

const home = "/wall-to-wall";
const page = (slug: string) => `${home}/${slug}`;
const phone = { label: "+1 345 916 6408", href: "tel:+13459166408" };
const email = "info@walltowalldiving.com";

export const wallToWall: SiteContent = {
  slug: "wall-to-wall",
  status: "client supplied",
  chrome: "editorial",
  name: "Wall to Wall Diving",
  shortName: "Wall to Wall",
  title: "Wall to Wall Diving · Small group boat diving in Grand Cayman",
  description:
    "Personally guided boat dives and private PADI courses on Grand Cayman, with a maximum of 8 divers on our custom 36 ft and 32 ft boats. Since 2001.",
  locale: "en_US",
  // Their favicon diver, recolored to the brand orange (DESIGN.md §7, §10).
  logo: { src: asset("diver-mark.png"), alt: "" },
  // Mirrors docs/clients/wall-to-wall/DESIGN.md §2 (night dive, surface light, haze, shallow blue).
  brand: {
    background: "#04101F",
    foreground: "#F2F6FB",
    muted: "#9DAEC6",
    accent: "#6CC6F2",
    mark: { kind: "logo", file: "clients/wall-to-wall/diver-mark.png" },
  },

  primaryAction: { label: "Reserve your dive", href: `${home}#book` },

  nav: [
    { label: "Diving", href: page("diving") },
    { label: "Courses", href: page("courses") },
    { label: "Charters", href: page("charters") },
    { label: "Rates", href: page("rates") },
    { label: "Our crew", href: page("crew") },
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
      heading: "This page went over the wall",
      body: "The page you're looking for isn't here. Head back to the home page, or tell us your dates and reserve your dive.",
    },
  },

  home: [
    {
      type: "editorialHero",
      content: {
        headline: ["Big boats.", "Small groups."],
        subline:
          "Personally guided diving on Grand Cayman's walls, reefs and wrecks, with never more than 8 divers on our custom 36 ft and 32 ft boats. Beginners and expert divers welcome.",
        proof: {
          text: "Free pickup from Seven Mile Beach hotels and condos",
          star: false,
        },
        image: photos.hero,
      },
    },
    {
      type: "editorialTagline",
      content: {
        lead: "Uncrowded. Unhurried.",
        rest: "Unrivaled.",
      },
    },
    {
      type: "editorialServices",
      content: {
        heading: "Every side of the island, your way",
        intro:
          "Choose 1, 2 or 3 tank trips to the West, North, South and East walls, learn to dive in a private course, or take a boat for your own group.",
        items: [
          {
            title: "Boat diving",
            href: page("diving"),
            price: "1, 2 or 3 tank trips from $80",
            description:
              "An instructor guides every dive to point out the critters, and dive computers are free. Walls, reefs, Stingray City and the Kittiwake.",
            linkLabel: "See the trips",
            image: photos.boatDeck,
          },
          {
            title: "PADI courses",
            href: page("courses"),
            price: "Every course is private",
            description:
              "From Discover Scuba Diving to Divemaster, at your own pace. Do the theory online with PADI eLearning before you fly.",
            linkLabel: "Compare courses",
            image: photos.porthole,
          },
          {
            title: "Private charters",
            href: page("charters"),
            price: "2 tank charters from $850",
            description:
              "A boat and crew for your family or friends. We can even pick you up from the beach at many hotels and condos.",
            linkLabel: "Plan a charter",
            image: photos.tursiops,
          },
        ],
      },
    },
    {
      type: "features",
      content: {
        eyebrow: "Why Wall to Wall",
        heading: "All the comfort of a big boat, none of the crowd",
        intro:
          "We designed our boats ourselves, then kept the groups small. You get room to relax on deck and space on the reef.",
        items: [
          {
            icon: "users-three",
            title: "8 divers, never more",
            body: "Our boats are large, but regular trips take 8 divers at most, so you're never crowded above or below the water.",
          },
          {
            icon: "timer",
            title: "Longer bottom times",
            body: "Every dive is a computer profile, with a longer surface interval before the second. No computer? We lend you one, free.",
          },
          {
            icon: "van",
            title: "Free hotel pickup",
            body: "We collect you from any Seven Mile Beach hotel or condo, or you can park at our docks. Your gear is set up on the boat.",
          },
          {
            icon: "camera",
            title: "Made for photographers",
            body: "Camera tables and rinse buckets on board, freshwater showers, and fish ID books for the surface interval.",
          },
        ],
      },
    },
    {
      type: "pricing",
      content: {
        eyebrow: "Rates",
        heading: "Clear prices, better by the day",
        intro: "Per person, in US dollars.",
        includesLabel: "Included",
        groups: [
          {
            title: "Boat dives",
            audience: "Guided by an instructor on every dive.",
            rows: [
              { label: "1 tank dive", price: "$80" },
              {
                label: "2 tank dive",
                detail: "Morning or afternoon trip",
                price: "$135",
              },
              { label: "Stingray City dive", detail: "1 tank", price: "$90" },
              {
                label: "Night dive",
                detail: "1 tank, light included",
                price: "$95",
              },
              {
                label: "Cayman Rover",
                detail: "3 tanks, lunch included",
                price: "$195",
              },
            ],
            includes: [
              "Dive computer, free",
              "Pickup from Seven Mile Beach",
              "Snacks and cold water on board",
            ],
          },
          {
            title: "Dive packages",
            audience:
              "Several 2 tank boat dives. The more you dive, the less each costs.",
            rows: [
              { label: "2 × 2 tank dives", price: "$260" },
              { label: "3 × 2 tank dives", price: "$380" },
              { label: "4 × 2 tank dives", price: "$500" },
              { label: "5 × 2 tank dives", price: "$600" },
              {
                label: "6 or more",
                price: "$115",
                note: "per 2 tank dive",
              },
            ],
            includes: [
              "Combine with specialty dives; ask us",
              "Multi day discounts on rental gear",
              "Dive computer, free",
            ],
          },
          {
            title: "PADI courses",
            audience: "Private instruction, at your pace.",
            rows: [
              {
                label: "Discover Scuba Diving",
                detail: "Half day, ending on the reef",
                price: "$140",
              },
              {
                label: "Open Water Diver",
                detail: "Full course",
                price: "$700",
              },
              {
                label: "Open Water referral",
                detail: "Your 4 open water dives",
                price: "$450",
              },
              {
                label: "Rescue Diver",
                detail: "After eLearning",
                price: "$395",
              },
            ],
            includes: [
              "One instructor for you or your group",
              "PADI eLearning before you fly",
              "Minimum age 10 for Open Water",
            ],
          },
        ],
        footnotes: [
          "Full rental gear $50 a day. Nitrox $15 a tank. Kittiwake wreck dive park fee $20.",
          "Private charters from $550 for a 1 tank trip, up to 8 divers. Multi day charter discounts available.",
        ],
        link: { label: "See all rates", href: page("rates") },
      },
    },
    {
      type: "editorialProof",
      content: {
        heading: "Small by design",
        stats: [
          { value: "2001", label: "The year Giles and Deanna started" },
          { value: "8", label: "Divers at most on a regular trip" },
          { value: "2", label: "Custom built boats, 36 ft and 32 ft" },
          { value: "234", label: "Moored dive sites around Grand Cayman" },
        ],
        // TODO(content): add a featured review and testimonials once the client supplies current reviews.
      },
    },
    {
      type: "editorialAbout",
      content: {
        heading: "A husband and wife dream, since 2001",
        paragraphs: [
          "Giles and Deanna Charlton-Jones met in Grand Cayman while working together at Bob Soto's Diving, and started Wall to Wall Diving in 2001.",
          "The idea was simple: take small numbers of divers, give them as much bottom time as possible, help them learn as much as they want about the marine life, and do it all as comfortably and safely as we can.",
          "Giles has been instructing and guiding in Cayman since 1995. Today he dives with Steve, Fredrikke and Matt, a crew who love what they do.",
        ],
        link: { label: "Meet the crew", href: page("crew") },
        mainImage: photos.boatDeck,
        detailImage: photos.giles,
        badge: { label: "Since", value: "2001" },
      },
    },
    {
      type: "gallery",
      content: {
        eyebrow: "Below the surface",
        heading: "Walls, wrecks and the critters on them",
        intro:
          "Horse eye jacks on the Kittiwake, hawksbills, eagle rays and the small things our instructors love to point out.",
        images: [
          photos.kittiwake,
          photos.hawksbill,
          photos.bristleStar,
          photos.shrimp,
          photos.eagleRay,
        ],
      },
    },
    {
      type: "editorialFaq",
      content: {
        heading: "Before your first dive with us",
        help: {
          before: "Still have a question?",
          link: { label: "Contact us", href: page("contact") },
          // Non-breaking spaces keep the phone number on one line.
          after: `or call ${phone.label.replace(/ /g, "\u00a0")}.`,
        },
        items: [
          {
            question: "Do you pick us up?",
            answer:
              "Yes, free from any Seven Mile Beach hotel or condo. If you'd rather drive, we have parking at our docks. For private charters we can often pick you up straight from the beach.",
          },
          {
            question: "What time do the boats leave?",
            answer:
              "Morning 2 tank trips leave around 8 AM and return around 11:30 AM. Afternoon trips leave around 12:45 PM and return around 4 to 4:30 PM.",
          },
          {
            question: "Where do trips leave from?",
            answer:
              "From our dock at the Atlantis Dive Centre, 37 Seafarers Way in George Town, and from the Cayman Islands Yacht Club.",
          },
          {
            question: "I don't have a dive computer. Is that a problem?",
            answer:
              "Not at all. We lend you one free of charge on every boat dive, with a quick lesson on how to use it.",
          },
          {
            question: "What rental gear do you have?",
            answer:
              "Scubapro regulators, Aqualung and Scubapro BCDs with integrated weights (no weight belts), Scubapro fins and wetsuits, and masks to fit all face shapes. Full gear is $50 a day, with discounts for multiple days.",
          },
          {
            question: "Can I dive the Kittiwake without a wreck certification?",
            answer:
              "Yes. The wreck is very diver friendly; without a wreck certification you follow our instructors. The dive park fee is $20.",
          },
          {
            question: "Can I start my course at home?",
            answer:
              "Yes. Do the PADI eLearning before you travel and select Wall to Wall Diving as your dive shop. We'll be notified, then you contact us to book your dives.",
          },
          {
            question: "When is the North wall at its best?",
            answer:
              "In summer. Strong northeasterly winds in winter make North wall sites like Ghost Mountain and Tarpon Alley harder to reach.",
          },
        ],
      },
    },
    {
      type: "editorialCta",
      content: {
        heading: ["Jump into", "our world."],
        subline:
          "Tell us your dates and which dives or course you'd like. We'll confirm your trip and send the liability release and medical forms.",
        footnote: "Free pickup from Seven Mile Beach hotels and condos.",
        secondary: {
          label: `Or call ${phone.label}`,
          href: phone.href,
        },
        image: photos.aerial,
        form: {
          kind: "booking",
          title: "Reserve your dive",
          labels: {
            arrival: "First dive day",
            departure: "Last dive day",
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
            { value: "8", label: "8 divers" },
          ],
          certificationOptions: [
            { value: "none", label: "Not certified yet" },
            { value: "open-water", label: "Open Water" },
            { value: "advanced", label: "Advanced Open Water" },
            { value: "rescue", label: "Rescue Diver" },
            { value: "pro", label: "Divemaster or higher" },
          ],
          submitLabel: "Reserve your dive",
          submittingLabel: "Sending your request…",
          errors: {
            arrival: "Choose your first dive day.",
            departure: "Choose your last dive day.",
            departureOrder: "Your last dive day needs to be after the first.",
            divers: "Choose how many divers are coming.",
            certification: "Choose the highest certification in your group.",
            email:
              "Enter an email address so we can reply, like name@example.com.",
            server: `We couldn't send your request. Please try again, or call us on ${phone.label}.`,
          },
          successTitle: "Request received",
          successMessage:
            "Thanks. We'll reply to {email} to confirm your dives and send the forms to fill in before you come.",
        },
      },
    },
  ],

  footer: {
    brand: "Wall to Wall Diving",
    description:
      "Personally guided boat diving and private PADI courses on Grand Cayman, since 2001.",
    columns: [
      {
        heading: "Dive with us",
        links: [
          { label: "Boat diving", href: page("diving") },
          { label: "PADI courses", href: page("courses") },
          { label: "Private charters", href: page("charters") },
          { label: "Equipment rental", href: page("rental") },
          { label: "Our boats", href: page("boats") },
        ],
      },
      {
        heading: "Plan your trip",
        links: [
          { label: "Rates", href: page("rates") },
          { label: "Top 10 dive sites", href: page("dive-sites") },
          { label: "Our crew", href: page("crew") },
          { label: "Contact us", href: page("contact") },
        ],
      },
    ],
    visit: {
      heading: "Visit us",
      address: [
        "Atlantis Dive Centre, 37 Seafarers Way",
        "George Town, Grand Cayman KY1-1206",
      ],
      contact: [phone.label, email],
    },
    copyright: "© 2026 Wall to Wall Diving, Grand Cayman.",
    legalLabel: "Policies and social",
    legal: [
      { label: "Terms and conditions", href: page("terms") },
      { label: "Privacy policy", href: page("privacy") },
    ],
    social: [
      { label: "Facebook", href: "https://www.facebook.com/WalltoWallDiving" },
      {
        label: "Instagram",
        href: "https://www.instagram.com/WalltoWallDiving/",
      },
    ],
  },

  pages: {
    diving: {
      title: "Boat diving",
      description:
        "1, 2 and 3 tank guided boat dives to the walls, reefs and wrecks on every side of Grand Cayman, with a maximum of 8 divers.",
      eyebrow: "Boat diving",
      heading: "Boat diving in Grand Cayman",
      body: "Trip times, dive sites and what a day on our boats looks like are coming to this page. Until then, tell us your dates and reserve your dive.",
    },
    courses: {
      title: "PADI courses",
      description:
        "Private PADI courses from Discover Scuba Diving to Divemaster in Grand Cayman, with PADI eLearning.",
      eyebrow: "PADI courses",
      heading: "Learn to dive, privately",
      body: "Course details, from Discover Scuba Diving to Divemaster, are coming to this page. Every course is private, at your own pace.",
    },
    charters: {
      title: "Private charters",
      description:
        "Private 1, 2 and 3 tank dive charters and snorkel charters on our custom boats in Grand Cayman.",
      eyebrow: "Private charters",
      heading: "A boat of your own",
      body: "Charter options for families and groups are coming to this page. 2 tank charters start at $850 for up to 6 divers.",
    },
    rental: {
      title: "Equipment rental",
      description:
        "Scubapro and Aqualung rental gear, free dive computers and GoPro rental at Wall to Wall Diving.",
      eyebrow: "Equipment rental",
      heading: "Equipment rental",
      body: "Our full rental list is coming to this page. Dive computers are free on every boat dive.",
    },
    boats: {
      title: "Our boats",
      description:
        "Tursiops and Chelonia, our custom built 32 ft and 36 ft dive boats with showers, camera tables and long ladders.",
      eyebrow: "Our boats",
      heading: "Tursiops and Chelonia",
      body: "Photos and details of our two custom built boats are coming to this page.",
    },
    rates: {
      title: "Rates",
      description:
        "Boat dive, package, charter, course and rental rates at Wall to Wall Diving, in US dollars.",
      eyebrow: "Rates",
      heading: "Rates",
      body: "The full rate list is coming to this page. The home page shows our boat dives, packages and most popular courses.",
    },
    "dive-sites": {
      title: "Top 10 dive sites",
      description:
        "Our crew's favourite Grand Cayman dive sites, from Ghost Mountain and Eagle Ray Pass to the Kittiwake and Big Tunnels.",
      eyebrow: "Dive sites",
      heading: "Our top 10 dive sites",
      body: "Our favourite sites around Grand Cayman, from Northwest Point Drop-off to Charlie's Caverns, are coming to this page.",
    },
    crew: {
      title: "Our crew",
      description:
        "Meet Giles, Steve, Fredrikke and Matt, the crew at Wall to Wall Diving in Grand Cayman.",
      eyebrow: "Our crew",
      heading: "Meet the crew",
      body: "Our crew's stories are coming to this page.",
    },
    contact: {
      title: "Contact us",
      description: `Call ${phone.label} or email ${email}. Atlantis Dive Centre, 37 Seafarers Way, George Town, Grand Cayman.`,
      eyebrow: "Contact us",
      heading: "Get in touch",
      body: `Call us on ${phone.label}, email ${email}, or visit our shop at the Atlantis Dive Centre, 37 Seafarers Way, George Town.`,
    },
    terms: {
      title: "Terms and conditions",
      description: "Booking terms and conditions for Wall to Wall Diving.",
      eyebrow: "Policies",
      heading: "Terms and conditions",
      // TODO(content): client supplied terms; their current page is empty.
      body: "We'll publish our booking terms here before the site goes live.",
    },
    privacy: {
      title: "Privacy policy",
      description: "How Wall to Wall Diving handles your personal data.",
      eyebrow: "Policies",
      heading: "Privacy policy",
      // TODO(content): client supplied privacy policy.
      body: "We'll publish our privacy policy here before the site goes live.",
    },
  },
};
