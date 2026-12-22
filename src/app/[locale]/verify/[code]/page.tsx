import { BadgeCheck, Ban, CircleDashed, Clock, Download, ShieldAlert, UserRound } from "lucide-react";
import { getFormatter, getTranslations } from "next-intl/server";
import Image from "next/image";
import { notFound } from "next/navigation";
import { AboutFounder } from "@/components/leadership/AboutFounder";
import { QrCode } from "@/components/leadership/QrCode";
import { VerifyForm } from "@/components/leadership/VerifyForm";
import { ButtonLink } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { founder } from "@/data/founder";
import { buildRecords, idToCode, qrOnlyOffices, type AppointmentStatus } from "@/data/leadership";
import { ambassadors, coordinators, holders, members, religiousLeaders } from "@/data/officials";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { env } from "@/lib/env";
import { getRegister } from "@/lib/officials";
import { isCloudinary, portraitUrl } from "@/lib/photo";
import { pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  // Every record with a registration number in the file is prerendered; others render on first visit.
  const codes = buildRecords(holders, { coordinators, religiousLeaders, ambassadors, members }).flatMap((a) => (a.regNo ? [idToCode(a.regNo)] : []));
  return routing.locales.flatMap((locale) => codes.map((code) => ({ locale, code })));
}
// Re-read the record from the database at most once a minute.
export const revalidate = 60;
// Unknown IDs reach this page and call notFound(), which shows this folder's
// "No record found" message (a 404) instead of the generic not-found page.
export const dynamicParams = true;

export async function generateMetadata({ params }: PageProps<"/[locale]/verify/[code]">) {
  const { code } = await params;
  const a = (await getRegister()).find(code);
  return pageMetadata(`/verify/${code}`, "verify", { title: a ? `${a.name ?? a.regNo} · ${a.regNo}` : undefined, index: false });
}

const statusStyle: Record<AppointmentStatus, { box: string; icon: typeof BadgeCheck }> = {
  vacant: { box: "bg-slate-50 text-slate-800 ring-slate-200", icon: CircleDashed },
  active: { box: "bg-emerald-50 text-emerald-900 ring-emerald-200", icon: BadgeCheck },
  pending: { box: "bg-amber-50 text-amber-900 ring-amber-200", icon: Clock },
  expired: { box: "bg-slate-100 text-slate-800 ring-slate-300", icon: Clock },
  suspended: { box: "bg-amber-50 text-amber-900 ring-amber-200", icon: ShieldAlert },
  revoked: { box: "bg-red-50 text-red-900 ring-red-200", icon: Ban },
};

