import type { TierId } from "./pricing";
import type { IconName } from "@/components/Icons";

export type Accent = "gold" | "wine" | "sage";

/* ----------------------------------------------------------------------------
   SERVICE LEVELS  (the three tiers)
---------------------------------------------------------------------------- */

export interface Tier {
  id: TierId;
  name: string;
  tagline: string;
  summary: string;
  accent: Accent;
  icon: IconName;
  popular?: boolean;
  groups: { label: string; items: string[] }[];
  addsOver?: string;
  ideal: string;
}

export const tiers: Tier[] = [
  {
    id: "foundation",
    name: "Foundation",
    tagline: "Essential, effortless India",
    summary:
      "Everything handled, nothing to think about. Heritage five-star stays, a private car and driver for the entire journey, expert guides, and a team on call around the clock.",
    accent: "sage",
    icon: "compass",
    ideal: "First-time visitors who want India completely taken care of.",
    groups: [
      {
        label: "Stay",
        items: [
          "Heritage five-star hotels, each one personally inspected",
          "Daily breakfast and curated, vetted dining throughout",
        ],
      },
      {
        label: "Move",
        items: [
          "Private chauffeured sedan for the whole journey",
          "All domestic flights, fuel, tolls and airport meet-and-assist",
        ],
      },
      {
        label: "Guidance",
        items: [
          "Expert local guide in every city",
          "24/7 concierge in-app, visa assistance, local eSIM",
        ],
      },
      {
        label: "Assurance",
        items: [
          "Vetted-water protocol and pre-cleared restaurants",
          "Pre-arranged medical network in every destination",
        ],
      },
    ],
  },
  {
    id: "signature",
    name: "Voyager",
    tagline: "Elevated in every detail",
    summary:
      "The Foundation, raised. Palace hotels, premium flights and cars, your own private guide — plus a personal photographer, a videographer, and a discreet personal-security detail throughout.",
    accent: "gold",
    icon: "star",
    popular: true,
    addsOver: "Everything in Foundation, plus:",
    ideal: "Travellers who want exclusivity, documentation and quiet protection.",
    groups: [
      {
        label: "Stay",
        items: [
          "Palace hotels and landmark heritage properties",
          "All meals included, with private dining experiences",
        ],
      },
      {
        label: "Move",
        items: [
          "Premium chauffeured SUV and upgraded flight cabins",
          "VIP airport fast-track and lounge access",
        ],
      },
      {
        label: "Documented",
        items: [
          "Personal photographer accompanying your journey",
          "Personal videographer — a film of your time in India",
        ],
      },
      {
        label: "Protected",
        items: [
          "Discreet personal-security detail throughout",
          "A private guide reserved exclusively for your party",
        ],
      },
    ],
  },
  {
    id: "ultra",
    name: "Sovereign",
    tagline: "Nothing left to want",
    summary:
      "The summit. The finest palace suites in the country, an S-Class fleet, a guide and personal assistant, a full photo-and-film documentary, an on-call physician and unlimited changes — anytime, anywhere.",
    accent: "wine",
    icon: "crown",
    addsOver: "Everything in Voyager, plus:",
    ideal: "Those for whom only the very best will do.",
    groups: [
      {
        label: "Stay",
        items: [
          "The country's finest suites — Aman, Oberoi, Taj flagships",
          "Private palace dinners and exclusive venue buy-outs",
        ],
      },
      {
        label: "Move",
        items: [
          "Mercedes S-Class / Range Rover fleet with relief drivers",
          "Top-cabin flights and private lounges end to end",
        ],
      },
      {
        label: "Attended",
        items: [
          "Private guide plus a dedicated personal assistant",
          "On-call private physician for the entire journey",
        ],
      },
      {
        label: "Without limit",
        items: [
          "Unlimited itinerary changes, even mid-journey",
          "Complete photo-and-film documentary, daily spa, designer wardrobe",
        ],
      },
    ],
  },
];

export const tierById = (id: TierId) => tiers.find((t) => t.id === id)!;

/* ----------------------------------------------------------------------------
   COLLECTIONS  (the ways to see India)
---------------------------------------------------------------------------- */

export type CollectionFamily = "Cities" | "Regions" | "Themes";

export interface Collection {
  slug: string;
  name: string;
  family: CollectionFamily;
  icon: IconName;
  tagline: string;
  blurb: string;
  days: string;
  cities: string[];
  highlights: string[];
  bestFor: string;
  image: string;
  accent: Accent;
}

export const collections: Collection[] = [
  // ---- Cities ----
  {
    slug: "four-metros",
    name: "The Four Metros",
    family: "Cities",
    icon: "landmark",
    tagline: "India's great cities, at their most refined",
    blurb:
      "Delhi, Mumbai, Bengaluru and Kolkata — the country's cultural engines, experienced from the top floor. Contemporary art, design districts, old-city heritage and the best tables in the land.",
    days: "10–12 days",
    cities: ["Delhi", "Mumbai", "Bengaluru", "Kolkata"],
    highlights: [
      "Private after-hours museum and gallery access",
      "Rooftop dining above the skylines",
      "Old-city heritage walks with a historian",
      "Design ateliers and collectors' homes",
    ],
    bestFor: "First visits · business-leisure · urbanists",
    image: "/img/mumbai.jpg",
    accent: "gold",
  },
  {
    slug: "quiet-capitals",
    name: "The Quiet Capitals",
    family: "Cities",
    icon: "feather",
    tagline: "Smaller cities, deeper character",
    blurb:
      "India's elegant second cities — Jaipur, Udaipur, Lucknow, Amritsar, Kochi. Slower, courtlier, and quietly more luxurious than the metros that overshadow them.",
    days: "10–14 days",
    cities: ["Jaipur", "Udaipur", "Lucknow", "Amritsar", "Kochi"],
    highlights: [
      "Heritage haveli and lake-palace stays",
      "Courtly Awadhi and Rajput cuisine",
      "Master artisans in their own ateliers",
      "Dawn at the Golden Temple",
    ],
    bestFor: "Returning travellers · slow luxury",
    image: "/img/jaipur.jpg",
    accent: "wine",
  },

  // ---- Regions ----
  {
    slug: "north-india",
    name: "Northern India",
    family: "Regions",
    icon: "compass",
    tagline: "The classic, done properly",
    blurb:
      "Delhi, Agra, Jaipur and Varanasi — the most storied route in the country, with the highest density of wonders and, in our hands, none of the crowds.",
    days: "12–15 days",
    cities: ["Delhi", "Agra", "Jaipur", "Varanasi", "Amritsar"],
    highlights: [
      "The Taj Mahal at sunrise, before the gates open",
      "Palace stays in Rajasthan",
      "The Ganges by private boat at dawn",
      "Three UNESCO World Heritage Sites",
    ],
    bestFor: "First-timers · couples · photographers",
    image: "/img/taj.jpg",
    accent: "gold",
  },
  {
    slug: "south-india",
    name: "Southern India",
    family: "Regions",
    icon: "leaf",
    tagline: "Temples, backwaters, the finest food",
    blurb:
      "A gentler, greener India — millennia-old temple cities, Kerala's still backwaters, and a cuisine many consider the country's best.",
    days: "10–13 days",
    cities: ["Chennai", "Madurai", "Kochi", "Alleppey", "Mysuru"],
    highlights: [
      "A private houseboat through the Kerala backwaters",
      "Towering, living temple cities",
      "Ayurvedic wellness with master practitioners",
      "French-colonial Pondicherry",
    ],
    bestFor: "Wellness · food · slower journeys",
    image: "/img/backwaters.jpg",
    accent: "sage",
  },
  {
    slug: "east-india",
    name: "Eastern India",
    family: "Regions",
    icon: "droplet",
    tagline: "Tea gardens, deltas and grand decay",
    blurb:
      "Kolkata's faded grandeur, the Darjeeling tea estates, the Sundarbans delta and Odisha's astonishing temples — the India fewer outsiders ever reach.",
    days: "11–14 days",
    cities: ["Kolkata", "Darjeeling", "Sundarbans", "Bhubaneswar", "Konark"],
    highlights: [
      "A heritage tea estate, privately yours",
      "The toy train through the hills",
      "The Sun Temple at Konark",
      "Tiger country in the Sundarbans",
    ],
    bestFor: "Curious returners · naturalists",
    image: "/img/kolkata.jpg",
    accent: "sage",
  },
  {
    slug: "west-india",
    name: "Western India",
    family: "Regions",
    icon: "star",
    tagline: "Deserts, palaces and the coast",
    blurb:
      "From Mumbai's energy to the desert forts of Rajasthan and the quiet beaches of the Konkan coast — the most cinematic stretch of the country.",
    days: "12–15 days",
    cities: ["Mumbai", "Udaipur", "Jodhpur", "Jaisalmer", "Goa"],
    highlights: [
      "A night under the stars in the Thar Desert",
      "The blue city of Jodhpur from the fort",
      "Lake-palace living in Udaipur",
      "Private stretches of the Konkan coast",
    ],
    bestFor: "Romantics · photographers · families",
    image: "/img/jodhpur.jpg",
    accent: "wine",
  },

  // ---- Themes ----
  {
    slug: "unesco",
    name: "UNESCO World Heritage",
    family: "Themes",
    icon: "landmark",
    tagline: "The monuments that redefined the possible",
    blurb:
      "India holds forty-odd World Heritage Sites. We curate the unmissable few — and bring scholars who can read them — for a journey through three thousand years of genius.",
    days: "10–14 days",
    cities: ["Taj Mahal", "Hampi", "Ellora", "Khajuraho", "Konark"],
    highlights: [
      "Temples carved from a single rock face",
      "Skip-every-line, scholar-led access",
      "The ruined city of Hampi at golden hour",
      "Engineering that predates Europe by centuries",
    ],
    bestFor: "History lovers · architects · educators",
    image: "/img/unesco.jpg",
    accent: "gold",
  },
  {
    slug: "the-raj",
    name: "The Raj Trail",
    family: "Themes",
    icon: "crown",
    tagline: "Empire, hill stations and grand railways",
    blurb:
      "The architecture, gardens and railways the British left behind — Kolkata's marble palaces, Shimla's ridge, Darjeeling's estates and Mumbai's Gothic waterfront.",
    days: "11–14 days",
    cities: ["Kolkata", "Shimla", "Darjeeling", "Mussoorie", "Mumbai"],
    highlights: [
      "Heritage railway journeys through the hills",
      "Colonial-era clubs and private members' rooms",
      "Afternoon tea on the estates that grew it",
      "Gothic and Art-Deco Bombay by a historian",
    ],
    bestFor: "History buffs · the nostalgically inclined",
    image: "/img/cultural.jpg",
    accent: "wine",
  },
  {
    slug: "ancient-sacred",
    name: "Ancient & Sacred",
    family: "Themes",
    icon: "sparkles",
    tagline: "The oldest living faith on earth",
    blurb:
      "The ghats of Varanasi, the temple towers of Madurai, the dargahs of Ajmer and the Golden Temple — the sacred sites where ritual has continued, unbroken, for millennia.",
    days: "10–13 days",
    cities: ["Varanasi", "Madurai", "Bodh Gaya", "Ajmer", "Amritsar"],
    highlights: [
      "The Ganga aarti from a private boat",
      "Dawn prayers most travellers never witness",
      "Where the Buddha found enlightenment",
      "Living temple rituals, respectfully accessed",
    ],
    bestFor: "The spiritually curious · seekers",
    image: "/img/varanasi.jpg",
    accent: "gold",
  },
  {
    slug: "iconic-india",
    name: "Iconic India",
    family: "Themes",
    icon: "star",
    tagline: "The list, without compromise",
    blurb:
      "The Taj, the palaces of Jaipur, the Kerala backwaters, a tiger in Ranthambore, the beaches of Goa — the images that drew you here, delivered exactly as you imagined them.",
    days: "12–16 days",
    cities: ["Agra", "Jaipur", "Kerala", "Ranthambore", "Goa"],
    highlights: [
      "Private sunrise at the Taj Mahal",
      "A tiger safari with the park's best naturalists",
      "Backwater houseboat and beach villa",
      "Every icon, none of the queues",
    ],
    bestFor: "First visits · the bucket list",
    image: "/img/diwali.jpg",
    accent: "wine",
  },
  {
    slug: "undiscovered",
    name: "The Undiscovered",
    family: "Themes",
    icon: "compass",
    tagline: "The India even Indians rarely see",
    blurb:
      "Ziro's rice valleys, the river island of Majuli, the moonscapes of Spiti, the mansions of Chettinad, the white desert of Kutch — places without crowds, because almost no one knows to go.",
    days: "12–16 days",
    cities: ["Ziro", "Majuli", "Spiti", "Chettinad", "Kutch"],
    highlights: [
      "Tribal heartlands, sensitively guided",
      "The world's largest river island",
      "Monastery villages above the tree line",
      "The full-moon white desert of Kutch",
    ],
    bestFor: "Seasoned travellers · the truly curious",
    image: "/img/spiti.jpg",
    accent: "sage",
  },
  {
    slug: "royal-regal",
    name: "Royal & Regal",
    family: "Themes",
    icon: "crown",
    tagline: "Live as the maharajas did",
    blurb:
      "Stay in palaces still owned by the families who built them, dine where royalty dined, and travel between the great courts of Rajasthan and the Deccan as their guests once did.",
    days: "12–15 days",
    cities: ["Udaipur", "Jodhpur", "Jaipur", "Gwalior", "Mysuru"],
    highlights: [
      "Suites in royally-owned palaces",
      "Private dinners hosted within the family wing",
      "Vintage-car arrivals and elephant gates",
      "Heritage polo and durbar evenings",
    ],
    bestFor: "Celebrations · honeymoons · grandeur",
    image: "/img/palace.jpg",
    accent: "gold",
  },
  {
    slug: "himalayas",
    name: "The Himalayas",
    family: "Themes",
    icon: "feather",
    tagline: "The roof of the world, in comfort",
    blurb:
      "Ladakh's high passes, the monasteries of Spiti, the riverside of Rishikesh and the green ridges of Sikkim — the great mountains, reached without ever roughing it.",
    days: "12–16 days",
    cities: ["Ladakh", "Spiti", "Rishikesh", "Darjeeling", "Sikkim"],
    highlights: [
      "Monastery mornings above 11,000 feet",
      "Luxury camps where there are no hotels",
      "The Ganges where it leaves the mountains",
      "Private audiences with resident lamas",
    ],
    bestFor: "Nature · wellness · quiet drama",
    image: "/img/himalaya.jpg",
    accent: "sage",
  },
];

export const collectionBySlug = (slug: string) =>
  collections.find((c) => c.slug === slug);

export const collectionFamilies: CollectionFamily[] = ["Cities", "Regions", "Themes"];

/* ----------------------------------------------------------------------------
   THE PROMISE  (why-us pillars)
---------------------------------------------------------------------------- */

