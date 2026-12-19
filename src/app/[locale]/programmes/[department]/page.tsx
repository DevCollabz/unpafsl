import { ArrowLeft, Check, ClipboardCheck } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { departmentIcons } from "@/components/leadership/departments";
import { PeopleGrid } from "@/components/leadership/PeopleGrid";
import { StoryCard } from "@/components/news/StoryCard";
import { storyViews } from "@/components/news/story-view";
import { ButtonLink } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { departmentColor, departmentIds, isDepartmentId } from "@/data/leadership";
import { sortedStories } from "@/data/news";
import { Link } from "@/i18n/navigation";
import { loose } from "@/i18n/loose";
import { routing } from "@/i18n/routing";
import { getRegister } from "@/lib/officials";
import { pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => departmentIds.map((department) => ({ locale, department })));
}
export const dynamicParams = false;
// Re-read officials from the database at most once a minute.
export const revalidate = 60;

export async function generateMetadata({ params }: PageProps<"/[locale]/programmes/[department]">) {
  const { department } = await params;
  if (!isDepartmentId(department)) return {};
  const t = await getTranslations("departments");
  return pageMetadata(`/programmes/${department}`, "departments", { title: t(`items.${department}.title`) });
}

export default async function DepartmentPage({ params }: PageProps<"/[locale]/programmes/[department]">) {
  const { department: id } = await params;
  if (!isDepartmentId(id)) notFound();
  const t = await getTranslations("departments");
  const tp = await getTranslations("programmes");
  const tl = await getTranslations("leadership");
  const reg = await getRegister();
  const tn = await getTranslations("news");
  const tc = await getTranslations("common");
  const list = loose(t).list;
  const Icon = departmentIcons[id];
  const color = departmentColor(id);
  const stories = await storyViews(sortedStories.filter((s) => s.department === id).slice(0, 3));

  return (
    <>
      <header className="text-white" style={{ backgroundColor: color }}>
        <div className="container-page py-14 md:py-20">
          <nav aria-label="Breadcrumb" className="mb-6 text-sm text-white/85">
            <Link href="/" className="hover:text-white hover:underline">
              {tc("breadcrumbHome")}
            </Link>
            <span aria-hidden> / </span>
            <Link href="/programmes" className="hover:text-white hover:underline">
              {tp("title")}
            </Link>
          </nav>
          <span className="flex size-14 items-center justify-center rounded-xl bg-white/15 ring-1 ring-inset ring-white/25">
            <Icon aria-hidden className="size-7" />
          </span>
          <p className="mt-6 text-xs font-bold uppercase tracking-[0.16em] text-white/80">{t("title")}</p>
          <h1 className="mt-2 max-w-3xl text-4xl text-white md:text-5xl">{t(`items.${id}.title`)}</h1>
          <p className="mt-5 max-w-2xl text-lg text-white/90">{t(`items.${id}.summary`)}</p>
        </div>
      </header>

      <Section>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.3fr_1fr] lg:gap-14">
          <div>
            <h2 className="text-2xl">{t("focusTitle")}</h2>
            <ul className="mt-5 space-y-3">
              {list(`items.${id}.focus`).map((f) => (
                <li key={f} className="flex gap-3 text-lg text-slate-700">
                  <span className="mt-1 flex size-6 shrink-0 items-center justify-center rounded-full text-white" style={{ backgroundColor: color }}>
                    <Check aria-hidden className="size-3.5" strokeWidth={3} />
                  </span>
                  {f}
                </li>
              ))}
            </ul>

            <h2 className="mt-12 text-2xl">{t("activitiesTitle")}</h2>
            {stories.length > 0 ? (
              <ul className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
                {stories.map((s) => (
                  <li key={s.slug} className="flex [&>article]:w-full">
                    <StoryCard s={s} cta={tn("readMore")} />
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-4 rounded-xl border border-dashed border-slate-300 bg-slate-50 p-6 text-slate-600">{t("activitiesEmpty")}</p>
            )}
          </div>

          <aside className="space-y-6">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1">
              <PeopleGrid inline accent={color} office={tl("offices.departmentDirector")} seats={reg.seatsOf("departmentDirector", { department: id })} />
              <PeopleGrid inline accent={color} office={tl("offices.deputyDirector")} seats={reg.seatsOf("deputyDirector", { department: id })} />
            </div>
            <div className="rounded-xl bg-un-50 p-6">
              <div className="flex items-center gap-2">
                <ClipboardCheck aria-hidden className="size-5 text-un-700" />
                <h2 className="text-lg">{t("requirementsTitle")}</h2>
              </div>
              <p className="mt-2 text-sm text-slate-600">{t("requirementsLead")}</p>
              <ul className="mt-4 space-y-1.5 text-sm text-slate-700">
                {list("requirements").map((r) => (
                  <li key={r} className="flex gap-2">
                    <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-un-700" />
                    {r}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl border border-slate-200 p-6">
              <h2 className="text-lg">{t("supportTitle")}</h2>
              <p className="mt-2 text-sm text-slate-600">{t("supportBody")}</p>
              <div className="mt-5 flex flex-col gap-3">
                <ButtonLink href={{ pathname: "/join", query: { interest: "volunteer", department: id } }}>{t("supportCta")}</ButtonLink>
                <ButtonLink href="/partners" variant="secondary">
                  {t("partnerCta")}
                </ButtonLink>
              </div>
            </div>
          </aside>
        </div>
        <ButtonLink href="/programmes#departments" variant="ghost" className="mt-12 -ml-3">
          <ArrowLeft aria-hidden className="size-4 rtl:rotate-180" />
          {t("back")}
        </ButtonLink>
      </Section>
    </>
  );
}
