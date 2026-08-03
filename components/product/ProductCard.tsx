"use client";

import Link from "next/link";
import type { Product } from "@/types";

function timeRemaining(expiresAt: string) {
  const now = Date.now();
  const end = new Date(expiresAt).getTime();
  const diff = Math.max(0, end - now);
  const h = Math.floor(diff / 3600000);
  const m = Math.floor((diff % 3600000) / 60000);
  const s = Math.floor((diff % 60000) / 1000);
  return { h, m, s, expired: diff === 0 };
}

export function ProductCard({ product }: { product: Product }) {
  const timer = timeRemaining(product.expiresAt);
  const badge = product.discountPercent >= 50 ? "badge-discount" : product.discountPercent >= 30 ? "badge-limited" : "badge-trending";
  const badgeText = product.discountPercent >= 50 ? "🔥 HOT" : product.discountPercent >= 30 ? "⚡ DEAL" : "📈 TRENDING";

  return (
    <article className="product-card">
      <div className="image-wrap">
        <img src={product.imageUrls[0]} alt={product.title} loading="lazy" />
        <span className={`badge ${badge}`}>{badgeText}</span>
      </div>
      <div className="card-body">
        <h3 className="card-title">{product.title}</h3>
        <div className="card-meta">
          {product.price && (
            <>
              <span className="card-price">₹{product.price.amount.toLocaleString()}</span>
              <span className="card-original">₹{Math.round(product.price.amount / (1 - product.discountPercent / 100)).toLocaleString()}</span>
            </>
          )}
          <span className="card-discount-text">{product.discountPercent}% off</span>
        </div>
        {!timer.expired && (
          <div className="deal-timer" id={`timer-${product.id}`}>
            ⏰ Deal ends in {timer.h}h {timer.m}m {timer.s}s
          </div>
        )}
        {timer.expired && (
          <div className="deal-timer" style={{ color: "#888" }}>Deal expired</div>
        )}
        <div className="card-actions">
          <a
            href={product.affiliateLink}
            target="_blank"
            rel="sponsored nofollow noopener"
            className="btn-buy"
          >
            Buy on Amazon
          </a>
          <Link href={`/product/${product.id}`} className="btn-detail">
            Details
          </Link>
        </div>
      </div>
    </article>
  );
}
