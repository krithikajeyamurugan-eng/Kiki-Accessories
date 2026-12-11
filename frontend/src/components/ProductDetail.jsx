import React, { useState, useEffect } from 'react';
import ProductCard, {
  formatINR,
  getDiscountPct,
  getAverageRating,
  renderStars
} from './ProductCard';

export default function ProductDetail({
  product,
  products,
  onBackToShop,
  onExploreCategory,
  onOpenDetail,
  onAddToCart,
  onAddReview
}) {
  const [selectedVariant, setSelectedVariant] = useState(product.variants[0].name);
  const [activeImage, setActiveImage] = useState(product.gallery[0]);
  const [reviewerName, setReviewerName] = useState('');
  const [reviewComment, setReviewComment] = useState('');
  const [reviewRating, setReviewRating] = useState(5);

  useEffect(() => {
    setSelectedVariant(product.variants[0].name);
    setActiveImage(product.gallery[0]);
  }, [product]);

  const discount = getDiscountPct(product);
  const avg = getAverageRating(product);
  const reviews = product.reviews || [];

  const sameCategory = products.filter((x) => x.id !== product.id && x.category === product.category);
  const others = products.filter((x) => x.id !== product.id && x.category !== product.category);
  const related = [...sameCategory, ...others].slice(0, 4);

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    if (!reviewerName.trim() || !reviewComment.trim()) return;
    onAddReview(product.id, {
      author: reviewerName.trim(),
      rating: reviewRating,
      date: 'Just now',
      comment: reviewComment.trim()
    });
    setReviewerName('');
    setReviewComment('');
    setReviewRating(5);
  };

  return (
    <section className="container section-block">
      <div className="detail-top-bar">
        <button className="btn btn-secondary btn-sm" onClick={onBackToShop}>
          ← Back to Shop
        </button>
        <div className="breadcrumb">
          Home / {product.category} / {product.title}
        </div>
      </div>

      <div className="detail-page-card">
        <div className="product-detail-layout">
          <div className="detail-gallery">
            <div className="detail-main-square" style={{ background: product.bg }}>
              <img src={activeImage} alt={product.title} />
            </div>
            <div className="detail-thumbs">
              {product.gallery.map((imgUrl, idx) => (
                <button
                  key={idx}
                  type="button"
                  className={`thumb-btn ${activeImage === imgUrl ? 'active' : ''}`}
                  onClick={() => setActiveImage(imgUrl)}
                >
                  <img src={imgUrl} alt={`${product.title} view ${idx + 1}`} />
                </button>
              ))}
            </div>
          </div>

          <div className="detail-info">
            <div className="detail-badges">
              <span className="badge badge-discount">{discount}% OFF</span>
              {product.bogo && <span className="badge badge-bogo">BUY 2 GET 1 FREE</span>}
            </div>

            <h1>{product.title}</h1>
            <div className="detail-rating-pill">
              {renderStars(avg)} <strong>{avg}</strong> ({reviews.length} reviews)
            </div>

            <div className="detail-pricing">
              <span className="price-now">{formatINR(product.price)}</span>
              <span className="price-orig">{formatINR(product.origPrice)}</span>
              <span className="badge badge-discount">Save {formatINR(product.origPrice - product.price)}</span>
            </div>

            <p className="detail-desc">{product.desc}</p>

            <div className="full-desc-box">
              <h3>Product Details &amp; Care</h3>
              <p>{product.fullDesc}</p>
              <ul className="detail-highlights">
                {product.highlights.map((h, i) => (
                  <li key={i}>{h}</li>
                ))}
              </ul>
            </div>

            <div className="variant-section">
              <span className="variant-label">
                Color / Style: <strong>{selectedVariant}</strong>
              </span>
              <div className="variant-options">
                {product.variants.map((v) => (
                  <button
                    key={v.name}
                    type="button"
                    className={`variant-pill ${selectedVariant === v.name ? 'active' : ''}`}
                    onClick={() => setSelectedVariant(v.name)}
                  >
                    <span className="variant-dot" style={{ background: v.hex }} />
                    {v.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="detail-actions">
              <button
                className="btn btn-primary btn-full"
                onClick={() => onAddToCart(product.id, selectedVariant)}
              >
                Add to Cart 🛍️
              </button>
            </div>
            <div className="detail-perks">
              <span>🚚 Free shipping above ₹799</span>
              <span>🔄 7-day easy exchange</span>
              <span>✨ Quality checked</span>
            </div>
          </div>
        </div>
      </div>

      {/* Customer Reviews, Ratings & Comments */}
      <div className="reviews-section">
        <div className="reviews-grid">
          <div className="reviews-summary-card">
            <h3>Customer Reviews</h3>
            <div className="big-rating-row">
              <span className="big-rating-num">{avg}</span>
              <div>
                <div className="stars-display">{renderStars(avg)}</div>
                <span className="muted-text">Based on {reviews.length} reviews</span>
              </div>
            </div>

            <form className="review-form" onSubmit={handleReviewSubmit}>
              <h4>Write a Review &amp; Comment</h4>
              <label>
                Your Name
                <input
                  type="text"
                  required
                  placeholder="e.g., Priya K."
                  value={reviewerName}
                  onChange={(e) => setReviewerName(e.target.value)}
                />
              </label>
              <div>
                <span className="variant-label">Your Rating</span>
                <div className="star-picker">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      className={`star-btn ${star <= reviewRating ? 'active' : ''}`}
                      onClick={() => setReviewRating(star)}
                    >
                      ★
                    </button>
                  ))}
                </div>
              </div>
              <label>
                Your Comment
                <textarea
                  rows="3"
                  required
                  placeholder="Share how you styled it or how the quality feels..."
                  value={reviewComment}
                  onChange={(e) => setReviewComment(e.target.value)}
                />
              </label>
              <button type="submit" className="btn btn-primary btn-sm btn-full">
                Post Review
              </button>
            </form>
          </div>

          <div className="reviews-list-card">
            <h3>Verified Comments ({reviews.length})</h3>
            <div className="reviews-list">
              {reviews.length === 0 ? (
                <p className="muted-text">No reviews yet. Be the first to review this accessory!</p>
              ) : (
                reviews.map((r, i) => (
                  <div className="review-item" key={i}>
                    <div className="review-item-head">
                      <strong>{r.author}</strong>
                      <span className="review-stars">{renderStars(r.rating)}</span>
                    </div>
                    <div className="review-date">{r.date}</div>
                    <p>{r.comment}</p>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      <div className="related-section">
        <div className="section-head">
          <h2>You May Also Like</h2>
          <button className="text-link-btn" onClick={() => onExploreCategory(product.category)}>
            Explore Category →
          </button>
        </div>
        <div className="product-grid">
          {related.map((p) => (
            <ProductCard
              key={p.id}
              product={p}
              onOpenDetail={onOpenDetail}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
