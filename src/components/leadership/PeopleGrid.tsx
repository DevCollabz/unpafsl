import type { Appointment } from "@/data/leadership";
import { PersonCard } from "./PersonCard";

/**
 * Cards for the seats of one office (filled or vacant). With `inline`, the
 * cards are returned without a wrapper so they flow into the parent grid.
 * An empty list (e.g. no ambassadors yet) shows one "To be appointed" card.
 */
export function PeopleGrid({
  seats,
  office,
  duty,
  accent,
  inline = false,
  columns = "sm:grid-cols-2 lg:grid-cols-4",
}: {
  seats: Appointment[];
  office: string;
  duty?: string;
  accent?: string;
  inline?: boolean;
  columns?: string;
}) {
  const cards = seats.length
    ? seats.map((s) => <PersonCard key={s.id} office={office} seat={s} duty={duty} accent={accent} />)
    : [<PersonCard key="vacant" office={office} duty={duty} accent={accent} />];
  if (inline) return <>{cards}</>;
  return <div className={`grid gap-4 ${columns}`}>{cards}</div>;
}
