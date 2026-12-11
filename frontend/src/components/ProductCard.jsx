import React from 'react';

export const formatINR = (n) => `₹${Math.round(n)}`;
export const getDiscountPct = (p) => Math.round(((p.origPrice - p.price) / p.origPrice) * 100);
export const renderStars = (rating) => '★'.repeat(Math.round(rating)) + '☆'.repeat(5 - Math.round(rating));

export function getAverageRating(p) {
  if (!p.reviews || !p.reviews.length) return 4.8;
  const sum = p.reviews.reduce((acc, r) => acc + r.rating, 0);
  return (sum / p.reviews.length).toFixed(1);
}

export default function ProductCard({ product, onOpenDetail, onAddToCart }) {
  const discount = getDiscountPct(product);
  const avgRating = getAverageRating(product);
  const reviewCount = product.reviews ? product.reviews.length : 0;

  return (
    <article
      className="product-card"
      onClick={() => onOpenDetail(product.id)}
    >
      <div className="product-img-wrap" style={{ background: product.bg }}>
        <img src={product.gallery[0]} alt={product.title} loading="lazy" />
        <div className="badge-stack">
          <span className="badge badge-discount">{discount}% OFF</span>
          {product.bogo && <span className="badge badge-bogo">BUY 2 GET 1</span>}
        </div>
      </div>
      <div className="product-body">
        <div className="product-cat">{product.category}</div>
        <h3 className="product-title">{product.title}</h3>
        <div className="card-rating">
          ★ {avgRating} <span>({reviewCount})</span>
        </div>
        <div className="product-price-row">
          <span className="price-now">{formatINR(product.price)}</span>
          <span className="price-orig">{formatINR(product.origPrice)}</span>
        </div>
        <button
          className="btn btn-primary btn-sm btn-full card-add-btn"
          onClick={(e) => {
            e.stopPropagation();
            onAddToCart(product.id, product.variants[0].name);
          }}
        >
          Add to Cart 🛍️
        </button>
      </div>
    </article>
  );
}
