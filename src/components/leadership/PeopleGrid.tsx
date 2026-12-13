import { getTranslations } from "next-intl/server";
import type { Appointment } from "@/data/leadership";
import { PersonCard } from "./PersonCard";

/**
 * Cards for everyone holding one office. Shows a single "To be appointed" card
 * while nobody holds it, so adding people to the register fills the page.
 * With `inline`, the cards are returned without a wrapper so they flow into
 * the parent grid.
 */
export async function PeopleGrid({
  people,
  office,
  duty,
  accent,
  inline = false,
  columns = "sm:grid-cols-2 lg:grid-cols-4",
}: {
  people: Appointment[];
  office: string;
  duty?: string;
  accent?: string;
  inline?: boolean;
  columns?: string;
}) {
  const t = await getTranslations("leadership");
  const vacant = t("vacant");
  const cards =
    people.length === 0
      ? [<PersonCard key="vacant" office={office} duty={duty} accent={accent} vacantLabel={vacant} />]
      : people.map((p) => <PersonCard key={p.id} office={office} person={p} duty={duty} accent={accent} vacantLabel={vacant} />);
  if (inline) return <>{cards}</>;
  return <div className={`grid gap-4 ${columns}`}>{cards}</div>;
}
