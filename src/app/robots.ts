import type { MetadataRoute } from "next";
import { env } from "@/lib/env";

export default function robots(): MetadataRoute.Robots {
  const privatePaths = ["/admin", "/account", "/sign-in", "/sign-up", "/forgot-password", "/reset-password", "/api"];
  return {
    rules: { userAgent: "*", allow: "/", disallow: [...privatePaths, ...privatePaths.flatMap((p) => [`/si${p}`, `/ta${p}`])] },
    sitemap: `${env.siteUrl}/sitemap.xml`,
  };
}
