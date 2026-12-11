import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  FREE_SHIPPING_THRESHOLD,
  SHIPPING_FEE,
  PROMO_CODES,
  CATEGORIES,
  COLOR_FILTERS,
  PRODUCTS as INITIAL_PRODUCTS,
  POLICIES
} from './data/storeData';
import ProductCard, { formatINR, getDiscountPct } from './components/ProductCard';
import CartDrawer from './components/CartDrawer';
import ProductDetail from './components/ProductDetail';
import { CheckoutModal, PolicyModal } from './components/Modals';

export default function App() {
  const [products, setProducts] = useState(INITIAL_PRODUCTS);
  const [view, setView] = useState('home'); // 'home' | 'shop' | 'detail'
  const [activeProductId, setActiveProductId] = useState(null);

  // Filters
  const [category, setCategory] = useState('All');
  const [color, setColor] = useState('All');
  const [priceRange, setPriceRange] = useState('all');
  const [bogoOnly, setBogoOnly] = useState(false);
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('featured');

  // Home search
  const [homeSearch, setHomeSearch] = useState('');
  const [showHomeDropdown, setShowHomeDropdown] = useState(false);
  const homeSearchInputRef = useRef(null);

  // Cart & Promo
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [appliedPromo, setAppliedPromo] = useState(null);

  // Modals & Toast
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [activePolicy, setActivePolicy] = useState(null);
  const [toastMsg, setToastMsg] = useState('');
  const toastTimerRef = useRef(null);

  // Custom Logo
  const [customLogo, setCustomLogo] = useState(null);

  // Backend API state
  const [backendOnline, setBackendOnline] = useState(false);
  const [newItemTitle, setNewItemTitle] = useState('');
  const [newItemPrice, setNewItemPrice] = useState('');
  const [newItemCategory, setNewItemCategory] = useState('Hair');
  const [isAddingItem, setIsAddingItem] = useState(false);

  const mapApiItemToProduct = (item) => ({
    id: `api-${item.id}`,
    apiId: item.id,
    name: item.title,
    category: item.category || 'Accessories',
    price: Number(item.price) || 499,
    mrp: item.price ? Math.round(Number(item.price) * 1.2) : 599,
    color: item.color || 'Multi',
    variants: [item.color || 'Multi'],
    badge: 'New',
    rating: 4.9,
    reviews: 1,
    description: 'Added via Kiki Backend API',
    image:
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=600&q=80',
  });

  const fetchBackendItems = async () => {
    try {
      const healthRes = await fetch('/api/health');
      if (!healthRes.ok) throw new Error('Health check failed');
      setBackendOnline(true);

      const itemsRes = await fetch('/api/items');
      if (!itemsRes.ok) throw new Error('Failed to fetch items');
      const items = await itemsRes.json();
      const mapped = items.map(mapApiItemToProduct);
      setProducts([...mapped, ...INITIAL_PRODUCTS]);
    } catch {
      setBackendOnline(false);
    }
  };

  useEffect(() => {
    fetchBackendItems();
  }, []);

  const handleAddBackendItem = async (e) => {
    e.preventDefault();
    if (!newItemTitle.trim()) return;
    setIsAddingItem(true);
    try {
      const res = await fetch('/api/items', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: newItemTitle.trim(),
          category: newItemCategory,
          price: newItemPrice ? Number(newItemPrice) : 499,
          color: 'Multi',
        }),
      });
      if (!res.ok) throw new Error('Failed to add item');
      setNewItemTitle('');
      setNewItemPrice('');
      await fetchBackendItems();
      showToast('Item saved to SQLite backend! ✨');
    } catch {
      showToast('Could not save item — is backend running?');
    } finally {
      setIsAddingItem(false);
    }
  };

  const handleDeleteBackendItem = async (apiId) => {
    try {
      const res = await fetch(`/api/items/${apiId}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Failed to delete item');
      await fetchBackendItems();
      showToast('Item removed from backend');
    } catch {
      showToast('Could not delete item');
    }
  };

  // Flash Sale Countdown
  const [countdownSeconds, setCountdownSeconds] = useState(4 * 3600 + 29 * 60 + 59);

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdownSeconds((prev) => (prev <= 0 ? 4 * 3600 + 29 * 60 + 59 : prev - 1));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatCountdown = (sec) => {
    const h = String(Math.floor(sec / 3600)).padStart(2, '0');
    const m = String(Math.floor((sec % 3600) / 60)).padStart(2, '0');
    const s = String(sec % 60).padStart(2, '0');
    return `${h}:${m}:${s}`;
  };

  const showToast = (msg) => {
    setToastMsg(msg);
    clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToastMsg(''), 2600);
  };

  const handleLogoUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      setCustomLogo(ev.target.result);
      showToast('Custom Kiki logo uploaded! ✨');
    };
    reader.readAsDataURL(file);
  };

  const goToHome = () => {
    setView('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goToShop = (cat = 'All', isBogo = false) => {
    setCategory(cat);
    setBogoOnly(isBogo);
    setView('shop');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openProductDetail = (productId) => {
    setActiveProductId(productId);
    setView('detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const addToCart = (productId, variant) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.productId === productId && i.variant === variant);
      if (existing) {
        return prev.map((i) =>
          i.productId === productId && i.variant === variant ? { ...i, qty: i.qty + 1 } : i
        );
      }
      return [...prev, { productId, variant, qty: 1 }];
    });
    const prod = products.find((p) => p.id === productId);
    showToast(`Added ${prod?.title || 'item'} (${variant}) to bag! 🛍️`);
  };

  const updateCartQty = (idx, delta) => {
    setCart((prev) => {
      const updated = prev
        .map((item, i) => (i === idx ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0);
      return updated;
    });
  };

  const cartTotals = useMemo(() => {
    let subtotal = 0;
    const bogoUnitPrices = [];

    cart.forEach((item) => {
      const p = products.find((prod) => prod.id === item.productId);
      if (!p) return;
      subtotal += p.price * item.qty;
      if (p.bogo) {
        for (let i = 0; i < item.qty; i++) {
          bogoUnitPrices.push(p.price);
        }
      }
    });

    bogoUnitPrices.sort((a, b) => a - b);
    const freeCount = Math.floor(bogoUnitPrices.length / 3);
    let bogoDiscount = 0;
    for (let i = 0; i < freeCount; i++) {
      bogoDiscount += bogoUnitPrices[i];
    }

    let promoDiscount = 0;
    const afterBogo = Math.max(0, subtotal - bogoDiscount);
    if (appliedPromo && afterBogo >= appliedPromo.minSubtotal) {
      promoDiscount = Math.round((afterBogo * appliedPromo.value) / 100);
    }

    const afterDiscounts = Math.max(0, afterBogo - promoDiscount);
    const shipping =
      cart.length === 0 ? 0 : afterDiscounts >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
    const total = afterDiscounts + shipping;

    return { subtotal, bogoDiscount, promoDiscount, afterDiscounts, shipping, total };
  }, [cart, products, appliedPromo]);

  const handleApplyPromo = (rawCode) => {
    const code = rawCode.trim().toUpperCase();
    if (!code) return { ok: false, msg: 'Please enter a promo code.' };
    const promo = PROMO_CODES[code];
    if (!promo) return { ok: false, msg: 'Invalid code. Try WELCOME15, FESTIVE20, or KIKI25.' };

    const afterBogo = Math.max(0, cartTotals.subtotal - cartTotals.bogoDiscount);
    if (afterBogo < promo.minSubtotal) {
      return {
        ok: false,
        msg: `Add ${formatINR(promo.minSubtotal - afterBogo)} more to unlock ${code}.`
      };
    }

    setAppliedPromo({ code, ...promo });
    showToast(`Promo ${code} applied! 🎉`);
    return { ok: true, msg: `Applied ${promo.label}!` };
  };

  const handleAddReview = (productId, newReview) => {
    setProducts((prev) =>
      prev.map((p) =>
        p.id === productId ? { ...p, reviews: [newReview, ...(p.reviews || [])] } : p
      )
    );
    showToast('Thank you! Your review has been posted. ⭐');
  };

  const filteredProducts = useMemo(() => {
    let list = products.filter((p) => {
      if (category !== 'All' && p.category !== category) return false;
      if (color !== 'All' && !p.variants.some((v) => v.name === color)) return false;
      if (priceRange === 'under-300' && p.price >= 300) return false;
      if (priceRange === '300-600' && (p.price < 300 || p.price > 600)) return false;
      if (priceRange === 'over-600' && p.price <= 600) return false;
      if (bogoOnly && !p.bogo) return false;
      if (search.trim()) {
        const q = search.trim().toLowerCase();
        if (
          !p.title.toLowerCase().includes(q) &&
          !p.category.toLowerCase().includes(q) &&
          !p.desc.toLowerCase().includes(q)
        ) {
          return false;
        }
      }
      return true;
    });

    if (sort === 'discount') {
      list = [...list].sort((a, b) => getDiscountPct(b) - getDiscountPct(a));
    } else if (sort === 'price-asc') {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (sort === 'price-desc') {
      list = [...list].sort((a, b) => b.price - a.price);
    }
    return list;
  }, [products, category, color, priceRange, bogoOnly, search, sort]);

  const homeSearchMatches = useMemo(() => {
    const q = homeSearch.trim().toLowerCase();
    if (!q) return [];
    return products.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.desc.toLowerCase().includes(q)
    );
  }, [homeSearch, products]);

  const flashProducts = useMemo(() => products.filter((p) => p.flash), [products]);
  const activeProduct = useMemo(
    () => products.find((p) => p.id === activeProductId),
    [products, activeProductId]
  );

  const totalCartCount = cart.reduce((sum, i) => sum + i.qty, 0);

  return (
    <>
      {/* Top Announcement Bar */}
      <div className="announcement-bar">
        <div className="announcement-track">
          <span>
            ✨ FLAT 25% OFF First Order — Use code <strong>KIKI25</strong>
          </span>
          <span>•</span>
          <span>🎁 Buy 2 Get 1 FREE on marked accessories</span>
          <span>•</span>
          <span>🚚 FREE Shipping on orders above ₹799</span>
          <span>•</span>
          <span>
            💖 Use <strong>WELCOME15</strong> or <strong>FESTIVE20</strong> at checkout
          </span>
        </div>
      </div>

      {/* Header */}
      <header className="site-header">
        <div className="container header-inner">
          <div className="brand-group">
            <a
              href="#home"
              className="logo-btn"
              aria-label="Kiki Home"
              onClick={(e) => {
                e.preventDefault();
                goToHome();
              }}
            >
              {customLogo ? (
                <img src={customLogo} className="custom-logo-img" alt="Kiki Logo" />
              ) : (
                <span className="default-logo-badge">
                  <span className="logo-dot" />
                  Kiki
                </span>
              )}
            </a>
            <label className="upload-logo-pill" title="Upload your own Kiki logo">
              <input type="file" accept="image/*" hidden onChange={handleLogoUpload} />
              <span>+ Upload Logo</span>
            </label>
          </div>

          <nav className="main-nav" aria-label="Categories">
            <button
              className={`nav-link ${view === 'home' ? 'active' : ''}`}
              onClick={goToHome}
            >
              Home
            </button>
            {['All', 'Jewelry', 'Hair', 'Bags', 'Sunglasses', 'Watches'].map((cat) => (
              <button
                key={cat}
                className={`nav-link ${view === 'shop' && category === cat ? 'active' : ''}`}
                onClick={() => goToShop(cat, false)}
              >
                {cat === 'All' ? 'Shop All' : cat}
              </button>
            ))}
          </nav>

          <div className="header-actions">
            <button
              className="icon-btn"
              aria-label="Search products"
              title="Search"
              onClick={() => {
                goToHome();
                setTimeout(() => homeSearchInputRef.current?.focus(), 100);
              }}
            >
              🔍
            </button>
            <button
              className="cart-trigger-btn"
              aria-label="Open shopping cart"
              onClick={() => setIsCartOpen(true)}
            >
              <span>🛍️</span>
              <span className="cart-label">Cart</span>
              <span className="cart-count">{totalCartCount}</span>
            </button>
          </div>
        </div>
      </header>

      <main>
        {/* HOME VIEW */}
        {view === 'home' && (
          <section className="view-section">
            {/* Homepage Search Bar */}
            <div className="container home-search-wrap">
              <form
                className="home-search-bar"
                autoComplete="off"
                onSubmit={(e) => {
                  e.preventDefault();
                  setSearch(homeSearch.trim());
                  setShowHomeDropdown(false);
                  goToShop('All', false);
                }}
              >
                <span className="search-icon">🔍</span>
                <input
                  ref={homeSearchInputRef}
                  type="search"
                  placeholder="Search for earrings, hair clips, bags, sunglasses, watches..."
                  value={homeSearch}
                  onChange={(e) => {
                    setHomeSearch(e.target.value);
                    setShowHomeDropdown(true);
                  }}
                  onFocus={() => setShowHomeDropdown(true)}
                />
                <button type="submit" className="btn btn-primary btn-sm">
                  Find Product
                </button>
              </form>

              {showHomeDropdown && homeSearch.trim() !== '' && (
                <div className="home-search-dropdown">
                  {homeSearchMatches.length === 0 ? (
                    <div className="search-drop-empty">
                      No matching accessories for &ldquo;{homeSearch}&rdquo;
                    </div>
                  ) : (
                    homeSearchMatches.slice(0, 6).map((p) => (
                      <div
                        key={p.id}
                        className="search-drop-item"
                        onClick={() => {
                          setShowHomeDropdown(false);
                          openProductDetail(p.id);
                        }}
                      >
                        <img src={p.gallery[0]} alt={p.title} />
                        <div>
                          <strong>{p.title}</strong>
                          <span>
                            {p.category} • {formatINR(p.price)}
                          </span>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              )}
            </div>

            {/* Hero Banner */}
            <div className="container">
              <div className="hero-banner">
                <div className="hero-content">
                  <span className="hero-pill">🌈 NEW SEASON DROP • UP TO 50% OFF</span>
                  <h1>Pop of Color for Every Outfit.</h1>
                  <p>
                    Explore trendy jewelry, playful hair clips, chic bags, UV sunglasses &amp;
                    statement watches. Get <strong>Flat 25% OFF</strong> your first order with code{' '}
                    <button
                      className="inline-code-btn"
                      onClick={() => {
                        navigator.clipboard?.writeText('KIKI25');
                        showToast('Copied code KIKI25! Apply in cart.');
                      }}
                    >
                      KIKI25
                    </button>
                    .
                  </p>
                  <div className="hero-cta-row">
                    <button className="btn btn-primary" onClick={() => goToShop('All', false)}>
                      Shop Trending Offers →
                    </button>
                    <button className="btn btn-secondary" onClick={() => goToShop('All', true)}>
                      View Buy 2 Get 1 Free
                    </button>
                  </div>
                </div>

                <div className="hero-visual">
                  <div className="hero-card hero-card-1">
                    <img
                      className="hero-card-img"
                      src="https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=400&q=80"
                      alt="Pearl and enamel jewelry"
                    />
                    <div className="hero-card-tag">Flat 40% OFF</div>
                    <div className="hero-card-title">Pearl &amp; Enamel Rings</div>
                  </div>
                  <div className="hero-card hero-card-2">
                    <img
                      className="hero-card-img"
                      src="https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=400&q=80"
                      alt="Retro sunglasses"
                    />
                    <div className="hero-card-tag">Buy 2 Get 1</div>
                    <div className="hero-card-title">Retro Candy Shades</div>
                  </div>
                  <div className="hero-card hero-card-3">
                    <img
                      className="hero-card-img hero-card-img-sm"
                      src="https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=400&q=80"
                      alt="Pastel mini tote bag"
                    />
                    <div>
                      <div className="hero-card-tag">New Arrival</div>
                      <div className="hero-card-title">Pastel Mini Totes</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Category Bubbles */}
            <div className="container section-block">
              <div className="section-head">
                <h2>Shop by Category</h2>
                <button className="text-link-btn" onClick={() => goToShop('All', false)}>
                  Browse All →
                </button>
              </div>
              <div className="category-bubbles">
                {CATEGORIES.map((c) => (
                  <button
                    key={c.id}
                    className="cat-bubble"
                    onClick={() => goToShop(c.id, false)}
                  >
                    <div className="cat-emoji" style={{ background: c.bg }}>
                      {c.emoji}
                    </div>
                    <span>{c.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Flash Sale */}
            <div className="container section-block">
              <div className="flash-header">
                <div className="flash-title-group">
                  <span className="flash-badge">⚡ FLASH SALE</span>
                  <h2>Trending Steals</h2>
                </div>
                <div className="countdown-box" aria-label="Flash sale countdown">
                  <span>Ends in</span>
                  <strong>{formatCountdown(countdownSeconds)}</strong>
                </div>
              </div>
              <div className="product-grid">
                {flashProducts.map((p) => (
                  <ProductCard
                    key={p.id}
                    product={p}
                    onOpenDetail={openProductDetail}
                    onAddToCart={addToCart}
                  />
                ))}
              </div>
            </div>

            {/* Promo Strip */}
            <div className="container section-block">
              <div className="promo-cards-row">
                <div className="promo-card promo-pink">
                  <span className="promo-tag">FIRST ORDER</span>
                  <h3>15% OFF Everything</h3>
                  <p>
                    Apply code <strong>WELCOME15</strong> in your cart.
                  </p>
                  <button
                    className="btn btn-white-sm"
                    onClick={() => {
                      navigator.clipboard?.writeText('WELCOME15');
                      showToast('Copied WELCOME15! Paste in cart.');
                      goToShop('All', false);
                    }}
                  >
                    Copy &amp; Shop
                  </button>
                </div>
                <div className="promo-card promo-purple">
                  <span className="promo-tag">BUNDLE DEAL</span>
                  <h3>Buy 2, Get 1 FREE</h3>
                  <p>Mix &amp; match any BOGO-tagged accessories.</p>
                  <button className="btn btn-white-sm" onClick={() => goToShop('All', true)}>
                    Shop BOGO
                  </button>
                </div>
                <div className="promo-card promo-teal">
                  <span className="promo-tag">FESTIVE SPECIAL</span>
                  <h3>20% OFF Orders ₹999+</h3>
                  <p>
                    Apply code <strong>FESTIVE20</strong> at checkout.
                  </p>
                  <button
                    className="btn btn-white-sm"
                    onClick={() => {
                      navigator.clipboard?.writeText('FESTIVE20');
                      showToast('Copied FESTIVE20! Paste in cart.');
                      goToShop('All', false);
                    }}
                  >
                    Copy &amp; Shop
                  </button>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* DEDICATED CATEGORY / SHOP PAGE */}
        {view === 'shop' && (
          <section className="container section-block">
            <div className="detail-top-bar">
              <button className="btn btn-secondary btn-sm" onClick={goToHome}>
                ← Back to Home
              </button>
              <div className="breadcrumb">
                Home / {category === 'All' ? 'All Accessories' : category}
              </div>
            </div>

            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '12px',
                padding: '12px 16px',
                marginBottom: '20px',
                borderRadius: '14px',
                background: '#fff8fb',
                border: '1px solid #f3d6e4',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px' }}>
                <span
                  style={{
                    width: '10px',
                    height: '10px',
                    borderRadius: '50%',
                    background: backendOnline ? '#16a34a' : '#dc2626',
                    display: 'inline-block',
                  }}
                />
                <strong>Backend API:</strong> {backendOnline ? 'Connected (port 5000)' : 'Offline'}
              </div>

              <form
                onSubmit={handleAddBackendItem}
                style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center' }}
              >
                <input
                  type="text"
                  placeholder="New item title..."
                  value={newItemTitle}
                  onChange={(e) => setNewItemTitle(e.target.value)}
                  style={{
                    padding: '6px 10px',
                    borderRadius: '8px',
                    border: '1px solid #e2c9d6',
                    fontSize: '13px',
                  }}
                />
                <select
                  value={newItemCategory}
                  onChange={(e) => setNewItemCategory(e.target.value)}
                  style={{
                    padding: '6px 10px',
                    borderRadius: '8px',
                    border: '1px solid #e2c9d6',
                    fontSize: '13px',
                  }}
                >
                  {CATEGORIES.filter((c) => c !== 'All').map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
                <input
                  type="number"
                  placeholder="Price (₹)"
                  value={newItemPrice}
                  onChange={(e) => setNewItemPrice(e.target.value)}
                  style={{
                    width: '95px',
                    padding: '6px 10px',
                    borderRadius: '8px',
                    border: '1px solid #e2c9d6',
                    fontSize: '13px',
                  }}
                />
                <button
                  type="submit"
                  className="btn btn-primary btn-sm"
                  disabled={isAddingItem || !newItemTitle.trim()}
                >
                  {isAddingItem ? 'Saving...' : '+ Add to DB'}
                </button>
              </form>

              {products.some((p) => p.apiId) && (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', width: '100%' }}>
                  {products
                    .filter((p) => p.apiId)
                    .map((p) => (
                      <span
                        key={p.id}
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '6px',
                          padding: '4px 10px',
                          borderRadius: '999px',
                          background: '#fff',
                          border: '1px solid #f0cde0',
                          fontSize: '12px',
                        }}
                      >
                        {p.name}
                        <button
                          type="button"
                          onClick={() => handleDeleteBackendItem(p.apiId)}
                          title="Delete from backend"
                          style={{
                            border: 'none',
                            background: 'transparent',
                            cursor: 'pointer',
                            color: '#dc2626',
                            fontWeight: 700,
                          }}
                        >
                          ×
                        </button>
                      </span>
                    ))}
                </div>
              )}
            </div>

            <div className="shop-header">
              <div>
                <h2>{category === 'All' ? 'All Accessories' : category}</h2>
                <p className="muted-text">
                  Showing {filteredProducts.length} product{filteredProducts.length === 1 ? '' : 's'}
                </p>
              </div>
              <div className="shop-controls">
                <div className="search-box">
                  <span>🔍</span>
                  <input
                    type="search"
                    placeholder="Search jewelry, clips, bags, watches..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                </div>
                <select
                  aria-label="Sort products"
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                >
                  <option value="featured">Sort: Featured</option>
                  <option value="discount">Biggest Discount</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                </select>
              </div>
            </div>

            {/* Filter Bar */}
            <div className="filter-bar">
              <div className="filter-group">
                <span className="filter-label">Category:</span>
                <div className="chip-row">
                  {CATEGORIES.map((c) => (
                    <button
                      key={c.id}
                      className={`filter-chip ${category === c.id ? 'active' : ''}`}
                      onClick={() => setCategory(c.id)}
                    >
                      {c.emoji} {c.id === 'All' ? 'All' : c.name}
                    </button>
                  ))}
                </div>
              </div>

              <div className="filter-group">
                <span className="filter-label">Color:</span>
                <div className="swatch-row">
                  {COLOR_FILTERS.map((col) => (
                    <button
                      key={col.name}
                      className={`color-swatch ${color === col.name ? 'active' : ''}`}
                      style={{ background: col.hex }}
                      title={col.name}
                      aria-label={`Filter by ${col.name}`}
                      onClick={() => setColor(col.name)}
                    />
                  ))}
                </div>
              </div>

              <div className="filter-group">
                <span className="filter-label">Price:</span>
                <div className="chip-row">
                  {[
                    { id: 'all', label: 'All' },
                    { id: 'under-300', label: 'Under ₹300' },
                    { id: '300-600', label: '₹300 – ₹600' },
                    { id: 'over-600', label: '₹600+' }
                  ].map((pr) => (
                    <button
                      key={pr.id}
                      className={`filter-chip ${priceRange === pr.id ? 'active' : ''}`}
                      onClick={() => setPriceRange(pr.id)}
                    >
                      {pr.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="filter-group">
                <label className="bogo-toggle">
                  <input
                    type="checkbox"
                    checked={bogoOnly}
                    onChange={(e) => setBogoOnly(e.target.checked)}
                  />
                  <span>🎁 BOGO Eligible Only</span>
                </label>
                <button
                  className="reset-filters-btn"
                  onClick={() => {
                    setCategory('All');
                    setColor('All');
                    setPriceRange('all');
                    setBogoOnly(false);
                    setSearch('');
                    setSort('featured');
                  }}
                >
                  Reset
                </button>
              </div>
            </div>

            {filteredProducts.length === 0 ? (
              <div className="empty-state">
                <div className="empty-emoji">🎨</div>
                <h3>No matching accessories found</h3>
                <p>Try clearing a filter or searching for another style.</p>
                <button
                  className="btn btn-primary"
                  onClick={() => {
                    setCategory('All');
                    setColor('All');
                    setPriceRange('all');
                    setBogoOnly(false);
                    setSearch('');
                    setSort('featured');
                  }}
                >
                  Show All Accessories
                </button>
              </div>
            ) : (
              <div className="product-grid">
                {filteredProducts.map((p) => (
                  <ProductCard
                    key={p.id}
                    product={p}
                    onOpenDetail={openProductDetail}
                    onAddToCart={addToCart}
                  />
                ))}
              </div>
            )}
          </section>
        )}

        {/* PRODUCT DETAIL PAGE */}
        {view === 'detail' && activeProduct && (
          <ProductDetail
            product={activeProduct}
            products={products}
            onBackToShop={() => goToShop(category, false)}
            onExploreCategory={(cat) => goToShop(cat, false)}
            onOpenDetail={openProductDetail}
            onAddToCart={addToCart}
            onAddReview={handleAddReview}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="site-footer">
        <div className="container footer-grid">
          <div>
            <div className="footer-brand">Kiki</div>
            <p className="footer-desc">
              Your colorful destination for jewelry, hair accessories, bags, sunglasses, watches
              &amp; everyday sparkle.
            </p>
          </div>
          <div>
            <h4>Categories</h4>
            <ul className="footer-links">
              <li>
                <button onClick={() => goToShop('Jewelry', false)}>Jewelry</button>
              </li>
              <li>
                <button onClick={() => goToShop('Hair', false)}>Hair Accessories</button>
              </li>
              <li>
                <button onClick={() => goToShop('Bags', false)}>Bags &amp; Pouches</button>
              </li>
              <li>
                <button onClick={() => goToShop('Sunglasses', false)}>Sunglasses</button>
              </li>
              <li>
                <button onClick={() => goToShop('Watches', false)}>Watches</button>
              </li>
            </ul>
          </div>
          <div>
            <h4>Store Policies</h4>
            <ul className="footer-links">
              <li>
                <button onClick={() => setActivePolicy(POLICIES.shipping)}>Shipping Info</button>
              </li>
              <li>
                <button onClick={() => setActivePolicy(POLICIES.returns)}>
                  Return &amp; Exchange Policy
                </button>
              </li>
              <li>
                <button onClick={() => setActivePolicy(POLICIES.contact)}>Contact Us</button>
              </li>
            </ul>
          </div>
          <div>
            <h4>Need Help?</h4>
            <p className="footer-desc">Quick order help &amp; bulk gifting inquiries:</p>
            <a
              href="https://wa.me/919999999999?text=Hi%20Kiki%20Store!"
              target="_blank"
              rel="noopener noreferrer"
              className="whatsapp-btn"
            >
              💬 Chat on WhatsApp
            </a>
          </div>
        </div>
        <div className="container footer-bottom">
          <span>© 2026 Kiki Accessories. React + Vite Static UI.</span>
          <span>Payments ready for: UPI • Razorpay • Stripe • Cash on Delivery</span>
        </div>
      </footer>

      {/* Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        products={products}
        totals={cartTotals}
        appliedPromo={appliedPromo}
        onUpdateQty={updateCartQty}
        onApplyPromo={handleApplyPromo}
        onCheckout={() => {
          setIsCartOpen(false);
          setIsCheckoutOpen(true);
        }}
      />

      {/* Modals */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        total={cartTotals.total}
        onOrderSuccess={() => {
          setCart([]);
          setAppliedPromo(null);
        }}
      />

      <PolicyModal policy={activePolicy} onClose={() => setActivePolicy(null)} />

      {/* Toast Notification */}
      {toastMsg && <div className="toast">{toastMsg}</div>}
    </>
  );
}
