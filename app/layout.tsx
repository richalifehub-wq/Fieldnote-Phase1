import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Fieldnote — Today's Best Amazon Deals & Discounts",
    template: "%s | Fieldnote",
  },
  description:
    "Curated, deal-only listings from Amazon — lightning deals and top discounts, updated daily.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white text-gray-900 antialiased">
        <header className="bg-deal-primary text-white px-4 py-3">
          {/* Header nav — Phase 2 */}
          <span className="font-bold text-xl">Fieldnote</span>
        </header>

        <main>{children}</main>

        <footer className="mt-16 border-t px-4 py-6 text-sm text-gray-600">
          <p>
            As an Amazon Associate, Fieldnote earns from qualifying purchases. Prices and
            availability are accurate as of the date/time indicated on Amazon and are subject to
            change.
          </p>
        </footer>
      </body>
    </html>
  );
}
