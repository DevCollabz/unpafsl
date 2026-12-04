"use client";

import { CircleUserRound } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { authClient } from "@/lib/auth/client";

type Tone = "light" | "dark";

const cls = (tone: Tone) =>
  `flex items-center gap-1.5 text-[0.8125rem] font-semibold transition-colors ${tone === "dark" ? "text-un-100 hover:text-white" : "text-un-800 hover:text-un-950"}`;

function Avatar({ image }: { image?: string | null }) {
  if (image) {
    // eslint-disable-next-line @next/next/no-img-element -- small external avatar (Google), not worth optimizing.
    return <img src={image} alt="" referrerPolicy="no-referrer" className="size-5 rounded-full object-cover" />;
  }
  return <CircleUserRound aria-hidden className="size-4" />;
}

function SessionAwareLink({ tone }: { tone: Tone }) {
  const t = useTranslations("header");
  const { data } = authClient.useSession();
  return data?.user ? (
    <Link href="/account" className={cls(tone)}>
      <Avatar image={data.user.image} />
      {t("account")}
    </Link>
  ) : (
    <Link href="/sign-in" className={cls(tone)}>
      <Avatar />
      {t("logIn")}
    </Link>
  );
}

/** "Sign in" / "My account". Only queries the session when sign-in is configured. */
export function AccountLink({ authEnabled, tone = "light" }: { authEnabled: boolean; tone?: Tone }) {
  const t = useTranslations("header");
  if (authEnabled) return <SessionAwareLink tone={tone} />;
  return (
    <Link href="/sign-in" className={cls(tone)}>
      <Avatar />
      {t("logIn")}
    </Link>
  );
}
