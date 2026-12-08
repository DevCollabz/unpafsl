import { getTranslations } from "next-intl/server";
import type { Appointment } from "@/data/leadership";
import { PersonCard } from "./PersonCard";

/**
 * Everyone in one group (a board, a department, a district...). Shows a single
 * "To be appointed" card while the group is empty, so adding people to the
 * register is all it takes to fill the page.
 */
export async function PeopleGrid({
  people,
  office,
  duty,
  accent,
  compact = true,
  columns = "sm:grid-cols-2 lg:grid-cols-3",
  vacantLabel,
}: {
  people: Appointment[];
  /** Default title on each card (a person's own `title` overrides it). */
  office: string;
  duty?: string;
  accent?: string;
  compact?: boolean;
  columns?: string;
  vacantLabel?: string;
}) {
  const t = await getTranslations("leadership");
  const vacant = vacantLabel ?? t("vacant");
  if (people.length === 0) return <PersonCard compact={compact} office={office} duty={duty} accent={accent} vacantLabel={vacant} />;
  return (
    <ul className={`grid gap-4 ${columns}`}>
      {people.map((p) => (
        <li key={p.id}>
          <PersonCard compact={compact} office={office} person={p} duty={duty} accent={accent} vacantLabel={vacant} />
        </li>
      ))}
    </ul>
  );
}
