import { getTranslations } from "next-intl/server";
import { globalCooperation } from "@/data/site";
import { ProfileCard } from "./ProfileCard";

/** Prof. Dr. G. Jacob Simon in the Global Cooperation section of the home page. `group` is the pop-up heading. */
export async function GlobalCooperationCard({ group }: { group: string }) {
  const t = await getTranslations("about");
  return (
    <ProfileCard fullBio person={{ slug: globalCooperation.slug, name: globalCooperation.name, country: globalCooperation.country, photo: globalCooperation.photo, bio: globalCooperation.bio, credentials: t("cooperationRole") }} role={t("cooperationHonorific")} group={group} />
  );
}