export const pillars = [
  {
    title: "Everything, handled",
    body: "Visas, flights, hotels, drivers, guides, tables, tickets — every one of the hundreds of decisions a journey through India demands is made before you arrive. You make none of them.",
  },
  {
    title: "Safe, quietly",
    body: "Vetted water and food, pre-cleared venues, a team that never leaves your side, and — from Signature upward — a discreet personal-security detail. Protection you feel, never see.",
  },
  {
    title: "Access you cannot buy online",
    body: "Doors that don't appear on any itinerary: private homes, closed temples, the family wing of a palace. Earned over years of relationships, opened only for our guests.",
  },
  {
    title: "One team, in your pocket",
    body: "Your itinerary, your driver's location, your guide, your concierge and your safety line — all in one app, answered around the clock, in your language.",
  },
];

export const proofStats = [
  { value: "500+", label: "Journeys delivered" },
  { value: "12", label: "Years of relationships" },
  { value: "0", label: "Safety incidents" },
  { value: "24/7", label: "Team on call" },
];

/* ----------------------------------------------------------------------------
   THE APP  (command centre)
---------------------------------------------------------------------------- */

export const appFeatures = [
  {
    title: "Ask anything about India",
    desc: "Not only your trip. The history of the room you are standing in, whether the water is safe to drink, what a festival actually means, how a business is really run here. Answered in seconds, in your language — before you ever book, and without leaving a name.",
  },
  {
    title: "Ask in plain words",
    desc: "Tell the app, in a sentence — “move dinner an hour later”, “somewhere quieter tomorrow” — and it drafts the change. Your principal confirms it.",
  },
  {
    title: "It knows where you're standing",
    desc: "Location-aware: what you're looking at, the story of the room you're in, and the vetted places worth your next hour.",
  },
  {
    title: "Works with no signal",
    desc: "Today's folio — plan, names, addresses in local script — kept offline, and synced the moment you reconnect.",
  },
  {
    title: "One tap, and it's handled",
    desc: "A car in ninety seconds, a physician on call, live translation, and tomorrow's plan changed tonight.",
  },
  {
    title: "Kept, and remembered",
    desc: "A secure vault for passport and papers; your photographer's and filmmaker's work, delivered here.",
  },
];

/* Ask India — the AI, reframed from on-ground gadget to a standing intelligence.
   The thesis: ask anything about the country, anonymously, before you are ever a
   client and long after you are home. Rendered as a living exchange, not a grid. */
export const askIndia: {
  eyebrow: string;
  head: string;
  body: string;
  exchanges: { q: string; a: string; tag: string }[];
  closer: string;
} = {
  eyebrow: "Ask India",
  head: "An intelligence that answers anything about this country — before you are ever a client, and long after you are home.",
  body: "We built it ourselves, over three years, in Mumbai. It reads plain language, knows the room you are standing in, and works with no signal at all. Its first use is the simplest of all: ask it anything, and it answers — calmly, sourced, and without ever asking who you are.",
  exchanges: [
    {
      q: "Is the street food in Old Delhi safe to eat this week?",
      a: "In the kitchens we vet, yes — every one in your folio is pre-cleared. Outside them, ask me at the stall and I will tell you which are safe today.",
      tag: "Safety",
    },
    {
      q: "Who built the Jama Masjid, and when?",
      a: "Shah Jahan, finished 1656 — the same emperor who built the Taj. I can read you the rest on the walk across.",
      tag: "History",
    },
    {
      q: "What is actually happening at the river tonight?",
      a: "The Ganga aarti — fire offered to the water at dusk, unbroken for centuries. I will tell you where to stand, and when to stay silent.",
      tag: "Culture",
    },
    {
      q: "Does the deal my family is weighing make sense in this market?",
      a: "Here is how that sector has moved this year — and, if you wish, a few people worth meeting quietly while you are in the city.",
      tag: "The investor's eye",
    },
  ],
  closer: "No account. No name. In the trip, and well outside it.",
};

/* ----------------------------------------------------------------------------
   HOW IT WORKS
---------------------------------------------------------------------------- */

export const process = [
  {
    step: "01",
    title: "Choose your journey",
    desc: "Pick a collection and a level of service — or design your own. Three steps, no consultations required to begin.",
  },
  {
    step: "02",
    title: "Choose your dates",
    desc: "Tell us when. We confirm availability, secure the palaces and guides, and build your day-by-day itinerary.",
  },
  {
    step: "03",
    title: "Confirm and arrive",
    desc: "Settle the booking, open the app, and step off the plane. From that moment, India is entirely taken care of.",
  },
];

/* ----------------------------------------------------------------------------
   COST COMPARISON  (lives on the Experience page only)
---------------------------------------------------------------------------- */

export const costComparison: { ordinary: string; planIndia: string }[] = [
  { ordinary: "A group of fifteen to thirty", planIndia: "Private, or a party of no more than your own" },
  { ordinary: "Hotels booked sight unseen", planIndia: "Every hotel personally inspected before you stay" },
  { ordinary: "A guide shared between groups", planIndia: "A guide reserved exclusively for you" },
  { ordinary: "You navigate the airport alone", planIndia: "Met at the aircraft door by name" },
  { ordinary: "Email support, office hours", planIndia: "A real person in under two minutes, around the clock" },
  { ordinary: "Tourist stops and photo halts", planIndia: "Private homes, closed temples, family tables" },
  { ordinary: "A fixed, unchangeable schedule", planIndia: "Change anything, even mid-journey" },
];

/* ----------------------------------------------------------------------------
   SOCIAL — what the world says about India
---------------------------------------------------------------------------- */

export type Platform = "instagram" | "x" | "press";

export interface SocialPost {
  platform: Platform;
  name: string;
  handle: string;
  text: string;
  location?: string;
  meta?: string; // likes / source
  image?: string;
  accent: Accent;
}

export const socialBuzz: SocialPost[] = [
  {
    platform: "instagram",
    name: "Maya Okafor",
    handle: "@maya.wanders",
    text: "Sunrise at the Taj before the gates opened. Just us, the marble, and the mist. I have no words.",
    location: "Agra",
    meta: "12,438 likes",
    image: "/img/taj.jpg",
    accent: "gold",
  },
  {
    platform: "x",
    name: "Rohan West",
    handle: "@rohanwrites",
    text: "Everyone warned me about going to India. Three weeks in, I'm already rebooking for next year. The warnings were about the wrong country.",
    meta: "3,204 reposts",
    accent: "wine",
  },
  {
    platform: "instagram",
    name: "Luca Ferri",
    handle: "@luca.frames",
    text: "Kerala backwaters at golden hour. A silence you can actually hear. The houseboat was entirely ours.",
    location: "Alleppey",
    meta: "9,812 likes",
    image: "/img/backwaters.jpg",
    accent: "sage",
  },
  {
    platform: "press",
    name: "The Voyage Journal",
    handle: "Editor's Letter",
    text: "India is no longer the trip you brave. Handled properly, it is the trip you covet.",
    accent: "gold",
  },
  {
    platform: "instagram",
    name: "Priya Anand",
    handle: "@priya.lens",
    text: "The Golden Temple at four in the morning, the recitation echoing across the water. I cried. No notes.",
    location: "Amritsar",
    meta: "22,107 likes",
    image: "/img/goldentemple.jpg",
    accent: "wine",
  },
  {
    platform: "x",
    name: "A Wandering Chef",
    handle: "@thesaltedfig",
    text: "Came for the monuments. Stayed for the food. Every meal was vetted, every meal was unforgettable.",
    meta: "4,560 reposts",
    image: "/img/streetfood.jpg",
    accent: "gold",
  },
  {
    platform: "instagram",
    name: "Sofia & Daniel",
    handle: "@two.passports",
    text: "Holi in a village near Mathura, welcomed like family. You cannot book this on the internet. We tried.",
    location: "Mathura",
    meta: "18,094 likes",
    image: "/img/holi.jpg",
    accent: "wine",
  },
  {
    platform: "instagram",
    name: "James Carter",
    handle: "@safari.notes",
    text: "A tiger, ten feet away, completely calm — and so were we, because everything around us was handled.",
    location: "Ranthambore",
    meta: "15,302 likes",
    image: "/img/tiger.jpg",
    accent: "sage",
  },
  {
    platform: "press",
    name: "Departures Weekly",
    handle: "The Luxury Index",
    text: "The new measure of luxury is being looked after completely. India, done right, is precisely that.",
    accent: "gold",
  },
];

/* ----------------------------------------------------------------------------
   GUEST WORDS  (used sparingly, on the Experience page)
---------------------------------------------------------------------------- */

export const testimonials = [
  {
    quote:
      "My flight was delayed six hours. By the time I landed they had already rebooked my connection, redirected my driver, and arranged dinner at the hotel. I found out about the delay from them, not the airline.",
    author: "Robert Mansfield",
    role: "Private Equity · London",
    trip: "Ultra · February",
    initials: "RM",
  },
  {
    quote:
      "A solo woman, genuinely nervous about India. My guide never left my side, the driver was always there, and I could see exactly where everyone was in the app. By the third day I felt safer than I do at home.",
    author: "Emma Lindqvist",
    role: "Art Dealer · Stockholm",
    trip: "Foundation · January",
    initials: "EL",
  },
  {
    quote:
      "We dined in the private wing of a palace, hosted by the family themselves, then attended a ceremony closed to the public. You cannot book this. It is earned, and they have earned it.",
    author: "Michael & Patricia Okonkwo",
    role: "Entrepreneurs · Lagos & New York",
    trip: "Ultra · March",
    initials: "MO",
  },
];

/* ----------------------------------------------------------------------------
   FAQS
---------------------------------------------------------------------------- */

export const faqCategories = [
  {
    category: "Booking & Pricing",
    questions: [
      {
        q: "How does the three-step booking actually work?",
        a: "Choose a journey (a collection and a service level, or a bespoke design), choose your dates, and confirm. That is genuinely all that is required from you. Everything after — itinerary, palaces, guides, flights, documents — is built and managed by us and delivered through the app.",
      },
      {
        q: "Why does Plan India cost what it does?",
        a: "Ordinary tours sell you a schedule. We sell you a team and access. Your guide is exclusive to you, every hotel has been slept in by our staff, and the doors we open — private homes, closed temples, palace family wings — took years of relationships to earn. You are paying for a decade of trust and a team that prevents problems before they become stories.",
      },
      {
        q: "What is included in the price, and what is not?",
        a: "Included: domestic flights, a private car and driver for the entire journey, all accommodation, vetted dining, guiding, the app and 24/7 support, visa assistance, airport VIP and a medical network. International flights and personal shopping are arranged but billed separately. Each level's full inclusions are listed on the Experience page.",
      },
      {
        q: "Can I design my own journey?",
        a: "Yes. The bespoke builder lets you combine any cities and themes into one itinerary at any service level. Bespoke journeys carry a ten-percent design surcharge over the comparable fixed collection.",
      },
    ],
  },
  {
    category: "Safety & Security",
    questions: [
      {
        q: "How do you keep travellers safe — especially women travelling alone?",
        a: "A guide is assigned exclusively to you and never shared. Your driver stays with the vehicle, so you are never searching for transport. The app shares your location only with your team, and an SOS reaches a real person in under two minutes. From Signature upward, a discreet personal-security detail accompanies you throughout. The majority of our solo travellers are women, and many return.",
      },
      {
        q: "How do you prevent food and water illness?",
        a: "Purified water is delivered to your car and room daily, and every restaurant on your journey has been personally vetted — we send you only where we would eat ourselves. The result, across more than 500 journeys, is zero food- or water-related hospitalisations.",
      },
      {
        q: "What happens if there is a medical issue?",
        a: "We pre-arrange a vetted hospital network in every city on your itinerary, and your guide stays with you until any situation is resolved. Voyager and Sovereign include private physician access; Sovereign includes an on-call physician for the entire journey.",
      },
    ],
  },
  {
    category: "The App & On the Ground",
    questions: [
      {
        q: "What makes the app more than a digital brochure?",
        a: "It is your operations centre. Live driver tracking, instant messaging with your guide, a concierge that answers in minutes in your language, one-tap plan changes, and an SOS that connects to a real person. It is the difference between having information and having a team.",
      },
      {
        q: "Does it work without good internet?",
        a: "Core features — your itinerary, documents and emergency contacts — work offline and sync the moment you reconnect. We also provide a local data eSIM as part of every journey.",
      },
      {
        q: "Can I change my plans during the trip?",
        a: "Foundation allows reasonable adjustments, Voyager several major changes, and Sovereign unlimited changes — you can restructure an entire journey mid-trip and we will handle every rebooking, usually within hours.",
      },
    ],
  },
];

/* ----------------------------------------------------------------------------
   BESPOKE BUILDER OPTIONS
---------------------------------------------------------------------------- */

export const partyOptions = [
  { id: "solo", label: "Just me" },
  { id: "couple", label: "Two of us" },
  { id: "family", label: "Family or small group" },
  { id: "senior", label: "Senior travellers (60+)" },
];

export const paceOptions = [
  { id: "gentle", label: "Gentle", desc: "Fewer places, more time in each" },
  { id: "balanced", label: "Balanced", desc: "Our most-chosen rhythm" },
  { id: "full", label: "Full", desc: "See as much as fifteen days allow" },
];

export const timingOptions = [
  { id: "specific", label: "I have dates in mind" },
  { id: "3m", label: "Within three months" },
  { id: "6m", label: "Within six months" },
  { id: "year", label: "Sometime this year" },
  { id: "flex", label: "Flexible — advise me" },
];

/* ----------------------------------------------------------------------------
   EDITORIAL — the Volume framing
---------------------------------------------------------------------------- */

export const masthead = {
  volume: "Volume I",
  season: "Spring · MMXXVI",
  studio: "A private travel studio",
  coords: "N 28° 36 · E 77° 12",
  cities: "Mumbai · Jaipur · Kochi",
};

export interface Plate {
  src: string;
  title: string;
  place: string;
  note: string;
  accent: Accent;
}

