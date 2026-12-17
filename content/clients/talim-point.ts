import type { SiteContent } from "@/content/types";

/**
 * All copy for the Talim Point demo lives here.
 *
 * content_status: sample. Every price, stat, name, review, address and contact
 * detail below is SAMPLE CONTENT taken from the design mockup. Replace each one
 * with facts supplied by the client before anything goes live.
 * Values that must never ship as is are written as {{placeholders}}.
 */
export const talimPoint: SiteContent = {
  slug: "talim-point",
  chrome: "editorial",
  status: "sample",
  name: "Talim Point Dive Resort",
  shortName: "Talim Point",
  title: "Talim Point Dive Resort · Anilao, Batangas",
  description:
    "Small group boat dives on the walls and macro sites of Anilao, PADI courses for every level, and rooms thirty steps from the dive deck.",
  locale: "en_PH",
  wordmarkSub: "Dive resort",
  // Mirrors DESIGN.md §2 (abyss, foam, mist, sand) for generated icons and Open Graph images.
  brand: {
    background: "#04121A",
    foreground: "#F2F7F8",
    muted: "#C9DCE2",
    accent: "#E6C190",
    mark: { kind: "waves" },
  },

  primaryAction: { label: "Check availability", href: "/talim-point#book" },

  nav: [
    { label: "Diving", href: "/talim-point/diving" },
    { label: "Courses", href: "/talim-point/courses" },
    { label: "Stay", href: "/talim-point/stay" },
    { label: "Gallery", href: "/talim-point/gallery" },
    { label: "About", href: "/talim-point/about" },
    { label: "Contact", href: "/talim-point/contact" },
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
      heading: "This page drifted off",
      body: "The page you're looking for isn't here. Head back to the home page, or send us your dates and we'll check availability.",
    },
  },

  home: [
    {
      type: "editorialHero",
      content: {
        headline: ["Leave Manila on Friday.", "Be on the reef wall by noon."],
        subline:
          "Small group boat dives on the walls and macro sites of Anilao, PADI courses for every level, and rooms thirty steps from the dive deck.",
        proof: { text: "4.9 from 412 diver reviews", star: true },
        image: {
          kind: "placeholder",
          description:
            "Hero photo: lone diver above a reef wall, sun rays from the surface",
          tone: "reef",
        },
      },
    },
    {
      type: "editorialTagline",
      content: {
        lead: "Some trips take months to plan.",
        rest: "This one starts with a three hour drive and ends forty meters down a coral wall.",
      },
    },
    {
      type: "editorialServices",
      content: {
        heading: "Three ways in",
        intro:
          "First dive or five hundredth. Every trip includes tanks, weights, a licensed guide and boat fees.",
        items: [
          {
            title: "Boat dives, twice a day",
            href: "/talim-point/diving",
            price: "From ₱1,850 per dive",
            description:
              "Over forty sites within twenty minutes, from coral walls to black sand macro. Night dives on request.",
            linkLabel: "Explore",
            image: {
              kind: "placeholder",
              description: "Diver with a turtle on the wall",
              tone: "1",
            },
          },
          {
            title: "Learn with three or fewer",
            href: "/talim-point/courses",
            price: "From ₱21,450",
            description:
              "PADI Open Water to Divemaster, taught in English or Filipino on a calm house reef.",
            linkLabel: "Explore",
            image: {
              kind: "placeholder",
              description: "Instructor and student, hand signals underwater",
              tone: "2",
            },
          },
          {
            title: "Wake up to the water",
            href: "/talim-point/stay",
            price: "From ₱18,900 per diver",
            description:
              "Three nights, six boat dives, all meals and port transfers. Our most booked package.",
            linkLabel: "Explore",
            image: {
              kind: "placeholder",
              description: "Sea view room at dusk",
              tone: "3",
            },
          },
        ],
      },
    },
    {
      type: "editorialProof",
      content: {
        heading: "What divers say about Talim Point",
        featured: {
          quote:
            "Our guide found four kinds of nudibranch on one rock. The crew had our gear on the boat before we finished breakfast.",
          name: "Mika Santos",
          details: ["Advanced diver", "Quezon City"],
          avatar: {
            kind: "placeholder",
            description: "Portrait of Mika Santos",
            tone: "2",
          },
        },
        stats: [
          { value: "4.9", label: "Average diver rating" },
          { value: "12,380", label: "Dives guided since 2014" },
          { value: "1:4", label: "Guide to diver ratio" },
          { value: "93%", label: "Guests who return" },
        ],
        testimonials: [
          {
            quote:
              "I came for a long weekend and left certified. Small class, a patient instructor, and a house reef made for first dives.",
            name: "Daniel Hofmann",
            details: ["Open Water diver", "Munich"],
          },
          {
            quote:
              "A camera rinse table and charging station right on the deck. As a photographer, that alone made me book a second trip.",
            name: "Aiko Tanaka",
            details: ["Underwater photographer", "Osaka"],
          },
        ],
      },
    },
    {
      type: "editorialAbout",
      content: {
        heading: "Run by divers who grew up on this coast",
        paragraphs: [
          "Ramil and Joy Dela Cruz opened Talim Point in 2014 with one boat and six rooms. Today eleven guides and instructors lead every dive, and we still keep groups small enough to stop for a single pygmy seahorse.",
          "Twice a year we join the Mabini fisherfolk for reef cleanups, and every diver gets a reef safe briefing before the first descent.",
        ],
        link: { label: "Meet the team", href: "/talim-point/about" },
        mainImage: {
          kind: "placeholder",
          description: "Ramil and Joy on the dive boat",
          tone: "2",
        },
        detailImage: {
          kind: "placeholder",
          description: "Pygmy seahorse macro",
          tone: "3",
        },
        badge: { label: "Est.", value: "2014" },
      },
    },
    {
      type: "editorialFaq",
      content: {
        heading: "Before you pack your fins",
        help: {
          before: "Something we haven't covered?",
          link: {
            label: "Message the front desk",
            href: "/talim-point/contact",
          },
          after: "and we usually reply within the hour.",
        },
        items: [
          {
            question: "Do I need to be certified?",
            answer:
              "No. Try a supervised Discover Scuba session on our house reef, or finish the full Open Water course in three days.",
          },
          {
            question: "When is the best time to visit?",
            answer:
              "We dive all year. November to May brings the calmest seas and the best visibility, and macro life is excellent every month.",
          },
          {
            question: "How do I get there from Manila?",
            answer:
              "It is about three hours by car. We can send a private van to your hotel in Metro Manila or meet you in Batangas City.",
          },
          {
            question: "Can I rent equipment?",
            answer:
              "Yes. Full sets, dive computers and torches are ₱650 a day and serviced every season. Send us your sizes when you book.",
          },
          {
            question: "What if the weather cancels my dives?",
            answer:
              "Dives cancelled for safety are refunded in full or moved to another day of your stay, whichever you prefer.",
          },
          {
            question: "Can my partner come if they don't dive?",
            answer:
              "Of course. Snorkel trips, kayaks and the infinity pool keep them busy, and they ride the boat for free.",
          },
        ],
      },
    },
    {
      type: "editorialCta",
      content: {
        heading: ["The boat leaves at 8:30.", "Save your spot."],
        subline:
          "Send your dates and we reply within a few hours with availability and a full quote.",
        footnote: "Free cancellation up to 14 days before arrival",
        // TODO(content): replace with the resort's Messenger link (https://m.me/<page>) once the client supplies it.
        secondary: {
          label: "Or message us on Messenger",
          href: "/talim-point/contact",
        },
        image: {
          kind: "placeholder",
          description: "Background photo: dive boat on glassy water at dawn",
          tone: "reef",
        },
        form: {
          kind: "booking",
          title: "Check availability",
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
          submitLabel: "Check availability",
          submittingLabel: "Checking availability…",
          errors: {
            arrival: "Choose your arrival date.",
            departure: "Choose your departure date.",
            departureOrder: "Departure needs to be after arrival.",
            divers: "Choose how many divers are coming.",
            certification: "Choose the highest certification in your group.",
            email:
              "Enter an email address so we can reply, like name@example.com.",
            server:
              "We couldn't send your request. Please try again in a moment.",
          },
          successTitle: "Request received",
          successMessage:
            "Thanks. We'll reply to {email} with availability within a few hours.",
        },
      },
    },
  ],

  footer: {
    brand: "Talim Point",
    description: "Small group diving and stays on the Anilao coast since 2014.",
    columns: [
      {
        heading: "Explore",
        links: [
          { label: "Diving", href: "/talim-point/diving" },
          { label: "Courses", href: "/talim-point/courses" },
          { label: "Stay", href: "/talim-point/stay" },
          { label: "Gallery", href: "/talim-point/gallery" },
        ],
      },
      {
        heading: "Resort",
        links: [
          { label: "About", href: "/talim-point/about" },
          { label: "Contact", href: "/talim-point/contact" },
          { label: "Check availability", href: "/talim-point#book" },
        ],
      },
    ],
    visit: {
      heading: "Visit",
      address: ["Barangay San Teodoro, Mabini, Batangas"],
      // TODO(content): client supplied phone and email. Never ship invented contact details.
      contact: ["{{phone}}", "{{email}}"],
    },
    copyright: "© 2026 Talim Point Dive Resort",
    legalLabel: "Legal and social",
    legal: [
      { label: "Privacy policy", href: "/talim-point/privacy" },
      { label: "Terms", href: "/talim-point/terms" },
    ],
    // TODO(content): replace with the resort's Facebook and Instagram URLs.
    social: [
      { label: "Facebook", href: "/talim-point/contact" },
      { label: "Instagram", href: "/talim-point/contact" },
    ],
  },

  pages: {
    diving: {
      title: "Diving",
      description:
        "Daily small group boat dives to the walls and macro sites of Anilao.",
      heading: "Dive sites and the daily boat",
      body: "We're putting together the full guide to our sites, boat times and night dives. Until then, send us your dates and we'll plan the dives with you.",
    },
    courses: {
      title: "Courses",
      description:
        "PADI courses from Discover Scuba to Divemaster, three students or fewer per instructor.",
      heading: "Learn to dive, or go further",
      body: "Course dates, prices and what each one covers will live here. Until then, send us your dates and we'll match you with an instructor.",
    },
    stay: {
      title: "Stay",
      description:
        "Sea view rooms and dive packages thirty steps from the dive deck.",
      heading: "Rooms and dive packages",
      body: "Room photos and package details are on their way. Until then, send us your dates and we'll quote a package for your group.",
    },
    gallery: {
      title: "Gallery",
      description:
        "Photos from the walls, the macro sites and life on the resort.",
      heading: "From the reef and the deck",
      body: "Our guests' and guides' photos will fill this page soon. Until then, the home page shows what a day here looks like.",
    },
    about: {
      title: "About",
      description: "Meet the family and the guides behind Talim Point.",
      heading: "The people behind Talim Point",
      body: "Profiles of our guides and instructors are coming. Until then, send us your dates and you'll meet them on the boat.",
    },
    contact: {
      title: "Contact",
      description: "How to reach Talim Point and get to Anilao from Manila.",
      heading: "Get in touch",
      body: "Directions, phone and Messenger details will be here soon. Until then, send us your dates and we'll reply within a few hours.",
    },
    privacy: {
      title: "Privacy policy",
      description: "How Talim Point handles your personal data.",
      heading: "Privacy policy",
      body: "We'll publish our privacy policy here before the site goes live.",
    },
    terms: {
      title: "Terms",
      description: "Booking and cancellation terms for Talim Point.",
      heading: "Terms",
      body: "We'll publish our booking and cancellation terms here before the site goes live.",
    },
  },
};
