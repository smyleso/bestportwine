import type { Metadata } from "next";
import { Cormorant_Garamond, Source_Sans_3 } from "next/font/google";
import { Header } from "@/components/Layout/Header";
import { Footer } from "@/components/Layout/Footer";
import { Analytics } from "@vercel/analytics/react";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://bestportwine.com"),
  title: {
    default: "Best Port Wine — Expert Reviews & Buying Guide 2026",
    template: "%s — bestportwine.com",
  },
  description:
    "Discover the best port wines with expert reviews, detailed tasting notes, food pairings, and buying guides. From vintage to tawny, find your perfect bottle.",
  keywords: [
    "best port wine",
    "port wine reviews",
    "tawny port",
    "vintage port",
    "ruby port",
    "port wine buying guide",
  ],
  authors: [{ name: "bestportwine.com" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://bestportwine.com",
    siteName: "bestportwine.com",
    title: "Best Port Wine — Expert Reviews & Buying Guide 2026",
    description:
      "Discover the best port wines with expert reviews, detailed tasting notes, food pairings, and buying guides.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "bestportwine.com — Expert Port Wine Reviews & Buying Guide",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Best Port Wine — Expert Reviews & Buying Guide 2026",
    description:
      "Discover the best port wines with expert reviews, detailed tasting notes, food pairings, and buying guides.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "bestportwine.com",
    url: "https://bestportwine.com",
    description:
      "Expert port wine reviews, tasting notes, and buying guides.",
    potentialAction: {
      "@type": "SearchAction",
      target: "https://bestportwine.com/search?q={search_term_string}",
      "query-input": "required name=search_term_string",
    },
  };

  return (
    <html lang="en" className={`${cormorant.variable} ${sourceSans.variable}`}>
      <head>
        <link rel="canonical" href="https://bestportwine.com" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(websiteSchema),
          }}
        />
      </head>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