/** Public record for one appointment: what a QR code on an ID card opens. */
export default async function VerifyRecord({ params }: PageProps<"/[locale]/verify/[code]">) {
  const { code } = await params;
  const a = (await getRegister()).find(code);
  if (!a) notFound();

  const t = await getTranslations("verify");
  const tl = await getTranslations("leadership");
  const td = await getTranslations("departments");
  const tf = await getTranslations("forms");
  const format = await getFormatter();
  const reg = a.regNo!;
  const canonical = idToCode(reg);
  // The QR always points at the language-neutral URL on the production domain.
  const url = `${env.siteUrl}/verify/${canonical}`;
  const date = (d: string) => format.dateTime(new Date(`${d}T12:00:00Z`), { day: "numeric", month: "long", year: "numeric" });
  const term = a.since && a.until ? t("term", { from: date(a.since), until: date(a.until) }) : a.since ? t("since", { from: date(a.since) }) : t("termPending");
  const S = statusStyle[a.status];
  const withPhoto = !qrOnlyOffices.includes(a.office);

  const rows: [string, string][] = [
    [t("fields.id"), reg],
    [t("fields.office"), tl(`offices.${a.office}`)],
    ...(a.department ? ([[t("fields.department"), td(`items.${a.department}.title`)]] as [string, string][]) : []),
    ...(a.district ? ([[t("fields.area"), tf(`options.district.${a.district}`)]] as [string, string][]) : []),
    ...(a.province ? ([[t("fields.area"), tf(`options.province.${a.province}`)]] as [string, string][]) : []),
    [t("fields.term"), term],
    [t("fields.issuedBy"), t("issuer")],
  ];

  return (
    <Section tone="muted">
      <div className="mx-auto max-w-4xl">
        <article className="overflow-hidden rounded-2xl bg-white shadow-xl shadow-slate-200 ring-1 ring-slate-200">
          {/* ID band */}
          <header className="relative isolate overflow-hidden bg-un-950 px-6 py-6 text-white md:px-9">
            <div aria-hidden className="absolute -right-16 -top-20 -z-10 size-64 rounded-full bg-un-700/40" />
            <p className="text-[0.6875rem] font-bold uppercase tracking-[0.16em] text-un-200">{t("register")}</p>
            <p className="mt-2 break-all font-mono text-lg font-bold text-un-300 sm:text-2xl md:text-3xl">{reg}</p>
          </header>

          <div className={`flex items-start gap-3 px-6 py-4 ring-1 ring-inset md:px-9 ${S.box}`} role="status">
            <S.icon aria-hidden className="mt-0.5 size-5 shrink-0" />
            <div>
              <p className="font-semibold">{t(`status.${a.status}`)}</p>
              <p className="mt-0.5 text-sm">{t(`statusNote.${a.status}`)}</p>
            </div>
          </div>

          <div className={`grid gap-8 p-6 md:p-9 ${withPhoto ? "md:grid-cols-[220px_1fr_220px]" : "md:grid-cols-[1fr_220px]"}`}>
            {/* Officials have a portrait; coordinators and members are shown with the QR code only. */}
            {withPhoto && (
              <div className="relative mx-auto aspect-[4/5] w-56 overflow-hidden rounded-2xl bg-un-50 shadow-md ring-1 ring-slate-200 md:mx-0 md:w-full">
                {a.photo ? (
                  <Image
                    src={portraitUrl(a.photo, 560)}
                    alt={a.name ?? ""}
                    fill
                    priority
                    unoptimized={isCloudinary(a.photo)}
                    sizes="224px"
                    className="object-cover"
                  />
                ) : (
                  <span className="flex h-full items-center justify-center text-un-200">
                    <UserRound aria-hidden className="size-16" strokeWidth={1.5} />
                  </span>
                )}
              </div>
            )}
            <div className="min-w-0 text-center md:text-start">
              <p className="font-semibold text-un-700">{tl(`offices.${a.office}`)}</p>
              <h1 className="mt-1 text-3xl md:text-4xl">{a.name ?? tl("vacant")}</h1>
              {a.credentials && <p className="mt-2 text-slate-500">{a.credentials}</p>}
              {a.bio && <p className="mt-4 max-w-prose text-lg leading-relaxed text-slate-700">{a.bio}</p>}
            </div>
            <aside className="flex flex-col items-center self-start rounded-xl border border-slate-200 bg-slate-50 p-5 text-center">
              <QrCode value={url} label={t("qrAlt")} className="size-44 rounded-lg bg-white p-2 ring-1 ring-slate-200" />
              <p className="mt-3 text-xs font-bold uppercase tracking-[0.12em] text-slate-600">{t("scan")}</p>
              <p className="mt-1 break-all text-xs text-slate-500">{url}</p>
              <a href={`/api/qr/${canonical}`} download className="mt-4 inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg border border-un-700 bg-white text-sm font-semibold text-un-700 hover:bg-un-50">
                <Download aria-hidden className="size-4" />
                {t("downloadQr")}
              </a>
            </aside>
            <dl className="grid grid-cols-1 overflow-hidden rounded-xl border border-slate-200 text-sm sm:grid-cols-2 lg:grid-cols-3 md:col-span-full [&>div]:-mb-px [&>div]:-mr-px [&>div]:border-b [&>div]:border-r [&>div]:border-slate-100">
              {rows.map(([k, v]) => (
                <div key={k} className="px-4 py-3">
                  <dt className="text-xs font-bold uppercase tracking-[0.1em] text-slate-500">{k}</dt>
                  <dd className={`mt-1 font-medium text-un-950 ${k === t("fields.id") ? "break-all font-mono" : ""}`}>{v}</dd>
                </div>
              ))}
            </dl>
          </div>
          {canonical === founder.code && <AboutFounder />}
          <footer className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-slate-100 px-6 py-4 text-sm md:px-9">
            <Link href="/about/governing-body" className="font-semibold text-un-700 hover:underline">
              {t("leadershipLink")}
            </Link>
            <Link href="/contact" className="font-semibold text-un-700 hover:underline">
              {t("report")}
            </Link>
          </footer>
        </article>

        <div className="mt-10 flex flex-col items-center gap-3">
          <VerifyForm id="verify-again" />
          <ButtonLink href="/verify" variant="ghost" size="sm">
            {t("title")}
          </ButtonLink>
        </div>
      </div>
    </Section>
  );
}
