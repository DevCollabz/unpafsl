import { QrCode as QrIcon } from "lucide-react";
import { getTranslations } from "next-intl/server";
import Image from "next/image";
import { getRegister } from "@/lib/officials";
import { isCloudinary, portraitUrl } from "@/lib/photo";
import { CountryFlag } from "./CountryFlag";
import { IdCardDialog, type IdCardData, type IdCardLabels } from "./IdCardDialog";
import { idCardProps, siteQrSvg } from "./id-card";

/** A person shown with a profile card. `regNo` is their registration number, once they have one. */
export interface Profile {
  name: string;
  photo: string;
  credentials?: string;
  bio?: string;
  regNo?: string;
  /** Two-letter ISO code, for the flag. */
  country?: string;
  /** Page with the person's full profile, opened from the pop-up. */
  profileHref?: string;
}

/**
 * Card for a person who may not have a registration number yet (International
 * Ambassadors, Global Cooperation): same look as PersonCard, and the whole card
 * opens the same pop-up. A person in the register (`regNo`) gets their real ID and
 * QR code; for the others those places stay empty until they have one.
 * With `siteQr`, people without an ID get the QR code of the website instead of an empty place.
 * With `showFlag`, the card shows the flag of the person's country.
 * With `fullBio`, the text about the person is not cut after two lines.
 * `role` is the line above the name, `group` the heading of the pop-up.
 */
export async function ProfileCard({ person, role, group, siteQr = false, showFlag = false, fullBio = false }: { person: Profile; role: string; group: string; siteQr?: boolean; showFlag?: boolean; fullBio?: boolean }) {
  const t = await getTranslations("leadership");
  const tv = await getTranslations("verify");
  const tc = await getTranslations("common");
  const official = person.regNo ? (await getRegister()).find(person.regNo) : undefined;
  const bio = person.bio ?? official?.bio;

  const card: { data: IdCardData; labels: IdCardLabels } = official
    ? await idCardProps({ ...official, name: person.name, credentials: person.credentials, bio, photo: person.photo }, role, true)
    : {
        data: { name: person.name, office: role, credentials: person.credentials, bio, photo: person.photo, withPhoto: true, profileHref: person.profileHref, qrSvg: siteQr ? await siteQrSvg() : undefined, downloadHref: siteQr ? "/api/qr/site" : undefined },
        labels: {
          open: t("cardFor", { name: person.name }),
          register: `UNPAF · ${group}`,
          scan: tv("scan"),
          download: tv("downloadQr"),
          profile: t("openProfile"),
          close: tc("close"),
          qrAlt: tv(siteQr ? "siteQrAlt" : "qrAlt"),
          pending: tv("termPending"),
        },
      };

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-slate-200/80">
      <div className="flex gap-4">
        <span className="relative size-20 shrink-0 overflow-hidden rounded-xl bg-un-50 ring-1 ring-slate-200 sm:size-24">
          <Image src={portraitUrl(person.photo, 240, "square")} alt="" fill unoptimized={isCloudinary(person.photo)} sizes="96px" className="object-cover" />
        </span>
        <div className="min-w-0 self-center">
          <p className="text-xs font-semibold leading-snug text-un-700">{role}</p>
          <h3 className="mt-1 text-base leading-snug text-un-950 group-hover:text-un-700">{person.name}</h3>
          {person.credentials && <p className="mt-0.5 text-xs leading-snug text-slate-500">{person.credentials}</p>}
        </div>
      </div>
      {bio && <p className={`mt-3 text-sm text-slate-600 ${fullBio ? "" : "line-clamp-2"}`}>{bio}</p>}
      <div className="mt-auto flex flex-col items-start gap-2 pt-3">
        {card.data.id ? (
          <span className="break-all font-mono text-xs text-slate-500">{card.data.id}</span>
        ) : (
          <span className="text-xs text-slate-500">ID: {tv("termPending")}</span>
        )}
        <div className="flex w-full items-center justify-between gap-3">
          <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-un-50 px-3 py-1.5 text-xs font-semibold text-un-800 group-hover:bg-un-100">
            <QrIcon aria-hidden className="size-3.5" />
            {t("viewId")}
          </span>
          {showFlag && person.country && <CountryFlag country={person.country} />}
        </div>
      </div>
      <IdCardDialog data={card.data} labels={card.labels} />
    </article>
  );
}
