import { getTranslations } from "next-intl/server";
import { globalCooperation } from "@/data/site";
import { ProfileCard } from "./ProfileCard";

/** The person in the Global Cooperation section (Home and Governing body pages). `group` is the pop-up heading, when the section has its own title. */
export async function GlobalCooperationCard({ group }: { group?: string }) {
  const t = await getTranslations("about");
  return (
    <ProfileCard siteQr showFlag fullBio person={{ name: globalCooperation.name, country: globalCooperation.country, photo: globalCooperation.photo, bio: globalCooperation.bio, profileHref: `/ambassadors/${globalCooperation.slug}`, credentials: t("cooperationRole") }} role={t("cooperationHonorific")} group={group ?? t("cooperationTitle")} />
  );
}
