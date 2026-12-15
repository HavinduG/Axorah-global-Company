import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { Footer } from "@/components/layout/Footer";
import { SiteEffects } from "@/components/layout/SiteEffects";
import { getHomePageData } from "@/lib/api";

const GTM_ID = "GTM-PKKB5QV9";

const geistSans =Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ZenonTec | Modern Creative Web Design Agency",
  description: "ZenonTec is a premium, high-converting web design and development agency crafting stunning user experiences and digital products.",
  keywords: ["web design", "creative agency", "UI/UX", "ecommerce", "Next.js", "frontend development", "digital presence"],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://zenontec.com",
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
        {/* Google Tag Manager */}
        <Script id="gtm-init" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
dataLayer.push({'gtm.start': new Date().getTime(), event: 'gtm.js'});`}
        </Script>
        <Script
          id="gtm-script"
          strategy="afterInteractive"
          src={`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`}
        />
      </head>
      <body
        suppressHydrationWarning
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        <SiteEffects />
        {children}
        <Footer acfData={homeData?.acf} />
      </body>
    </html>
  );
}
