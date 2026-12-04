import Image from "next/image";

/** Official UNPAF emblem (downloaded from unpaf.info). Pass a translated `alt`. */
export function Emblem({ alt, className = "", priority = false }: { alt: string; className?: string; priority?: boolean }) {
  return (
    <Image
      src="/media/brand/unpaf-emblem.png"
      alt={alt}
      width={360}
      height={360}
      priority={priority}
      className={`aspect-square object-contain ${className}`}
    />
  );
}
