import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

/** Old URLs from the first version of the site, kept working for shared links. */
const moved = [
  ["/join-us", "/join"],
  ["/youth-ambassadors", "/programmes"],
  ["/events", "/news?type=event"],
  ["/about/leadership", "/about/governing-body"],
  ["/about/executive-council", "/about/officials"],
] as const;

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    // Officials' photos are hosted on Cloudinary.
    remotePatterns: [{ protocol: "https", hostname: "res.cloudinary.com" }],
  },
  async redirects() {
    return moved.flatMap(([from, to]) => [
      { source: from, destination: to, permanent: true },
      { source: `/:locale(si|ta)${from}`, destination: `/:locale${to}`, permanent: true },
    ]);
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default withNextIntl(nextConfig);
