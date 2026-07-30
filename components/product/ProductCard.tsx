import type { Product } from "@/types";

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="border rounded-lg overflow-hidden hover:shadow-md transition-shadow">
      <div className="relative aspect-square bg-gray-50">
        <img
          src={product.imageUrls[0]}
          alt={product.title}
          loading="lazy"
          className="w-full h-full object-contain"
        />
        {product.discountPercent > 0 && (
          <span className="absolute top-2 left-2 bg-deal-badge text-white text-xs font-bold px-2 py-1 rounded">
            {product.discountPercent}% OFF
          </span>
        )}
      </div>

      <div className="p-3">
        <h3 className="text-sm font-medium line-clamp-2">{product.title}</h3>
        <p className="text-xs text-gray-500 mt-1 line-clamp-2">{product.shortDescription}</p>

        <div className="mt-3 flex gap-2">
          <a
            href={product.affiliateLink}
            target="_blank"
            rel="sponsored nofollow noopener"
            className="flex-1 text-center text-xs font-semibold bg-deal-accent text-black rounded px-2 py-2 hover:brightness-110 transition"
          >
            Buy on Amazon
          </a>
          <a
            href={`/product/${product.id}`}
            className="flex-1 text-center text-xs font-semibold border rounded px-2 py-2 hover:bg-gray-50 transition"
          >
            More Details
          </a>
        </div>
      </div>
    </article>
  );
}
