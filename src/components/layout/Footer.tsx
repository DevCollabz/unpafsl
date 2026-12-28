import { Mail, MapPin, Phone } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { QrCode } from "@/components/leadership/QrCode";
import { BrandLogos } from "@/components/ui/BrandLogos";
import { SocialIcons } from "@/components/ui/SocialIcons";
import { aboutMenu, involvePaths, mainNav, site } from "@/data/site";
import { Link } from "@/i18n/navigation";
import { env } from "@/lib/env";

export async function Footer() {
  const t = await getTranslations("footer");
  const tn = await getTranslations("nav");
  const th = await getTranslations("header");
  const ti = await getTranslations("involve");
  const tc = await getTranslations("common");
  const tct = await getTranslations("contact");
  const tv = await getTranslations("verify");

  const heading = "mb-4 text-xs font-bold uppercase tracking-[0.14em] text-un-300";
  const link = "inline-block py-1.5 text-un-100 transition-colors hover:text-white hover:underline";

  return (
    <footer className="bg-un-950 text-un-100">
      <div className="container-page grid grid-cols-1 gap-10 py-14 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <Link href="/" className="flex flex-col items-start gap-4" aria-label={th("homeLink")}>
            <span className="rounded-xl bg-white px-3 py-2">
              <BrandLogos intlAlt={tc("emblemIntlAlt")} localAlt={tc("emblemAlt")} className="h-10" intlClassName="h-11" />
            </span>
            <span className="leading-tight">
              <span className="block font-bold text-white">{th("orgName")}</span>
              <span className="block text-xs text-un-200">{th("orgFull")}</span>
            </span>
          </Link>
          <p className="mt-5 max-w-sm text-sm leading-relaxed">{t("about")}</p>
          <p className="mt-3 text-sm font-semibold text-white">{t("motto")}</p>
        </div>

        <nav aria-label={t("organization")}>
          <h2 className={heading}>{t("organization")}</h2>
          <ul className="space-y-0.5 text-sm">
            {mainNav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className={link}>
                  {tn(n.key)}
                </Link>
              </li>
            ))}
            {aboutMenu.slice(1).map((n) => (
              <li key={n.href}>
                <Link href={n.href} className={link}>
                  {tn(n.key)}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/verify" className={link}>
                {tv("title")}
              </Link>
            </li>
          </ul>
        </nav>

        <nav aria-label={t("involve")}>
          <h2 className={heading}>{t("involve")}</h2>
          <ul className="space-y-0.5 text-sm">
            {involvePaths.map((p) => (
              <li key={p.key}>
                <Link href={p.href} className={link}>
                  {ti(`${p.key}.title`)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className={heading}>{t("contact")}</h2>
          <ul className="space-y-3 text-sm">
            <li className="flex gap-2.5">
              <MapPin aria-hidden className="mt-0.5 size-4 shrink-0 text-un-300" />
              <span>{tct("address")}</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone aria-hidden className="size-4 shrink-0 text-un-300" />
              <a href={`tel:${site.contact.phone.replace(/\s/g, "")}`} className={link} dir="ltr">
                {site.contact.phone}
              </a>
            </li>
            {site.contact.emails.map((email, i, all) => (
              <li key={email} className={`flex items-center gap-2.5 ${i < all.length - 1 ? "mb-0" : ""}`}>
                <Mail aria-hidden className="size-4 shrink-0 text-un-300" />
                <a href={`mailto:${email}`} className={`${link} min-w-0 break-words`}>
                  {email}
                </a>
              </li>
            ))}
          </ul>
          <h2 className={`${heading} mt-6`}>{t("follow")}</h2>
          <SocialIcons networks={["facebook", "instagram", "x", "linkedin"]} variant="dark" />
          <QrCode value={env.siteUrl} label={tv("siteQrAlt")} className="mt-5 size-28 rounded-lg bg-white p-1.5" />
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-2 py-5 text-xs text-un-200 md:flex-row md:items-center md:justify-between">
          <p>{t("rights", { year: new Date().getFullYear() })}</p>
          <p>{t("ngo")}</p>
        </div>
      </div>
    </footer>
  );
}
