import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import { Analytics } from "@vercel/analytics/next";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin", "latin-ext"],
  display: "swap",
  axes: ["wdth", "opsz"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://trabzondataksi.com"),
  title: {
    default: "Trabzon Taksi — Şehri bilen bir şoförle, her an yanında.",
    template: "%s · Trabzon Taksi",
  },
  description:
    "Trabzon'da 7/24 havalimanı transferi, şehir içi ulaşım ve özel turlar. Deneyimli, güler yüzlü bir şoförle güvenli yolculuk.",
  applicationName: "Trabzon Taksi",
  authors: [{ name: "Trabzon Taksi" }],
  creator: "Trabzon Taksi",
  publisher: "Trabzon Taksi",
  keywords: [
    "Trabzon taksi",
    "Trabzon havalimanı taksi",
    "Trabzon havalimanı transfer",
    "Trabzon transfer",
    "Trabzon özel tur",
    "Sumela Manastırı turu",
    "Uzungöl turu",
    "Ayder turu",
    "7/24 taksi Trabzon",
    "Ortahisar taksi",
    "Akçaabat taksi",
    "trabzondataksi",
  ],
  alternates: {
    canonical: "/",
  },
  formatDetection: {
    telephone: false,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
  },
  openGraph: {
    type: "website",
    locale: "tr_TR",
    url: "https://trabzondataksi.com",
    siteName: "Trabzon Taksi",
    title: "Trabzon Taksi — Şehri bilen bir şoförle, her an yanında.",
    description:
      "Trabzon'da 7/24 havalimanı transferi, şehir içi ulaşım ve özel turlar.",
    images: [
      {
        url: "/og",
        width: 1200,
        height: 630,
        alt: "Trabzon Taksi — Şehri bilen bir şoförle, her an yanında.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Trabzon Taksi — Şehri bilen bir şoförle, her an yanında.",
    description:
      "Trabzon'da 7/24 havalimanı transferi, şehir içi ulaşım ve özel turlar.",
    images: ["/og"],
  },
  // Search Console / Bing / Yandex doğrulama tokenları buraya eklenir.
  // verification: { google: "...", yandex: "...", other: { "msvalidate.01": "..." } },
};

export const viewport: Viewport = {
  themeColor: "#F5D021",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="tr"
      className={`${geistSans.variable} ${geistMono.variable} ${bricolage.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
