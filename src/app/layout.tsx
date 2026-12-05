import type { Metadata } from "next";
import { Cinzel, Plus_Jakarta_Sans, Syne } from "next/font/google";
import Script from "next/script";
import SmoothScroll from "@/components/ui/SmoothScroll";
import "./globals.css";
import "./site.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  preload: true,
  adjustFontFallback: true,
  variable: "--font-jakarta",
});

const syne = Syne({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  display: "swap",
  preload: true,
  adjustFontFallback: true,
  variable: "--font-syne",
});

const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["600", "700"],
  display: "swap",
  preload: false,
  adjustFontFallback: true,
  variable: "--font-cinzel",
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://kairos-sanctuary.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "KAIROS · Lakeside Sanctuary — Nordic Timber Residences",
  description:
    "Eight sustainable lakeside residences in an old-growth pine archipelago. 420 m² dual cantilever pavilions from $1.25M. Geothermal living.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "KAIROS · Lakeside Sanctuary — Nordic Timber Residences",
    description:
      "Eight sustainable lakeside residences in an old-growth pine archipelago. 420 m² dual cantilever pavilions from $1.25M.",
    url: "/",
    siteName: "KAIROS Lakeside Sanctuary",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/assets/og-kairos.jpg",
        width: 1200,
        height: 630,
        alt: "KAIROS Lakeside Sanctuary — Nordic Timber & Glass Waterfront Villa",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "KAIROS · Lakeside Sanctuary — Nordic Timber Residences",
    description:
      "Eight sustainable lakeside residences in an old-growth pine archipelago. 420 m² dual cantilever pavilions from $1.25M.",
    images: ["/assets/og-kairos.jpg"],
  },
  icons: {
    icon: [
      { url: "/assets/favicon.svg?v=4", type: "image/svg+xml" },
      { url: "/assets/favicon-32.png?v=4", sizes: "32x32", type: "image/png" },
      { url: "/assets/favicon-16.png?v=4", sizes: "16x16", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png?v=4",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${jakarta.variable} ${syne.variable} ${cinzel.variable}`}>
      <head>
        <link
          rel="preload"
          as="image"
          href="/assets/hero/poster-1600w.avif"
          type="image/avif"
          imageSrcSet="/assets/hero/poster-640w.avif 640w, /assets/hero/poster-1024w.avif 1024w, /assets/hero/poster-1600w.avif 1600w, /assets/hero/poster-2560w.avif 2560w"
          imageSizes="100vw"
          fetchPriority="high"
        />
      </head>
      <body>
        <SmoothScroll>
          {children}
        </SmoothScroll>
        {/* Interactive Site Scripts (av3d 3D engine is lazy-loaded via IntersectionObserver) */}
        <Script src="/assets/site.6168a7de.js" strategy="lazyOnload" />
      </body>
    </html>
  );
}
