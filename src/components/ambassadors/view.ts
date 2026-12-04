import { getTranslations } from "next-intl/server";
import type { Ambassador, AmbassadorTier } from "@/types";
import type { AmbassadorView } from "./AmbassadorCard";

/** Translates ambassadors for display. `primaryTier` decides the label shown on the card. */
export async function toViews(list: Ambassador[], primaryTier?: AmbassadorTier): Promise<AmbassadorView[]> {
  const t = await getTranslations("ambassadors");
  return list.map((a) => {
    const tier = primaryTier && a.tiers.includes(primaryTier) ? primaryTier : a.tiers.includes("sriLanka") ? "sriLanka" : a.tiers[0];
    return {
      slug: a.slug,
      name: a.name,
      credentials: a.credentials,
      photo: a.photo,
      role: t(`roles.${a.roles[0]}`),
      country: a.flag ? t(`countries.${a.flag.country}`) : undefined,
      flag: a.flag?.src,
      tiers: a.tiers,
      tierLabel: t(`tiers.${tier}`),
    };
  });
}
