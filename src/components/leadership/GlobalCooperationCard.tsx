import { getTranslations } from "next-intl/server";
import { globalCooperation } from "@/data/site";
import { ProfileCard } from "./ProfileCard";

/** The person in the Global Cooperation section (Home and Governing body pages). */
export async function GlobalCooperationCard() {
  const t = await getTranslations("about");
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <ProfileCard person={{ ...globalCooperation, credentials: t("cooperationRole") }} role={t("cooperationHonorific")} group={t("cooperationTitle")} />
    </div>
  );
}