export const chapterPlates: Record<string, Plate[]> = {
  "four-metros": [
    { src: "/img/mumbai.jpg", title: "Marine Drive", place: "Bombay", note: "The Queen's Necklace, after rain", accent: "gold" },
    { src: "/img/kolkata.jpg", title: "Victoria Memorial", place: "Calcutta", note: "Marble, and the weight of empire", accent: "wine" },
    { src: "/img/streetfood.jpg", title: "The morning table", place: "Bombay", note: "Where the city actually eats", accent: "sage" },
  ],
  "quiet-capitals": [
    { src: "/img/jaipur.jpg", title: "Hawa Mahal", place: "Jaipur · 1799", note: "Nine hundred and fifty-three windows", accent: "wine" },
    { src: "/img/palace.jpg", title: "A private wing", place: "Udaipur", note: "Opened by relation, not reservation", accent: "gold" },
    { src: "/img/suite.jpg", title: "The blue hour", place: "Jodhpur", note: "From a room above the city", accent: "sage" },
  ],
  "north-india": [
    { src: "/img/taj.jpg", title: "The Taj at dawn", place: "Agra · 1648", note: "Before the gates are opened", accent: "gold" },
    { src: "/img/varanasi.jpg", title: "The ghats", place: "Varanasi", note: "The oldest living city on earth", accent: "wine" },
    { src: "/img/jaipur.jpg", title: "Amber", place: "Jaipur", note: "The fort, by private arrangement", accent: "sage" },
  ],
  "south-india": [
    { src: "/img/backwaters.jpg", title: "The backwaters", place: "Alleppey", note: "A houseboat, entirely your own", accent: "sage" },
    { src: "/img/wellness.jpg", title: "Ayurveda", place: "Kerala", note: "With master practitioners", accent: "gold" },
    { src: "/img/sacred.jpg", title: "Meenakshi", place: "Madurai", note: "A temple city, still in worship", accent: "wine" },
  ],
  "east-india": [
    { src: "/img/kolkata.jpg", title: "Calcutta", place: "Bengal", note: "Grandeur, gently faded", accent: "wine" },
    { src: "/img/himalaya.jpg", title: "Darjeeling", place: "The hills", note: "A heritage estate, privately", accent: "sage" },
    { src: "/img/tiger.jpg", title: "The Sundarbans", place: "The delta", note: "Tiger country, by boat", accent: "gold" },
  ],
  "west-india": [
    { src: "/img/jodhpur.jpg", title: "The blue city", place: "Jodhpur", note: "From the ramparts of Mehrangarh", accent: "wine" },
    { src: "/img/mumbai.jpg", title: "The island city", place: "Bombay", note: "Art Deco, by a historian", accent: "gold" },
    { src: "/img/diwali.jpg", title: "The Thar", place: "Jaisalmer", note: "A night beneath the stars", accent: "sage" },
  ],
  unesco: [
    { src: "/img/unesco.jpg", title: "Hampi", place: "Vijayanagara · 1336", note: "A capital that rivalled Rome", accent: "gold" },
    { src: "/img/taj.jpg", title: "The Taj Mahal", place: "Agra · 1648", note: "Skip every line, scholar-led", accent: "wine" },
    { src: "/img/sacred.jpg", title: "Konark", place: "Odisha · 1250", note: "A temple built as a chariot", accent: "sage" },
  ],
  "the-raj": [
    { src: "/img/cultural.jpg", title: "The architecture of empire", place: "Read honestly", note: "Bombay High Court, and after", accent: "wine" },
    { src: "/img/kolkata.jpg", title: "Calcutta", place: "The first capital", note: "Marble halls and counting-houses", accent: "gold" },
    { src: "/img/himalaya.jpg", title: "The hill stations", place: "Shimla · Darjeeling", note: "Where the Raj summered", accent: "sage" },
  ],
  "ancient-sacred": [
    { src: "/img/varanasi.jpg", title: "Varanasi", place: "The eternal city", note: "The Ganga aarti, by private boat", accent: "gold" },
    { src: "/img/goldentemple.jpg", title: "The Golden Temple", place: "Amritsar", note: "At four in the morning", accent: "wine" },
    { src: "/img/sacred.jpg", title: "Madurai", place: "Tamil Nadu", note: "Towers older than Notre-Dame", accent: "sage" },
  ],
  "iconic-india": [
    { src: "/img/taj.jpg", title: "The Taj Mahal", place: "Agra", note: "A private sunrise", accent: "gold" },
    { src: "/img/tiger.jpg", title: "A tiger", place: "Ranthambore", note: "Ten feet away, entirely calm", accent: "wine" },
    { src: "/img/backwaters.jpg", title: "Kerala", place: "The backwaters", note: "And a villa on the sand", accent: "sage" },
  ],
  undiscovered: [
    { src: "/img/spiti.jpg", title: "Spiti", place: "Above the trees", note: "Monastery villages, sensitively", accent: "sage" },
    { src: "/img/mountains.jpg", title: "Ziro", place: "Arunachal", note: "Rice valleys, tribal heartlands", accent: "gold" },
    { src: "/img/himalaya.jpg", title: "Kutch", place: "The white desert", note: "Under a full moon", accent: "wine" },
  ],
  "royal-regal": [
    { src: "/img/palace.jpg", title: "A royal wing", place: "Udaipur", note: "As guests of the family", accent: "gold" },
    { src: "/img/suite.jpg", title: "The suite", place: "Jaipur", note: "Where the maharajas slept", accent: "wine" },
    { src: "/img/jodhpur.jpg", title: "The durbar", place: "The Deccan", note: "Vintage cars and elephant gates", accent: "sage" },
  ],
  himalayas: [
    { src: "/img/himalaya.jpg", title: "Ladakh", place: "The high passes", note: "Eleven thousand feet, in comfort", accent: "sage" },
    { src: "/img/spiti.jpg", title: "Spiti", place: "The monasteries", note: "Mornings with resident lamas", accent: "gold" },
    { src: "/img/mountains.jpg", title: "Sikkim", place: "The green ridges", note: "Where the Ganges leaves the hills", accent: "wine" },
  ],
};

export const featuredPlates: Plate[] = [
  chapterPlates["north-india"][0],
  chapterPlates["royal-regal"][0],
  chapterPlates["unesco"][0],
  chapterPlates["himalayas"][0],
  chapterPlates["ancient-sacred"][1],
  chapterPlates["south-india"][0],
];

/* ----------------------------------------------------------------------------
   CHAPTER GALLERY  (the places each journey visits — rendered as the smaller
   echo of the landing-hero pile: a print per place, lifting on hover with a
   label, and turning over at random when left alone)
---------------------------------------------------------------------------- */

export interface ChapterGalleryItem {
  src: string;
  label: string;
  desc: string;
}

export const chapterGallery: Record<string, ChapterGalleryItem[]> = {
  "four-metros": [
    { src: "/img/cultural.jpg", label: "Delhi", desc: "Humayun's Tomb, the Lutyens avenues and the lanes of Chandni Chowk." },
    { src: "/img/mumbai.jpg", label: "Mumbai", desc: "The Gateway of India and Marine Drive's Art Deco curve." },
    { src: "/img/palace.jpg", label: "Bengaluru", desc: "Bangalore Palace and the green calm of Cubbon Park." },
    { src: "/img/kolkata.jpg", label: "Kolkata", desc: "The Victoria Memorial in white marble at golden hour." },
  ],
  "quiet-capitals": [
    { src: "/img/jaipur.jpg", label: "Jaipur", desc: "Hawa Mahal's pink lattice and the bazaars of the Pink City." },
    { src: "/img/palace.jpg", label: "Udaipur", desc: "The Taj Lake Palace afloat on Pichola, white on still water." },
    { src: "/img/cultural.jpg", label: "Lucknow", desc: "The Bara Imambara's labyrinth and Awadhi grace." },
    { src: "/img/goldentemple.jpg", label: "Amritsar", desc: "The Golden Temple mirrored in the Amrit Sarovar at dawn." },
    { src: "/img/backwaters.jpg", label: "Kochi", desc: "Fort Kochi's Chinese fishing nets and the quiet backwaters." },
  ],
  "north-india": [
    { src: "/img/cultural.jpg", label: "Delhi", desc: "Humayun's Tomb, the Mughal gardens and Old Delhi's lanes." },
    { src: "/img/taj.jpg", label: "Agra", desc: "The Taj Mahal at dawn, before the gates are opened." },
    { src: "/img/jaipur.jpg", label: "Jaipur", desc: "The Pink City's bazaars beneath the Hawa Mahal." },
    { src: "/img/varanasi.jpg", label: "Varanasi", desc: "The ghats at sunrise and the Ganga aarti by lamplight." },
    { src: "/img/goldentemple.jpg", label: "Amritsar", desc: "The Golden Temple afloat on its sacred pool." },
  ],
  "south-india": [
    { src: "/img/streetfood.jpg", label: "Chennai", desc: "Marina Beach at dawn and a Tamil breakfast of idli and filter coffee." },
    { src: "/img/sacred.jpg", label: "Madurai", desc: "The Meenakshi temple's painted gopurams rising over the old city." },
    { src: "/img/cultural.jpg", label: "Kochi", desc: "Fort Kochi's Chinese fishing nets and Portuguese-Dutch streets." },
    { src: "/img/backwaters.jpg", label: "Alleppey", desc: "A houseboat threading the Kerala backwaters, entirely your own." },
    { src: "/img/palace.jpg", label: "Mysuru", desc: "The Maharaja's palace under one hundred thousand lights." },
  ],
  "east-india": [
    { src: "/img/kolkata.jpg", label: "Kolkata", desc: "The white marble Victoria Memorial and the grandeur of the Raj." },
    { src: "/img/mountains.jpg", label: "Darjeeling", desc: "Mist over the tea gardens beneath Kanchenjunga's snows." },
    { src: "/img/tiger.jpg", label: "Sundarbans", desc: "Mangrove channels where the Royal Bengal tiger still moves." },
    { src: "/img/sacred.jpg", label: "Bhubaneswar", desc: "The towering Lingaraja, finest of Odisha's temple city." },
    { src: "/img/unesco.jpg", label: "Konark", desc: "A thirteenth-century stone chariot raised to the sun." },
  ],
  "west-india": [
    { src: "/img/mumbai.jpg", label: "Mumbai", desc: "Art Deco along Marine Drive and the Gateway above the sea." },
    { src: "/img/palace.jpg", label: "Udaipur", desc: "The Lake Palace afloat on the still waters of Pichola." },
    { src: "/img/jodhpur.jpg", label: "Jodhpur", desc: "The blue city beneath Mehrangarh's sheer ramparts." },
    { src: "/img/amberfort.jpg", label: "Jaisalmer", desc: "The golden sandstone fort rising from the Thar desert." },
    { src: "/img/cultural.jpg", label: "Goa", desc: "Portuguese churches and the slow Konkan coast." },
  ],
  unesco: [
    { src: "/img/taj.jpg", label: "Taj Mahal", desc: "A mausoleum of white marble that changes with the light." },
    { src: "/img/hampi2.jpg", label: "Hampi", desc: "A capital that once rivalled Rome, now boulders and temple towers." },
    { src: "/img/ellora.jpg", label: "Ellora", desc: "Kailasa, a temple carved downward from a single basalt cliff." },
    { src: "/img/cultural.jpg", label: "Khajuraho", desc: "Chandela temples sculpted in candid, sandstone detail." },
    { src: "/img/unesco.jpg", label: "Konark", desc: "A temple built as the Sun God's chariot, its stone wheels turning time." },
  ],
  "the-raj": [
    { src: "/img/kolkata.jpg", label: "Kolkata", desc: "The Victoria Memorial in white marble, an empire's nostalgia in stone." },
    { src: "/img/himalaya.jpg", label: "Shimla", desc: "The Raj's summer capital, Mall Road and the Viceregal Lodge in pine." },
    { src: "/img/mountains.jpg", label: "Darjeeling", desc: "Tea estates and the toy train beneath Kangchenjunga's snows." },
    { src: "/img/cultural.jpg", label: "Mussoorie", desc: "The Queen of the Hills, Camel's Back Road above the Doon valley." },
    { src: "/img/mumbai.jpg", label: "Mumbai", desc: "Marine Drive's Art Deco curve and the Gateway of India." },
  ],
  "ancient-sacred": [
    { src: "/img/varanasi.jpg", label: "Varanasi", desc: "The oldest living city, its ghats stepping down to the Ganges at dawn." },
    { src: "/img/sacred.jpg", label: "Madurai", desc: "The Meenakshi temple's gopurams rising in thousands of painted figures." },
    { src: "/img/unesco.jpg", label: "Bodh Gaya", desc: "The Mahabodhi Temple and the Bodhi tree of the Buddha's awakening." },
    { src: "/img/cultural.jpg", label: "Ajmer", desc: "The Dargah of Moinuddin Chishti, Sufi qawwali through the courtyards." },
    { src: "/img/goldentemple.jpg", label: "Amritsar", desc: "The gilded sanctum afloat on its tank, hymns across the water." },
  ],
  "iconic-india": [
    { src: "/img/taj.jpg", label: "Agra", desc: "The Taj Mahal, white marble raised in grief, mirrored in its watercourse." },
    { src: "/img/amberfort.jpg", label: "Jaipur", desc: "Amber Fort's ramparts and the mirrored Sheesh Mahal above Maota lake." },
    { src: "/img/backwaters.jpg", label: "Kerala", desc: "A teak houseboat drifting the still canals of Vembanad." },
    { src: "/img/tiger.jpg", label: "Ranthambore", desc: "A Bengal tiger crossing the lakes below a thousand-year fort." },
    { src: "/img/cultural.jpg", label: "Goa", desc: "Portuguese churches, palm-fringed sands and the Mandovi at dusk." },
  ],
  undiscovered: [
    { src: "/img/mountains.jpg", label: "Ziro", desc: "Apatani rice-and-fish terraces beneath pine ridges in Arunachal." },
    { src: "/img/backwaters.jpg", label: "Majuli", desc: "The world's largest river island, adrift on the Brahmaputra." },
    { src: "/img/spiti.jpg", label: "Spiti", desc: "Key Monastery stacked above the river like a Garuda's nest." },
    { src: "/img/cultural.jpg", label: "Chettinad", desc: "Merchant mansions of Burmese teak and Belgian tile." },
    { src: "/img/diwali.jpg", label: "Kutch", desc: "The white salt desert of the Rann, luminous under a full moon." },
  ],
  "royal-regal": [
    { src: "/img/palace.jpg", label: "Udaipur", desc: "The Taj Lake Palace afloat on Lake Pichola in white marble." },
    { src: "/img/jodhpur.jpg", label: "Jodhpur", desc: "Mehrangarh rising sheer above the indigo old city." },
    { src: "/img/jaipur.jpg", label: "Jaipur", desc: "Rambagh Palace and the City Palace at the heart of the Pink City." },
    { src: "/img/amberfort.jpg", label: "Gwalior", desc: "Gwalior Fort on its plateau and the Scindias' Jai Vilas below." },
    { src: "/img/cultural.jpg", label: "Mysuru", desc: "Wodeyar splendour, the palace lit by ninety-seven thousand bulbs." },
  ],
  himalayas: [
    { src: "/img/himalaya.jpg", label: "Ladakh", desc: "Thiksey above the Indus; Pangong shifting from blue to silver." },
    { src: "/img/spiti.jpg", label: "Spiti", desc: "Key Monastery above the river, Kibber among the world's highest villages." },
    { src: "/img/wellness.jpg", label: "Rishikesh", desc: "Lamplit Ganga aarti and yoga in the Himalayan foothills." },
    { src: "/img/mountains.jpg", label: "Darjeeling", desc: "Tea gardens, the toy train and Kanchenjunga at first light." },
    { src: "/img/sacred.jpg", label: "Sikkim", desc: "Rumtek Monastery, seat of the Karmapa, above the Gangtok ridge." },
  ],
};

