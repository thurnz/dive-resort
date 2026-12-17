import type {
  PhotoImage,
  PlaceholderImage,
  SiteContent,
} from "@/content/types";

/**
 * All copy for the Pirate Divers Grand Cayman redesign demo lives here.
 *
 * content_status: client supplied. Facts (trips, boats, courses, charter prices, contact
 * details) are taken from the client's public site, piratediversgrandcayman.com, as read on
 * 2026-12-15. That site was last updated in 2014: have the client confirm every fact, and that
 * the address and phone number are still current, before go live. Headings and sentences are
 * rewritten to fit the copy rules in docs/clients/pirate-divers/DESIGN.md. The site publishes
 * no dive or course prices and no reviews, so neither appears here.
 */

const asset = (file: string) => `/clients/pirate-divers/${file}`;

/* The client's photos are 440 × 310px: used only in small slots, the gallery tiles and the boats collage detail (DESIGN.md §10). */
const photos = {
  kittiwake: {
    kind: "photo",
    src: asset("kittiwake-sponges.webp"),
    alt: "A diver above a wreck covered in tube sponges, with the dive boat's hull on the surface overhead",
    width: 440,
    height: 310,
    focus: "center",
  },
  divers: {
    kind: "photo",
    src: asset("divers-wave.webp"),
    alt: "Four divers in masks waving at the camera above a sandy bottom",
    width: 440,
    height: 310,
    focus: "center",
  },
  saffron: {
    kind: "photo",
    src: asset("saffron-dock.webp"),
    alt: "Saffron, the 29 ft Pirate Divers boat, tied up at the dock under her blue sun cover",
    width: 440,
    height: 310,
    focus: "center",
  },
  serenity: {
    kind: "photo",
    src: asset("serenity-dock.webp"),
    alt: "Serenity, the 34 ft Pirate Divers boat, at her berth with the skipper waving from the deck",
    width: 440,
    height: 310,
    focus: "center",
  },
} satisfies Record<string, PhotoImage>;

/* TODO(asset): replace each with a client photo at 1920px or wider (DESIGN.md §10). */
const placeholders = {
  hero: {
    kind: "placeholder",
    description:
      "Hero photo: a Grand Cayman wall dive or the Kittiwake wreck, wide",
    tone: "reef",
  },
  diveTrips: {
    kind: "placeholder",
    description: "Divers rolling off Saffron on Seven Mile Beach, portrait",
    tone: "1",
  },
  training: {
    kind: "placeholder",
    description: "A Discover Scuba student with an instructor, portrait",
    tone: "2",
  },
  stingrays: {
    kind: "placeholder",
    description: "Stingrays at the North Sound sandbar, portrait",
    tone: "3",
  },
  boats: {
    kind: "placeholder",
    description: "Saffron and Serenity on the water, wide",
    tone: "2",
  },
  galleryLead: {
    kind: "placeholder",
    description: "The Kittiwake wreck from above, square",
    tone: "1",
  },
  cta: {
    kind: "placeholder",
    description: "Serenity at the Barcadere Marina dock, wide",
    tone: "reef",
  },
} satisfies Record<string, PlaceholderImage>;

const home = "/pirate-divers";
const page = (slug: string) => `${home}/${slug}`;
const phone = { label: "+1 345 324 3271", href: "tel:+13453243271" };
const email = "info@piratediversgrandcayman.com";

