import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/types";

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="amazon-card flex flex-col">
      <div className="relative aspect-square bg-gray-50 p-4">
        <img
          src={product.imageUrls[0]}
          alt={product.title}
          loading="lazy"
          className="max-h-full max-w-full object-contain"
        />
        {product.discountPercent > 0 && (
          <span className="absolute top-2 left-2 amazon-badge">
            {product.discountPercent}% OFF
          </span>
        )}
      </div>

      <div className="p-3 flex flex-col flex-1">
        <h3 className="text-sm font-medium line-clamp-2 text-gray-900 leading-snug flex-1">
          {product.title}
        </h3>

        <div className="mt-2 flex items-baseline gap-1">
          {product.price && (
            <>
              <span className="price-current">₹{product.price.amount.toLocaleString()}</span>
            </>
          )}
          {product.discountPercent > 0 && (
            <span className="text-xs text-gray-500 line-through">
              ₹{Math.round((product.price?.amount || 0) / (1 - product.discountPercent / 100)).toLocaleString()}
            </span>
          )}
        </div>

        {product.discountPercent > 0 && (
          <p className="text-xs text-red-600 font-medium mt-1">
            Save {product.discountPercent}%
          </p>
        )}

        <div className="mt-3 flex flex-col gap-2">
          <a
            href={product.affiliateLink}
            target="_blank"
            rel="sponsored nofollow noopener"
            className="amazon-btn amazon-btn-primary text-center"
          >
            Buy on Amazon
          </a>
          <Link
            href={`/product/${product.id}`}
            className="amazon-btn amazon-btn-secondary text-center"
          >
            Details
          </Link>
        </div>
      </div>
    </article>
  );
}