/* ----------------------------------------------------------------------------
   CHAPTER ITINERARIES  (a complete, researched day-by-day for each journey —
   real hotels, monuments and routings, written to the season and the pace)
---------------------------------------------------------------------------- */

export interface ItineraryDay {
  day: string;
  title: string;
  kind: string;
  body: string;
}

export const chapterItineraries: Record<string, ItineraryDay[]> = {
  "four-metros": [
    { day: "01", kind: "Travel", title: "Depart for India", body: "Board your overnight flight bound for Delhi. A car and host await on the far side." },
    { day: "02", kind: "Arrival", title: "Arrive · Delhi", body: "Met at the aircraft door, fast-tracked through arrivals, and driven to The Imperial on Janpath. The afternoon is yours to settle." },
    { day: "03", kind: "Discovery", title: "Lutyens' Delhi", body: "Humayun's Tomb in the early light, then the colonnades of the secretariats and India Gate. A long lunch at The Imperial's Spice Route." },
    { day: "04", kind: "Discovery", title: "Old Delhi", body: "Chandni Chowk by cycle-rickshaw, the steps of the Jama Masjid, and the Sufi shrine at Nizamuddin for evening qawwali." },
    { day: "05", kind: "Transfer", title: "Delhi to Mumbai", body: "A late-morning flight south. Checked into a sea-facing suite at The Taj Mahal Palace, overlooking the Gateway of India." },
    { day: "06", kind: "Discovery", title: "Maritime Mumbai", body: "Elephanta Island by private launch in the morning; the Kala Ghoda galleries and the Art Deco of Marine Drive by dusk." },
    { day: "07", kind: "Leisure", title: "Mumbai at Leisure", body: "A morning walk through the Crawford Market and Fort district, then nothing scheduled. Sundowners at the Sea Lounge." },
    { day: "08", kind: "Transfer", title: "Mumbai to Bengaluru", body: "South to the Garden City and the colonial calm of Taj West End, set in eight acres of mature gardens." },
    { day: "09", kind: "Discovery", title: "Bengaluru's Gardens", body: "Lalbagh's glasshouse at opening, Tipu Sultan's summer palace, and Cubbon Park. Filter coffee where the city takes it seriously." },
    { day: "10", kind: "Transfer", title: "Bengaluru to Kolkata", body: "East to Bengal and Taj Bengal in leafy Alipore. The evening for the Hooghly's riverside ghats." },
    { day: "11", kind: "Discovery", title: "City of Joy", body: "The Victoria Memorial in white marble, the booksellers of College Street, and the Coffee House. Trams and the painters' lanes of Kumartuli." },
    { day: "12", kind: "Departure", title: "Depart Kolkata", body: "A final Bengali breakfast before the transfer to the airport and your flight home." },
  ],
  "quiet-capitals": [
    { day: "01", kind: "Travel", title: "Depart for India", body: "An overnight flight to Delhi, where a representative meets you for the onward connection to Jaipur." },
    { day: "02", kind: "Arrival", title: "Arrive · Jaipur", body: "Met and driven to Rambagh Palace, once the Maharaja's residence. Tea on the verandah as the gardens settle." },
    { day: "03", kind: "Discovery", title: "Amber and the Pink City", body: "Amber Fort above Maota Lake before the gates open, then Jantar Mantar, the City Palace and the Hawa Mahal's lattice." },
    { day: "04", kind: "Leisure", title: "Jaipur at Leisure", body: "A block-printing workshop or the gem ateliers of Johari Bazaar, at your own pace. Dinner under the Rambagh colonnade." },
    { day: "05", kind: "Transfer", title: "Jaipur to Udaipur", body: "A flight south-west to the lake city. Ferried across Pichola to the Taj Lake Palace, marble adrift on the water." },
    { day: "06", kind: "Discovery", title: "City of Lakes", body: "The City Palace and its courtyards, the Jagdish Temple, and a sunset boat past Jag Mandir. The Vintage Car Collection if it tempts." },
    { day: "07", kind: "Transfer", title: "Udaipur to Lucknow", body: "Via Delhi to the Awadhi capital. Settled at Taj Mahal, Lucknow, with the evening kept quiet." },
    { day: "08", kind: "Discovery", title: "Awadhi Lucknow", body: "The Bara Imambara's bhulbhulaiya, the Rumi Darwaza and the Residency ruins. A private Awadhi dinner of dum cooking." },
    { day: "09", kind: "Transfer", title: "Lucknow to Amritsar", body: "North to Punjab. Time to rest before the Golden Temple draws you in the evening light." },
    { day: "10", kind: "Discovery", title: "The Golden Temple", body: "The Harmandir Sahib reflected at dawn, the langar kitchen feeding thousands, and the border ceremony at Wagah by evening." },
    { day: "11", kind: "Transfer", title: "Amritsar to Kochi", body: "The length of the country southward to the Malabar Coast. Checked into Brunton Boatyard, facing the harbour mouth." },
    { day: "12", kind: "Discovery", title: "Fort Kochi", body: "The Chinese fishing nets at first light, the Mattancherry synagogue and spice lanes, and Kathakali theatre after dark." },
    { day: "13", kind: "Leisure", title: "Backwaters", body: "A day aboard a private houseboat through the Kerala backwaters, lunch served as the palms slide past." },
    { day: "14", kind: "Departure", title: "Depart Kochi", body: "A final coastal breakfast before the transfer to the airport for your homeward flight." },
  ],
  "north-india": [
    { day: "01", kind: "Travel", title: "Depart for India", body: "Board the overnight flight to Delhi. A host awaits beyond the air bridge." },
    { day: "02", kind: "Arrival", title: "Arrive · Delhi", body: "Met at the aircraft door and driven to The Oberoi, overlooking the golf course and Humayun's Tomb. The day to recover." },
    { day: "03", kind: "Discovery", title: "Two Delhis", body: "Humayun's Tomb and Lutyens' avenues in the morning; Old Delhi's Chandni Chowk and the Jama Masjid by rickshaw in the afternoon." },
    { day: "04", kind: "Transfer", title: "Delhi to Agra", body: "South by road, pausing at Fatehpur Sikri's red-sandstone court. Checked into The Oberoi Amarvilas, every room facing the Taj." },
    { day: "05", kind: "Discovery", title: "The Taj at Dawn", body: "The Taj Mahal before the gates are opened, then Agra Fort and the marble of the Itimad-ud-Daulah across the river." },
    { day: "06", kind: "Transfer", title: "Agra to Jaipur", body: "West to Rajasthan via Abhaneri's step-well. Settled at Rambagh Palace, tea on the lawns at dusk." },
    { day: "07", kind: "Discovery", title: "Amber and the Pink City", body: "Amber Fort above Maota Lake at opening, then Jantar Mantar, the City Palace and the Hawa Mahal." },
    { day: "08", kind: "Leisure", title: "Jaipur at Leisure", body: "The ateliers of Johari Bazaar or a quiet morning by the pool. Dinner beneath the Rambagh colonnade." },
    { day: "09", kind: "Transfer", title: "Jaipur to Varanasi", body: "A flight east to the oldest living city. Ferried by boat to Brijrama Palace on the ghats as evening falls." },
    { day: "10", kind: "Discovery", title: "The Ganges", body: "A rowing boat at dawn past the burning and bathing ghats, Sarnath where the Buddha first taught, and the Ganga aarti at nightfall." },
    { day: "11", kind: "Leisure", title: "Varanasi Unhurried", body: "The silk-weavers' lanes and the temples of the old town, or simply the river from your terrace. Nothing pressed upon you." },
    { day: "12", kind: "Transfer", title: "Varanasi to Amritsar", body: "Via Delhi to Punjab. Rested in time for a first sight of the Golden Temple under floodlight." },
    { day: "13", kind: "Discovery", title: "The Golden Temple", body: "The Harmandir Sahib mirrored at dawn, the vast langar kitchen, and the flag-lowering at the Wagah border by evening." },
    { day: "14", kind: "Leisure", title: "Amritsar at Leisure", body: "The Jallianwala Bagh memorial and the lanes of the old city, a Punjabi lunch, and a last return to the temple at dusk." },
    { day: "15", kind: "Departure", title: "Depart for Home", body: "A morning transfer via Delhi for your homeward flight, the plains falling away below." },
  ],
  "south-india": [
    { day: "01", kind: "Travel", title: "Depart for India", body: "An overnight flight towards the Coromandel Coast." },
    { day: "02", kind: "Arrival", title: "Arrive · Chennai", body: "Met at the aircraft door by name, fast-tracked through arrivals, and driven to the Taj Connemara, the city's oldest hotel." },
    { day: "03", kind: "Discovery", title: "Colonial Madras", body: "Fort St George, the Kapaleeshwarar Temple at Mylapore, and the long shore of Marina Beach. Tiffin in the old quarter of Mylapore." },
    { day: "04", kind: "Transfer", title: "Chennai · Madurai", body: "A short flight south to the temple city. Settle into Heritage Madurai, its courtyards drawn from traditional Tamil architecture." },
    { day: "05", kind: "Discovery", title: "Meenakshi Temple", body: "The Meenakshi Amman Temple at first light, its gopurams rising above the old bazaar. Return at dusk for the nightly closing ceremony." },
    { day: "06", kind: "Transfer", title: "Madurai · Kochi", body: "West towards the coast and Fort Kochi, where the Brunton Boatyard looks out over the harbour mouth." },
    { day: "07", kind: "Discovery", title: "Fort Kochi", body: "The Chinese fishing nets at low tide, the Dutch Palace and Jew Town's spice lanes, then a private Kathakali performance after dark." },
    { day: "08", kind: "Transfer", title: "Kochi · Alleppey", body: "South to the backwaters, where a converted rice barge — a kettuvallam, entirely your own — waits at the water's edge." },
    { day: "09", kind: "Leisure", title: "The Backwaters", body: "Drift the lagoons and paddy channels of Kuttanad, lunch prepared aboard from the morning's catch, kingfishers for company." },
    { day: "10", kind: "Transfer", title: "To Mysuru", body: "By road and air to the old Wodeyar capital. Evolve Back's Kamalapura Palace recalls the Vijayanagara court." },
    { day: "11", kind: "Discovery", title: "Mysore Palace", body: "The Amba Vilas Palace and the Devaraja Market by day; the palace illuminated by a hundred thousand bulbs at nightfall." },
    { day: "12", kind: "Leisure", title: "Chamundi & Beyond", body: "The Chamundeshwari Temple on its hill, sandalwood and silk workshops below, an unhurried final afternoon." },
    { day: "13", kind: "Departure", title: "Depart India", body: "A morning transfer to Bengaluru for onward flights home." },
  ],
  "east-india": [
    { day: "01", kind: "Travel", title: "Depart for India", body: "An overnight flight towards the Bay of Bengal." },
    { day: "02", kind: "Arrival", title: "Arrive · Kolkata", body: "Met at the aircraft door by name and driven to the Oberoi Grand, the colonial grande dame of Chowringhee." },
    { day: "03", kind: "Discovery", title: "City of Palaces", body: "The Victoria Memorial, the flower market beneath Howrah Bridge, and the lanes of Kumartuli where idols are made by hand." },
    { day: "04", kind: "Transfer", title: "Kolkata · Darjeeling", body: "A flight to Bagdogra, then up into the hills to Glenburn, a restored tea estate beneath Kanchenjunga." },
    { day: "05", kind: "Discovery", title: "Tea & Toy Train", body: "Walk the Glenburn gardens with a planter, then ride the Darjeeling Himalayan Railway through Ghoom and the Batasia Loop." },
    { day: "06", kind: "Leisure", title: "Tiger Hill", body: "Before dawn to Tiger Hill, where Kanchenjunga reddens before the sun appears. An unhurried day among the estate's slopes." },
    { day: "07", kind: "Transfer", title: "Darjeeling · Sundarbans", body: "Down from the hills and across the delta to a lodge on the edge of the mangrove forest." },
    { day: "08", kind: "Discovery", title: "The Mangroves", body: "By launch through the tidal creeks of the Ganges Delta, watching the watchtowers and waterline for the Royal Bengal tiger." },
    { day: "09", kind: "Transfer", title: "To Bhubaneswar", body: "Return to Kolkata and fly south to Odisha, the temple capital of the ancient Kalinga kingdom." },
    { day: "10", kind: "Discovery", title: "Temple City", body: "The eleventh-century Lingaraja and Mukteshwara temples, then the rock-cut Jain caves of Udayagiri and Khandagiri." },
    { day: "11", kind: "Discovery", title: "Konark Sun Temple", body: "East to the coast and the thirteenth-century Sun Temple, a colossal stone chariot of twelve carved wheels." },
    { day: "12", kind: "Leisure", title: "Puri & the Coast", body: "The fishing beaches of Puri and the Pipili appliqué workshops, a gentle last day by the Bay of Bengal." },
    { day: "13", kind: "Transfer", title: "Return to Kolkata", body: "Back to the city for a final evening, perhaps Bengali fish at a long-loved table." },
    { day: "14", kind: "Departure", title: "Depart India", body: "A morning transfer to Kolkata airport for onward flights home." },
  ],
  "west-india": [
    { day: "01", kind: "Travel", title: "Depart for India", body: "An overnight flight towards the Arabian Sea." },
    { day: "02", kind: "Arrival", title: "Arrive · Mumbai", body: "Met at the aircraft door by name and driven to the Taj Mahal Palace, facing the Gateway of India." },
    { day: "03", kind: "Discovery", title: "Bombay & Elephanta", body: "A morning launch to the rock-cut caves of Elephanta, then the Art Deco of Marine Drive and the Victorian Gothic of the old city." },
    { day: "04", kind: "Transfer", title: "Mumbai · Udaipur", body: "North to Rajasthan and the Taj Lake Palace, reached by boat across Lake Pichola and met with rose petals." },
    { day: "05", kind: "Discovery", title: "City of Lakes", body: "The City Palace above the water, the Jagdish Temple, and the gardens of Saheliyon ki Bari. An evening sail at dusk." },
    { day: "06", kind: "Leisure", title: "Udaipur at Ease", body: "Miniature painters and the cenotaphs of Ahar, or simply the lake from your terrace." },
    { day: "07", kind: "Transfer", title: "Udaipur · Jodhpur", body: "Across the Marwar plains to Umaid Bhawan Palace, the Art Deco seat of the Jodhpur royal house atop Chittar Hill." },
    { day: "08", kind: "Discovery", title: "Mehrangarh", body: "The great fort of Mehrangarh above the blue city, its ramparts and palace museum, then the white marble of Jaswant Thada." },
    { day: "09", kind: "Transfer", title: "Jodhpur · Jaisalmer", body: "West into the Thar to Suryagarh, a sandstone fortress at the desert's edge." },
    { day: "10", kind: "Discovery", title: "The Golden City", body: "The living fort of Jaisalmer with its Jain temples and carved havelis, honey-gold as the day fades." },
    { day: "11", kind: "Leisure", title: "Thar Desert", body: "A camel ride out to the dunes for sunset, dinner beneath a star-strewn sky, the silence of the sands." },
    { day: "12", kind: "Transfer", title: "To Goa", body: "Return flights via the cities to the Konkan coast and a quiet beachside retreat." },
    { day: "13", kind: "Discovery", title: "Old Goa", body: "The Basilica of Bom Jesus and the Sé Cathedral, Portuguese Goa's churches above the Mandovi." },
    { day: "14", kind: "Leisure", title: "Konkan Coast", body: "An unhurried day of sea and shade, perhaps a sunset cruise on the river." },
    { day: "15", kind: "Departure", title: "Depart India", body: "A morning transfer to Goa airport for onward flights home." },
  ],
  unesco: [
    { day: "01", kind: "Travel", title: "Depart for India", body: "Overnight flight to Delhi, met on arrival and assisted through immigration." },
    { day: "02", kind: "Arrival", title: "Arrive · Delhi", body: "Transfer to The Imperial for an unhurried first evening and Old Delhi's quieter lanes by lamplight." },
    { day: "03", kind: "Transfer", title: "Delhi to Agra", body: "Drive to Agra and settle into The Oberoi Amarvilas, every room facing the Taj across the gardens." },
    { day: "04", kind: "Discovery", title: "Agra · Taj Mahal", body: "Scholar-led at first light before the Agra Fort, where Shah Jahan spent his final years within sight of the dome." },
    { day: "05", kind: "Transfer", title: "Agra to Hampi", body: "Fly south via Bengaluru to Hampi and the Vijayanagara plain, settling into Evolve Back Kamalapura Palace." },
    { day: "06", kind: "Discovery", title: "Hampi · Vijayanagara", body: "The Vittala temple's stone chariot and musical pillars, the Virupaksha gopuram, and sunset over the boulder fields." },
    { day: "07", kind: "Leisure", title: "Hampi · Coracle and Ruins", body: "A coracle crossing of the Tungabhadra, the Queen's Bath and royal enclosure, with time to linger at Evolve Back." },
    { day: "08", kind: "Transfer", title: "Hampi to Aurangabad", body: "Fly to Aurangabad for Ellora and Ajanta, checking into the Vivanta Aurangabad near the caves." },
    { day: "09", kind: "Discovery", title: "Ellora · Kailasa", body: "The Kailasa temple, hewn top-down from a single basalt cliff, among Ellora's Hindu, Buddhist and Jain caves." },
    { day: "10", kind: "Discovery", title: "Ajanta Caves", body: "The horseshoe gorge of Ajanta, its murals of the Buddha's lives held in pigment since the second century BCE." },
    { day: "11", kind: "Transfer", title: "Aurangabad to Khajuraho", body: "Fly via Delhi to Khajuraho and The Oberoi Rajgarh Palace beside Panna's lake and forest." },
    { day: "12", kind: "Discovery", title: "Khajuraho Temples", body: "The Western Group's Chandela temples, sandstone figures carved with unguarded candour, walked at golden hour." },
    { day: "13", kind: "Transfer", title: "Khajuraho to Konark", body: "Fly via the eastern coast to Puri, settling near the Bay of Bengal for the final site." },
    { day: "14", kind: "Discovery", title: "Konark Sun Temple", body: "The thirteenth-century temple conceived as Surya's chariot, its carved wheels marking the hours, before the coastal road." },
    { day: "15", kind: "Departure", title: "Depart India", body: "Transfer to the airport via Bhubaneswar for onward connections home." },
  ],
  "the-raj": [
    { day: "01", kind: "Travel", title: "Depart for India", body: "Overnight flight to Kolkata, the first capital of British India." },
    { day: "02", kind: "Arrival", title: "Arrive · Kolkata", body: "Settle into The Oberoi Grand, the grande dame of Chowringhee, for an easy first evening." },
    { day: "03", kind: "Discovery", title: "Kolkata · The Imperial City", body: "The Victoria Memorial, St Paul's Cathedral and Dalhousie Square, with a tram through the old commercial quarter." },
    { day: "04", kind: "Leisure", title: "Kolkata · River and Bazaars", body: "Morning on the Hooghly past the Howrah Bridge, Kumartuli's idol-makers, and tea at the Tollygunge Club." },
    { day: "05", kind: "Transfer", title: "Kolkata to Darjeeling", body: "Fly to Bagdogra and climb to Glenburn Tea Estate, a colonial bungalow above the Rungeet river." },
    { day: "06", kind: "Discovery", title: "Darjeeling · Tea and Toy Train", body: "Tiger Hill at dawn for Kangchenjunga, a tea-factory walk and a ride on the Himalayan Railway to Ghum." },
    { day: "07", kind: "Leisure", title: "Glenburn Estate", body: "Unhurried hours on the estate, planters' tea and a picnic by the river, the planter's life as it was kept." },
    { day: "08", kind: "Transfer", title: "Darjeeling to Shimla", body: "Fly via Delhi to Chandigarh and ascend to The Oberoi Cecil, Shimla's most fashionable address under the Raj." },
    { day: "09", kind: "Discovery", title: "Shimla · Summer Capital", body: "The Viceregal Lodge, Christ Church on the Ridge and Mall Road, where the empire was governed half the year." },
    { day: "10", kind: "Transfer", title: "Shimla to Mussoorie", body: "Drive through the cedar hills to The Savoy, Mussoorie, a Gothic landmark above the Doon valley." },
    { day: "11", kind: "Leisure", title: "Mussoorie · Queen of the Hills", body: "Camel's Back Road on foot, Gun Hill and Landour's quiet bookshops and bakeries above the bazaar." },
    { day: "12", kind: "Transfer", title: "Mussoorie to Mumbai", body: "Drive to Dehradun and fly to Mumbai, checking into The Taj Mahal Palace by the Gateway of India." },
    { day: "13", kind: "Discovery", title: "Mumbai · Art Deco and Empire", body: "The Gateway, Victoria Terminus, the Fort district and Marine Drive's Deco crescent at dusk." },
    { day: "14", kind: "Departure", title: "Depart India", body: "A final morning at leisure before the transfer to Mumbai's international terminal." },
  ],
  "ancient-sacred": [
    { day: "01", kind: "Travel", title: "Depart for India", body: "Overnight flight to Delhi, met and assisted on arrival." },
    { day: "02", kind: "Arrival", title: "Arrive · Delhi to Varanasi", body: "Connect to Varanasi and the riverside BrijRama Palace, reached by boat to its private ghat." },
    { day: "03", kind: "Discovery", title: "Varanasi · The Ghats", body: "A dawn boat past the bathing ghats, the Kashi Vishwanath corridor, and the Ganga aarti by fire at Dashashwamedh." },
    { day: "04", kind: "Discovery", title: "Sarnath", body: "The Deer Park at Sarnath where the Buddha first taught, the Dhamek Stupa and the lion capital in the museum." },
    { day: "05", kind: "Transfer", title: "Varanasi to Bodh Gaya", body: "Drive to Bodh Gaya, holiest of Buddhist sites, and check into a quiet monastery-side retreat." },
    { day: "06", kind: "Discovery", title: "Bodh Gaya · Mahabodhi", body: "The Mahabodhi Temple and the Bodhi tree of enlightenment, with the monasteries of the Buddhist nations nearby." },
    { day: "07", kind: "Transfer", title: "Bodh Gaya to Madurai", body: "Fly via Chennai to Madurai, the temple city of the south, settling at the Heritage Madurai." },
    { day: "08", kind: "Discovery", title: "Madurai · Meenakshi", body: "The Meenakshi Amman temple, its towering gopurams and the night ceremony returning the god to the goddess." },
    { day: "09", kind: "Transfer", title: "Madurai to Ajmer", body: "Fly via Delhi to Ajmer and Jaipur's hinterland, checking into a lakeside Pushkar retreat." },
    { day: "10", kind: "Discovery", title: "Ajmer · The Dargah", body: "The Dargah Sharif of Khwaja Moinuddin Chishti, with qawwali at dusk and the brimming tank at nearby Pushkar." },
    { day: "11", kind: "Transfer", title: "Ajmer to Amritsar", body: "Fly via Delhi to Amritsar and the Taj Swarna, near the heart of the Sikh faith." },
    { day: "12", kind: "Discovery", title: "Amritsar · Golden Temple", body: "The Harmandir Sahib gilded on its sacred tank, the langar kitchen, and the border ceremony at Wagah." },
    { day: "13", kind: "Departure", title: "Depart India", body: "A still morning at the Golden Temple before the flight via Delhi for home." },
  ],
  "iconic-india": [
    { day: "01", kind: "Travel", title: "Depart for India", body: "Overnight flight to Delhi, met on arrival and assisted to the hotel." },
    { day: "02", kind: "Arrival", title: "Arrive · Delhi", body: "Settle into The Imperial, with an evening drive past India Gate and the Lutyens avenues." },
    { day: "03", kind: "Transfer", title: "Delhi to Agra", body: "Drive to Agra and The Oberoi Amarvilas, every terrace turned toward the Taj." },
    { day: "04", kind: "Discovery", title: "Agra · Taj Mahal", body: "The Taj at sunrise, scholar-led, then Agra Fort and the deserted court of Fatehpur Sikri en route to Jaipur." },
    { day: "05", kind: "Transfer", title: "Agra to Jaipur", body: "Arrive in Jaipur and the Rambagh Palace, once the residence of the Maharaja of Jaipur." },
    { day: "06", kind: "Discovery", title: "Jaipur · The Pink City", body: "Amber Fort and its Sheesh Mahal, the City Palace, Jantar Mantar and the Hawa Mahal's honeycomb facade." },
    { day: "07", kind: "Transfer", title: "Jaipur to Ranthambore", body: "Drive to Ranthambore and check into Aman-i-Khas, its tented suites on the forest's edge." },
    { day: "08", kind: "Discovery", title: "Ranthambore · Tiger Safari", body: "A dawn drive for the Bengal tiger among the lakes, with the cliff-top Ranthambore fort above the reserve." },
    { day: "09", kind: "Leisure", title: "Ranthambore · Second Safari", body: "An afternoon tracking sambar, leopard and tiger, returning to Aman-i-Khas for dinner under canvas." },
    { day: "10", kind: "Transfer", title: "Ranthambore to Kerala", body: "Fly via Delhi to Kochi and transfer to Kumarakom, settling at a lakeside backwater villa." },
    { day: "11", kind: "Leisure", title: "Kerala Backwaters", body: "A private kettuvallam houseboat through the canals of Vembanad, kingfishers and toddy-tappers along the banks." },
    { day: "12", kind: "Leisure", title: "Kerala · Ayurveda", body: "An Ayurvedic morning, a cookery lesson and Kathakali by lamplight among the coconut groves." },
    { day: "13", kind: "Transfer", title: "Kerala to Goa", body: "Fly to Goa and the clifftop suites above the sea, the pace easing toward the coast." },
    { day: "14", kind: "Discovery", title: "Goa · Churches and Shore", body: "Old Goa's Basilica of Bom Jesus and Se Cathedral, then the Latin quarter of Fontainhas and the beach." },
    { day: "15", kind: "Leisure", title: "Goa at Leisure", body: "An unhurried day by the Arabian Sea, a sunset cruise on the Mandovi and a final seafood dinner." },
    { day: "16", kind: "Departure", title: "Depart India", body: "Transfer to Goa's airport for onward connections home." },
  ],
  undiscovered: [
    { day: "01", kind: "Travel", title: "Depart for India", body: "An overnight flight towards the far Northeast, the least-travelled corner of the subcontinent." },
    { day: "02", kind: "Arrival", title: "Arrive · Guwahati", body: "Land in Assam and overnight beside the Brahmaputra before the onward connection to the hills." },
    { day: "03", kind: "Transfer", title: "Fly to Lilabari · Drive to Ziro", body: "A short hop to Lilabari, then the winding climb into the Apatani plateau. Settle at Siiro Resort among the rice fields." },
    { day: "04", kind: "Discovery", title: "Ziro · Apatani Way of Life", body: "Walk the bamboo villages of Hong and Hari, where elder women still bear nose plugs and facial tattoos, and study the valley's wet-rice and fish farming." },
    { day: "05", kind: "Leisure", title: "Ziro · Pine Ridges", body: "A slow morning amid the kiwi orchards and sacred groves, with time for the weavers and a quiet tasting of millet beer." },
    { day: "06", kind: "Transfer", title: "Descend to Majuli", body: "Retrace the road to the plains and cross by ferry from Nimati Ghat to Majuli, the largest river island in the world." },
    { day: "07", kind: "Discovery", title: "Majuli · The Satras", body: "Spend the day among the neo-Vaishnavite monasteries, watching mask-makers at Samaguri Satra build mythologies from bamboo, clay and cloth." },
    { day: "08", kind: "Transfer", title: "Fly West to Spiti", body: "A long day of flights via Delhi to Shimla or Chandigarh, beginning the gradual ascent towards the trans-Himalaya." },
    { day: "09", kind: "Transfer", title: "Drive to Spiti · Tabo", body: "Climb through Kinnaur to the high desert and the thousand-year-old Tabo Monastery, the 'Ajanta of the Himalayas', its mud walls hung with ancient murals." },
    { day: "10", kind: "Discovery", title: "Kaza · Key and Kibber", body: "Visit Key Monastery perched above the Spiti river, then Kibber and Komic among the highest inhabited villages on earth." },
    { day: "11", kind: "Leisure", title: "Spiti · Pin Valley", body: "A gentler day in the Pin Valley and the fossil village of Langza, with tea in a Spitian home beneath the Chau Chau Kang Nilda peak." },
    { day: "12", kind: "Transfer", title: "Fly South to Chettinad", body: "Descend from the mountains and fly the length of the country to Tamil Nadu, a study in contrasts. Settle at Visalam, a restored Chettiar mansion in Kanadukathan." },
    { day: "13", kind: "Discovery", title: "Chettinad · Merchant Mansions", body: "Wander palatial homes of Burmese teak, Athangudi tile and Belgian chandeliers, and dine on the region's celebrated black-pepper cuisine." },
    { day: "14", kind: "Transfer", title: "Fly to Kutch", body: "Fly west via Chennai to Bhuj, then drive across the salt flats to a tented camp at the edge of the Great Rann." },
    { day: "15", kind: "Discovery", title: "Kutch · White Desert and Craft", body: "Stand on the endless white salt at dusk, and by day meet the Rogan painters of Nirona and the bell-makers and embroiderers of Hodka and Bhujodi." },
    { day: "16", kind: "Departure", title: "Bhuj · Homeward", body: "A final morning among the artisans before the drive to Bhuj and the journey home." },
  ],
  "royal-regal": [
    { day: "01", kind: "Travel", title: "Depart for India", body: "An overnight flight towards the courts of Rajasthan and the Deccan." },
    { day: "02", kind: "Arrival", title: "Arrive · Udaipur", body: "Land in the City of Lakes and take the launch to the Taj Lake Palace, floating on Lake Pichola since 1746." },
    { day: "03", kind: "Discovery", title: "Udaipur · City Palace", body: "Explore the sprawling City Palace of the Mewar dynasty and the Jagdish Temple, then a sunset boat past Jag Mandir." },
    { day: "04", kind: "Leisure", title: "Udaipur · Aravalli Excursion", body: "A day trip to the Eklingji temples and the cenotaphs, or simply the lake's reflection from the palace terrace." },
    { day: "05", kind: "Transfer", title: "Drive to Jodhpur", body: "Cross into the Marwar desert to the Blue City, settling at RAAS beneath the walls of Mehrangarh." },
    { day: "06", kind: "Discovery", title: "Jodhpur · Mehrangarh", body: "Ascend the great fort through the Jai Pol gate to the Phool Mahal and Sheesh Mahal, then the marble Jaswant Thada below." },
    { day: "07", kind: "Leisure", title: "Jodhpur · Umaid Bhawan", body: "Tour the Art Deco halls of Umaid Bhawan Palace and the old bazaars around the clock tower, blue lanes spilling in every direction." },
    { day: "08", kind: "Transfer", title: "Drive to Jaipur", body: "Travel east to the Pink City, arriving at the Rambagh Palace, once the maharaja's residence and India's first palace hotel." },
    { day: "09", kind: "Discovery", title: "Jaipur · Amber Fort", body: "Climb to Amber Fort for the Ganesh Pol and the Sheesh Mahal, returning by the Hawa Mahal, Jantar Mantar and City Palace." },
    { day: "10", kind: "Leisure", title: "Jaipur · Pink City", body: "A morning with the gem-cutters and block-printers, an afternoon at leisure in the Rambagh gardens." },
    { day: "11", kind: "Transfer", title: "Train to Gwalior", body: "Journey into Madhya Pradesh to the Scindia city of Gwalior, its hilltop fort dominating the plain." },
    { day: "12", kind: "Discovery", title: "Gwalior · Jai Vilas", body: "Tour the Jai Vilas Palace, its gilt durbar hall hung with the largest of chandeliers, and the rock-cut Jain sculptures of the fort." },
    { day: "13", kind: "Transfer", title: "Fly South to Mysuru", body: "Fly via Bengaluru to the Wodeyar capital and the domed Lalitha Mahal Palace, fashioned after St Paul's." },
    { day: "14", kind: "Discovery", title: "Mysuru · The Palace", body: "Visit the Indo-Saracenic Mysore Palace and the hilltop Chamundeshwari temple, ending with the evening illumination of the palace facade." },
    { day: "15", kind: "Departure", title: "Mysuru · Homeward", body: "A last morning in the sandalwood and silk markets before the drive to Bengaluru and the flight home." },
  ],
  himalayas: [
    { day: "01", kind: "Travel", title: "Depart for India", body: "An overnight flight towards the high passes of the western Himalaya." },
    { day: "02", kind: "Arrival", title: "Arrive · Leh", body: "Fly into Ladakh and rest at altitude, settling at Chamba Camp beneath Thiksey Monastery to acclimatise." },
    { day: "03", kind: "Discovery", title: "Leh · Indus Monasteries", body: "A gentle first day among Thiksey, Shey and Hemis, the largest of Ladakh's gompas, and the old Leh palace above the bazaar." },
    { day: "04", kind: "Transfer", title: "Over Khardung La to Nubra", body: "Cross one of the highest motorable passes to the Nubra Valley, with a short Bactrian camel ride on the Hunder dunes." },
    { day: "05", kind: "Transfer", title: "Drive to Pangong Tso", body: "A long, spectacular drive over Chang La to the high lake of Pangong, overnighting in camp as its waters turn from blue to silver." },
    { day: "06", kind: "Transfer", title: "Return to Leh · Fly On", body: "Drive back to Leh and connect by air via Delhi towards Shimla, beginning the second Himalayan chapter." },
    { day: "07", kind: "Transfer", title: "Climb to Spiti · Tabo", body: "Ascend through Kinnaur to the thousand-year-old Tabo Monastery, its mud-walled chapels lined with faded murals." },
    { day: "08", kind: "Discovery", title: "Kaza · Key and Kibber", body: "Visit Key Monastery above the Spiti river and the high village of Kibber, with tea among the barley fields of Langza." },
    { day: "09", kind: "Transfer", title: "Descend to Rishikesh", body: "Leave the cold desert and travel south to the Ganges foothills, settling at Ananda in the Himalayas above the river valley." },
    { day: "10", kind: "Leisure", title: "Rishikesh · River and Ashram", body: "Morning yoga and Ayurveda at Ananda, the Beatles Ashram at Chaurasi Kutia, and the lamplit Ganga aarti at dusk." },
    { day: "11", kind: "Transfer", title: "Fly East to Darjeeling", body: "Fly the breadth of the foothills via Delhi to Bagdogra and climb to Darjeeling, the Queen of the Hills, and the Windamere on Observatory Hill." },
    { day: "12", kind: "Discovery", title: "Darjeeling · Tiger Hill", body: "A pre-dawn drive to Tiger Hill for sunrise on Kanchenjunga, then the UNESCO toy train and a tasting in the tea gardens." },
    { day: "13", kind: "Transfer", title: "Glenburn Tea Estate", body: "Move to the Glenburn Tea Estate above the River Rungeet, a planter's house producing fine tea since 1859." },
    { day: "14", kind: "Transfer", title: "Drive to Sikkim · Gangtok", body: "Cross into Sikkim and the ridge-top capital of Gangtok, with views down the Teesta valley." },
    { day: "15", kind: "Discovery", title: "Sikkim · Rumtek Monastery", body: "Visit Rumtek, seat of the Karmapa and the Kagyu lineage, and the Enchey gompa above the town." },
    { day: "16", kind: "Departure", title: "Bagdogra · Homeward", body: "A final Himalayan morning before the descent to Bagdogra and the journey home." },
  ],
};

