import type { Metadata } from "next";
import "./globals.css";
import { SITE } from "@/lib/site";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Analytics } from "@/components/Analytics";

export const metadata: Metadata = {
  ...SITE.defaultMeta,
  openGraph: {
    title: "Fieldnote — Today's Best Amazon Deals & Discounts",
    description: SITE.description,
    type: "website",
    url: SITE.url,
    siteName: "Fieldnote",
    images: [
      {
        url: `${SITE.url}/og-image.png`,
        width: 1200,
        height: 630,
        alt: "Fieldnote — Amazon Deals",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Fieldnote — Today's Best Amazon Deals & Discounts",
    description: SITE.description,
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
    canonical: SITE.url,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white text-gray-900 antialiased flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
