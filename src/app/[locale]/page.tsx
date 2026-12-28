import { ArrowRight, BookOpen, HandHeart, Handshake, HeartHandshake, Sparkles, UserPlus } from "lucide-react";
import { getTranslations } from "next-intl/server";
import Image from "next/image";
import { GlobalCooperationCard } from "@/components/leadership/GlobalCooperationCard";
import { PeopleGrid } from "@/components/leadership/PeopleGrid";
import { ProfileCard } from "@/components/leadership/ProfileCard";
import { StoryCard } from "@/components/news/StoryCard";
import { storyViews } from "@/components/news/story-view";
import { ButtonLink } from "@/components/ui/Button";
import { Section, SectionHeading } from "@/components/ui/Section";
import { albums } from "@/data/gallery";
import { internationalAmbassadors } from "@/data/international-ambassadors";
import { boardOffices, cooperationOffice, departmentIds } from "@/data/leadership";
import { districts } from "@/data/regions";
import { sortedStories } from "@/data/news";
import { involvePaths, site } from "@/data/site";
import { loose } from "@/i18n/loose";
import { Link } from "@/i18n/navigation";
import { getRegister } from "@/lib/officials";
import { pageMetadata } from "@/lib/seo";

export const generateMetadata = () => pageMetadata("/");
// Re-read officials from the database at most once a minute.
export const revalidate = 60;

const pillarIcons = { education: BookOpen, youth: Sparkles, service: HeartHandshake } as const;
const involveIcons = { member: UserPlus, partner: Handshake, volunteer: HandHeart } as const;

const [firstAmbassador, ...otherAmbassadors] = internationalAmbassadors;
/** UNPAF leaders and team, India and Sri Lanka (Cloudinary: UNPAF/Misselaneous). */
const heroImage = "https://res.cloudinary.com/deogjegf/image/upload/v1798474747/home/hero-leaders-and-team.jpg";

