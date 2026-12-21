import { Check } from "lucide-react";
import { getTranslations } from "next-intl/server";
import Image from "next/image";
import { PeopleGrid } from "@/components/leadership/PeopleGrid";
import { ButtonLink } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section, SectionHeading } from "@/components/ui/Section";
import { boardOffices } from "@/data/leadership";
import { globalCooperation } from "@/data/site";
import { loose } from "@/i18n/loose";
import { getRegister } from "@/lib/officials";
import { isCloudinary, portraitUrl } from "@/lib/photo";
import { pageMetadata } from "@/lib/seo";

export const generateMetadata = () => pageMetadata("/about", "about");
// Re-read officials from the database at most once a minute.
export const revalidate = 60;

/** Official UN Sustainable Development Goal colours, goals 1–17. */
const SDG_COLORS = [
  "#E5243B", "#DDA63A", "#4C9F38", "#C5192D", "#FF3A21", "#26BDE2", "#FCC30B", "#A21942", "#FD6925",
  "#DD1367", "#FD9D24", "#BF8B2E", "#3F7E44", "#0A97D9", "#56C02B", "#00689D", "#19486A",
];

export default async function AboutPage() {
  const t = await getTranslations("about");
  const tc = await getTranslations("common");
  const tl = await getTranslations("leadership");
  const reg = await getRegister();
  const list = loose(t).list;
  const description = list("description");

  return (
    <>
      <PageHeader
        eyebrow={t("eyebrow")}
        title={t("headline")}
        lead={t("p1")}
        image="/media/gallery/colombo-launch/01.jpg"
        crumbs={[{ label: tc("breadcrumbHome"), href: "/" }, { label: t("title") }]}
      />

      {/* Who we are */}
      <Section>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <div>
            <h2 className="text-3xl md:text-[2.25rem]">{t("orgTitle")}</h2>
            <div className="mt-6 space-y-4 text-lg text-slate-700">
              {description.slice(0, 2).map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <p className="mt-8 border-l-4 border-un-500 pl-5 text-xl font-semibold text-un-900">{t("motto")}</p>
          </div>
          <div className="space-y-4 rounded-2xl bg-un-50 p-7 text-lg text-slate-700 md:p-9">
            {description.slice(2).map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
      </Section>

      {/* Vision, mission, objectives, values (Constitution & Governance Manual, section 2) */}
      <Section tone="tint">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <article className="rounded-xl border-l-4 border-un-500 bg-white p-6 md:p-8">
            <h2 className="text-2xl">{t("visionTitle")}</h2>
            <p className="mt-3 text-lg text-slate-700">{t("vision")}</p>
          </article>
          <article className="rounded-xl border-l-4 border-emerald-600 bg-white p-6 md:p-8">
            <h2 className="text-2xl">{t("missionTitle")}</h2>
            <p className="mt-3 text-lg text-slate-700">{t("missionText")}</p>
          </article>
        </div>
        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <h2 className="text-2xl">{t("objectivesTitle")}</h2>
            <ul className="mt-4 grid grid-cols-1 gap-x-6 gap-y-2 sm:grid-cols-2">
              {list("objectives").map((o) => (
                <li key={o} className="flex gap-2.5 text-slate-700">
                  <Check aria-hidden className="mt-1 size-4 shrink-0 text-un-700" />
                  {o}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-2xl">{t("valuesTitle")}</h2>
            <ul className="mt-4 grid grid-cols-2 gap-2">
              {list("values").map((v, i) => (
                <li key={v} className="rounded-lg px-3 py-2.5 text-center text-sm font-semibold text-white" style={{ backgroundColor: ["#0b3a57", "#0e7c6b", "#1f6fbf", "#6b3fb8", "#c2410c"][i % 5] }}>
                  {v}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* Learning + diversity */}
      <Section tone="muted">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {(
            [
              ["learning", "/media/about/learning.jpg"],
              ["diverse", "/media/about/diverse.jpg"],
            ] as const
          ).map(([k, img]) => (
            <article key={k} className="overflow-hidden rounded-xl border border-slate-200 bg-white">
              <div className="relative aspect-[16/9]">
                <Image src={img} alt="" fill sizes="(min-width:768px) 50vw, 100vw" className="object-cover" />
              </div>
              <div className="p-6 md:p-8">
                <h2 className="text-2xl">{t(k)}</h2>
                <p className="mt-3 text-slate-600">{t(`${k}Text`)}</p>
              </div>
            </article>
          ))}
        </div>
      </Section>

      {/* Global Cooperation */}
      <Section tone="tint" id="global-cooperation" className="scroll-mt-20">
        <SectionHeading title={t("cooperationTitle")} />
        <article className="flex max-w-3xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm sm:flex-row">
          <div className="relative aspect-[4/5] w-full shrink-0 bg-un-50 sm:w-64">
            <Image
              src={portraitUrl(globalCooperation.photo, 800)}
              alt=""
              fill
              unoptimized={isCloudinary(globalCooperation.photo)}
              sizes="(min-width:640px) 256px, 100vw"
              className="object-cover"
            />
          </div>
          <div className="p-6 sm:self-center md:p-10">
            <p className="font-semibold text-un-700">{t("cooperationHonorific")}</p>
            <h3 className="mt-1 text-2xl md:text-3xl">{globalCooperation.name}</h3>
            <p className="mt-3 text-lg text-slate-600">{t("cooperationRole")}</p>
          </div>
        </article>
      </Section>

      {/* Sri Lanka leadership (the global board is on the Ambassadors page) */}
      <Section>
        <SectionHeading
          eyebrow={tl("governingTitle")}
          title={tl("boardTitle")}
          lead={tl("governingLead")}
          action={<ButtonLink href="/about/governing-body">{tl("governingTitle")}</ButtonLink>}
        />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {boardOffices.map((office) => (
            <PeopleGrid key={office} inline office={tl(`offices.${office}`)} seats={reg.seatsOf(office)} />
          ))}
        </div>
      </Section>

      {/* Religious Leadership: venerable monks and nuns (photo + QR) */}
      {reg.holdersOf("religiousLeader").length > 0 && (
        <Section tone="tint" id="religious-leadership" className="scroll-mt-20">
          <SectionHeading title={tl("religiousTitle")} lead={tl("religiousLead")} />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <PeopleGrid inline office={tl("offices.religiousLeader")} seats={reg.holdersOf("religiousLeader")} />
          </div>
        </Section>
      )}

      {/* SDGs */}
      <Section tone="muted">
        <SectionHeading eyebrow={t("sdgEyebrow")} title={t("sdgTitle")} lead={t("sdgLead")} />
        <ol className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {list("sdgs").map((goal, i) => (
            <li key={goal} style={{ backgroundColor: SDG_COLORS[i] }} className="flex aspect-square flex-col rounded-xl p-4 text-white">
              <span className="text-3xl font-extrabold leading-none">{i + 1}</span>
              <span className="mt-auto text-sm font-semibold leading-snug">{goal}</span>
            </li>
          ))}
        </ol>
      </Section>
    </>
  );
}
