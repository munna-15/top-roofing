import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { Inter, Archivo } from "next/font/google";
import "./globals.css";
import { site } from "@/config";
import Providers from "@/components/ui/Providers";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileBar from "@/components/MobileBar";

const body = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});
const head = Archivo({
  subsets: ["latin"],
  weight: ["700", "800", "900"],
  variable: "--font-archivo",
  display: "swap",
});

export const metadata: Metadata = {
  title: site.seo.title,
  description: site.seo.description,
  openGraph: {
    title: site.businessName,
    description: site.tagline,
    type: "website",
    images: [{ url: site.seo.ogImage, width: 1200, height: 630 }],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "RoofingContractor",
  name: site.businessName,
  telephone: site.phoneNumber,
  email: site.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address,
    addressLocality: site.city,
    addressRegion: site.state,
  },
  areaServed: site.serviceAreas,
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: site.rating,
    reviewCount: site.reviewCount,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const t = site.theme;
  return (
    <html
      lang="en"
      className={`${body.variable} ${head.variable}`}
      style={
        {
          "--primary": t.primary,
          "--accent": t.accent,
          "--bg": t.background,
          "--soft": t.soft,
          "--dark": t.dark,
        } as CSSProperties
      }
    >
      <body className="pb-16 lg:pb-0">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Providers>
          <Header />
          <main>{children}</main>
          <Footer />
          <MobileBar />
        </Providers>
      </body>
    </html>
  );
}
