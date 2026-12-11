import React, { useState } from 'react';
import { formatINR } from './ProductCard';

export function CheckoutModal({ isOpen, onClose, total, onOrderSuccess }) {
  const [orderId, setOrderId] = useState(null);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const id = 'KIKI-' + Math.floor(100000 + Math.random() * 900000);
    setOrderId(id);
    onOrderSuccess();
  };

  const handleContinue = () => {
    setOrderId(null);
    onClose();
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleContinue();
      }}
    >
      <div className="modal-card checkout-modal-card">
        <button className="modal-close" onClick={handleContinue} aria-label="Close checkout">
          ✕
        </button>

        {!orderId ? (
          <div>
            <h2>Checkout — Kiki</h2>
            <p className="muted-text">Enter your delivery details &amp; choose a payment method.</p>
            <form className="checkout-form" onSubmit={handleSubmit}>
              <div className="form-grid">
                <label>
                  Full Name <input type="text" required placeholder="Ananya Sharma" />
                </label>
                <label>
                  Phone / WhatsApp <input type="tel" required placeholder="+91 98765 43210" />
                </label>
              </div>
              <label>
                Email <input type="email" required placeholder="ananya@example.com" />
              </label>
              <label>
                Street Address <input type="text" required placeholder="42 Rose Garden Road" />
              </label>
              <div className="form-grid">
                <label>
                  City <input type="text" required placeholder="Bengaluru" />
                </label>
                <label>
                  PIN Code <input type="text" required placeholder="560001" />
                </label>
              </div>

              <div className="payment-methods">
                <span className="variant-label">Payment Method</span>
                <label className="radio-card">
                  <input type="radio" name="payment" value="UPI / Razorpay" defaultChecked /> ⚡ UPI / Razorpay (GPay, PhonePe, Cards)
                </label>
                <label className="radio-card">
                  <input type="radio" name="payment" value="Stripe Card" /> 💳 International Card (Stripe)
                </label>
                <label className="radio-card">
                  <input type="radio" name="payment" value="Cash on Delivery" /> 💵 Cash on Delivery (COD)
                </label>
              </div>

              <div className="checkout-total-bar">
                <span>Payable Amount:</span>
                <strong>{formatINR(total)}</strong>
              </div>
              <button type="submit" className="btn btn-primary btn-full">
                Place Order 🎉
              </button>
            </form>
          </div>
        ) : (
          <div className="checkout-success">
            <div className="success-icon">🎉</div>
            <h2>Order Confirmed!</h2>
            <p>
              Thank you for shopping with <strong>Kiki</strong>! Your colorful accessories are being packed.
            </p>
            <p className="order-id-pill">
              Order ID: <strong>{orderId}</strong>
            </p>
            <button className="btn btn-primary" onClick={handleContinue}>
              Continue Shopping
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export function PolicyModal({ policy, onClose }) {
  if (!policy) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-card policy-modal-card">
        <button className="modal-close" onClick={onClose} aria-label="Close policy">
          ✕
        </button>
        <h2>{policy.title}</h2>
        <div
          className="policy-body"
          dangerouslySetInnerHTML={{ __html: policy.html }}
        />
      </div>
    </div>
  );
}