// the cover stage — cinematic plates that cross-fade on the landing hero
export const heroPlates: { src: string; alt: string; place: string }[] = [
  { src: "/img/taj.jpg", alt: "The Taj Mahal at first light, Agra", place: "Agra" },
  { src: "/img/jodhpur.jpg", alt: "The blue city beneath Mehrangarh, Jodhpur", place: "Jodhpur" },
  { src: "/img/backwaters.jpg", alt: "The Kerala backwaters at dusk", place: "Kerala" },
  { src: "/img/himalaya.jpg", alt: "The high Himalaya at altitude", place: "Ladakh" },
];

export const notWeAre: { n: string; head: string; body: string; icon: IconName }[] = [
  { n: "i.", head: "Not a booking website.", body: "There is no real-time inventory and no chat-bot. You write to one of three principals — and one of them writes back, by hand, before tomorrow morning your time.", icon: "message" },
  { n: "ii.", head: "Not a tour operator.", body: "We run no groups and hold no fixed departures. Forty households a year, no more — each itinerary privately drawn, and never duplicated.", icon: "users" },
  { n: "iii.", head: "Not a hotelier in disguise.", body: "We hold no rooms and are aligned with no property in India. Our recommendations are inspected in person, twice a year, and rotated without notice.", icon: "hotel" },
  { n: "iv.", head: "Not a brochure.", body: "Your folio is a hand-set, hardbound document — illustrated, posted — and a private application provisioned to your devices a week before you leave.", icon: "feather" },
];

