import { Building2, Globe2, Mail, MapPin, Phone, UserRound } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { DynamicForm } from "@/components/forms/DynamicForm";
import { MapBox } from "@/components/ui/MapBox";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { SocialIcons } from "@/components/ui/SocialIcons";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

export const generateMetadata = () => pageMetadata("/contact", "contact");

export default async function ContactPage() {
  const t = await getTranslations("contact");
  const tc = await getTranslations("common");
  const row = "flex gap-3 text-slate-700";
  const icon = "mt-0.5 size-5 shrink-0 text-un-700";

  return (
    <>
      <PageHeader title={t("title")} lead={t("lead")} crumbs={[{ label: tc("breadcrumbHome"), href: "/" }, { label: t("title") }]} />
      <Section>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[360px_1fr] lg:gap-14">
          <aside className="space-y-6">
            <div className="rounded-xl border border-slate-200 p-6">
              <h2 className="flex items-center gap-2 text-lg">
                <Building2 aria-hidden className="size-5 text-un-700" />
                {t("sriLankaOffice")}
              </h2>
              <ul className="mt-4 space-y-3 text-sm">
                <li className={row}>
                  <UserRound aria-hidden className={icon} />
                  <span>
                    {site.contact.name}
                    <span className="block text-slate-500">{t("founderTitle")}</span>
                  </span>
                </li>
                <li className={row}>
                  <MapPin aria-hidden className={icon} />
                  {t("address")}
                </li>
                <li className={row}>
                  <Phone aria-hidden className={icon} />
                  <a href={`tel:${site.contact.phone.replace(/\s/g, "")}`} className="inline-block py-1.5 hover:text-un-700 hover:underline" dir="ltr">
                    {site.contact.phone}
                  </a>
                </li>
                <li className={row}>
                  <Mail aria-hidden className={icon} />
                  <a href={`mailto:${site.contact.email}`} className="inline-block py-1.5 hover:text-un-700 hover:underline">
                    {site.contact.email}
                  </a>
                </li>
                <li className={row}>
                  <Globe2 aria-hidden className={icon} />
                  <a href={site.contact.website} className="inline-block py-1.5 hover:text-un-700 hover:underline" target="_blank" rel="noopener">
                    {site.contact.website.replace(/^https:\/\//, "")}
                  </a>
                </li>
              </ul>
            </div>
            <div className="rounded-xl border border-slate-200 p-6">
              <h2 className="flex items-center gap-2 text-lg">
                <Globe2 aria-hidden className="size-5 text-un-700" />
                {t("headquarters")}
              </h2>
              <address className="mt-4 text-sm not-italic leading-relaxed text-slate-700">
                {site.headquarters.map((l) => (
                  <span key={l} className="block">
                    {l}
                  </span>
                ))}
              </address>
              <ul className="mt-4 space-y-2 text-sm">
                <li className={row}>
                  <Phone aria-hidden className={icon} />
                  <a href={`tel:${site.hqContact.phone.replace(/\s/g, "")}`} className="inline-block py-1.5 hover:text-un-700 hover:underline" dir="ltr">
                    {site.hqContact.phone}
                  </a>
                </li>
                <li className={row}>
                  <Mail aria-hidden className={icon} />
                  <a href={`mailto:${site.hqContact.email}`} className="inline-block py-1.5 hover:text-un-700 hover:underline">
                    {site.hqContact.email}
                  </a>
                </li>
              </ul>
            </div>
            <div className="rounded-xl border border-slate-200 p-6">
              <h2 className="mb-4 text-lg">{t("social")}</h2>
              <SocialIcons networks={["facebook", "instagram", "x", "linkedin"]} />
            </div>
            <MapBox query="Sri Lanka" label={tc("openMap")} className="h-36 rounded-xl border border-slate-200" />
          </aside>
          <DynamicForm id="contact" email={site.email} />
        </div>
      </Section>
    </>
  );
}
