import type { Metadata } from "next";
import { Inter } from "next/font/google";

import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { cn } from "@/lib/utils";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "masia — Compare flights, hotels, cars & activities worldwide",
    template: "%s | masia",
  },
  description:
    "Compare flights, hotels, car rentals, buses and activities across trusted travel providers worldwide. Find the best price before you book.",
  openGraph: {
    type: "website",
    siteName: "masia",
    title: "masia — Compare flights, hotels, cars & activities worldwide",
    description:
      "Compare flights, hotels, car rentals, buses and activities across trusted travel providers worldwide.",
  },
  twitter: {
    card: "summary_large_image",
    title: "masia — Compare flights, hotels, cars & activities worldwide",
    description: "Compare travel prices across trusted providers worldwide.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "masia",
    url: SITE_URL,
    description: "Travel booking comparison platform for flights, hotels, cars and activities.",
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <body className={cn(inter.variable, "min-h-screen font-sans")}>
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <div className="flex min-h-screen flex-col">
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
