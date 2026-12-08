/**
 * Language-independent site facts. Translatable text lives in messages/*.json.
 * Sri Lanka contact details are still placeholders (messages: contact.pending*).
 */
export const site = {
  // International HQ details as published on unpaf.info (addresses stay in English).
  headquarters: [
    "UN Peace Ambassador Foundation",
    "2370 – 4000 NO. 3, ROAD",
    "ABERDEEN SQUARE",
    "RICHMOND, BRITISH COLUMBIA,",
    "V6X 0J8. CANADA",
  ],
  hqContact: { phone: "+236 867 1549", email: "H.E.Anba@unpaf.info" },
  /** PLACEHOLDER: replace with the Sri Lanka office email. Shown on forms and in the footer. */
  email: "H.E.Anba@unpaf.info",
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

/** Sub-pages shown under "About" in the header menu (labels: messages `nav.<key>`). */
export const aboutMenu = [
  { key: "aboutOverview", href: "/about" },
  { key: "governingBody", href: "/about/governing-body" },
  { key: "executiveCouncil", href: "/about/executive-council" },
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
  "/about/executive-council",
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