/* The offer, distilled — what the studio actually does, for the hero.
   Four pillars so the home page can state the whole proposition at a glance
   rather than repeating every feature section below the fold. */
export const offer: { icon: IconName; label: string; line: string }[] = [
  { icon: "globe", label: "End to end", line: "Everything but the visa — arranged, and accompanied." },
  { icon: "sparkles", label: "An intelligence", line: "Ask India anything — in the journey, or long outside it." },
  { icon: "shield", label: "Safety, assured", line: "A team, a protocol, and a clean record across 500+ journeys." },
  { icon: "crown", label: "Forty households", line: "A year, no more. Yours alone, and never duplicated." },
];

export const serviceStack: { n: string; icon: IconName; head: string; body: string }[] = [
  { n: "01", icon: "passport", head: "Visa concierge", body: "eVisa walked through. Embassy visas escorted where required. Sponsor letters within forty-eight hours of confirmation." },
  { n: "02", icon: "cross", head: "Vetted physician network", body: "A board-certified internist on call in fourteen cities. A house visit within thirty minutes; tele-consult immediately." },
  { n: "03", icon: "shield", head: "Discreet personal security", body: "Plain-clothes close protection on Voyager and Sovereign journeys. Briefed, screened, and never armed by default." },
  { n: "04", icon: "car", head: "A private vehicle in 90 seconds", body: "One tap summons a car from our own fleet partnership in seventeen cities. Vetted driver, dashcam, water, charger." },
  { n: "05", icon: "droplet", head: "Bottled water & ice protocol", body: "A written protocol in every folio, codified across every property and restaurant we use. Three incidents in ten years." },
  { n: "06", icon: "users", head: "Region-native private guides", body: "One guide per region, never shared. We hire art historians, archivists and conservators — not readers of Wikipedia." },
  { n: "07", icon: "landmark", head: "Private monument openings", body: "Where permitted by the Archaeological Survey of India, before-hours access. Granted on roughly two journeys in three." },
  { n: "08", icon: "camera", head: "Photographer & filmmaker", body: "One of three photographers, or a full film team on Sovereign. They do not double — yours is yours, for the journey." },
  { n: "09", icon: "receipt", head: "Tips, ledger-kept", body: "Drivers, guides and hotel staff are paid by us, on your behalf, at our standards. You carry no cash for gratuity." },
  { n: "10", icon: "umbrella", head: "Premium insurance", body: "Two million dollars of medical and repatriation cover written into every folio. Cancel-for-any-reason on request." },
  { n: "11", icon: "phone", head: "The on-ground app", body: "A private application — live folio, a vehicle on demand, a physician on call — provisioned a week before departure." },
  { n: "12", icon: "heart", head: "Aftercare, two weeks on", body: "A principal calls you, by name, when you are home. Refunds are proportionate, by default — without your asking." },
];

export const ledger = {
  figure: "$45 trillion",
  lead: "Wealth extracted from India by two centuries of British rule, in 2018 dollars, by the economist Utsa Patnaik (Columbia University Press, 2017). In 1700 India produced one in every four manufactured goods on earth; by 1947, one in fifty.",
  body: "No honest visit to this country ignores it. We keep a longer, sourced page — of what was taken, and how. Read it before you arrive, on the flight, or not at all. We do not ask you to agree with any of it. We ask only that you have encountered it.",
};

export const studios = [
  { city: "Mumbai", area: "Pali Hill" },
  { city: "Jaipur", area: "C-Scheme" },
  { city: "Kochi", area: "Fort Kochi" },
];

export const sampleDay = {
  greeting: "Good morning, Mr Halberstam.",
  place: "Udaipur",
  date: "Tuesday · 14 October",
  items: [
    ["06:30", "Boat · Lake Pichola"],
    ["07:30", "Breakfast at Jagmandir"],
    ["10:00", "City Palace · HRH's archivist"],
    ["13:30", "Ambrai · terrace held"],
    ["19:30", "Sheesh Mahal · private"],
  ] as [string, string][],
};

/* ----------------------------------------------------------------------------
   AUDIENCE-LED CONTENT  (from market + product research)
---------------------------------------------------------------------------- */

/* Lead with the reason, not the destination. */
export const occasions: {
  title: string;
  line: string;
  icon: IconName;
  img: string;
}[] = [
  { title: "A landmark birthday", line: "Sixty, seventy, eighty — marked somewhere that earns the number.", icon: "star", img: "/img/diwali.jpg" },
  { title: "An anniversary", line: "The journey you promised each other, finally taken.", icon: "heart", img: "/img/palace.jpg" },
  { title: "A proposal", line: "Staged, photographed, and kept entirely secret until the moment.", icon: "diamond", img: "/img/suite.jpg" },
  { title: "A family reunion", line: "Three or four generations, each looked after at their own pace.", icon: "users", img: "/img/backwaters.jpg" },
  { title: "A retirement", line: "The first journey of the rest of it.", icon: "compass", img: "/img/himalaya.jpg" },
  { title: "A gift", line: "Give a journey, not a thing.", icon: "sparkles", img: "/img/holi.jpg" },
];

/* The four-step narrative — how a journey is built. */
export const journeyHow: { n: string; step: string; body: string; icon: IconName }[] = [
  { n: "01", step: "Listen", body: "A conversation, not a questionnaire. We learn who is travelling, what you love, and what you would never do twice.", icon: "message" },
  { n: "02", step: "Design", body: "A single itinerary, drawn for your party alone — proposed, refined to the day, and never duplicated for anyone else.", icon: "compass" },
  { n: "03", step: "Accompany", body: "A named principal carries the journey day to day, while the app keeps everything — and everyone — in your pocket.", icon: "shield" },
  { n: "04", step: "Remember", body: "Photographs and film follow you home. Your profile, and our relationship, remain — ready for the next.", icon: "camera" },
];

/* Services, grouped by journey phase (Features page). */
export const serviceGroups: {
  phase: string;
  icon: IconName;
  lead: string;
  items: string[];
}[] = [
  {
    phase: "Before you leave",
    icon: "feather",
    lead: "For every day you travel, we have spent weeks preparing. You see the journey; we carry everything behind it.",
    items: [
      "A private cultural and historical briefing — curated reading, and a call with your scholar-guide",
      "A confidential Preference & Wellness profile — diet, allergies, medicine, faith, pace, the never-agains",
      "Visas and every document handled, end to end",
      "Festival, weather and crowd intelligence — so you arrive the right week, not merely the right place",
      "An optional packing and wardrobe service",
    ],
  },
  {
    phase: "On the ground",
    icon: "shield",
    lead: "One human who knows your name, and a country that, for two weeks, behaves.",
    items: [
      "A named principal, reachable around the clock on WhatsApp — never a call centre",
      "Regional fixers, and scholar-guides who are historians, conservators and chefs — never commission guides",
      "A standby physician network and evacuation cover, in every city on your route",
      "A private vehicle and driver throughout, and all domestic flights",
      "Discreet protective security, on request",
    ],
  },
  {
    phase: "The personal layer",
    icon: "heart",
    lead: "The journey is yours; so is everything that makes it personal.",
    items: [
      "Multi-generational and children's programming, paced to each guest",
      "Accessibility-first planning, quietly done",
      "Occasion design — proposals, milestone birthdays, anniversaries — staged and kept secret",
      "A private photographer, and a filmmaker on the higher tiers",
      "Gifting, arranged and delivered on your behalf",
    ],
  },
];

/* Named people — trust. */
export const principals = [
  { name: "Aarav Mehta", role: "Founding principal", city: "Mumbai", initials: "AM", bio: "Twenty years arranging India for people who do not queue. A former hotelier; reads Sanskrit; has answered the telephone at 3.18am." },
  { name: "Leïla Haq", role: "Principal — the North & the Himalaya", city: "Jaipur", initials: "LH", bio: "An art historian by training. Opens doors in Rajasthan that do not appear to have handles." },
  { name: "Thomas Iyer", role: "Principal — the South & the Coast", city: "Kochi", initials: "TI", bio: "Backwaters, temple towns, and the best table in any of them. Will not let you eat badly." },
];

