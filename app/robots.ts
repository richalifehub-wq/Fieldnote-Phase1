import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/", "/categories", "/product", "/blog", "/search"],
        disallow: ["/admin", "/api"],
      },
    ],
    sitemap: `${process.env.NEXT_PUBLIC_SITE_URL || "https://fieldnote.vercel.app"}/sitemap.xml`,
  };
}
