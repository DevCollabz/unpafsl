import { getSessionCookie } from "better-auth/cookies";
import createMiddleware from "next-intl/middleware";
import { NextResponse, type NextRequest } from "next/server";
import { localizedPath, routing, type Locale } from "@/i18n/routing";

const intl = createMiddleware(routing);

/** Paths (without locale prefix) that need a signed-in user. */
const PROTECTED = [/^\/admin(\/|$)/, /^\/account(\/|$)/];

function splitLocale(pathname: string): { locale: Locale; rest: string } {
  const [, first, ...tail] = pathname.split("/");
  if ((routing.locales as readonly string[]).includes(first) && first !== routing.defaultLocale) {
    return { locale: first as Locale, rest: `/${tail.join("/")}`.replace(/\/$/, "") || "/" };
  }
  return { locale: routing.defaultLocale, rest: pathname };
}

/**
 * 1. Locale routing (next-intl): /si/... and /ta/..., English at the root.
 * 2. Optimistic auth redirect: no session cookie on a protected page -> sign-in.
 *    This is only a UX shortcut; every protected page and API route validates
 *    the session and the role on the server.
 */
export default function proxy(req: NextRequest) {
  const { locale, rest } = splitLocale(req.nextUrl.pathname);
  if (PROTECTED.some((re) => re.test(rest)) && !getSessionCookie(req)) {
    const url = req.nextUrl.clone();
    url.pathname = localizedPath(locale, "/sign-in");
    url.search = `?next=${encodeURIComponent(rest)}`;
    return NextResponse.redirect(url);
  }
  return intl(req);
}

export const config = {
  // Everything except API routes, Next internals, static media and files with an extension.
  matcher: ["/((?!api|_next|_vercel|media|.*\\..*).*)"],
};
