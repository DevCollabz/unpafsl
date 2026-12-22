import { CA, CH, CN, HK, IN, JM, LK, MY, PK, SA, SE, SG, TH, TZ, US, ZA } from "country-flag-icons/react/3x2";
import { getLocale } from "next-intl/server";

/** Flags in use. For another country, import its two-letter ISO code here. */
const flags = { CA, CH, CN, HK, IN, JM, LK, MY, PK, SA, SE, SG, TH, TZ, US, ZA };

/** Small country flag. The country is not written out; screen readers get its name. */
export async function CountryFlag({ country }: { country: string }) {
  const Flag = flags[country as keyof typeof flags];
  if (!Flag) return null;
  const name = new Intl.DisplayNames([await getLocale()], { type: "region" }).of(country);
  return (
    <span role="img" aria-label={name} className="block h-6 w-9 shrink-0 overflow-hidden rounded ring-1 ring-slate-200 [&>svg]:h-full [&>svg]:w-full">
      <Flag aria-hidden preserveAspectRatio="xMidYMid slice" />
    </span>
  );
}
