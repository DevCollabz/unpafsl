import { getFormatter, getTranslations } from "next-intl/server";
import { loose } from "@/i18n/loose";
import type { Story } from "@/types";

export interface StoryView {
  slug: string;
  type: Story["type"];
  typeLabel: string;
  title: string;
  excerpt: string;
  location?: string;
  body: string[];
  when: string;
  image?: string;
  imageIsPoster?: boolean;
  attachments?: string[];
  album?: string;
  /** ISO start, for <time dateTime>. */
  date: string;
}

/** Resolves a story's translated text and formatted dates for the current language. */
export async function storyViews(list: Story[]): Promise<StoryView[]> {
  const t = loose(await getTranslations("news"));
  const format = await getFormatter();
  const dateOpts = { day: "numeric", month: "long", year: "numeric" } as const;
  return list.map((s) => {
    const base = `items.${s.slug}`;
    const start = new Date(s.date);
    const when = s.yearOnly
      ? String(start.getFullYear())
      : s.endDate && s.endDate.slice(0, 10) !== s.date.slice(0, 10)
        ? format.dateTimeRange(start, new Date(s.endDate), dateOpts)
        : format.dateTime(start, dateOpts);
    return {
      slug: s.slug,
      type: s.type,
      typeLabel: t(`types.${s.type}`),
      title: t(`${base}.title`),
      excerpt: t(`${base}.excerpt`),
      location: t.has(`${base}.location`) ? t(`${base}.location`) : undefined,
      body: t.list(`${base}.body`),
      when,
      image: s.image,
      imageIsPoster: s.imageIsPoster,
      attachments: s.attachments,
      album: s.album,
      date: s.date,
    };
  });
}
