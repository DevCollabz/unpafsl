/**
 * Language-independent site facts. Translatable text lives in messages/*.json.
 * Sri Lanka contact details are the Founder & CEO's (from his business card) until the office has its own.
 */
export const site = {
  /** International Headquarters on the Contact page: country only (stays in English). */
  headquarters: "CANADA",
  /** Sri Lanka office address, shown below it (stays in English). */
  sriLankaAddress: ["Level 35 & 37, West Tower,", "World Trade Centre,", "Colombo 01,", "Sri Lanka"],
  /** Sri Lanka contact (Founder & CEO, Dr. B. H. Saiyadeen). Shown on the Contact page, in the footer and on forms. */
  contact: {
    name: "Dr. B. H. Saiyadeen",
    phone: "+94 777 346 990",
    /** Shown one below the other, in this order. */
    emails: ["deen@unpaf.info", "unationpambassador@gmail.com"],
    website: "https://www.unpaf.info",
  },
  /** Email for questions and form fallback. */
  email: "deen@unpaf.info",
  /** Year UNPAF launched in Sri Lanka (Colombo, 3 November 2023). */
  launchedInSriLanka: 2023,
  provinces: 9,
  // Social links stay empty until the chapter confirms its official accounts.
  social: [
    { network: "facebook", href: "" },
    { network: "instagram", href: "" },
    { network: "x", href: "" },
    { network: "linkedin", href: "" },
  ],
} as const;

/** Person shown in the Global Cooperation section of the home page (role: message `about.cooperationRole`). */
export const globalCooperation = {
  name: "His Excellency Prof. Dr. G. Jacob Simon",
  country: "IN",
  photo: "https://res.cloudinary.com/deogjegf/image/upload/PHOTO-2026-12-21-23-15-49.jpg",
  /** Full profile page: /ambassadors/<slug>, opened from the pop-up. */
  slug: "jacob-simon",
  /** Two main positions, shown on the card and in the pop-up. */
  bio: "Founder / Chancellor, Good News International University. Secretary General – South Asia, UNPAF.",
  /** Positions on the profile page, as supplied (stay in English). */
  positions: [
    { roles: ["Founder / Chancellor"], organisation: "Good News International University", place: "India" },
    { roles: ["Global Peace Ambassador", "Secretary General – South Asia"], organisation: "United Nations Peace Ambassador Foundation", place: "Canada" },
    { roles: ["International President"], organisation: "Global Churches Alliance", place: "UK, USA, Sri Lanka" },
    { roles: ["National Director"], organisation: "Kingdom Global Ministerial Alliance", place: "USA" },
    { roles: ["National Director for India"], organisation: "Africa for God Charity Organization", place: "African Continent" },
    { roles: ["Peace Ambassador for Israel", "National President"], organisation: "International Human Rights Peace Commission", place: "Israel" },
    { roles: ["National Vice Chairman"], organisation: "People Forum of India", place: "Government of India" },
    { roles: ["Director, International Affairs"], organisation: "Synod of Pentecostal Churches", place: "India" },
    { roles: ["Global Member"], organisation: "Anglican Churches in South India", place: "" },
  ],
} as const;

/** Sub-pages shown under "About" in the header menu (labels: messages `nav.<key>`). */
export const aboutMenu = [
  { key: "aboutOverview", href: "/about" },
  { key: "governingBody", href: "/about/governing-body" },
  { key: "officials", href: "/about/officials" },
] as const;

/** Main navigation (labels: messages `nav.<key>`). The "about" item opens `aboutMenu`. */
export const mainNav = [
  { key: "about", href: "/about" },
  { key: "ambassadors", href: "/ambassadors" },
  { key: "programmes", href: "/programmes" },
  { key: "news", href: "/news" },
  { key: "gallery", href: "/gallery" },
  { key: "contact", href: "/contact" },
] as const;

/** Ways to get involved (labels: messages `involve.<key>.*`). */
export const involvePaths = [
  { key: "member", href: "/join" },
  { key: "partner", href: "/partners" },
  { key: "volunteer", href: "/join?interest=volunteer" },
] as const;

/** Public pages listed in the sitemap (with language alternates). */
export const publicPaths = [
  "/",
  "/about",
  "/about/governing-body",
  "/about/officials",
  "/ambassadors",
  "/programmes",
  "/news",
  "/gallery",
  "/get-involved",
  "/join",
  "/partners",
  "/contact",
  "/verify",
];
