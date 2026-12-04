import type { Story, StoryType } from "@/types";

/*
  News stories and events. Text lives in messages under news.items.<slug>
  (title, excerpt, location, body[]). Only facts published on unpaf.info are
  used. To add a story: add an entry here and its text in all three files in
  messages/ (English is shown when a translation is missing).
*/
export const stories: Story[] = [
  {
    slug: "youth-leadership-event-2024",
    type: "event",
    date: "2024-10-26T10:30:00-07:00",
    endDate: "2024-10-26T16:00:00-07:00",
    image: "/media/youth/microphone.jpg",
  },
  {
    slug: "diplomatic-summit-2024",
    type: "event",
    date: "2024-10-05T09:00:00+05:30",
    endDate: "2024-10-07T17:00:00+05:30",
    image: "/media/events/diplomatic-summit-2024.jpg",
    imageIsPoster: true,
    attachments: ["/media/events/diplomatic-summit-2024-details.jpg"],
    featured: true,
    sriLanka: true,
  },
  {
    slug: "arts-culture-symposium-2024",
    type: "event",
    date: "2024-10-05T09:00:00+05:30",
    endDate: "2024-10-09T17:00:00+05:30",
    image: "/media/events/arts-culture-symposium-2024.jpg",
    imageIsPoster: true,
    attachments: ["/media/events/arts-culture-symposium-2024-details.jpg"],
    sriLanka: true,
  },
  {
    slug: "international-peace-congress-2024",
    type: "event",
    date: "2024-01-01T00:00:00-08:00",
    yearOnly: true,
    image: "/media/events/peace-congress-2024.jpg",
    imageIsPoster: true,
  },
  {
    slug: "arts-music-festival-2024",
    type: "news",
    date: "2024-08-03T00:00:00-07:00",
    image: "/media/gallery/arts-music-festival/01.jpg",
    album: "arts-music-festival",
  },
  {
    slug: "vancouver-leaders-2024",
    type: "news",
    date: "2024-06-13T00:00:00-07:00",
    image: "/media/home/action-1.jpg",
    album: "vancouver-leaders",
  },
  {
    slug: "africa-renaissance-2024",
    type: "news",
    date: "2024-05-31T00:00:00-04:00",
    image: "/media/gallery/africa-renaissance/01.jpg",
    album: "africa-renaissance",
  },
  {
    slug: "colombo-launch-2023",
    type: "news",
    date: "2023-11-03T00:00:00+05:30",
    image: "/media/gallery/colombo-launch/02.jpg",
    album: "colombo-launch",
    featured: true,
    sriLanka: true,
  },
];

/** Newest first. */
export const sortedStories = [...stories].sort((a, b) => b.date.localeCompare(a.date));

export function findStory(slug: string) {
  return stories.find((s) => s.slug === slug);
}

export function storiesOfType(type?: StoryType) {
  return type ? sortedStories.filter((s) => s.type === type) : sortedStories;
}

/** Events that have not ended yet (soonest first) and past events (newest first). */
export function splitEvents(now = new Date()) {
  const events = sortedStories.filter((s) => s.type === "event");
  const ends = (s: Story) => new Date(s.endDate ?? s.date).getTime();
  return {
    upcoming: events.filter((e) => ends(e) >= now.getTime()).reverse(),
    past: events.filter((e) => ends(e) < now.getTime()),
  };
}
