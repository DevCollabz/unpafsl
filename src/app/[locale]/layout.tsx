import type { Metadata, Viewport } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getTranslations } from "next-intl/server";
import { Abhaya_Libre, Gemunu_Libre, Inter, Noto_Sans_Tamil } from "next/font/google";
import { notFound } from "next/navigation";
import "../globals.css";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { isLocale, routing } from "@/i18n/routing";
import { env } from "@/lib/env";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
// Sinhala: Abhaya Libre for reading text, Gemunu Libre for headings.
const sinhalaText = Abhaya_Libre({ subsets: ["sinhala"], weight: ["400", "500", "700"], variable: "--font-abhaya", display: "swap" });
const sinhalaDisplay = Gemunu_Libre({ subsets: ["sinhala"], variable: "--font-gemunu", display: "swap" });
const tamil = Noto_Sans_Tamil({ subsets: ["tamil"], weight: ["400", "500", "600", "700"], variable: "--font-noto-tamil", display: "swap" });

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("meta");
  return {
    metadataBase: new URL(env.siteUrl),
    title: { default: `${t("siteName")} | ${t("title")}`, template: `%s | ${t("siteName")}` },
    description: t("description"),
    icons: { icon: "/media/brand/unpaf-emblem.png", apple: "/media/brand/unpaf-emblem.png" },
    twitter: { card: "summary_large_image", title: t("title"), description: t("description") },
  };
}

export const viewport: Viewport = { themeColor: "#009edb" };

export default async function LocaleLayout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = await getTranslations("common");

  return (
    <html lang={locale} className={`${inter.variable} ${sinhalaText.variable} ${sinhalaDisplay.variable} ${tamil.variable}`}>
      <body className="flex min-h-screen flex-col">
        <NextIntlClientProvider>
          <a href="#main" className="sr-only z-50 focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:rounded-md focus:bg-white focus:p-3 focus:shadow">
            {t("skip")}
          </a>
          <Header />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
