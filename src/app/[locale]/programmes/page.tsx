import { BriefcaseBusiness, CalendarDays, ClipboardList, HeartPulse, Users } from "lucide-react";
import { getTranslations } from "next-intl/server";
import Image from "next/image";
import { DepartmentGrid } from "@/components/leadership/DepartmentGrid";
import { StoryCard } from "@/components/news/StoryCard";
import { storyViews } from "@/components/news/story-view";
import { ButtonLink } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section, SectionHeading } from "@/components/ui/Section";
import { findStory } from "@/data/news";
import { loose } from "@/i18n/loose";
import { pageMetadata } from "@/lib/seo";

export const generateMetadata = () => pageMetadata("/programmes", "programmes");

const criteria = ["leadership", "peacebuilding", "growth", "service", "academic", "vision", "culture"] as const;
const topics = [
  ["leadership", Users],
  ["projects", ClipboardList],
  ["business", BriefcaseBusiness],
  ["wellbeing", HeartPulse],
] as const;

export default async function ProgrammesPage() {
  const t = await getTranslations("programmes");
  const ty = await getTranslations("youth");
  const td = loose(await getTranslations("departments"));
  const tn = await getTranslations("news");
  const tc = await getTranslations("common");
  const list = loose(ty).list;
  const youthEvent = findStory("youth-leadership-event-2024");
  const [event] = youthEvent ? await storyViews([youthEvent]) : [];

  return (
    <>
      <PageHeader eyebrow={t("eyebrow")} title={t("title")} lead={t("lead")} crumbs={[{ label: tc("breadcrumbHome"), href: "/" }, { label: t("title") }]} />

      {/* Departments & programme areas (governance manual, section 8) */}
      <Section id="departments" tone="muted" className="scroll-mt-20">
        <SectionHeading eyebrow={td("eyebrow")} title={td("title")} lead={td("lead")} />
        <DepartmentGrid />
        <div className="mt-8 rounded-xl border-l-4 border-un-500 bg-un-50 p-5 md:p-6">
          <p className="font-semibold text-un-950">{td("requirementsTitle")}</p>
          <p className="mt-1 text-sm text-slate-600">{td("requirementsLead")}</p>
          <p className="mt-1 text-sm text-slate-700">{td.list("requirements").join(" · ")}</p>
        </div>
      </Section>

      {/* Youth Leadership Program */}
      <Section>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-un-600">{t("youthEyebrow")}</p>
            <h2 className="text-3xl md:text-[2.25rem]">{t("youthTitle")}</h2>
            <p className="mt-5 text-lg text-slate-700">{ty("intro")}</p>
            <h3 className="mt-10 text-xl">{ty("criteriaTitle")}</h3>
            <p className="mt-2 text-slate-600">{ty("seeking")}</p>
            <ol className="mt-6 space-y-5">
              {criteria.map((k, i) => (
                <li key={k} className="flex gap-4">
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-un-50 text-sm font-bold text-un-800">{i + 1}</span>
                  <div>
                    <p className="font-semibold text-un-950">{ty(`criteria.${k}.title`)}</p>
                    <p className="mt-1 text-slate-600">{ty(`criteria.${k}.body`)}</p>
                  </div>
                </li>
              ))}
            </ol>
            <ButtonLink href="/join" className="mt-10" size="lg">
              {t("youthCta")}
            </ButtonLink>
          </div>

          <aside className="space-y-6">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
              <Image src="/media/youth/microphone.jpg" alt="" fill sizes="(min-width:1024px) 480px, 100vw" className="object-cover" />
            </div>
            <div className="rounded-2xl bg-un-50 p-6 md:p-7">
              <p className="text-slate-700">{ty("sponsor")}</p>
              <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
                {(
                  [
                    ["learnTitle", "learnItems"],
                    ["getTitle", "getItems"],
                  ] as const
                ).map(([h, items]) => (
                  <div key={h}>
                    <h3 className="text-base">{ty(h)}</h3>
                    <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-600">
                      {list(items).map((x) => (
                        <li key={x}>{x}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
            {event && (
              <div>
                <p className="mb-3 flex items-center gap-2 text-sm font-semibold text-un-900">
                  <CalendarDays aria-hidden className="size-4" />
                  {t("latestEvent")}
                </p>
                <StoryCard s={event} cta={tn("readMore")} />
              </div>
            )}
          </aside>
        </div>
      </Section>

      {/* Learning */}
      <Section tone="muted">
        <SectionHeading eyebrow={t("learningEyebrow")} title={t("learningTitle")} lead={t("learningLead")} />
        <ul className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {topics.map(([k, Icon], i) => (
            <li key={k} className="flex gap-5 rounded-xl border border-slate-200 bg-white p-6 md:p-7">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-un-700 text-white">
                <Icon aria-hidden className="size-6" />
              </span>
              <div>
                <p className="text-sm font-bold text-un-600">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-1 text-xl">{t(`core.${k}.title`)}</h3>
                <p className="mt-2 text-slate-600">{t(`core.${k}.body`)}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
