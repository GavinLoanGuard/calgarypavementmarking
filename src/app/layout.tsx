import type { Metadata } from "next";
import { siteConfig } from "@/lib/config";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import MobileCTABar from "@/components/layout/MobileCTABar";
import GoogleTagManager, { GTMNoScript } from "@/components/layout/GoogleTagManager";
import { LocalBusinessSchema } from "@/components/layout/Schema";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `Parking Lot Line Painting Calgary | ${siteConfig.businessName}`,
    template: `%s | ${siteConfig.businessName}`,
  },
  description:
    "Professional parking lot striping and pavement marking in Calgary, Airdrie, Okotoks, Cochrane. Fast quotes, night/weekend work, fully insured. Call for a free estimate!",
  keywords: [
    "parking lot line painting Calgary",
    "parking lot striping Calgary",
    "pavement marking Calgary",
    "parking lot restriping",
    "fire lane painting",
    "warehouse floor marking",
    "Calgary line painting contractor",
  ],
  authors: [{ name: siteConfig.businessName }],
  creator: siteConfig.businessName,
  publisher: siteConfig.businessName,
  formatDetection: {
    telephone: true,
    email: true,
    address: true,
  },
  openGraph: {
    type: "website",
    locale: "en_CA",
    url: siteConfig.url,
    siteName: siteConfig.businessName,
    title: `Parking Lot Line Painting Calgary | ${siteConfig.businessName}`,
    description:
      "Professional parking lot striping and pavement marking in Calgary. Fast quotes, night/weekend work, fully insured.",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: `${siteConfig.businessName} - Parking Lot Line Painting`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Parking Lot Line Painting Calgary | ${siteConfig.businessName}`,
    description:
      "Professional parking lot striping and pavement marking in Calgary. Fast quotes, night/weekend work, fully insured.",
    images: ["/images/og-image.jpg"],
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
  alternates: {
    canonical: siteConfig.url,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-CA">
      <head>
        <GoogleTagManager />
        <LocalBusinessSchema />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
      </head>
      <body className="min-h-screen flex flex-col">
        <GTMNoScript />
        <Header />
        <main className="flex-1 pt-16 lg:pt-20 pb-20 lg:pb-0">{children}</main>
        <Footer />
        <MobileCTABar />
      </body>
    </html>
  );
}
