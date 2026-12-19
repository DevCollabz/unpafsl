import Image from "next/image";

/**
 * The two marks side by side: UNPAF International on the left, the UNPAFLK
 * emblem on the right, with a fine divider between them.
 * Heights come from the two class props; `tone="dark"` darkens the divider on tinted backgrounds.
 */
export function BrandLogos({
  intlAlt,
  localAlt,
  className = "h-11",
  intlClassName = "h-12",
  priority = false,
  tone = "light",
}: {
  intlAlt: string;
  localAlt: string;
  /** Height classes for the UNPAFLK emblem, e.g. "h-8 sm:h-11". */
  className?: string;
  /** Height classes for the UNPAF International mark (a little taller: its artwork has more padding). */
  intlClassName?: string;
  priority?: boolean;
  tone?: "light" | "dark";
}) {
  return (
    <span className="flex shrink-0 items-center gap-2.5 sm:gap-3.5">
      <Image src="/media/brand/unpaf-international.webp" alt={intlAlt} width={360} height={360} priority={priority} className={`${intlClassName} w-auto object-contain`} />
      <span aria-hidden className={`h-7 w-px sm:h-8 ${tone === "dark" ? "bg-slate-300" : "bg-slate-200"}`} />
      <Image src="/media/brand/unpaflk-emblem.webp" alt={localAlt} width={900} height={783} priority={priority} className={`${className} w-auto object-contain`} />
    </span>
  );
}
