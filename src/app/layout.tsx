import type { Metadata } from "next";
import localFont from "next/font/local";
import Script from "next/script";
import "@fortawesome/fontawesome-free/css/all.min.css";
import { LeadBootstrap } from "@/components/LeadBootstrap";
import { SITE_DESCRIPTION, SITE_TITLE } from "@/lib/siteMeta";
import "./globals.css";

// Same self-hosted variable fonts as the DPS Nacharam landing pages:
// Bricolage Grotesque for headings, Instrument Sans for everything else.
const bricolage = localFont({
  src: "../fonts/bricolage-latin.woff2",
  variable: "--font-bricolage",
  weight: "200 800",
  display: "swap",
});

const instrument = localFont({
  src: "../fonts/instrument-latin.woff2",
  variable: "--font-instrument",
  weight: "400 700",
  display: "swap",
});

// Third-party tags stay off unless their IDs are provided in the environment.
const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID;
const KENYT_BOT_ID = process.env.NEXT_PUBLIC_KENYT_BOT_ID;

// Site-wide tags, as in the DPS Nacharam landing pages' layout. The landing page adds its canonical URL and
// Open Graph tags in src/app/page.tsx; the thank-you page sets its own title and has no canonical.
export const metadata: Metadata = {
  // Absolute base for the canonical and Open Graph URLs; set NEXT_PUBLIC_SITE_URL to the live address.
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  // Kept from before: not indexed. The landing pages use { index: true, follow: true } once a page is live.
  robots: { index: false, follow: false },
  // Icons: src/app/favicon.ico and src/app/apple-icon.png (the DPS emblem, copied from dpsnacharam-lps).
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${bricolage.variable} ${instrument.variable} antialiased`}>
      <body>
        {/* Remembers campaign parameters (utm_*, gclid, fbclid); the enquiry form sends them with every lead. */}
        <LeadBootstrap />
        {children}
        {GTM_ID && (
          <Script id="gtm" strategy="afterInteractive">
            {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`}
          </Script>
        )}
        {KENYT_BOT_ID && (
          <Script
            src="https://www.kenyt.ai/botapp/ChatbotUI/dist/js/bot-loader.js"
            data-bot={KENYT_BOT_ID}
            strategy="lazyOnload"
          />
        )}
      </body>
    </html>
  );
}
