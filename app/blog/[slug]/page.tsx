import { Breadcrumbs } from "@/components/Breadcrumbs";

const posts: Record<string, { title: string; excerpt: string; body: string; publishedAt: string }> = {
  "spot-best-amazon-deals-2026": {
    title: "How to Spot the Best Amazon Deals in 2026",
    excerpt: "A practical guide to finding lightning deals, tracking discount curves, and avoiding fake offers on Amazon India.",
    publishedAt: "2026-07-28T00:00:00+05:30",
    body: "Amazon Lightning Deals are time-limited offers that can offer genuine savings if timed right. Check the deal timer, compare the struck-through price against MRP, and prefer items fulfilled by Amazon for faster delivery. Fieldnote curates these automatically so you don't have to hunt manually.",
  },
  "top-smartphone-accessories": {
    title: "Top 10 Accessories for Your New Smartphone",
    excerpt: "From fast chargers to noise-canceling earbuds — here are the accessories worth buying during Amazon sales.",
    publishedAt: "2026-07-25T00:00:00+05:30",
    body: "A good USB-C cable, a fast charger, a protective case, and noise-canceling earbuds can dramatically improve your mobile experience. When shopping for accessories, look for certified cables and avoid unbranded chargers.",
  },
  "amazon-associate-beginner-tips": {
    title: "Amazon Associate Program: Beginner Tips",
    excerpt: "How to choose products, create links, and stay compliant with Amazon Associates Operating Agreement.",
    publishedAt: "2026-07-20T00:00:00+05:30",
    body: "Join the Amazon Associates program, choose a niche you know well, and create useful content around products you genuinely recommend. Always disclose affiliate links and never share misleading claims about discounts.",
  },
};

export async function generateStaticParams() {
  return Object.keys(posts).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const post = posts[params.slug];
  if (!post) return {};
  return {
    title: `${post.title} | Fieldnote`,
    description: post.excerpt,
  };
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = posts[params.slug];
  if (!post) return <div className="max-w-3xl mx-auto px-4 py-6">Post not found.</div>;
  return (
    <div className="max-w-3xl mx-auto px-4 py-6">
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Blog", href: "/blog" }, { name: post.title }]} />
      <article className="mt-4">
        <h1 className="text-3xl font-bold mb-2">{post.title}</h1>
        <p className="text-sm text-gray-500 mb-6">{new Date(post.publishedAt).toLocaleDateString("en-IN", { timeZone: "Asia/Kolkata" })}</p>
        <div className="prose prose-gray max-w-none">
          <p className="text-gray-800 leading-relaxed whitespace-pre-line">{post.body}</p>
        </div>
      </article>
    </div>
  );
}
