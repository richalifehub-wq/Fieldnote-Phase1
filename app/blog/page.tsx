import { readCategories } from "@/lib/data/store";

const posts = [
  {
    id: "post-1",
    title: "How to Spot the Best Amazon Deals in 2026",
    slug: "spot-best-amazon-deals-2026",
    publishedAt: "2026-07-28T00:00:00+05:30",
    excerpt: "A practical guide to finding lightning deals, tracking discount curves, and avoiding fake offers on Amazon India.",
  },
  {
    id: "post-2",
    title: "Top 10 Accessories for Your New Smartphone",
    slug: "top-smartphone-accessories",
    publishedAt: "2026-07-25T00:00:00+05:30",
    excerpt: "From fast chargers to noise-canceling earbuds — here are the accessories worth buying during Amazon sales.",
  },
  {
    id: "post-3",
    title: "Amazon Associate Program: Beginner Tips",
    slug: "amazon-associate-beginner-tips",
    publishedAt: "2026-07-20T00:00:00+05:30",
    excerpt: "How to choose products, create links, and stay compliant with Amazon Associates Operating Agreement.",
  },
];

export default function BlogPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <h1 className="text-2xl font-bold mb-6">Blog</h1>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {posts.map((post) => (
          <article key={post.id} className="border rounded-lg p-4 hover:shadow-md transition">
            <h2 className="font-semibold text-lg mb-2">
              <a href={`/blog/${post.slug}`} className="hover:underline">{post.title}</a>
            </h2>
            <p className="text-sm text-gray-500 mb-2">{new Date(post.publishedAt).toLocaleDateString("en-IN", { timeZone: "Asia/Kolkata" })}</p>
            <p className="text-gray-700 text-sm line-clamp-3">{post.excerpt}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
