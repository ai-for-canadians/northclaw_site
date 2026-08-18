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
    default: "NorthClaw — The Clear Box. Canadian AI data governance for mission-driven orgs.",
    template: "%s | NorthClaw",
  },
  description:
    "NorthClaw catches sensitive and partner data before it reaches an AI model, flags cross-border transfers under Quebec Law 25, and produces a signed receipt for every interaction. Built for Canadian nonprofits and mission-driven organizations.",
  openGraph: {
    title: "NorthClaw — The Clear Box",
    description:
      "Visibility, control, and audit evidence for every AI interaction. Canadian sovereignty-first. Grounded in Quebec Law 25, PIPEDA, and the OPC's nine generative AI principles.",
    url: "https://northclaw.org",
    siteName: "NorthClaw",
    type: "website",
    locale: "en_CA",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "NorthClaw — The Clear Box. Canadian AI data governance.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "NorthClaw — The Clear Box",
    description:
      "Catch sensitive data before it reaches an AI model. Flag cross-border transfers. Produce a signed receipt for every interaction.",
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
  applicationCategory: "SecurityApplication",
  description:
    "NorthClaw is the clear box: a Canadian sovereignty-first AI data governance layer that catches sensitive and partner data before it reaches an AI model, flags cross-border transfers under Quebec Law 25, and produces a signed receipt for every interaction.",
  url: "https://northclaw.org",
  author: {
    "@type": "Organization",
    name: "AI for Canadians",
    url: "https://aiforcanadians.org",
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
