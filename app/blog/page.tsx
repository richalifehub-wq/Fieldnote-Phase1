import { Metadata } from "next";
import { SITE } from "@/lib/site";
import { Breadcrumbs } from "@/components/Breadcrumbs";

const posts = [
  { id: "post-1", title: "How to Spot the Best Amazon Deals in 2026", slug: "spot-best-amazon-deals-2026", publishedAt: "2026-07-28T00:00:00+05:30", excerpt: "A practical guide to finding lightning deals, tracking discount curves, and avoiding fake offers on Amazon India.", body: "Amazon Lightning Deals are time-limited offers that can offer genuine savings if timed right. Check the deal timer, compare the struck-through price against MRP, and prefer items fulfilled by Amazon for faster delivery. Fieldnote curates these automatically so you don't have to hunt manually." },
  { id: "post-2", title: "Top 10 Accessories for Your New Smartphone", slug: "top-smartphone-accessories", publishedAt: "2026-07-25T00:00:00+05:30", excerpt: "From fast chargers to noise-canceling earbuds — here are the accessories worth buying during Amazon sales.", body: "A good USB-C cable, a fast charger, a protective case, and noise-canceling earbuds can dramatically improve your mobile experience. When shopping for accessories, look for certified cables and avoid unbranded chargers." },
  { id: "post-3", title: "Amazon Associate Program: Beginner Tips", slug: "amazon-associate-beginner-tips", publishedAt: "2026-07-20T00:00:00+05:30", excerpt: "How to choose products, create links, and stay compliant with Amazon Associates Operating Agreement.", body: "Join the Amazon Associates program, choose a niche you know well, and create useful content around products you genuinely recommend. Always disclose affiliate links and never share misleading claims about discounts." },
];

export const metadata: Metadata = { title: "Blog | Fieldnote", description: "Shopping guides, deal tips, and Amazon affiliate insights." };

export default function BlogPage() {
  return (
    <div className="page-container">
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Blog" }]} />
      <h1 className="text-2xl font-bold mt-4 mb-2">Blog</h1>
      <p className="text-gray-500 mb-8">Shopping guides, deal tips, and Amazon affiliate insights.</p>
      <div className="blog-grid">
        {posts.map((post) => (
          <article key={post.id} className="blog-card">
            <h3><a href={`/blog/${post.slug}`}>{post.title}</a></h3>
            <p className="date">{new Date(post.publishedAt).toLocaleDateString("en-IN", { timeZone: "Asia/Kolkata" })}</p>
            <p className="excerpt">{post.excerpt}</p>
            <a href={`/blog/${post.slug}`} className="text-[#ff9900] font-semibold text-sm mt-2 inline-block hover:underline">Read More →</a>
          </article>
        ))}
      </div>
    </div>
  );
}
