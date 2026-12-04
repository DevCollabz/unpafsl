import { CalendarDays } from "lucide-react";
import { ContentCard } from "@/components/ui/ContentCard";
import type { StoryView } from "./story-view";

export function StoryCard({ s, cta, layout, priority }: { s: StoryView; cta: string; layout?: "vertical" | "horizontal"; priority?: boolean }) {
  return (
    <ContentCard
      href={`/news/${s.slug}`}
      image={s.image}
      imageFit={s.imageIsPoster ? "contain" : "cover"}
      badge={s.typeLabel}
      title={s.title}
      excerpt={s.excerpt}
      cta={cta}
      layout={layout}
      priority={priority}
      meta={
        <time dateTime={s.date} className="inline-flex items-center gap-1.5">
          <CalendarDays aria-hidden className="size-4 text-slate-400" />
          {s.when}
        </time>
      }
    />
  );
}
