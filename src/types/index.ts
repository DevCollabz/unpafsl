import type { DepartmentId } from "@/data/leadership";

/** Keys of `ambassadors.roles.*` in messages/. */
export type AmbassadorRole = "peaceAmbassador" | "unAmbassador" | "au6rgGovernor";

/** Keys of `ambassadors.countries.*` in messages/. */
export type CountryKey =
  | "canada"
  | "hongKong"
  | "philippines"
  | "jamaica"
  | "usa"
  | "india"
  | "sriLanka"
  | "southAfrica"
  | "thailand"
  | "tanzania"
  | "pakistan"
  | "saudiArabia"
  | "malaysia"
  | "singapore"
  | "switzerland"
  | "sweden"
  | "china";

/** Directory groups, in display order. */
export const ambassadorTiers = ["board", "sriLanka", "international"] as const;
export type AmbassadorTier = (typeof ambassadorTiers)[number];

export interface Ambassador {
  slug: string;
  /** Proper names and post-nominals are shown as written in every language. */
  name: string;
  credentials?: string;
  roles: AmbassadorRole[];
  tiers: AmbassadorTier[];
  /** Round flag badge image and the country it represents. */
  flag?: { src: string; country: CountryKey };
  photo?: string;
  /** Approved biography (English). Translations can be added under `ambassadors.bios.<slug>`. */
  bio?: string;
}

export type StoryType = "news" | "event";

/**
 * A news story or an event. Text (title, excerpt, location, body paragraphs)
 * lives in messages under `news.items.<slug>` so it can be translated.
 */
export interface Story {
  slug: string;
  type: StoryType;
  /** ISO date-time; for events, the start. */
  date: string;
  endDate?: string;
  /** Show only the year (exact date not published). */
  yearOnly?: boolean;
  image?: string;
  /** Posters are portrait: shown uncropped. */
  imageIsPoster?: boolean;
  /** Extra images such as programme sheets. */
  attachments?: string[];
  /** Gallery album with photos of this story. */
  album?: string;
  featured?: boolean;
  /** Story concerns Sri Lanka (shown first in local listings). */
  sriLanka?: boolean;
  /** Department whose page lists this story under "Activities". */
  department?: DepartmentId;
}

export interface GalleryPhoto {
  id: string;
  src: string;
}

/** A photo album. Its title lives at `gallery.albums.<id>`. */
export interface GalleryAlbum {
  id: string;
  /** ISO date (yyyy-mm-dd). */
  date?: string;
  cover: string;
  photos: GalleryPhoto[];
  /** Related story slug. */
  story?: string;
}
