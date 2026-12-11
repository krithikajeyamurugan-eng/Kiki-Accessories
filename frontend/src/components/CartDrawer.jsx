import React, { useState } from 'react';
import { FREE_SHIPPING_THRESHOLD } from '../data/storeData';
import { formatINR } from './ProductCard';

export default function CartDrawer({
  isOpen,
  onClose,
  cart,
  products,
  totals,
  appliedPromo,
  onUpdateQty,
  onApplyPromo,
  onCheckout
}) {
  const [promoInput, setPromoInput] = useState('');
  const [promoFeedback, setPromoFeedback] = useState(null);

  const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const progressPct = Math.min(100, (totals.afterDiscounts / FREE_SHIPPING_THRESHOLD) * 100);
  const remainingForFree = Math.max(0, FREE_SHIPPING_THRESHOLD - totals.afterDiscounts);

  const handleApply = () => {
    const res = onApplyPromo(promoInput);
    setPromoFeedback(res);
  };

  return (
    <>
      <div
        className={`drawer-backdrop ${isOpen ? '' : 'hidden'}`}
        onClick={onClose}
      />
      <aside className={`cart-drawer ${isOpen ? 'open' : ''}`} aria-label="Shopping Cart">
        <div className="cart-drawer-header">
          <h3>Your Kiki Bag ({totalCount})</h3>
          <button className="modal-close" onClick={onClose} aria-label="Close cart">
            ✕
          </button>
        </div>

        <div className="shipping-progress-box">
          <p>
            {remainingForFree === 0
              ? '🎉 Congrats! You unlocked FREE shipping!'
              : `Add ${formatINR(remainingForFree)} more for FREE shipping!`}
          </p>
          <div className="progress-track">
            <div className="progress-fill" style={{ width: `${progressPct}%` }} />
          </div>
        </div>

        <div className="cart-items-list">
          {cart.length === 0 ? (
            <div className="empty-state" style={{ padding: '28px 10px' }}>
              <div className="empty-emoji">🛍️</div>
              <h3>Your Kiki bag is empty</h3>
              <p>Add colorful jewelry, clips, or bags to get started!</p>
            </div>
          ) : (
            cart.map((item, idx) => {
              const p = products.find((prod) => prod.id === item.productId);
              if (!p) return null;
              return (
                <div className="cart-item" key={`${item.productId}-${item.variant}`}>
                  <img src={p.gallery[0]} alt={p.title} />
                  <div>
                    <div className="cart-item-title">{p.title}</div>
                    <div className="cart-item-meta">
                      Color: {item.variant} {p.bogo ? '• 🎁 BOGO' : ''}
                    </div>
                    <div className="cart-item-price">{formatINR(p.price * item.qty)}</div>
                    <div className="qty-controls">
                      <button
                        className="qty-btn"
                        onClick={() => onUpdateQty(idx, -1)}
                        aria-label="Decrease quantity"
                      >
                        −
                      </button>
                      <strong>{item.qty}</strong>
                      <button
                        className="qty-btn"
                        onClick={() => onUpdateQty(idx, 1)}
                        aria-label="Increase quantity"
                      >
                        +
                      </button>
                      <button
                        className="remove-item-btn"
                        onClick={() => onUpdateQty(idx, -item.qty)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        <div className="cart-drawer-footer">
          <div className="promo-input-row">
            <input
              type="text"
              value={promoInput}
              onChange={(e) => setPromoInput(e.target.value)}
              placeholder="Promo code (WELCOME15, FESTIVE20, KIKI25)"
            />
            <button className="btn btn-secondary btn-sm" onClick={handleApply}>
              Apply
            </button>
          </div>

          {promoFeedback && (
            <div className={`promo-feedback ${promoFeedback.ok ? 'success' : 'error'}`}>
              {promoFeedback.msg}
            </div>
          )}

          <div className="cart-summary">
            <div className="summary-row">
              <span>Subtotal</span>
              <span>{formatINR(totals.subtotal)}</span>
            </div>
            {totals.bogoDiscount > 0 && (
              <div className="summary-row discount-row">
                <span>🎁 BOGO Deal (Buy 2 Get 1 Free)</span>
                <span>-{formatINR(totals.bogoDiscount)}</span>
              </div>
            )}
            {totals.promoDiscount > 0 && appliedPromo && (
              <div className="summary-row discount-row">
                <span>🏷️ Promo ({appliedPromo.code})</span>
                <span>-{formatINR(totals.promoDiscount)}</span>
              </div>
            )}
            <div className="summary-row">
              <span>Shipping</span>
              <span>{totals.shipping === 0 ? 'FREE' : formatINR(totals.shipping)}</span>
            </div>
            <div className="summary-row total-row">
              <span>Total</span>
              <span>{formatINR(totals.total)}</span>
            </div>
          </div>

          <button
            className="btn btn-primary btn-full"
            onClick={onCheckout}
            disabled={cart.length === 0}
          >
            Proceed to Checkout →
          </button>
        </div>
      </aside>
    </>
  );
}
