import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/types";

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="border rounded-lg overflow-hidden hover:shadow-md transition-shadow">
      <div className="relative aspect-square bg-gray-50">
        <Image
          src={product.imageUrls[0]}
          alt={product.title}
          fill
          sizes="(max-width: 768px) 50vw, 25vw"
          className="object-contain"
        />
        <span className="absolute top-2 left-2 bg-deal-badge text-white text-xs font-bold px-2 py-1 rounded">
          {product.discountPercent}% OFF
        </span>
      </div>

      <div className="p-3">
        <h3 className="text-sm font-medium line-clamp-2">{product.title}</h3>
        <p className="text-xs text-gray-500 mt-1 line-clamp-2">{product.shortDescription}</p>

        <div className="mt-3 flex gap-2">
          <a
            href={product.affiliateLink}
            target="_blank"
            rel="sponsored nofollow noopener"
            className="flex-1 text-center text-xs font-semibold bg-deal-accent text-black rounded px-2 py-2"
          >
            Buy on Amazon
          </a>
          <Link
            href={`/product/${product.id}`}
            className="flex-1 text-center text-xs font-semibold border rounded px-2 py-2"
          >
            More Details
          </Link>
        </div>
      </div>
    </article>
  );
}
