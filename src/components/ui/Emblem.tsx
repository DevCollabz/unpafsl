import Image from "next/image";

/** UNPAFLK emblem (wreath, globe and dove). Pass a translated `alt`; size it with `className`. */
export function Emblem({ alt, className = "", priority = false }: { alt: string; className?: string; priority?: boolean }) {
  return <Image src="/media/brand/unpaflk-emblem.webp" alt={alt} width={900} height={783} priority={priority} className={`object-contain ${className}`} />;
}
