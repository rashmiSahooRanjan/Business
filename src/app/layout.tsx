import type { Metadata, Viewport } from "next";
import { DM_Sans, Playfair_Display } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { getBusinessSettings, getCategories } from "@/lib/data";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { JsonLd, buildLocalBusinessSchema } from "@/components/StructuredData";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-playfair",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getBusinessSettings();
  const verification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined;

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: settings.seo.defaultTitle,
      template: `%s | ${settings.businessName}`,
    },
    description: settings.seo.defaultDescription,
    keywords: settings.seo.keywords,
    alternates: {
      canonical: "/",
    },
    openGraph: {
      type: "website",
      locale: "en_IN",
      siteName: settings.businessName,
      title: settings.seo.defaultTitle,
      description: settings.seo.defaultDescription,
      url: siteUrl,
      images: [
        {
          url: settings.seo.ogImage || "/images/hero-interior.jpg",
          width: 1200,
          height: 675,
          alt: `${settings.businessName} — Interior & Home Improvement Solutions`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: settings.seo.defaultTitle,
      description: settings.seo.defaultDescription,
      images: [settings.seo.ogImage || "/images/hero-interior.jpg"],
    },
    icons: {
      icon: "/images/logo-mark.svg",
      shortcut: "/images/logo-mark.svg",
      apple: "/images/logo-mark.svg",
    },
    verification: verification ? { google: verification } : undefined,
    robots: {
      index: true,
      follow: true,
    },
  };
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1E1D1B",
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [settings, categories] = await Promise.all([
    getBusinessSettings(),
    getCategories(false),
  ]);
  const gaId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

  return (
    <html lang="en" className={`${playfair.variable} ${dmSans.variable}`}>
      <body className="font-sans bg-ivory text-charcoal min-h-screen flex flex-col">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:rounded-md focus:bg-charcoal focus:px-4 focus:py-2 focus:text-sm focus:text-ivory"
        >
          Skip to main content
        </a>

        <JsonLd data={buildLocalBusinessSchema(settings, siteUrl)} />

        {gaId && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
              strategy="afterInteractive"
            />
            <Script id="ga-init" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${gaId}');`}
            </Script>
          </>
        )}

        <Navbar
          whatsappNumber={settings.whatsappNumber}
          phonePrimary={settings.phonePrimary}
          phoneSecondary={settings.phoneSecondary}
        />

        <main id="main-content" className="flex-1">
          {children}
        </main>

        <Footer settings={settings} categories={categories} />
        <FloatingWhatsApp whatsappNumber={settings.whatsappNumber} />
      </body>
    </html>
  );
}