export const pirateDivers: SiteContent = {
  slug: "pirate-divers",
  status: "client supplied",
  chrome: "editorial",
  name: "Pirate Divers Grand Cayman",
  shortName: "Pirate Divers",
  title: "Pirate Divers · Small group scuba diving in Grand Cayman",
  description:
    "Guided boat and shore dives around Grand Cayman with six divers at most, PADI courses from Discover Scuba to Divemaster, and Stingray City trips.",
  locale: "en_KY",
  logo: { src: asset("logo-mark.png"), alt: "" },
  // Mirrors docs/clients/pirate-divers/DESIGN.md §2 (flag, bone, driftwood, jolly red).
  brand: {
    background: "#121111",
    foreground: "#F3EDE2",
    muted: "#B3AA9D",
    accent: "#C8352B",
    mark: { kind: "logo", file: "clients/pirate-divers/logo-mark.png" },
  },

  primaryAction: { label: "Book your dive", href: `${home}#book` },

  nav: [
    { label: "Dive trips", href: page("diving") },
    { label: "Training", href: page("training") },
    { label: "Stingray City", href: page("island-trips") },
    { label: "Boats", href: page("boats") },
    { label: "Charters", href: page("charters") },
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
      heading: "This page walked the plank",
      body: "The page you're looking for isn't here. Head back to the home page, or tell us your dates and we'll plan your diving.",
    },
  },

  home: [
    {
      type: "editorialHero",
      content: {
        headline: ["Small boats.", "Big Cayman walls."],
        subline:
          "Pirate Divers runs guided boat and shore dives all around Grand Cayman, never more than six divers to a trip. We pick you up, set up your gear and rinse it after every dive.",
        proof: {
          text: "6 divers max · A guide on every dive",
          star: false,
        },
        image: placeholders.hero,
      },
    },
    {
      type: "editorialTagline",
      content: {
        lead: "Fewer divers on the boat,",
        rest: "more time with the cool stuff below it.",
      },
    },
    {
      type: "editorialServices",
      content: {
        heading: "Three ways to get wet",
        intro:
          "Wherever the wind blows, one side of the island is sheltered. With a boat on each side, we go where the diving is best that day.",
        items: [
          {
            title: "Dive trips",
            href: page("diving"),
            price: "2 tank mornings · 1 or 2 tank afternoons",
            description:
              "A wall dive to about 100 ft, then a reef or wreck. The Kittiwake three mornings a week, plus guided shore and night dives.",
            linkLabel: "See the dive schedule",
            image: placeholders.diveTrips,
          },
          {
            title: "PADI training",
            href: page("training"),
            price: "Discover Scuba to Divemaster",
            description:
              "Try your first dive, get certified on your vacation, or go pro with our Course Director. Start the theory online before you fly.",
            linkLabel: "Compare courses",
            image: placeholders.training,
          },
          {
            title: "Stingray City",
            href: page("island-trips"),
            price: "Snorkel the sandbar or dive at 12 ft",
            description:
              "Meet the rays in the North Sound, snorkel the fringing reef, or ride across to Rum Point and Kaibo for the afternoon.",
            linkLabel: "Explore island trips",
            image: placeholders.stingrays,
          },
        ],
      },
    },
    {
      type: "features",
      content: {
        eyebrow: "Why Pirate Divers",
        heading: "Full valet service, the pirate way",
        intro:
          "Too many divers may be good for the bottom line, but it spoils the dive for everyone on the boat.",
        items: [
          {
            icon: "users-three",
            title: "Six divers, tops",
            body: "Never more than six on a dive trip, so there's room on deck and nobody crowds the site.",
          },
          {
            icon: "compass",
            title: "A guide on every dive",
            body: "Your guide sets a profile that suits everyone, and finds the spotted drum and cleaner shrimp you'd swim past.",
          },
          {
            icon: "drop",
            title: "Your gear, handled",
            body: "We rinse your kit straight off the boat, dry and store it, and set it up for you the next morning.",
          },
          {
            icon: "van",
            title: "Pickup from your resort",
            body: "We collect you before each trip and drop you back after. Or meet us at the dock: usually West Bay.",
          },
        ],
      },
    },
    {
      type: "editorialProof",
      content: {
        heading: "Small by design",
        stats: [
          { value: "6", label: "Divers at most on any dive trip" },
          { value: "2", label: "Boats, one on each side of the island" },
          { value: "3", label: "Kittiwake wreck mornings a week" },
          { value: "25+", label: "PADI specialty courses we teach" },
        ],
      },
    },
    {
      type: "editorialAbout",
      content: {
        heading: "Two boats, both sides of the island",
        paragraphs: [
          "Saffron, our 29 ft Dusky, runs the west side from Seven Mile Beach. Her 225 hp outboard gets you from Orange Canyon to the Kittiwake in next to no time, with a padded bow seat for six, full length shade and racks for 18 tanks.",
          "Serenity, our 34 ft Aquasport, works the North Sound and North Wall from the Barcadere Marina. She has room below deck to get out of the sun, and after a morning at sea you can use the marina's pool, showers, bar and restaurant.",
          "Both carry iced water, snacks and fresh towels. Bring your own drinks if you like.",
        ],
        link: { label: "Meet Saffron and Serenity", href: page("boats") },
        mainImage: placeholders.boats,
        // The client's 440px Saffron photo fits the small detail slot (300px wide on desktop).
        detailImage: photos.saffron,
        badge: { label: "Max", value: "6" },
      },
    },
    {
      type: "gallery",
      content: {
        eyebrow: "Life on board",
        heading: "From the wall to the dock",
        intro:
          "Sponge covered wrecks, waving divers and two boats that smell of sunscreen and salt.",
        images: [
          placeholders.galleryLead,
          photos.kittiwake,
          photos.divers,
          photos.saffron,
          photos.serenity,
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
          // Non-breaking spaces keep the phone number on one line.
          after: `or call ${phone.label.replace(/ /g, "\u00a0")}.`,
        },
        items: [
          {
            question: "Do I need to be certified?",
            answer:
              "Not to try it. Discover Scuba starts with a short video and quiz, then skills in shallow water, then real reef and wreck dives to 40 ft with an instructor. Those dives count toward your PADI Open Water certification if you want to carry on.",
          },
          {
            question: "Can I do the theory before I arrive?",
            answer:
              "Yes. Do the PADI eLearning online, or the theory and pool sessions with your local dive store and bring a referral form. Then you only need your certification dives here, and you keep your vacation for diving.",
          },
          {
            question: "How deep are the dives?",
            answer:
              "Morning trips start with a wall dive to about 100 ft, then a reef or wreck dive to around 60 ft for a longer bottom time. Your guide runs a profile that suits everyone, so you can stay shallower and still follow. Afternoon trips can be two shallow dives for newer divers.",
          },
          {
            question: "Do you pick us up?",
            answer:
              "Yes. We collect you from your resort before each trip and drop you back after. If you have your own car, we'll tell you where to meet us; most days it's West Bay dock.",
          },
          {
            question: "Can snorkelers come along?",
            answer:
              "Yes. Our Stingray City trips are made for snorkelers, and we run Kittiwake snorkel trips for up to 8. Snorkelers can join dive trips when there's room on the boat that day; just ask.",
          },
          {
            question: "What's included on the boat?",
            answer:
              "Iced drinking water, snacks and a fresh towel for every diver on every trip. You're welcome to bring your own drinks and snacks too.",
          },
          {
            question: "Can we charter a boat for our group?",
            answer:
              "Yes, for up to six divers. A half day (2 tanks) is $500 and a full day (4 tanks, or 3 tanks and a lunch stop) is $900. Both include resort pickup, exclusive use of the boat, gear care and storage, air fills, water, snacks and towels.",
          },
        ],
      },
    },
    {
      type: "editorialCta",
      content: {
        heading: ["Tell us your dates.", "We'll plan the diving."],
        subline:
          "Say what you'd like to do and who's coming. We answer every request personally, with times, pickup and the best trips for your week.",
        footnote: "Pickup and drop off from your resort on every trip.",
        secondary: {
          label: `Or call ${phone.label}`,
          href: phone.href,
        },
        image: placeholders.cta,
        form: {
          kind: "inquiry",
          title: "Book your dive",
          labels: {
            name: "Name",
            email: "Email",
            interest: "I'd like to",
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
            { value: "fun-diving", label: "Go diving (certified)" },
            { value: "intro", label: "Try my first dive" },
            { value: "course", label: "Take a PADI or first aid course" },
            {
              value: "island-hopping",
              label: "Visit Stingray City, Rum Point or Kaibo",
            },
            { value: "general", label: "Charter a boat, or something else" },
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
          submitLabel: "Send booking request",
          submittingLabel: "Sending request…",
          errors: {
            name: "Enter your name so we know who to reply to.",
            email:
              "Enter an email address so we can reply, like name@example.com.",
            interest: "Choose what you'd like to do.",
            date: "Pick a date from the calendar, or leave it empty.",
            party: "Choose how many people are coming.",
            message: "Keep your message under 1,000 characters.",
            server: `We couldn't send your request. Please try again, or call us on ${phone.label}.`,
          },
          successTitle: "Request sent",
          successMessage:
            "Thanks, {name}. We'll reply to {email} to confirm times and pickup.",
        },
      },
    },
  ],

  footer: {
    brand: "Pirate Divers",
    description:
      "Small group scuba diving, PADI training and island trips in Grand Cayman.",
    columns: [
      {
        heading: "Dive",
        links: [
          { label: "Dive trips", href: page("diving") },
          { label: "Diver training", href: page("training") },
          { label: "First aid training", href: page("first-aid") },
          {
            label: "Stingray City and island trips",
            href: page("island-trips"),
          },
        ],
      },
      {
        heading: "Pirate Divers",
        links: [
          { label: "About us", href: page("about") },
          { label: "Our boats", href: page("boats") },
          { label: "Private charters", href: page("charters") },
          { label: "Contact us", href: page("contact") },
        ],
      },
    ],
    visit: {
      heading: "Visit us",
      address: [
        "Tropic Centre, 1 Earth Close",
        "West Bay Road, off Seven Mile Beach",
        "George Town, Cayman Islands",
      ],
      // TODO(content): the client's site gives no office hours.
      contact: [phone.label, email],
    },
    copyright: "© 2026 Pirate Divers Grand Cayman",
    legalLabel: "Policies and social",
    legal: [{ label: "Privacy policy", href: page("privacy") }],
    social: [
      {
        label: "Facebook",
        href: "https://www.facebook.com/piratediversgrandcayman",
      },
      { label: "X (Twitter)", href: "https://twitter.com/piratediversgc" },
    ],
  },

  pages: {
    diving: {
      title: "Cayman diving",
      description:
        "Guided 2 tank morning and 1 or 2 tank afternoon dives around Grand Cayman, plus shore and night dives. Six divers at most.",
      eyebrow: "Dive trips",
      heading: "Diving all around Grand Cayman",
      body: "The full schedule, from wall and Kittiwake mornings to guided shore dives at Macabuca, Eden Rock and Devil's Grotto, is coming to this page. Until then, tell us your dates and we'll plan your diving.",
    },
    training: {
      title: "Diver training",
      description:
        "PADI courses from Discover Scuba and Open Water to Rescue Diver and Divemaster, with internships and over 25 specialties.",
      eyebrow: "Diver training",
      heading: "From first breath to Divemaster",
      body: "Details for every PADI course, from Discover Scuba to our Divemaster internship, are coming to this page. Ask us about schedules in the meantime.",
    },
    "first-aid": {
      title: "First aid training",
      description:
        "Emergency First Response CPR, first aid and care for children courses, up to EFR Instructor, on site or at your workplace.",
      eyebrow: "First aid training",
      heading: "Emergency First Response courses",
      body: "Our training manager is an EFR Instructor Trainer, so we teach every level from CPR to instructor, and can come to your company. Course details are coming to this page.",
    },
    "island-trips": {
      title: "Stingray City and island trips",
      description:
        "Stingray City snorkel and dive trips, North Sound snorkeling, and afternoon boat trips to Rum Point and Kaibo.",
      eyebrow: "Island trips",
      heading: "Stingrays, sandbars and Rum Point",
      body: "Trip times and routes for Stingray City, the fringing reef and our Rum Point and Kaibo runs are coming to this page. Ask us what fits your week.",
    },
    boats: {
      title: "Our boats",
      description:
        "Saffron, a 29 ft Dusky on the west side, and Serenity, a 34 ft Aquasport at the Barcadere Marina. Six divers on each.",
      eyebrow: "Our boats",
      heading: "Meet Saffron and Serenity",
      body: "Photos and full specs for both boats are coming to this page. Both take six divers, with shade, iced water, snacks and towels on board.",
    },
    charters: {
      title: "Private charters",
      description:
        "Private dive charters for up to six divers in Grand Cayman: half day $500, full day $900, with pickup and gear care.",
      eyebrow: "Private charters",
      heading: "Your own boat for the day",
      body: "A half day charter (2 tanks) is $500 and a full day (4 tanks, or 3 tanks and lunch) is $900, for up to six divers. Sample itineraries are coming to this page.",
    },
    about: {
      title: "About us",
      description:
        "Pirate Divers is a small group dive operator in Grand Cayman, with PADI training up to Divemaster.",
      eyebrow: "About us",
      heading: "A small crew with a big welcome",
      body: "Our story and the crew you'll dive with are coming to this page. Until then, tell us your dates and we'll plan your diving.",
    },
    contact: {
      title: "Contact us",
      description:
        "Call, email or visit Pirate Divers at the Tropic Centre, West Bay Road, Grand Cayman.",
      eyebrow: "Contact us",
      heading: "Find us off Seven Mile Beach",
      body: `Call ${phone.label}, email ${email}, or pop in at the Tropic Centre, 1 Earth Close, West Bay Road. A map is coming to this page.`,
    },
    privacy: {
      title: "Privacy policy",
      description: "How Pirate Divers handles your personal data.",
      eyebrow: "Policies",
      heading: "Privacy policy",
      // TODO(content): client supplied privacy policy.
      body: "We'll publish our privacy policy here before the site goes live.",
    },
  },
};
