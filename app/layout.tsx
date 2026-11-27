import type { Metadata } from "next";
import {
  Geist,
  Geist_Mono,
  Cormorant_Garamond,
  Cinzel,
  Inter,
  Playfair_Display,
  Lora,
  Montserrat,
  Lato,
} from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const cormorantGaramond = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const lato = Lato({
  variable: "--font-lato",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const siteUrl = process.env.NEXT_PUBLIC_APP_URL || "https://certdrop.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "CertDrop | Effortless Certificate Distribution & Instant Verification",
    template: "%s | CertDrop",
  },
  description:
    "The modern certificate generation and distribution portal for community organizers, student clubs, and tech ambassadors. Issue hundreds of cryptographically verifiable certificates with a single link.",
  keywords: [
    "certificate generator",
    "event certificate distribution",
    "verify certificate online",
    "hackathon certificate generator",
    "GDG student ambassador certificates",
    "QR code certificate verification",
    "bulk certificate creator",
    "CertDrop",
  ],
  authors: [{ name: "CertDrop Team", url: siteUrl }],
  creator: "CertDrop",
  publisher: "CertDrop",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "CertDrop",
    title: "CertDrop | Effortless Certificate Distribution & Instant Verification",
    description:
      "Ditch Canva mail-merges and broken Google Drive links. Upload 1 certificate template, import your attendee sheet, and distribute verified certificates with 1 link.",
    images: [
      {
        url: "/logo-dark.png",
        width: 1200,
        height: 630,
        alt: "CertDrop - Event Certificate Generator and Public Verification Portal",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "CertDrop | Effortless Certificate Distribution & Instant Verification",
    description:
      "Ditch Canva mail-merges and broken Google Drive links. Upload 1 template and distribute verified certificates instantly.",
    images: ["/logo-dark.png"],
    creator: "@certdrop",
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
  category: "technology",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        "@id": `${siteUrl}/#webapp`,
        "name": "CertDrop",
        "url": siteUrl,
        "applicationCategory": "BusinessApplication",
        "operatingSystem": "All",
        "description":
          "Certificate distribution and instant QR verification platform for community organizers, student ambassadors, and event managers.",
        "offers": {
          "@type": "Offer",
          "price": "0",
          "priceCurrency": "USD",
        },
        "featureList": [
          "On-the-fly vector PDF rendering without cloud storage waste",
          "Single-link self-serve participant certificate claim portal",
          "Cryptographically unique serial code and scannable QR verification",
          "Visual coordinate template editor with professional typography support",
          "CSV bulk participant import with event-scoped email deduplication",
        ],
      },
      {
        "@type": "Organization",
        "@id": `${siteUrl}/#organization`,
        "name": "CertDrop",
        "url": siteUrl,
        "logo": `${siteUrl}/logo-dark.png`,
        "sameAs": [],
      },
    ],
  };

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${cormorantGaramond.variable} ${cinzel.variable} ${inter.variable} ${playfair.variable} ${lora.variable} ${montserrat.variable} ${lato.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
