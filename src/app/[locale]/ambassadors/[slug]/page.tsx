import { Download } from "lucide-react";
import { getTranslations } from "next-intl/server";
import Image from "next/image";
import { notFound } from "next/navigation";
import { CountryFlag } from "@/components/leadership/CountryFlag";
import { QrCode } from "@/components/leadership/QrCode";
import { Section } from "@/components/ui/Section";
import { homeAmbassadors, internationalAmbassadors, internationalBoard } from "@/data/international-ambassadors";
import { globalCooperation } from "@/data/site";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { env } from "@/lib/env";
import { isCloudinary, portraitUrl } from "@/lib/photo";
import { pageMetadata } from "@/lib/seo";

// Prof. Dr. G. Jacob Simon is in the list too, but his profile comes from site.ts.
const people = [...internationalBoard, ...internationalAmbassadors].filter((p) => p.slug !== globalCooperation.slug);
const nameOf = (slug: string) => (slug === globalCooperation.slug ? globalCooperation : people.find((p) => p.slug === slug))?.name;
const homeSlugs = [globalCooperation, homeAmbassadors.first, ...homeAmbassadors.others].map((p) => p.slug);

export function generateStaticParams() {
  const slugs = [globalCooperation.slug, ...people.map((p) => p.slug)];
  return routing.locales.flatMap((locale) => slugs.map((slug) => ({ locale, slug })));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps<"/[locale]/ambassadors/[slug]">) {
  const { slug } = await params;
  // Personal pages stay out of search engines, like the /verify pages.
  return pageMetadata(`/ambassadors/${slug}`, "ambassadors", { title: nameOf(slug), index: false });
}

/**
 * Full profile of a person in Global Cooperation or the International Ambassadors who
 * has no registration number yet. Same look as a /verify page, but without a verification
 * status: the person is not in the register, and the QR code is the website's.
 */
export default async function AmbassadorProfile({ params }: PageProps<"/[locale]/ambassadors/[slug]">) {
  const { slug } = await params;
  const t = await getTranslations("verify");
  const ta = await getTranslations("about");
  const tl = await getTranslations("leadership");
  const th = await getTranslations("home");
  const tm = await getTranslations("ambassadors");
  // The section the person is shown in.
  const section = homeSlugs.includes(slug)
    ? { title: th("cooperationTitle"), href: "/#global-cooperation" }
    : { title: tm("internationalTitle"), href: "/ambassadors#international" };

  const isGlobal = slug === globalCooperation.slug;
  const listed = people.find((p) => p.slug === slug);
  if (!isGlobal && !listed) notFound();
  const person = listed
    ? { ...listed, role: tl("offices.peaceAmbassador"), office: tl("offices.peaceAmbassador") }
    : { ...globalCooperation, role: ta("cooperationHonorific"), office: ta("cooperationRole"), credentials: ta("cooperationRole"), bio: undefined };
  const positions = isGlobal ? globalCooperation.positions : [];

  const rows: [string, string][] = [
    [t("fields.id"), t("termPending")],
    [t("fields.office"), person.office],
  ];

  return (
    <Section tone="muted">
      <article className="mx-auto max-w-4xl overflow-hidden rounded-2xl bg-white shadow-xl shadow-slate-200 ring-1 ring-slate-200">
        <header className="relative isolate overflow-hidden bg-un-950 px-6 py-6 text-white md:px-9">
          <div aria-hidden className="absolute -right-16 -top-20 -z-10 size-64 rounded-full bg-un-700/40" />
          <p className="text-[0.6875rem] font-bold uppercase tracking-[0.16em] text-un-200">UNPAF · {section.title}</p>
          <p className="mt-2 text-lg text-un-200 sm:text-2xl">ID: {t("termPending")}</p>
        </header>

        <div className="grid gap-8 p-6 md:grid-cols-[220px_1fr_220px] md:p-9">
          <div className="relative mx-auto aspect-[4/5] w-56 overflow-hidden rounded-2xl bg-un-50 shadow-md ring-1 ring-slate-200 md:mx-0 md:w-full">
            <Image src={portraitUrl(person.photo, 560)} alt={person.name} fill priority unoptimized={isCloudinary(person.photo)} sizes="224px" className="object-cover" />
          </div>
          <div className="min-w-0 text-center md:text-start">
            <p className="font-semibold text-un-700">{person.role}</p>
            <h1 className="mt-1 text-3xl md:text-4xl">{person.name}</h1>
            {person.credentials && <p className="mt-2 text-slate-500">{person.credentials}</p>}
            <div className="mt-4 flex justify-center md:justify-start">
              <CountryFlag country={person.country} />
            </div>
            {person.bio && <p className="mt-4 max-w-prose text-lg leading-relaxed text-slate-700">{person.bio}</p>}
          </div>
          <aside className="flex flex-col items-center self-start rounded-xl border border-slate-200 bg-slate-50 p-5 text-center">
            <QrCode value={env.siteUrl} label={t("siteQrAlt")} className="size-44 rounded-lg bg-white p-2 ring-1 ring-slate-200" />
            <p className="mt-3 text-xs font-bold uppercase tracking-[0.12em] text-slate-600">{t("scan")}</p>
            <p className="mt-1 break-all text-xs text-slate-500">{env.siteUrl}</p>
            <a href="/api/qr/site" download className="mt-4 inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg border border-un-700 bg-white text-sm font-semibold text-un-700 hover:bg-un-50">
              <Download aria-hidden className="size-4" />
              {t("downloadQr")}
            </a>
          </aside>
          <dl className="grid grid-cols-1 overflow-hidden rounded-xl border border-slate-200 text-sm sm:grid-cols-2 md:col-span-full [&>div]:-mb-px [&>div]:-mr-px [&>div]:border-b [&>div]:border-r [&>div]:border-slate-100">
            {rows.map(([k, v]) => (
              <div key={k} className="px-4 py-3">
                <dt className="text-xs font-bold uppercase tracking-[0.1em] text-slate-500">{k}</dt>
                <dd className="mt-1 font-medium text-un-950">{v}</dd>
              </div>
            ))}
          </dl>
          {positions.length > 0 && (
            <div className="md:col-span-full">
              <h2 className="text-2xl">{ta("cooperationPositions")}</h2>
              <ul lang="en" className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {positions.map((p) => (
                  <li key={p.organisation} className="rounded-xl border border-slate-200 p-5">
                    {p.roles.map((role) => (
                      <p key={role} className="text-sm font-semibold text-un-700">
                        {role}
                      </p>
                    ))}
                    <p className="mt-1 text-lg font-semibold leading-snug text-un-950">{p.organisation}</p>
                    {p.place && <p className="mt-1 text-sm text-slate-500">{p.place}</p>}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
        <footer className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-slate-100 px-6 py-4 text-sm md:px-9">
          <Link href={section.href} className="font-semibold text-un-700 hover:underline">
            {section.title}
          </Link>
          <Link href="/contact" className="font-semibold text-un-700 hover:underline">
            {t("report")}
          </Link>
        </footer>
      </article>
    </Section>
  );
}
