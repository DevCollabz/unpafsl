import "server-only";
import { getTranslations } from "next-intl/server";
import QRCode from "qrcode";
import { idToCode, type Appointment } from "@/data/leadership";
import { env } from "@/lib/env";
import type { IdCardData, IdCardLabels } from "./IdCardDialog";

const qrSvg = (url: string) =>
  QRCode.toString(url, { type: "svg", errorCorrectionLevel: "M", margin: 1, color: { dark: "#072538", light: "#ffffff" } });

/** QR code (inline SVG) pointing at a person's public verification page. */
export const qrSvgFor = (id: string) => qrSvg(`${env.siteUrl}/verify/${idToCode(id)}`);

/** QR code (inline SVG) of the website itself, for people without a registration number. */
export const siteQrSvg = () => qrSvg(env.siteUrl);

/** Everything the ID-card pop-up needs for one person. */
export async function idCardProps(person: Appointment, role: string, withPhoto: boolean): Promise<{ data: IdCardData & { qrSvg: string }; labels: IdCardLabels }> {
  const t = await getTranslations("leadership");
  const tv = await getTranslations("verify");
  const tc = await getTranslations("common");
  const reg = person.regNo ?? person.id;
  const code = idToCode(reg);
  return {
    data: {
      id: reg,
      code,
      name: person.name ?? reg,
      office: role,
      credentials: person.credentials,
      bio: withPhoto ? person.bio : undefined,
      photo: withPhoto ? person.photo : undefined,
      withPhoto,
      qrSvg: await qrSvgFor(reg),
      url: `${env.siteUrl}/verify/${code}`,
    },
    labels: {
      open: t("cardFor", { name: person.name ?? reg }),
      register: tv("register"),
      scan: tv("scan"),
      download: tv("downloadQr"),
      profile: t("openProfile"),
      close: tc("close"),
      qrAlt: tv("qrAlt"),
    },
  };
}
