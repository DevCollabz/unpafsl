import { Check } from "lucide-react";
import { founder } from "@/data/founder";

/** "About the Founder" on the Founding President's full profile. */
export function AboutFounder() {
  return (
    <section lang="en" className="border-t border-slate-100 px-6 py-8 md:px-9 md:py-10">
      <h2 className="text-2xl md:text-3xl">{founder.title}</h2>
      <p className="mt-4 text-lg font-semibold text-un-950">{founder.name}</p>
      <p className="mt-1 font-semibold text-un-700">{founder.role}</p>
      <p className="text-slate-500">{founder.organisation}</p>
      <div className="mt-5 space-y-4 leading-relaxed text-slate-700">
        {founder.about.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>

      <h3 className="mt-8 text-xl">{founder.philosophyTitle}</h3>
      <blockquote className="mt-3 border-l-4 border-un-500 bg-un-50 px-5 py-4 text-lg font-medium leading-relaxed text-un-950">{founder.philosophy}</blockquote>

      <div className="mt-8 grid gap-8 md:grid-cols-2">
        <div>
          <h3 className="text-xl">{founder.visionTitle}</h3>
          <p className="mt-3 leading-relaxed text-slate-700">{founder.vision}</p>
        </div>
        <div>
          <h3 className="text-xl">{founder.commitmentTitle}</h3>
          <ul className="mt-3 space-y-2 text-slate-700">
            {founder.commitment.map((c) => (
              <li key={c} className="flex gap-2.5">
                <Check aria-hidden className="mt-1 size-4 shrink-0 text-un-600" />
                {c}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <h3 className="mt-10 text-xl md:text-2xl">{founder.qualificationsTitle}</h3>
      <ul className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {founder.qualifications.map((q) => (
          <li key={q.title} className="flex flex-col rounded-xl border border-slate-200 p-5">
            <p className="font-semibold leading-snug text-un-950">{q.title}</p>
            <p className="mt-1 text-sm text-slate-600">{q.institution}</p>
            <p className="mt-auto pt-2 text-sm font-semibold text-un-700">{q.date}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
