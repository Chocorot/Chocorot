import type { ReactElement, ReactNode } from "react";
import { hasLocale } from "next-intl";
import type { AbstractIntlMessages } from "next-intl";
import { preload } from "react-dom";
import monocraftCoreUrl from "@chocorot/lcdesign/fonts/Monocraft-core.woff2";
import { IntlProvider } from "@/components/Providers";
import { Navbar } from "@/components/molecules/Navbar";
import { Footer } from "@/components/molecules/Footer";
import { getMessages, setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/SEO/JsonLd";
import { GoogleAnalytics } from "@next/third-parties/google";
import { SiteDisplay } from "@/components/lcd/SiteDisplay";
import { DisplayBootScript } from "@/components/lcd/DisplayBootScript";
import { SITE_THEME, defaultDisplaySettings } from "@/lib/display-settings";

export function generateStaticParams(): { locale: string }[] {
  return routing.locales.map((locale) => ({ locale }));
}

export const dynamicParams = false;

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}): Promise<ReactElement> {
  const { locale }: { locale: string } = await params;

  // Ensure that the incoming `locale` is valid
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const { Navigation, Errors }: AbstractIntlMessages = await getMessages({ locale });
  const messages: AbstractIntlMessages = { Navigation, Errors };

  // Body font (~16 KB subset): fetched with the HTML instead of after the CSS.
  preload(monocraftCoreUrl, { as: "font", type: "font/woff2", crossOrigin: "anonymous" });

  return (
    <html
      lang={locale}
      data-lcd-theme={SITE_THEME}
      data-lcd-mode={defaultDisplaySettings.mode}
      suppressHydrationWarning
    >
      <body suppressHydrationWarning>
        <IntlProvider locale={locale} messages={messages} timeZone="Asia/Kuala_Lumpur">
          <JsonLd
            data={{
              "@context": "https://schema.org",
              "@type": "Person",
              "name": "Chocorot",
              "url": "https://www.chocorot.net",
              "jobTitle": "Creative Developer",
              "sameAs": [
                "https://github.com/Chocorot",
                "https://youtube.com/@Chocorot"
              ],
              "description": "Personal portfolio and home for experimental apps and creative coding projects by Chocorot."
            }}
          />
          <SiteDisplay bootScript={<DisplayBootScript />}>
            <Navbar />
            <main className="site-frame flex min-w-0 grow flex-col py-8 md:py-12">
              {children}
            </main>
            <Footer />
          </SiteDisplay>
        </IntlProvider>
        {process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID && (
          <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID} debugMode={false} />
        )}
      </body>
    </html>
  );
}