export default async function HomePage() {
  const t = await getTranslations("home");
  const ti = await getTranslations("involve");
  const tn = await getTranslations("news");
  const tg = loose(await getTranslations("gallery"));
  const tc = await getTranslations("common");
  const tl = await getTranslations("leadership");
  const ta = await getTranslations("about");
  const reg = await getRegister();
  const [lead, ...rest] = await storyViews(
    [sortedStories.find((s) => s.featured && s.sriLanka) ?? sortedStories[0], ...sortedStories.filter((s) => !(s.featured && s.sriLanka))].slice(0, 3),
  );

  const figures = [
    { value: departmentIds.length, label: t("stats.departments") },
    { value: districts.length, label: t("stats.districts") },
    { value: site.provinces, label: t("stats.provinces") },
    { value: site.launchedInSriLanka, label: t("stats.launched") },
  ];

  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-un-900 text-white">
        <Image src={heroImage} alt={t("heroImageAlt")} fill priority sizes="100vw" className="-z-20 object-cover object-[70%_75%]" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-un-950 via-un-900/90 to-un-900/30" />
        <div className="container-page py-14 md:py-28 lg:py-32">
          <div className="max-w-2xl animate-fade-up">
            <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-un-100 ring-1 ring-inset ring-white/20">
              <span aria-hidden className="size-1.5 rounded-full bg-un-400" />
              {t("heroEyebrow")}
            </p>
            <h1 className="mt-6 text-4xl text-white md:text-6xl">{t("heroTitle")}</h1>
            <p className="mt-6 text-lg text-un-100 md:text-xl">{t("heroLead")}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row md:mt-9">
              <ButtonLink href="/get-involved" variant="onDark" size="lg" className="max-sm:w-full">
                {t("heroPrimary")}
                <ArrowRight aria-hidden className="size-4 rtl:rotate-180" />
              </ButtonLink>
              <ButtonLink href="/ambassadors" variant="onDarkOutline" size="lg" className="max-sm:w-full">
                {t("heroSecondary")}
              </ButtonLink>
            </div>
          </div>
        </div>
        <div className="border-t border-white/10 bg-un-950/40 backdrop-blur-sm">
          <dl aria-label={t("statsLabel")} className="container-page grid grid-cols-2 gap-6 py-6 md:grid-cols-4">
            {figures.map((f) => (
              <div key={f.label}>
                <dt className="text-sm text-un-200">{f.label}</dt>
                <dd className="mt-1 text-3xl font-bold tabular-nums text-white">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* What we do */}
      <Section>
        <SectionHeading eyebrow={t("whatEyebrow")} title={t("whatTitle")} lead={t("statement")} />
        <ul className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {(Object.keys(pillarIcons) as (keyof typeof pillarIcons)[]).map((k) => {
            const Icon = pillarIcons[k];
            return (
              <li key={k} className="rounded-xl border border-slate-200 p-6 md:p-7">
                <span className="flex size-12 items-center justify-center rounded-xl bg-un-50 text-un-700">
                  <Icon aria-hidden className="size-6" />
                </span>
                <h3 className="mt-5 text-xl">{t(`pillars.${k}.title`)}</h3>
                <p className="mt-2 text-slate-600">{t(`pillars.${k}.body`)}</p>
              </li>
            );
          })}
        </ul>
      </Section>

      {/* Global Cooperation / International Ambassadors */}
      <Section tone="tint" id="global-cooperation" className="scroll-mt-20">
        <SectionHeading title={t("cooperationTitle")} />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <ProfileCard fullBio person={firstAmbassador} role={firstAmbassador.globalAmbassador ? ta("globalAmbassador") : tl("offices.peaceAmbassador")} group={t("cooperationTitle")} />
          <GlobalCooperationCard group={t("cooperationTitle")} />
          {otherAmbassadors.map((a) => (
            <ProfileCard key={a.slug} person={a} role={tl("offices.peaceAmbassador")} group={t("cooperationTitle")} />
          ))}
          <PeopleGrid inline office={tl(`offices.${cooperationOffice}`)} seats={reg.seatsOf(cooperationOffice)} country="LK" />
        </div>
      </Section>

      {/* Ambassadors spotlight */}
      <Section tone="muted">
        <SectionHeading
          eyebrow={tl("governingTitle")}
          title={tl("boardTitle")}
          lead={tl("governingLead")}
          action={
            <ButtonLink href="/about/governing-body" variant="secondary">
              {tl("governingTitle")}
            </ButtonLink>
          }
        />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {boardOffices.map((office) => (
            <PeopleGrid key={office} inline office={tl(`offices.${office}`)} seats={reg.seatsOf(office)} />
          ))}
        </div>
      </Section>

      {/* News & events */}
      <Section>
        <SectionHeading
          eyebrow={t("newsEyebrow")}
          title={t("newsTitle")}
          action={
            <ButtonLink href="/news" variant="secondary">
              {t("newsCta")}
            </ButtonLink>
          }
        />
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.35fr_1fr]">
          {lead && <StoryCard s={lead} cta={tn("readMore")} priority />}
          <div className="grid gap-6">
            {rest.map((s) => (
              <StoryCard key={s.slug} s={s} cta={tn("readMore")} />
            ))}
          </div>
        </div>
      </Section>

      {/* Mission + video */}
      <Section tone="tint">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-un-600">{t("missionEyebrow")}</p>
            <h2 className="text-3xl md:text-[2.5rem]">{t("missionTitle")}</h2>
            <div className="mt-6 space-y-4 text-slate-700">
              <p>{t("mission")}</p>
              <p>{t.rich("organization", { b: (chunks) => <strong className="font-semibold text-un-950">{chunks}</strong> })}</p>
            </div>
            <Link href="/about" className="mt-6 inline-flex items-center gap-1.5 font-semibold text-un-700 hover:underline">
              {tc("learnMore")}
              <ArrowRight aria-hidden className="size-4 rtl:rotate-180" />
            </Link>
          </div>
          <figure>
            <video
              controls
              playsInline
              preload="none"
              poster="/media/home/video-poster.jpg"
              aria-label={t("videoTitle")}
              className="aspect-video w-full rounded-xl bg-un-950 object-cover shadow-xl shadow-un-900/10"
            >
              <source src="/media/home/becoming-a-peace-ambassador.mp4" type="video/mp4" />
            </video>
            <figcaption className="mt-3 text-sm font-medium text-un-900">{t("videoTitle")}</figcaption>
          </figure>
        </div>
      </Section>

      {/* Gallery strip */}
      <Section>
        <SectionHeading
          eyebrow={t("galleryEyebrow")}
          title={t("galleryTitle")}
          action={
            <ButtonLink href="/gallery" variant="secondary">
              {t("galleryCta")}
            </ButtonLink>
          }
        />
        <ul className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {albums.slice(0, 4).map((a, i) => (
            <li key={a.id} className={i === 0 ? "col-span-2 row-span-2" : ""}>
              <Link href={`/gallery/${a.id}`} className="group relative block h-full min-h-44 overflow-hidden rounded-xl bg-slate-100">
                <Image src={a.cover} alt="" fill sizes={i === 0 ? "(min-width:768px) 50vw, 100vw" : "(min-width:768px) 25vw, 50vw"} className="object-cover transition-transform duration-500 group-hover:scale-105" />
                <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-un-950/80 via-un-950/10 to-transparent" />
                <span className="absolute inset-x-0 bottom-0 p-4 text-sm font-semibold text-white md:text-base">{tg(`albums.${a.id}`)}</span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      {/* Get involved */}
      <section className="bg-un-700 text-white">
        <div className="container-page py-16 md:py-20">
          <div className="max-w-2xl">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-un-100">{ti("eyebrow")}</p>
            <h2 className="text-3xl text-white md:text-[2.5rem]">{ti("title")}</h2>
            <p className="mt-4 text-lg text-un-50">{ti("lead")}</p>
          </div>
          <ul className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
            {involvePaths.map((p) => {
              const Icon = involveIcons[p.key];
              return (
                <li key={p.key}>
                  <Link href={p.href} className="group flex h-full flex-col rounded-xl bg-white/10 p-6 ring-1 ring-inset ring-white/15 transition-colors hover:bg-white/15">
                    <Icon aria-hidden className="size-7 text-un-100" />
                    <span className="mt-4 text-lg font-semibold text-white">{ti(`${p.key}.title`)}</span>
                    <span className="mt-2 text-sm text-un-50">{ti(`${p.key}.body`)}</span>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-white">
                      {ti(`${p.key}.cta`)}
                      <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5 rtl:rotate-180" />
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    </>
  );
}
