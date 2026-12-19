import { ChevronRight } from "lucide-react";
import Image from "next/image";
import type { ReactNode } from "react";
import { Link } from "@/i18n/navigation";

export interface Crumb {
  label: string;
  href?: string;
}

/**
 * Standard inner-page header: UN-blue band (optionally over a photo),
 * breadcrumbs, eyebrow, title and lead. Every inner page uses this.
 */
export function PageHeader({
  eyebrow,
  title,
  lead,
  crumbs,
  image,
  children,
}: {
  eyebrow?: string;
  title: string;
  lead?: string;
  crumbs?: Crumb[];
  image?: string;
  children?: ReactNode;
}) {
  return (
    <header className="relative isolate overflow-hidden bg-un-900 text-white">
      {image && (
        <>
          <Image src={image} alt="" fill priority sizes="100vw" className="-z-20 object-cover" />
          <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-un-950/95 via-un-900/85 to-un-900/55" />
        </>
      )}
      {!image && (
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-[radial-gradient(60rem_30rem_at_85%_-10%,rgba(0,158,219,0.45),transparent_60%)]"
        />
      )}
      <div className="container-page py-10 md:py-20">
        {crumbs && crumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-4 md:mb-6">
            <ol className="flex flex-wrap items-center gap-1 text-sm text-un-100">
              {crumbs.map((c, i) => (
                <li key={`${c.label}-${i}`} className="flex items-center gap-1">
                  {i > 0 && <ChevronRight aria-hidden className="size-3.5 opacity-70 rtl:rotate-180" />}
                  {c.href ? (
                    <Link href={c.href} className="inline-block py-1.5 hover:text-white hover:underline">
                      {c.label}
                    </Link>
                  ) : (
                    <span aria-current="page" className="text-white">
                      {c.label}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}
        {eyebrow && <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-un-300">{eyebrow}</p>}
        <h1 className="max-w-3xl text-3xl text-white sm:text-4xl md:text-5xl">{title}</h1>
        {lead && <p className="mt-5 max-w-2xl text-lg text-un-100">{lead}</p>}
        {children}
      </div>
    </header>
  );
}
