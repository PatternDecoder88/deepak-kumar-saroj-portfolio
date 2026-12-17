import type { Metadata, Viewport } from "next";
import { PROFILE } from "@/data/portfolio";
import "./globals.css";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://deepak-kumar-saroj-portfolio.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  alternates: { canonical: "/" },
  title: `${PROFILE.name} | ${PROFILE.positioning}`,
  description: PROFILE.supportingParagraph,
  keywords: [
    "Deepak Kumar Saroj",
    "Applied AI & Software Systems Engineer",
    "Agentic AI",
    "LLM Tool Calling",
    "RAG Architecture",
    "MCP Model Context Protocol",
    "Android Developer",
    "React Native Expo",
    "Python FastAPI Backend",
    "IoT BLE UART",
    "GPS Tracking Platform",
  ],
  authors: [{ name: PROFILE.name, url: PROFILE.github }],
  creator: PROFILE.name,
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    title: `${PROFILE.name} — ${PROFILE.positioning}`,
    description: PROFILE.supportingMessage,
    siteName: PROFILE.name,
    images: [
      {
        url: PROFILE.portraitPath,
        width: 480,
        height: 600,
        alt: PROFILE.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${PROFILE.name} — ${PROFILE.positioning}`,
    description: PROFILE.supportingMessage,
    images: [PROFILE.portraitPath],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#FAF9F6",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: PROFILE.name,
    jobTitle: PROFILE.positioning,
    description: PROFILE.supportingParagraph,
    email: `mailto:${PROFILE.email}`,
    telephone: PROFILE.phone,
    url: siteUrl,
    sameAs: [PROFILE.linkedin, PROFILE.github],
  };

  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Anton&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans bg-[#FAF9F6] text-slate-900 antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-indigo-700 focus:text-white focus:text-sm"
        >
          Skip to main content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
