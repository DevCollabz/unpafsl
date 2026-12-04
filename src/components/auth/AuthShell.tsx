import type { ReactNode } from "react";
import { Emblem } from "@/components/ui/Emblem";
import { Link } from "@/i18n/navigation";

/** Centred card layout shared by sign-in, sign-up and password pages. */
export function AuthShell({ title, intro, children, emblemAlt }: { title: string; intro?: string; children: ReactNode; emblemAlt: string }) {
  return (
    <section className="bg-[radial-gradient(50rem_24rem_at_50%_-5%,var(--color-un-100),transparent_70%)] py-14 md:py-20">
      <div className="container-page max-w-md">
        <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm md:p-9">
          <Link href="/" className="mx-auto mb-6 block w-fit" aria-label="UNPAF Sri Lanka">
            <Emblem alt={emblemAlt} className="size-14" />
          </Link>
          <h1 className="text-center text-2xl">{title}</h1>
          {intro && <p className="mt-2 text-center text-slate-600">{intro}</p>}
          <div className="mt-7">{children}</div>
        </div>
      </div>
    </section>
  );
}
