import { ArrowRight } from "lucide-react";
import Image from "next/image";
import type { ReactNode } from "react";
import { Link } from "@/i18n/navigation";
import { Badge, type BadgeTone } from "./Badge";
import { Placeholder } from "./Placeholder";

/**
 * The one card used for news, events, albums and programmes:
 * image, badge, title, excerpt, then a meta line with a "read more" link.
 */
export function ContentCard({
  href,
  image,
  imageAlt = "",
  badge,
  badgeTone = "blue",
  title,
  excerpt,
  meta,
  cta,
  layout = "vertical",
  priority = false,
  imageFit = "cover",
}: {
  href: string;
  image?: string;
  imageAlt?: string;
  badge?: string;
  badgeTone?: BadgeTone;
  title: string;
  excerpt?: string;
  meta?: ReactNode;
  cta?: string;
  layout?: "vertical" | "horizontal";
  priority?: boolean;
  imageFit?: "cover" | "contain";
}) {
  const horizontal = layout === "horizontal";
  return (
    <article
      className={`group relative flex overflow-hidden rounded-xl border border-slate-200 bg-white transition-shadow duration-200 hover:shadow-lg hover:shadow-slate-200/70 ${
        horizontal ? "flex-col md:flex-row" : "flex-col"
      }`}
    >
      <div className={`relative overflow-hidden bg-slate-100 ${horizontal ? "aspect-[16/10] md:aspect-auto md:w-[46%] md:shrink-0" : "aspect-[16/10]"}`}>
        {image ? (
          <Image
            src={image}
            alt={imageAlt}
            fill
            priority={priority}
            sizes={horizontal ? "(min-width:768px) 520px, 100vw" : "(min-width:1024px) 380px, (min-width:640px) 50vw, 100vw"}
            className={`${imageFit === "contain" ? "object-contain p-3" : "object-cover"} transition-transform duration-500 group-hover:scale-[1.03]`}
          />
        ) : (
          <Placeholder className="h-full w-full" />
        )}
        {badge && (
          <span className="absolute left-3 top-3">
            <Badge tone={badgeTone === "blue" ? "white" : badgeTone}>{badge}</Badge>
          </span>
        )}
      </div>
      <div className={`flex flex-1 flex-col p-5 md:p-6 ${horizontal ? "md:justify-center md:p-8" : ""}`}>
        <h3 className={`${horizontal ? "text-xl md:text-2xl" : "text-lg"} leading-snug`}>
          <Link href={href} className="after:absolute after:inset-0 hover:text-un-700 focus-visible:outline-none">
            {title}
          </Link>
        </h3>
        {excerpt && <p className="mt-3 line-clamp-3 text-[0.9375rem] text-slate-600">{excerpt}</p>}
        {(meta || cta) && (
          <div className="mt-auto flex items-center justify-between gap-3 border-t border-slate-100 pt-4 text-sm text-slate-500 [&:not(:first-child)]:mt-5">
            <span>{meta}</span>
            {cta && (
              <span className="inline-flex items-center gap-1 font-semibold text-un-700">
                {cta}
                <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5 rtl:rotate-180" />
              </span>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
