import type { Metadata } from "next";
import { DM_Sans, JetBrains_Mono } from "next/font/google";
import { AnnouncementBar } from "@/components/AnnouncementBar";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://northclaw.org"),
  title: {
    default: "NorthClaw — Compliance-First AI Agent Framework for Canadian Enterprise",
    template: "%s | NorthClaw",
  },
  description:
    "CASL consent management. PIPEDA audit trails. Default-deny networking. Forked from NanoClaw. Built for Canadian enterprise. Open source.",
  openGraph: {
    title: "NorthClaw — Compliance-First AI Agent Framework",
    description:
      "Build, deploy, and govern AI agents with built-in Canadian regulatory compliance. PIPEDA, CASL, and Law 25 guardrails from day one.",
    url: "https://northclaw.org",
    siteName: "NorthClaw",
    type: "website",
    locale: "en_CA",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "NorthClaw — Compliance-First AI Agents for Canadian Enterprise",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "NorthClaw — Compliance-First AI Agent Framework",
    description:
      "Build, deploy, and govern AI agents with built-in Canadian regulatory compliance.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "NorthClaw",
  applicationCategory: "DeveloperApplication",
  operatingSystem: "Linux, macOS",
  description:
    "Compliance-first AI agent framework for Canadian enterprise. CASL consent management, PIPEDA audit trails, default-deny networking.",
  url: "https://northclaw.org",
  license: "https://opensource.org/licenses/MIT",
  author: {
    "@type": "Organization",
    name: "AI for Canadians",
    url: "https://aiforcanadians.org",
  },
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "CAD",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${jetbrainsMono.variable} scroll-smooth`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {/* Plausible Analytics — uncomment when ready:
        <script defer data-domain="northclaw.org" src="https://plausible.io/js/script.js" />
        */}
      </head>
      <body className="font-sans antialiased">
        <AnnouncementBar />
        {children}
      </body>
    </html>
  );
}
