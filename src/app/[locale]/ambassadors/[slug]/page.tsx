import { ArrowLeft, QrCode } from "lucide-react";
import { getTranslations } from "next-intl/server";
import Image from "next/image";
import { notFound } from "next/navigation";
import { AmbassadorCard } from "@/components/ambassadors/AmbassadorCard";
import { toViews } from "@/components/ambassadors/view";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";
import { Placeholder } from "@/components/ui/Placeholder";
import { Section } from "@/components/ui/Section";
import { ambassadors, findAmbassador } from "@/data/ambassadors";
import { appointmentsForAmbassador, idToCode } from "@/data/leadership";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => ambassadors.map((a) => ({ locale, slug: a.slug })));
}

export async function generateMetadata({ params }: PageProps<"/[locale]/ambassadors/[slug]">) {
  const { slug } = await params;
  const a = findAmbassador(slug);
  // Profiles without an approved biography are thin pages: keep them out of search results.
  return pageMetadata(`/ambassadors/${slug}`, "ambassadors", { title: a?.name, index: Boolean(a?.bio) });
}

export default async function AmbassadorProfile({ params }: PageProps<"/[locale]/ambassadors/[slug]">) {
  const { slug } = await params;
  const a = findAmbassador(slug);
  if (!a) notFound();
  const t = await getTranslations("ambassadors");
  const tc = await getTranslations("common");
  const tl = await getTranslations("leadership");
  const country = a.flag ? t(`countries.${a.flag.country}`) : undefined;
  const held = appointmentsForAmbassador(a.slug).filter((r) => r.status === "active" || r.status === "pending");
  const appointment = held.find((r) => r.office === "peaceAmbassador");
  const roles = held.filter((r) => r.office !== "peaceAmbassador");

  // Others in the same group, for "more ambassadors".
  const tier = a.tiers.includes("sriLanka") ? "sriLanka" : a.tiers[0];
  const others = await toViews(
    ambassadors.filter((x) => x.slug !== a.slug && x.tiers.includes(tier)).slice(0, 4),
    tier,
  );

  return (
    <>
      <PageHeader
        eyebrow={t(`tiers.${tier}`)}
        title={a.name}
        lead={a.credentials}
        crumbs={[{ label: tc("breadcrumbHome"), href: "/" }, { label: t("title"), href: "/ambassadors" }, { label: a.name }]}
      />
      <Section>
        <div className="grid gap-10 md:grid-cols-[300px_1fr] lg:gap-16">
          <div>
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-slate-100 shadow-lg shadow-slate-200">
              {a.photo ? (
                <Image src={a.photo} alt={a.name} fill priority sizes="300px" className="object-cover object-top" />
              ) : (
                <Placeholder label={tc("photoSoon")} className="h-full w-full" />
              )}
            </div>
          </div>
          <div>
            <dl className="grid gap-5 rounded-xl border border-slate-200 p-6 sm:grid-cols-3">
              <div>
                <dt className="text-xs font-bold uppercase tracking-[0.12em] text-slate-500">{t("role")}</dt>
                <dd className="mt-1.5 space-y-1 font-medium text-un-950">
                  {a.roles.map((r) => (
                    <span key={r} className="block">
                      {t(`roles.${r}`)}
                    </span>
                  ))}
                </dd>
              </div>
              {country && (
                <div>
                  <dt className="text-xs font-bold uppercase tracking-[0.12em] text-slate-500">{t("country")}</dt>
                  <dd className="mt-1.5 flex items-center gap-2 font-medium text-un-950">
                    {a.flag && (
                      <span className="relative size-6 overflow-hidden rounded-full ring-1 ring-slate-200">
                        <Image src={a.flag.src} alt="" fill sizes="24px" className="object-cover" />
                      </span>
                    )}
                    {country}
                  </dd>
                </div>
              )}
              <div>
                <dt className="text-xs font-bold uppercase tracking-[0.12em] text-slate-500">{t("group")}</dt>
                <dd className="mt-1.5 flex flex-wrap gap-1.5">
                  {a.tiers.map((x) => (
                    <Badge key={x}>{t(`filters.${x}`)}</Badge>
                  ))}
                </dd>
              </div>
            </dl>
            {/* Offices this person holds in UNPAF Sri Lanka (e.g. Founding President) */}
            {roles.length > 0 && (
              <div className="mt-6 rounded-xl bg-un-900 p-5 text-white">
                <p className="text-xs font-bold uppercase tracking-[0.12em] text-un-200">{t("alsoServes")}</p>
                <ul className="mt-2 space-y-2">
                  {roles.map((r) => (
                    <li key={r.id} className="flex flex-wrap items-center justify-between gap-3">
                      <span className="text-lg font-semibold">{tl(`offices.${r.office}`)}</span>
                      <Link href={`/verify/${idToCode(r.id)}`} className="inline-flex items-center gap-1.5 text-sm font-semibold text-un-100 hover:text-white hover:underline">
                        <QrCode aria-hidden className="size-4" />
                        {tl("viewId")}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Peace Ambassador appointment: ID, scope, term, status */}
            <div className="mt-6 rounded-xl border border-slate-200 p-5">
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-slate-500">{t("appointmentTitle")}</p>
              {appointment ? (
                <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
                  <span className="font-mono font-semibold text-un-950">{appointment.id}</span>
                  <Link href={`/verify/${idToCode(appointment.id)}`} className="inline-flex items-center gap-1.5 text-sm font-semibold text-un-700 hover:underline">
                    <QrCode aria-hidden className="size-4" />
                    {tl("viewId")}
                  </Link>
                </div>
              ) : (
                <p className="mt-2 text-sm text-slate-600">{t("appointmentPending")}</p>
              )}
            </div>

            <p className="mt-8 max-w-prose text-lg leading-relaxed text-slate-700">{a.bio ?? t("bioPending")}</p>
            <p className="mt-6 max-w-prose text-sm text-slate-500">{t("disclaimer")}</p>
            <ButtonLink href="/ambassadors" variant="ghost" className="mt-8 -ml-3">
              <ArrowLeft aria-hidden className="size-4 rtl:rotate-180" />
              {t("back")}
            </ButtonLink>
          </div>
        </div>
      </Section>
      {others.length > 0 && (
        <Section tone="muted">
          <h2 className="mb-8 text-2xl md:text-3xl">{t(`tiers.${tier}`)}</h2>
          <ul className="grid grid-cols-2 gap-4 md:gap-6 lg:grid-cols-4">
            {others.map((o) => (
              <li key={o.slug} className="flex [&>article]:w-full">
                <AmbassadorCard a={o} />
              </li>
            ))}
          </ul>
        </Section>
      )}
    </>
  );
}
