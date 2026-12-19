import type { MetadataRoute } from "next";

/** Lets phones add the site to the home screen with the UNPAFLK icon. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "UNPAF Sri Lanka",
    short_name: "UNPAF Sri Lanka",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#009edb",
    icons: [
      { src: "/icons/android-chrome-192x192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/android-chrome-512x512.png", sizes: "512x512", type: "image/png" },
      { src: "/icons/maskable-512x512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
