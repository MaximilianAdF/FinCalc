import type { Metadata } from "next";
import { Libre_Baskerville, Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import Script from "next/script";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const libreBaskerville = Libre_Baskerville({
  weight: ['400', '700'],
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL('https://simplefinancecalc.com'), // Replace with actual domain
  title: {
    default: "Simple Finance Calc - Free Financial Calculators",
    template: "%s | Simple Finance Calc",
  },
  description: "Simple, free, and accurate financial calculators for mortgage, retirement, investment, tax, and more. 2026 Regulatory Standards Updated.",
  keywords: ["financial calculator", "finance tools", "mortgage calculator", "investment calculator", "tax calculator", "retirement planning", "FIRE calculator", "crypto tax"],
  authors: [{ name: "Simple Finance Calc Team" }],
  creator: "Simple Finance Calc",
  icons: {
    icon: "/favicon.png",
    apple: "/favicon.png",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://simplefinancecalc.com",
    siteName: "Simple Finance Calc",
    title: "Simple Finance Calc - Free Financial Calculators",
    description: "Professional-grade financial engines for F.I.R.E. planning, Gig Economy analytics, and B2B forecasting.",
    images: [
      {
        url: "/og-image.jpg", // Needs to be created or assumed
        width: 1200,
        height: 630,
        alt: "Simple Finance Calc Dashboard",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Simple Finance Calc - Free Financial Calculators",
    description: "Professional-grade financial engines for F.I.R.E. planning, Gig Economy analytics, and B2B forecasting.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: "4bSHleymRXzcDoNUz-Be5EMiOY6u-Nte3lPpglwxkc8",
    other: {
      "google-adsense-account": "ca-pub-8849653057967400",
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${libreBaskerville.variable} ${inter.variable}`}>
      <body
        className="font-sans antialiased min-h-screen flex flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-50 selection:bg-emerald-200 selection:text-emerald-900 dark:selection:bg-emerald-900 dark:selection:text-emerald-100"
      >
        <Script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-8849653057967400"
          crossOrigin="anonymous"
          strategy="afterInteractive"
        />
        <Navbar />
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}