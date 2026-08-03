import { notFound } from "next/navigation";
import { getProductById, readCategories } from "@/lib/data/store";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { productSchema, breadcrumbSchema, websiteSchema } from "@/lib/seo/schema";
import type { Metadata } from "next";
import { SITE } from "@/lib/site";
import { Hero } from "@/components/Hero";

export async function generateStaticParams() {
  const products = require("@/data/products.json") as { id: string }[];
  return products.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: { params: { id: string } }): Promise<Metadata> {
  const product = getProductById(params.id);
  if (!product) return {};
  return {
    title: `${product.title} | Fieldnote`,
    description: product.shortDescription,
    openGraph: {
      title: product.title,
      description: product.shortDescription,
      type: "website",
      url: `${SITE.url}/product/${product.id}`,
      images: product.imageUrls,
    },
    twitter: { card: "summary_large_image", title: product.title, description: product.shortDescription },
    robots: { index: true, follow: true },
  };
}

export default function ProductPage({ params }: { params: { id: string } }) {
  const product = getProductById(params.id);
  if (!product) return notFound();

  const categories = readCategories();
  const category = categories.find((c) => c.slug === product.category);
  const crumbs = [
    { name: "Home", url: SITE.url },
    { name: category?.name || product.category, url: `${SITE.url}/categories/${product.category}` },
    { name: product.title, url: `${SITE.url}/product/${product.id}` },
  ];

  const relatedDeals = getProductById(product.id) ? [] : [];

  return (
    <div className="product-detail">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema(product, SITE.url)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema(crumbs)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema(SITE.url, SITE.name)) }} />

      <Breadcrumbs items={[
        { name: "Home", href: "/" },
        { name: category?.name || product.category, href: `/categories/${product.category}` },
      ]} />

      <div className="grid md:grid-cols-2 gap-10 mt-6">
        <div className="gallery">
          <div className="gallery-main">
            <img src={product.imageUrls[0]} alt={product.title} />
          </div>
          {product.imageUrls.length > 1 && (
            <div className="gallery">
              <div className="gallery-main" style={{ aspectRatio: "16/10", padding: "16px" }}>
                <img src={product.imageUrls[1]} alt={`${product.title} - view 2`} />
              </div>
            </div>
          )}
        </div>

        <div className="info">
          <h1>{product.title}</h1>
          <div className="price-row">
            {product.price && <span className="price">₹{product.price.amount.toLocaleString()}</span>}
            {product.discountPercent > 0 && (
              <>
                <span className="original-price">₹{Math.round((product.price?.amount || 0) / (1 - product.discountPercent / 100)).toLocaleString()}</span>
                <span className="savings">Save {product.discountPercent}%</span>
              </>
            )}
          </div>
          <p className="description">{product.shortDescription}</p>
          {product.description && <p className="description">{product.description}</p>}

          <div style={{ marginTop: "16px", padding: "12px", background: "#fff3cd", borderRadius: "6px", fontSize: "0.78rem" }}>
            ⚠️ <strong>Affiliate Disclosure:</strong> As an Amazon Associate, Fieldnote earns from qualifying purchases. We only link to products we genuinely believe offer value.
          </div>

          <a href={product.affiliateLink} target="_blank" rel="sponsored nofollow noopener" className="btn-buy-lg">
            🛒 Buy on Amazon
          </a>

          <p style={{ fontSize: "0.75rem", color: "#888", marginTop: "8px" }}>
            Deal expires: {new Date(product.expiresAt).toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })}
          </p>
        </div>
      </div>

      <section className="mt-12 mb-10">
        <h2 className="section-title">Frequently Asked Questions</h2>
        <div className="faq" style={{ background: "#fff", borderRadius: "10px", padding: "24px", boxShadow: "0 1px 4px rgba(0,0,0,0.06)" }}>
          <div className="faq-item">
            <button className="faq-question">Is this deal still active? <span>▼</span></button>
            <div className="faq-answer">Yes, this deal is currently active. Check the deal timer above for the exact expiry time.</div>
          </div>
          <div className="faq-item">
            <button className="faq-question">How do I purchase this product? <span>▼</span></button>
            <div className="faq-answer">Click the "Buy on Amazon" button to be redirected to Amazon through our affiliate link. The purchase is completed on Amazon's website.</div>
          </div>
          <div className="faq-item">
            <button className="faq-question">Is the price shown on this page final? <span>▼</span></button>
            <div className="faq-answer">Prices on Amazon may change. We update our listings daily, but please confirm the final price on Amazon before purchasing.</div>
          </div>
          <div className="faq-item">
            <button className="faq-question">Do you charge any fees? <span>▼</span></button>
            <div className="faq-answer">No. Fieldnote is free to use. We earn a small commission from Amazon when you purchase through our links, at no extra cost to you.</div>
          </div>
        </div>
      </section>
    </div>
  );
}