/* The promise — credibility signals. */
export const promise: { head: string; body: string; icon: IconName }[] = [
  { head: "Answered in 24 hours", body: "By a named principal — never a call centre, never a form reply.", icon: "clock" },
  { head: "Fully protected", body: "Financial protection on every booking, and two million dollars of medical cover in every folio.", icon: "shield" },
  { head: "Twelve years on the ground", body: "Three studios in India, and our own people in seventeen cities.", icon: "pin" },
  { head: "One party at a time", body: "We run no groups. Your journey is drawn for you, and never duplicated.", icon: "users" },
];

/* The fears we neutralise — travel without worry.
   Written to match the buyer's actual voice: scam fatigue, the "walking ATM" feeling,
   women's safety, the food fear, the chaos fear, and the tourist-trap fear. */
export const worries: { fear: string; answer: string; icon: IconName }[] = [
  { fear: "“We don't want to be walking ATMs.”", answer: "You will not negotiate a price in fifteen days. No commission shops, no markup stops, no haggling on the street. Drivers, guides and hotel staff are paid by us on your behalf, at our standards. The friction Reddit calls scam fatigue does not reach you.", icon: "shield" },
  { fear: "“Is it safe — particularly for the women in our party?”", answer: "A guide reserved only for you. A driver who never leaves the vehicle's eye-line. Female principals and female regional guides on request. Location shared solely with your team; SOS to a real person in under two minutes. From Voyager upward, a discreet personal-security detail.", icon: "shield" },
  { fear: "“Will we fall ill — the Delhi-belly question?”", answer: "Purified water to your room and car daily. Vetted dining only — we send you where we eat ourselves. A standby physician in every city; on Sovereign, a physician on call for the journey. Across 500+ journeys, zero food- or water-related hospitalisations.", icon: "cross" },
  { fear: "“Will the chaos exhaust us?”", answer: "Hundreds of decisions are made before you arrive. Met at the aerobridge; in your vehicle within twelve minutes of clearing immigration; no airports navigated alone; the first afternoon, and the second, has no schedule unless you choose one. India behaves for two weeks.", icon: "map" },
  { fear: "“Will we just be tourists?”", answer: "Private homes, closed temples, a palace's family wing, a closed-door miniature studio in Bundi. Doors earned over twelve years, opened only for our guests. You will not stand in the queue. You will not see the inside of a souvenir shop unless you ask.", icon: "crown" },
  { fear: "“Will the children — and the grandparents — survive the pace?”", answer: "Up to fourteen guests in one private party. A second guide on days when interests diverge. A doctor on call in every city — we do not advertise this, we have it. Connected suites; chefs briefed by name, dietary need, allergy, faith and mobility before you land.", icon: "users" },
];

/* Gifting. */
export const gifting = {
  title: "Give a journey, not a thing.",
  lead: "A Plan India journey can be given — for a milestone, an anniversary, a proposal, or simply because.",
  points: [
    "A named gift certificate, hand-delivered by a principal",
    "A letterpress card and a sealed itinerary, revealed on the day",
    "Planned in secret with you, if it is to be a surprise",
  ],
};

/* The investment — value framing, not a price list. */
export const investment = {
  header: "What your investment includes",
  ratio: [
    { stat: "Weeks", label: "of preparation behind every day you travel" },
    { stat: "1 : 1", label: "a principal and guide reserved for your party alone" },
    { stat: "847", label: "vendors vetted in person, rotated without notice" },
  ],
  inclusive:
    "Everything but your international airfare and your own indulgences — accommodation, private vehicles, all domestic flights, scholar-guides, vetted dining, the physician network, insurance, and the app.",
  floor: "Private journeys from $35,000 per guest.",
  after:
    "Your profile, and our relationship, persist. The next journey begins already knowing you.",
};

/* ----------------------------------------------------------------------------
   SCARCITY  (real, not manufactured)
---------------------------------------------------------------------------- */

export const scarcity = {
  headline: "Forty households a year. No more.",
  body: "We design and conduct one fully-managed, fifteen-day journey at a time. Forty households is the most we accept in a calendar year. We close weeks when the right inquiry has not yet arrived.",
  windowOpen: "Active season — October through March",
  windowClosed: "Allocated — 22 Nov 2026 through 12 Jan 2027",
  windowRemaining: "Open — February 2027 has two parties remaining",
};

/* ----------------------------------------------------------------------------
   CIVILISATION  (India's depth — facts, not adjectives)
---------------------------------------------------------------------------- */

export const civilization = {
  eyebrow: "Before the first photograph",
  head: "Older than history. And, right now, the largest country on earth.",
  lead:
    "Most of what is assumed about India is a century out of date. Before the regions, the food and the festivals, here are a few facts that reset the scale of the place. Each is verifiable. Each tends to change the conversation.",
  facts: [
    { icon: "globe", stat: "1 in 6", note: "people alive today live in India. Since 2023 the most populous nation on earth, and the youngest of the large ones." },
    { icon: "message", stat: "More than Britain", note: "More people speak English here than live in the United Kingdom — the second-largest English-speaking population on earth." },
    { icon: "users", stat: "200 million", note: "Muslims, among the three largest such populations anywhere, and more than the whole of the Arab Middle East." },
    { icon: "clock", stat: "5,000 yrs", note: "of unbroken urban civilisation, Mohenjo-daro to Mumbai. Egypt is a museum; India never once stopped." },
    { icon: "landmark", stat: "40+", note: "UNESCO World Heritage Sites — more than Japan, more than the United States." },
    { icon: "globe", stat: "628 CE", note: "Brahmagupta treats zero as a number. Indian numerals reach Baghdad, then Europe, and become the digits you are reading now." },
    { icon: "leaf", stat: "3 in 4", note: "of all the wild tigers on earth live in India, across fifty-three protected reserves." },
    { icon: "cross", stat: "52 CE", note: "Christianity reaches the Kerala coast, older here than in most of Europe. Seven faiths remain in daily practice." },
  ] as { icon: IconName; stat: string; note: string }[],
  pull: {
    text: "Benares is older than history, older than tradition, older even than legend, and looks twice as old as all of them put together.",
    by: "Mark Twain, in Varanasi · 1896",
    img: "/img/varanasi.jpg",
    place: "Varanasi",
    accent: "gold" as Accent,
  },
  pull2: {
    text: "The city is as large as Rome, and very beautiful to the sight.",
    by: "Domingo Paes, Portuguese envoy, on Vijayanagara · 1520",
    img: "/img/unesco.jpg",
    place: "Hampi · Vijayanagara",
    accent: "wine" as Accent,
  },
};

/* ----------------------------------------------------------------------------
   A WORLD WITHIN THE WORLD  (positioning against the European circuit)
   For the guest bored with Europe and beaches: name the alternative they have
   exhausted, then offer the older proposition. Rendered as a two-column
   editorial contrast — the tired list against the counter — not a card grid.
---------------------------------------------------------------------------- */

export const worldWithin = {
  eyebrow: "A world within the world",
  head: "You have seen Europe. This is the older proposition — and it is still being written.",
  seen: [
    "Lake Como, a second time",
    "the Amalfi coast in August",
    "a villa, again, in Provence",
    "the same over-water sunset",
    "Santorini, shoulder to shoulder",
  ],
  instead:
    "A civilisation that never became a museum: five thousand years unbroken, and — right now — the most populous nation on earth, deciding a good part of the next century. The thrill is real. We take the unknowns off the table, and leave you the rest.",
  reasons: [
    { label: "For the historian", body: "Three thousand years of continuous building, read by scholars who can date a wall to its century — and tell you why — where a plaque cannot." },
    { label: "For the investor's eye", body: "The country one in six people now live in. We open the rooms — founders, family offices, old trading houses — where the next decade is discussed, not pitched." },
    { label: "For a new perspective", body: "A way of holding time, faith and family that quietly rearranges the one you arrived with. You are asked to believe nothing; only to encounter it." },
    { label: "For the culture", body: "Twenty-two languages, seven living faiths, a festival most weeks of the year. We time the journey to the few worth crossing the world to stand inside." },
  ],
};

/* ----------------------------------------------------------------------------
   END TO END  (the completeness manifest — everything except the visa)
   Pillar 1, drawn as one unbroken line down the page rather than a feature list.
   Exactly one node remains the guest's own; the rest is ours to carry.
---------------------------------------------------------------------------- */

export const endToEnd = {
  eyebrow: "End to end",
  head: "One unbroken line — from the visa desk to the film delivered home.",
  lead: "There is exactly one thing on this list that stays yours: the visa itself, which we walk you through but cannot sign for. Everything after it is ours to carry, in order, without a seam.",
  nodes: [
    { node: "The visa", body: "Yours to hold — ours to walk through. eVisa guided; embassy visas escorted; sponsor letters within forty-eight hours of confirming.", yours: true },
    { node: "The aircraft door", body: "Met by name on the aerobridge, and in your vehicle within twelve minutes of clearing immigration." },
    { node: "The car, and every flight", body: "A private vehicle and driver for the whole journey, and all domestic flights between cities." },
    { node: "The room", body: "Every hotel slept in by our own staff before you — heritage five-star to palace suites, held in your name." },
    { node: "The table, the temple", body: "Vetted dining only, and doors that appear on no itinerary — closed temples, a palace's family wing." },
    { node: "The physician", body: "A standby internist in every city on your route; on Sovereign, one on call for the entire journey." },
    { node: "The detail", body: "Discreet personal security from Voyager upward, and two million dollars of medical cover in every folio." },
    { node: "The film, home", body: "A photographer, and a filmmaker on the higher tiers — their work delivered to you after you have landed." },
  ],
};

/* ----------------------------------------------------------------------------
   FESTIVAL CALENDAR  (2026–27, exact where lunar permits)
---------------------------------------------------------------------------- */

export const festivals2026 = {
  eyebrow: "The country runs on a calendar of its own",
  head: "When to come, and what closes which week.",
  lead:
    "We do not operate during the monsoon. October through March is the season. Within it, certain weeks are themselves the journey — and certain palaces are normally taken by April.",
  windows: [
    { dates: "22 Jan – 26 Jan 2027", title: "Jaipur Literature Festival", note: "Diggi Palace; the city fills with Asian publishing." },
    { dates: "4 March 2026", title: "Holi", note: "Vrindavan's flower-Holi at Banke Bihari — book a private viewing, not the street." },
    { dates: "24–25 June 2026", title: "Hemis", note: "Masked cham dances at 3,500 m, Ladakh." },
    { dates: "24 Aug – 5 Sep 2026", title: "Onam", note: "The snake-boat regattas; the sadhya on a banana leaf." },
    { dates: "17–21 Oct 2026", title: "Durga Puja, Calcutta", note: "UNESCO Intangible Heritage. Pandal-hop with a city historian." },
    { dates: "8 Nov 2026", title: "Diwali", note: "Jaipur palaces are normally allocated by April." },
    { dates: "17–24 Nov 2026", title: "Pushkar Camel Fair", note: "Roughly 50,000 camels, five mornings; royal tents sell out in spring." },
    { dates: "1–10 Dec 2026", title: "Hornbill Festival, Nagaland", note: "The seventeen Naga tribes in Kohima; helicopters from Dimapur." },
    { dates: "5 Nov 2026 – 4 Mar 2027", title: "Rann Utsav", note: "The white salt desert of Kutch, by full moon." },
  ],
  quietWindows: [
    "Mid-September to mid-October — post-monsoon green, pre-Diwali quiet.",
    "Mid-February to late March — the wildflowers, Holi, the desert wind.",
  ],
};

/* ----------------------------------------------------------------------------
   AWARDS & RECOGNITION  (kept honest — list, year, note)
---------------------------------------------------------------------------- */

export const awards: { line: string; year: string; note: string; icon: IconName }[] = [
  { line: "Condé Nast Traveler", year: "2026", note: "Top Travel Specialists — South Asia", icon: "star" },
  { line: "Travel + Leisure A-List", year: "2026", note: "Featured India specialist", icon: "diamond" },
  { line: "Wendy Perrin's WOW List", year: "2026", note: "Shortlist for India", icon: "sparkles" },
  { line: "Robb Report Travel Masters", year: "2026", note: "Considered, bespoke India", icon: "crown" },
  { line: "Forbes Travel Guide", year: "2026", note: "Editor's pick · private India", icon: "star" },
  { line: "Departures Editorial", year: "2025", note: "On the new private travel studios", icon: "quote" },
];

/* ----------------------------------------------------------------------------
   GROUND TEAM  (named guides — beyond the three principals)
---------------------------------------------------------------------------- */

export const groundTeam = {
  eyebrow: "Beyond the principals",
  head: "The hands that carry the day.",
  lead:
    "Seven scholar-guides, twelve drivers and three photographers in regular rotation. We hire art historians, conservators, archivists and chefs — never readers of Wikipedia. Their average tenure with us is nine years; the longest, sixteen.",
  guides: [
    { name: "Karni Singh", role: "Scholar-guide", region: "Mehrangarh & the Marwar courts", note: "Sixteen years inside the Mehrangarh archive. Reads the Marwari miniatures the way one reads a letter from one's grandfather." },
    { name: "Sumati Iyer", role: "Scholar-guide (PhD, temple architecture)", region: "the temple south", note: "Has measured every gopuram between Madurai and Rameswaram. Speaks Tamil, Sanskrit, French. Twelve years with the studio." },
    { name: "Tashi Norbu", role: "Scholar-guide", region: "Ladakh, Spiti & the Tibetan trail", note: "Trained at Hemis. Walks the high passes in winter. Speaks Bhoti, Ladakhi, Hindi, English; the silence between them, fluently." },
    { name: "Bhairavi Sen", role: "Scholar-guide", region: "Calcutta & the Raj inheritance", note: "Grew up in a Camac Street marble house. Holds the keys to three private libraries the rest of the city does not." },
    { name: "Aslam Khan", role: "Bawarchi & chef-guide", region: "Awadhi Lucknow", note: "Eleventh-generation cook. The galouti kebab is made on his family's coal fire, for one party at a time, with 160 spices." },
    { name: "Meera D'Costa", role: "Scholar-guide & chef-guide", region: "the Konkan & Goa", note: "Konkani-Portuguese cookbook editor; knows the fishermen at every cove from Sindhudurg to Kovalam." },
    { name: "Pemba Doma", role: "Naturalist", region: "Hemis & Kibber, for the snow leopard", note: "Seven winters above 4,000 m. Has put eyes on the cat in February, every year." },
  ],
};

/* ----------------------------------------------------------------------------
   DISCRETION  (privacy as operation, not promise)
---------------------------------------------------------------------------- */

