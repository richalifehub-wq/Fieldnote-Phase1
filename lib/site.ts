export const SITE = {
  name: "Fieldnote",
  tagline: "Today's Best Amazon Deals & Discounts",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://fieldnote.vercel.app",
  description:
    "Curated, deal-only listings from Amazon — lightning deals and top discounts, updated daily.",
  defaultMeta: {
    metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://fieldnote.vercel.app"),
    title: {
      default: "Fieldnote — Today's Best Amazon Deals & Discounts",
      template: "%s | Fieldnote",
    },
    description:
      "Curated, deal-only listings from Amazon — lightning deals and top discounts, updated daily.",
  },
}
