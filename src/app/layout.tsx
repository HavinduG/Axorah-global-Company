import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Footer } from "@/components/layout/Footer";
import { SiteEffects } from "@/components/layout/SiteEffects";
import { getHomePageData } from "@/lib/api";

const GTM_IDS = ["GTM-WHRMTZM2"];

const GTM_INIT = `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
dataLayer.push({'gtm.start': new Date().getTime(), event: 'gtm.js'});`;

const geistSans =Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.zenontec.com"),
  // "./" resolves to the current route, so every page gets its own canonical.
  alternates: { canonical: "./" },
  title: "ZenonTec | Modern Creative Web Design Agency",
  description: "ZenonTec is a premium, high-converting web design and development agency crafting stunning user experiences and digital products.",
  keywords: ["web design", "creative agency", "UI/UX", "ecommerce", "Next.js", "frontend development", "digital presence"],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "./",
    title: "ZenonTec | Modern Creative Web Design Agency",
    description: "ZenonTec is a premium, high-converting web design and development agency crafting stunning user experiences and digital products.",
    siteName: "ZenonTec",
  },
  verification: {
    other: {
      "facebook-domain-verification": "n3cwrgxw59muo3kt5cqgxsi86ifxjf",
    },
  },
  twitter: {
    card: "summary_large_image",
    title: "ZenonTec | Modern Creative Web Design Agency",
    description: "ZenonTec is a premium, high-converting web design and development agency crafting stunning user experiences and digital products.",
  },
};

export const viewport: Viewport = {
  themeColor: "#000000",
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const homeData = await getHomePageData();

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Cookie consent: must stay a blocking script above GTM so the
            Consent Mode defaults are set first. */}
        <link rel="stylesheet" href="/zenon-consent.css" />
        {/* eslint-disable-next-line @next/next/no-sync-scripts */}
        <script src="/zenon-consent.js" />
        {/* Google Tag Manager. Plain tags rather than next/script, so they are in
            the server HTML where Google's installation check can find them.
            All containers share one dataLayer and one gtm.js start event;
            defer, not async: React hoists async scripts above the consent one. */}
        <script id="gtm-init" dangerouslySetInnerHTML={{ __html: GTM_INIT }} />
        {GTM_IDS.map((id) => (
          <script
            key={id}
            defer
            src={`https://www.googletagmanager.com/gtm.js?id=${id}`}
          />
        ))}
      </head>
      <body
        suppressHydrationWarning
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <noscript>
          {GTM_IDS.map((id) => (
          <iframe
            key={id}
            src={`https://www.googletagmanager.com/ns.html?id=${id}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
          ))}
        </noscript>
        <SiteEffects />
        {children}
        <Footer acfData={homeData?.acf} />
      </body>
    </html>
  );
}
