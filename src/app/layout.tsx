import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import { LanguageProvider } from "@/lib/i18n/LanguageContext";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const viewport: Viewport = {
  themeColor: "#fafafa",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://aegneru-portof-dun.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Aegner Billik — Fullstack & Backend Software Engineer",
    template: "%s | Aegner Billik",
  },
  description:
    "Software engineer in Bandung specializing in financial & transactional systems: double-entry accounting (SAK-ETAP), offline-first POS, and ERP architectures built with Laravel, Next.js, React, and PostgreSQL.",
  keywords: [
    "Aegner Billik",
    "Fullstack Software Engineer",
    "Backend Developer",
    "Next.js",
    "Laravel",
    "PostgreSQL",
    "IndexedDB POS",
    "Double-Entry General Ledger",
    "FastAPI",
    "Bandung",
  ],
  authors: [{ name: "Aegner Billik, S.Kom.", url: "https://github.com/BroAegg" }],
  creator: "Aegner Billik",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Aegner Billik — Fullstack & Backend Software Engineer",
    description:
      "Building reliable financial & transactional software: double-entry GL, offline-first POS, and ERP systems.",
    url: SITE_URL,
    siteName: "Aegner Billik",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Aegner Billik — Fullstack & Backend Software Engineer",
    description:
      "Building reliable financial & transactional software: double-entry GL, offline-first POS, and ERP systems.",
    creator: "@BroAegg",
  },
  icons: {
    icon: "/favicon.ico",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLdData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: "Aegner Billik",
      alternateName: ["Aegner Billik, S.Kom.", "BroAegg"],
      jobTitle: "Fullstack & Backend Software Engineer",
      description:
        "Fullstack and Backend Software Engineer specializing in Laravel, Next.js, PostgreSQL ACID double-entry ledgers, and offline-first POS systems.",
      url: SITE_URL,
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "Universitas Muhammadiyah Bandung",
      },
      sameAs: [
        "https://github.com/BroAegg",
        "https://www.linkedin.com/in/aegnerbillik/",
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="id"
      className={`${plusJakarta.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdData) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-[#fafafa] text-slate-900">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 z-[999] rounded-lg bg-[#0f172a] px-4 py-2 text-xs font-semibold text-white shadow-lg"
        >
          Skip to main content
        </a>
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