export const discretion = {
  eyebrow: "On discretion",
  head: "Three out of four of our guests choose not to be named.",
  body:
    "We do not photograph you. We do not publish your itinerary. Before our first call, we will sign your non-disclosure agreement — or use ours, if you have none. Vehicles are unbranded; restaurant reservations are made in our staff's name where you prefer; communications are encrypted. The ground team learn your name in the car, and forget it the day after you leave.",
  rows: [
    { label: "NDAs", body: "Signed before our first call. Yours or ours." },
    { label: "Photography", body: "Of the country, never of you, unless you ask." },
    { label: "Bookings", body: "Made under our staff's name where you prefer." },
    { label: "Vehicles", body: "Unbranded; tinted on request." },
    { label: "Data", body: "Held by three principals; destroyed thirty days after your return unless you ask us to keep it." },
    { label: "Communications", body: "Encrypted by default. Ephemeral where you want." },
  ],
};

/* ----------------------------------------------------------------------------
   INVESTMENT LADDER  (what another twenty thousand dollars buys)
---------------------------------------------------------------------------- */

export const investmentLadder = {
  eyebrow: "The investment, in three movements",
  head: "What another twenty thousand dollars buys.",
  lead:
    "Each level is the same standard of preparation. The difference is the height of the rooms, the seniority of the people on the ground, and the doors that open before you arrive.",
  rungs: [
    {
      tier: "Foundation",
      from: "from $35,000 per guest",
      icon: "compass" as IconName,
      changes: [
        "Heritage five-star hotels — every one personally inspected",
        "Private chauffeured sedan for the whole journey",
        "Region-native guide in every city, vetted dining throughout",
        "All domestic flights, the on-ground app, the 24-hour principal",
      ],
    },
    {
      tier: "Voyager",
      from: "from $50,000 per guest",
      icon: "star" as IconName,
      popular: true,
      changes: [
        "Palace hotels and landmark heritage suites — the rooms that hold the view",
        "Premium chauffeured SUV; VIP airport fast-track end to end",
        "A guide reserved exclusively for your party",
        "Discreet personal-security detail; personal photographer and filmmaker",
      ],
    },
    {
      tier: "Sovereign",
      from: "from $80,000 per guest",
      icon: "crown" as IconName,
      changes: [
        "Aman, Oberoi and Taj flagship suites — and exclusive-use property nights on request",
        "S-Class fleet; top-cabin flights; private aircraft between regions when the road is the friction",
        "Personal assistant and on-call physician for the journey",
        "Private palace dinners; designer wardrobe; unlimited mid-journey changes",
      ],
    },
  ],
  closer:
    "Where ten thousand dollars separates the rungs, we will tell you which one is honestly right for the journey you have in mind.",
};

/* ----------------------------------------------------------------------------
   DISPATCHES  (editorial teasers — the journal that hints at depth)
---------------------------------------------------------------------------- */

export const dispatches: { eyebrow: string; title: string; line: string; img: string; accent: Accent }[] = [
  {
    eyebrow: "Field note · Maheshwar",
    title: "The Holkar family still lives in one wing.",
    line: "Six rooms at Ahilya Fort, on the Narmada. Dinner is taken at the long table; we hold three of them, every November.",
    img: "/img/palace.jpg",
    accent: "gold",
  },
  {
    eyebrow: "Field note · Bera",
    title: "Leopards above the shepherd villages.",
    line: "The only leopard-only camp in India. The Rabari consider the cats sacred; no fence, no conflict — found nowhere else on earth.",
    img: "/img/tiger.jpg",
    accent: "wine",
  },
  {
    eyebrow: "Field note · Kashmir",
    title: "Two hundred and fifty hours, for a single shawl.",
    line: "The Changthangi goat gives 150 g of pashm a year, at 15,000 feet. A real Kani-jamavar takes a master weaver close to three years.",
    img: "/img/wellness.jpg",
    accent: "sage",
  },
  {
    eyebrow: "Field note · Konark",
    title: "A 13th-century chariot, in stone.",
    line: "Twenty-four wheels, seven horses, the first ray of sunrise striking the inner sanctum at the equinox. Built in 1250 CE.",
    img: "/img/sacred.jpg",
    accent: "gold",
  },
];

/* ----------------------------------------------------------------------------
   VOICES  (quiet, anonymised reviews — sign every one)
---------------------------------------------------------------------------- */

export const voices: { body: string; tag: string }[] = [
  {
    body: "By the third day my driver knew which side of the car I preferred. By the fifth, my guide knew which questions I had not yet asked. I do not name them here at their request, and I will not name them at mine.",
    tag: "Written by a guest who has chosen not to be named · February 2026",
  },
  {
    body: "I am a woman in my sixties. My husband had died nine months before. I did not want a holiday; I wanted to be looked after for two weeks while I worked something out for myself. Aanya understood the second sentence without my needing the first.",
    tag: "Written by a guest who has chosen not to be named · November 2025",
  },
  {
    body: "We were twelve, three generations, and my father-in-law is eighty-three. There was a second guide on the days where the children and the adults wanted different things. I do not know how we will return to a normal holiday.",
    tag: "Written by a guest who has chosen not to be named · April 2025",
  },
];

/* ============================================================================
   KNOW INDIA  (the editorial page — everything we want understood before the
   first call, researched and written for the guest who reads before they go)
============================================================================ */

export const knowIndiaIntro = {
  eyebrow: "Know India",
  title: "A country read closely, before you set foot in it.",
  intro:
    "Read this the way you would read about a person before meeting them. First the scale and age of the place. Then how it divides into seven very different worlds, what each one eats and speaks and believes, and the handful of customs worth carrying. By the end, India should feel less like a leap and more like an introduction.",
};

/* ----------------------------------------------------------------------------
   THE REGIONS  (the seven Indias — how the land actually divides)
---------------------------------------------------------------------------- */

export const regions: {
  no: string;
  name: string;
  icon: IconName;
  span: string;
  season: string;
  character: string;
  note: string;
  image: string;
  accent: Accent;
}[] = [
  {
    no: "i",
    name: "The North and the Gangetic plain",
    icon: "landmark",
    span: "Delhi, Agra, Varanasi, the Ganges",
    season: "October to March",
    character:
      "The India of the schoolbook image: the Taj at Agra, the capital's Mughal and colonial layers, the burning ghats at Varanasi where the river has been worshipped for three thousand years. This is the densest history on the route, and the most familiar.",
    note: "Best read first. The plain is flat, the distances short, and the monuments need no introduction.",
    image: "/img/taj.jpg",
    accent: "gold",
  },
  {
    no: "ii",
    name: "The desert west",
    icon: "crown",
    span: "Rajasthan and Gujarat",
    season: "November to February",
    character:
      "The land of the warrior kings: hill forts above painted cities, the blue of Jodhpur, the pink of Jaipur, the gold of Jaisalmer rising out of the Thar. Many of the palaces are still owned by the families who built them, and a few will host you at their own table.",
    note: "The most theatrical India, and the easiest to fall for. Avoid the heat from April onward.",
    image: "/img/jodhpur.jpg",
    accent: "wine",
  },
  {
    no: "iii",
    name: "The Himalaya and the high trail",
    icon: "compass",
    span: "Ladakh, Spiti, Sikkim, the Tibetan border",
    season: "June to September for the high passes",
    character:
      "A different country above four thousand metres: Buddhist monasteries on cliff faces, prayer flags over a cold desert, the snow leopard in February. The pace slows, the air thins, and the silence does most of the talking.",
    note: "The one region that runs in summer, when the rest of India is closed for the monsoon.",
    image: "/img/himalaya.jpg",
    accent: "sage",
  },
  {
    no: "iv",
    name: "The temple south",
    icon: "cross",
    span: "Tamil Nadu, Karnataka, the Deccan",
    season: "November to March",
    character:
      "Older than the Mughals and untouched by them: thousand-pillared temples still in daily worship, the bronze gods of the Cholas, the ruins of Vijayanagara at Hampi spread across an entire valley. The food turns to rice, the script to Tamil, the rhythm to the temple bell.",
    note: "The deepest continuity in the country. A scholar-guide changes everything here.",
    image: "/img/hampi2.jpg",
    accent: "gold",
  },
  {
    no: "v",
    name: "The tropical coast",
    icon: "leaf",
    span: "Kerala, the Konkan, Goa",
    season: "November to March",
    character:
      "The slow, green India of the backwaters: palm canals, spice gardens, a houseboat at dusk, the Portuguese churches of Goa and the synagogue at Cochin. This is where a journey is meant to end, not begin.",
    note: "The gentlest landing on the whole map. Ayurveda here is medicine, not spa.",
    image: "/img/backwaters.jpg",
    accent: "sage",
  },
  {
    no: "vi",
    name: "The east and Bengal",
    icon: "globe",
    span: "Calcutta, Odisha, the Northeast",
    season: "October to March",
    character:
      "The literary, intellectual India: Calcutta's marble and coffee houses, the sun temple at Konark, and beyond them the seventeen tribes of Nagaland, who keep a calendar the rest of the country has never seen.",
    note: "The least travelled quarter, and the one that rewards a return visitor most.",
    image: "/img/kolkata.jpg",
    accent: "wine",
  },
  {
    no: "vii",
    name: "Central India and the wild",
    icon: "umbrella",
    span: "Madhya Pradesh and the tiger reserves",
    season: "October to April, hottest months best for sightings",
    character:
      "The forested heart of the country: Kipling's jungle, three quarters of the world's wild tigers, and the leopard hills of Bera where the cats and the shepherds have shared the rocks for centuries without a fence.",
    note: "Where the journey turns from monument to animal. Mornings are early and worth it.",
    image: "/img/tiger.jpg",
    accent: "sage",
  },
];

/* ----------------------------------------------------------------------------
   THE TABLE  (cuisine by region — India is not one kitchen but a dozen)
---------------------------------------------------------------------------- */

export const cuisine = {
  eyebrow: "At the table",
  head: "There is no such thing as Indian food. There are a dozen kitchens.",
  lead:
    "What the rest of the world calls a curry is the cooking of one northern corner, exported by one community. Cross a state line and the grain changes, the fat changes, the spice changes. This is the shortest map of the table we can draw.",
  plates: [
    {
      region: "The North",
      signature: "Awadhi and Mughlai",
      note: "The cooking of the Muslim courts: slow-braised meats, saffron, the galouti kebab of Lucknow made to dissolve on the tongue. Wheat, not rice. The richest table in the country.",
    },
    {
      region: "Rajasthan",
      signature: "The desert kitchen",
      note: "Cooked without fresh water or vegetables once, and it shows in the genius: dal-baati-churma, red Laal Maas fired with Mathania chilli, sweets of pure ghee and milk reduced for hours.",
    },
    {
      region: "Bengal and the East",
      signature: "Fish, mustard, and the sweet",
      note: "Freshwater fish in mustard, the five-spice panch phoron, and a tradition of milk sweets, the rosogolla and sandesh, that no other region comes near.",
    },
    {
      region: "The South",
      signature: "Rice, coconut, tamarind",
      note: "Four distinct kitchens. The dosa and idli of Tamil country, the fierce Andhra heat, the coconut of Kerala, and the banana-leaf sadhya served at Onam, sometimes twenty-six dishes at a sitting.",
    },
    {
      region: "Gujarat",
      signature: "The vegetarian high art",
      note: "Almost entirely meat-free, and proof that the constraint is the point: the thali here runs sweet against salt against sour, a dozen small bowls renewed until you surrender.",
    },
    {
      region: "Goa and the Konkan",
      signature: "The Portuguese inheritance",
      note: "Where the chilli first landed in India, by Portuguese ship. Vinegar, pork, the coast: vindaloo as it was meant to be, xacuti, the fish of every cove from Sindhudurg south.",
    },
  ],
};

/* ----------------------------------------------------------------------------
   LANGUAGE & FAITH  (the two things that surprise every first visitor)
---------------------------------------------------------------------------- */

export const languagesFaiths = {
  eyebrow: "Tongue and temple",
  head: "Twenty-two official languages, and every living faith.",
  lead:
    "India is not a country in the European sense of one people and one tongue. It is a civilisation that chose to stay plural. A note on both, so that the variety reads as design rather than disorder.",
  languageHead: "The languages",
  languageBody:
    "The constitution recognises twenty-two official languages across thirteen scripts, and the census counts roughly 270 living mother tongues. Hindi in the north, Tamil and Telugu and Kannada and Malayalam in the south, Bengali in the east: a southerner and a northerner often share no spoken language at all, and meet in English. A banknote carries seventeen of them. You are never expected to speak any; you are only asked to notice how many there are.",
  faithHead: "The faiths",
  faiths: [
    { name: "Hinduism", note: "The oldest, and the majority. Not one church but a vast family of practice, with no single founder and no single book." },
    { name: "Islam", note: "Brought by traders and emperors over a thousand years. The Mughal monuments are its inheritance, and Urdu much of the country's finest poetry." },
    { name: "Sikhism", note: "Born in Punjab five centuries ago. The Golden Temple at Amritsar feeds tens of thousands a day, of any faith, for nothing." },
    { name: "Christianity", note: "Tradition holds the apostle Thomas reached the Kerala coast and was martyred near Madras, a church older here than in most of Europe." },
    { name: "Buddhism and Jainism", note: "Both born on Indian soil. The Buddha was enlightened at Bodh Gaya; the Jain temples of the west are carved like lace." },
    { name: "Zoroastrianism", note: "The Parsis of Bombay, refugees from Persia a thousand years ago, fewer than sixty thousand now, and woven through the country's industry." },
  ],
};

/* ----------------------------------------------------------------------------
   HOW TO READ INDIA  (the handful of customs worth carrying)
---------------------------------------------------------------------------- */

export const etiquette = {
  eyebrow: "How to read India",
  head: "A few things worth knowing, none of them a test.",
  lead:
    "Nothing here is a rule you can fail. India forgives the visitor almost everything. These are simply the things that, once understood, make the country legible rather than bewildering. Your guide carries the rest.",
  rows: [
    { label: "The shoes", body: "Off at the threshold of every temple, mosque and most homes. A rule of cleanliness, not ceremony. Slip-on shoes earn their keep here." },
    { label: "The right hand", body: "Eating, giving and receiving are done with the right hand. The left has another job. It is gesture, not superstition, and easily learned." },
    { label: "The head wobble", body: "The famous side-to-side tilt is not no. It means yes, I follow, go on. Once you see it as agreement, half the country makes more sense." },
    { label: "Covering up", body: "Shoulders and knees covered at religious sites, for everyone. A scarf in the bag solves it. Elsewhere the cities dress as you would expect." },
    { label: "Bargaining", body: "Expected in the bazaar, never in a shop with a price on the shelf. We arrange the serious buying through houses we trust, so the haggling stays a pleasure, not a worry." },
    { label: "Saying no", body: "A direct refusal is rare; you will hear it is difficult rather than no. Read the softness as politeness, not evasion. Your team will tell you what is truly possible." },
  ],
};
