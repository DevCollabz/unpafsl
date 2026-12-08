import createMiddleware from "next-intl/middleware";
import { routing } from "@/i18n/routing";

/** Language routing: English at the root, Sinhala at /si, Tamil at /ta. */
export default createMiddleware(routing);

export const config = {
  // Everything except API routes, Next internals, static media and files with an extension.
  matcher: ["/((?!api|_next|_vercel|media|.*\\..*).*)"],
};
