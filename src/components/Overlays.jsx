import React, { useMemo, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  CreditCard,
  Heart,
  Minus,
  Package,
  Plus,
  Search,
  Send,
  ShoppingBag,
  Sparkles,
  Star,
  Truck,
  X
} from "lucide-react";

export function ModalShell({ onClose, title, eyebrow, children, wide = false }) {
  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className={`modal-card ${wide ? "wide" : ""}`} onClick={(e) => e.stopPropagation()}>
        <div className="modal-head">
          <div>
            {eyebrow && <p className="eyebrow">{eyebrow}</p>}
            <h2>{title}</h2>
          </div>
          <button type="button" className="icon-button" onClick={onClose} aria-label="Close dialog">
            <X size={20} />
          </button>
        </div>
        <div className="modal-body">{children}</div>
      </div>
    </div>
  );
}

export function SearchModal({ products, onClose, onOpenProduct, onAddToCart }) {
  const [query, setQuery] = useState("");
  const trends = ["Vitamin C", "Cleanser", "Barrier", "SPF", "Eye Cream", "Set"];

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return products.slice(0, 6);
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.type.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.ingredients.some((i) => i.toLowerCase().includes(q)) ||
        (p.tag && p.tag.toLowerCase().includes(q))
    );
  }, [products, query]);

  return (
    <ModalShell onClose={onClose} eyebrow="VIKKY'S FACTORY SEARCH" title={<>Find your <em>formula.</em></>} wide>
      <div className="search-box">
        <Search size={18} />
        <input
          autoFocus
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search cleansers, niacinamide, SPF, sets..."
        />
        {query && (
          <button type="button" className="icon-button" onClick={() => setQuery("")} aria-label="Clear search">
            <X size={16} />
          </button>
        )}
      </div>

      <div className="trend-row">
        <span>TRENDING</span>
        {trends.map((t) => (
          <button key={t} type="button" className="trend-chip" onClick={() => setQuery(t)}>
            {t}
          </button>
        ))}
      </div>

      {results.length === 0 ? (
        <div className="modal-empty">
          <p>No formulas matched “{query}”. Try searching for <em>serum</em>, <em>clay</em>, or <em>hydration</em>.</p>
          <button type="button" className="pill-button dark" onClick={() => setQuery("")}>
            SHOW ALL PRODUCTS
          </button>
        </div>
      ) : (
        <div className="search-results">
          {results.map((item) => (
            <div className="search-result-row" key={item.id}>
              <img src={item.image} alt={item.name} onClick={() => { onOpenProduct(item); onClose(); }} />
              <div className="search-result-info" onClick={() => { onOpenProduct(item); onClose(); }}>
                <small>{item.category} · {item.size}</small>
                <strong>{item.name}</strong>
                <span>${item.price}.00</span>
              </div>
              <div className="search-result-actions">
                <button
                  type="button"
                  className="mini-btn ghost"
                  onClick={() => { onOpenProduct(item); onClose(); }}
                >
                  VIEW
                </button>
                <button
                  type="button"
                  className="mini-btn dark"
                  onClick={() => onAddToCart(item)}
                >
                  <Plus size={13} /> ADD
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </ModalShell>
  );
}

export function WishlistDrawer({ products, wishlistIds, onClose, onToggleWish, onAddToCart, onAddAll, onOpenProduct }) {
  const saved = products.filter((p) => wishlistIds.includes(p.id));
  return (
    <div className="drawer-backdrop" onClick={onClose}>
      <aside className="cart-drawer" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-head">
          <div>
            <p className="eyebrow">YOUR SAVED EDIT</p>
            <h2>Wishlist <em>({saved.length})</em></h2>
          </div>
          <button type="button" className="icon-button" onClick={onClose} aria-label="Close wishlist">
            <X />
          </button>
        </div>

        {saved.length === 0 ? (
          <div className="empty-cart">
            <div className="empty-flower"><Heart size={42} strokeWidth={1.2} /></div>
            <h3>Nothing saved<br /><em>just yet.</em></h3>
            <p>Tap the heart on any formula to keep your favorites right here.</p>
            <button type="button" className="pill-button dark" onClick={onClose}>
              CONTINUE BROWSING <ArrowUpRight size={16} />
            </button>
          </div>
        ) : (
          <>
            <div className="cart-items">
              {saved.map((item) => (
                <div className="cart-item" key={item.id}>
                  <img
                    src={item.image}
                    alt={item.name}
                    style={{ cursor: "pointer" }}
                    onClick={() => { onOpenProduct(item); onClose(); }}
                  />
                  <div className="cart-item-info">
                    <span>{item.type}</span>
                    <h3>
                      <button
                        type="button"
                        className="plain-link"
                        onClick={() => { onOpenProduct(item); onClose(); }}
                      >
                        {item.name}
                      </button>
                    </h3>
                    <b>${item.price}.00</b>
                    <div className="wish-item-actions">
                      <button type="button" className="mini-btn dark" onClick={() => onAddToCart(item)}>
                        <ShoppingBag size={12} /> MOVE TO BAG
                      </button>
                    </div>
                  </div>
                  <button
                    type="button"
                    className="remove-item"
                    onClick={() => onToggleWish(item.id)}
                  >
                    REMOVE
                  </button>
                </div>
              ))}
            </div>
            <div className="cart-summary">
              <button
                type="button"
                className="pill-button dark checkout"
                onClick={() => { onAddAll(saved); onClose(); }}
              >
                ADD ALL {saved.length} TO BAG <ArrowRight size={16} />
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}

export function QuickViewModal({ product, liked, onToggleWish, onClose, onAddToCart, onOpenFull }) {
  const [qty, setQty] = useState(1);
  const [variant, setVariant] = useState("standard");

  const unitPrice = variant === "refill" ? Math.round(product.price * 0.85) : product.price;

  return (
    <ModalShell onClose={onClose} eyebrow={product.type} title={product.name} wide>
      <div className="qv-grid">
        <div className={`qv-image ${product.color}`}>
          <img src={product.image} alt={product.name} />
          {product.tag && <span className="product-tag">{product.tag}</span>}
        </div>
        <div className="qv-info">
          <div className="qv-rating">
            <span className="stars">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={13} fill="currentColor" />
              ))}
            </span>
            <span>{product.rating.toFixed(1)} · {product.reviews} reviews</span>
          </div>

          <div className="detail-price">${unitPrice}.00 <span> / {variant === "refill" ? "Refill Pouch" : product.size}</span></div>
          <p className="detail-description">{product.description}</p>

          <div className="variant-row">
            <button
              type="button"
              className={`variant-pill ${variant === "standard" ? "active" : ""}`}
              onClick={() => setVariant("standard")}
            >
              <strong>Vessel · {product.size}</strong>
              <span>${product.price}.00</span>
            </button>
            <button
              type="button"
              className={`variant-pill ${variant === "refill" ? "active" : ""}`}
              onClick={() => setVariant("refill")}
            >
              <strong>Eco Refill (−15%)</strong>
              <span>${Math.round(product.price * 0.85)}.00</span>
            </button>
          </div>

          <div className="qv-buy-row">
            <div className="qty-control large">
              <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Decrease quantity">
                <Minus size={14} />
              </button>
              <span>{qty}</span>
              <button type="button" onClick={() => setQty((q) => q + 1)} aria-label="Increase quantity">
                <Plus size={14} />
              </button>
            </div>
            <button
              type="button"
              className="pill-button dark qv-add"
              onClick={() => {
                onAddToCart(product, qty, variant === "refill" ? "Eco Refill" : product.size, unitPrice);
                onClose();
              }}
            >
              ADD TO BAG — ${(unitPrice * qty).toFixed(2)}
            </button>
            <button
              type="button"
              className={`heart-inline ${liked ? "liked" : ""}`}
              onClick={() => onToggleWish(product.id)}
              aria-label="Toggle wishlist"
            >
              <Heart size={18} fill={liked ? "currentColor" : "none"} />
            </button>
          </div>

          <div className="qv-ingredients">
            <span>KEY BOTANICALS:</span> {product.ingredients.join(" · ")}
          </div>

          <button
            type="button"
            className="text-link qv-more"
            onClick={() => { onOpenFull(product); onClose(); }}
          >
            OPEN FULL PRODUCT PAGE <ArrowUpRight size={15} />
          </button>
        </div>
      </div>
    </ModalShell>
  );
}

export function SkinQuizModal({ products, onClose, onAddRoutine, onOpenProduct }) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({ skinType: "", goal: "", vibe: "" });

  const questions = [
    {
      key: "skinType",
      title: "How does your skin feel midday?",
      options: [
        { id: "dry", label: "Tight or thirsty", desc: "Loves creamy hydration & barrier support" },
        { id: "combo", label: "Balanced with shiny T-zone", desc: "Needs lightweight, breathable layers" },
        { id: "sensitive", label: "Delicate or easily flushed", desc: "Thrives with soothing, oat-rich calm" },
        { id: "oily", label: "Freshly dewy to oily", desc: "Enjoys clarifying clay & gentle mists" }
      ]
    },
    {
      key: "goal",
      title: "What's your main glow goal right now?",
      options: [
        { id: "glow", label: "Bright, glassy radiance", desc: "Vitamin C, niacinamide & soft luminosity" },
        { id: "barrier", label: "Calm, bouncy barrier", desc: "Ceramides, squalane & daily protection" },
        { id: "clarify", label: "Smooth, refined texture", desc: "Botanical clay & gentle enzyme polish" },
        { id: "restore", label: "Overnight deep recovery", desc: "Rich facial oils & silk peptides" }
      ]
    },
    {
      key: "vibe",
      title: "How much time do you have for your ritual?",
      options: [
        { id: "minimal", label: "2-minute essentials", desc: "Cleanse, hydrate & go" },
        { id: "balanced", label: "5-minute glow edit", desc: "A thoughtful layer for AM & PM" },
        { id: "spa", label: "Full Sunday spa moment", desc: "Mask, mist, oil & lock it all in" }
      ]
    }
  ];

  const recommended = useMemo(() => {
    const pickById = (id) => products.find((p) => p.id === id) || products[0];
    if (answers.goal === "clarify" || answers.skinType === "oily") {
      return [pickById(1), pickById(5), pickById(6)];
    }
    if (answers.goal === "restore") {
      return [pickById(1), pickById(8), pickById(7)];
    }
    if (answers.goal === "barrier" || answers.skinType === "sensitive") {
      return [pickById(1), pickById(2), pickById(4)];
    }
    return [pickById(1), pickById(3), pickById(2)];
  }, [answers, products]);

  const routineTotal = recommended.reduce((sum, p) => sum + p.price, 0);
  const discounted = Math.round(routineTotal * 0.85);

  const current = questions[step];

  return (
    <ModalShell
      onClose={onClose}
      eyebrow={step < 3 ? `SKIN QUIZ · STEP 0${step + 1} / 03` : "YOUR CURATED VIKKY'S FACTORY RITUAL"}
      title={step < 3 ? current.title : <>Meet your <em>match.</em></>}
      wide
    >
      {step < 3 ? (
        <>
          <div className="quiz-progress">
            <i style={{ width: `${((step + 1) / 3) * 100}%` }} />
          </div>
          <div className="quiz-options">
            {current.options.map((opt) => (
              <button
                key={opt.id}
                type="button"
                className={`quiz-option ${answers[current.key] === opt.id ? "active" : ""}`}
                onClick={() => {
                  setAnswers((prev) => ({ ...prev, [current.key]: opt.id }));
                  setStep((s) => s + 1);
                }}
              >
                <strong>{opt.label}</strong>
                <span>{opt.desc}</span>
              </button>
            ))}
          </div>
          {step > 0 && (
            <button type="button" className="text-link" onClick={() => setStep((s) => s - 1)}>
              ← PREVIOUS QUESTION
            </button>
          )}
        </>
      ) : (
        <div className="quiz-results">
          <p className="quiz-summary">
            Based on your answers (<strong>{answers.skinType || "balanced"}</strong> skin · <strong>{answers.goal || "glow"}</strong> focus), here is your 3-step Vikky's Factory edit — bundle all three for <strong>15% off</strong>.
          </p>
          <div className="quiz-grid">
            {recommended.map((p, idx) => (
              <div className="quiz-card" key={p.id}>
                <span className="quiz-step-label">STEP 0{idx + 1}</span>
                <img
                  src={p.image}
                  alt={p.name}
                  onClick={() => { onOpenProduct(p); onClose(); }}
                />
                <strong>{p.name}</strong>
                <small>${p.price}.00 · {p.size}</small>
              </div>
            ))}
          </div>
          <div className="quiz-actions">
            <button
              type="button"
              className="pill-button dark"
              onClick={() => {
                onAddRoutine(recommended);
                onClose();
              }}
            >
              ADD 3-STEP RITUAL — ${discounted}.00 (WAS ${routineTotal}) <ArrowRight size={16} />
            </button>
            <button type="button" className="text-link" onClick={() => setStep(0)}>
              RETAKE QUIZ
            </button>
          </div>
        </div>
      )}
    </ModalShell>
  );
}

export function JournalModal({ article, relatedProduct, onClose, onOpenProduct, onAddToCart }) {
  return (
    <ModalShell onClose={onClose} eyebrow={`${article.tag} · ${article.readTime}`} title={article.title} wide>
      <div className="article-hero-img">
        <img src={article.image} alt={article.title} />
      </div>
      <div className="article-body">
        {article.paragraphs.map((para, i) => (
          <p key={i}>{para}</p>
        ))}
      </div>
      {relatedProduct && (
        <div className="article-product-callout">
          <img src={relatedProduct.image} alt={relatedProduct.name} />
          <div>
            <small>FEATURED IN THIS NOTE</small>
            <strong>{relatedProduct.name}</strong>
            <span>${relatedProduct.price}.00 · {relatedProduct.size}</span>
          </div>
          <div className="article-callout-actions">
            <button type="button" className="mini-btn ghost" onClick={() => { onOpenProduct(relatedProduct); onClose(); }}>
              INSPECT
            </button>
            <button type="button" className="mini-btn dark" onClick={() => onAddToCart(relatedProduct)}>
              ADD TO BAG
            </button>
          </div>
        </div>
      )}
    </ModalShell>
  );
}

export function CheckoutModal({ cart, subtotal, discount, promoCode, onClose, onOrderComplete }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    address: "",
    city: "",
    postal: "",
    payment: "card"
  });
  const [error, setError] = useState("");
  const [orderId, setOrderId] = useState(null);

  const shipping = subtotal - discount >= 50 || subtotal === 0 ? 0 : 6;
  const total = Math.max(0, subtotal - discount + shipping);

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.includes("@") || !form.address.trim() || !form.city.trim()) {
      setError("Please fill in your name, valid email, street address, and city.");
      return;
    }
    setError("");
    const code = `VF-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderId(code);
    onOrderComplete(code);
  };

  if (orderId) {
    return (
      <ModalShell onClose={onClose} eyebrow="ORDER CONFIRMED" title={<>Thank you, <em>{form.name.split(" ")[0] || "friend"}.</em></>}>
        <div className="order-success">
          <CheckCircle2 size={52} className="success-icon" />
          <h3>Your Vikky's Factory order is being crafted.</h3>
          <p className="order-id-pill">ORDER #{orderId}</p>
          <p>We sent a demo receipt to <strong>{form.email}</strong>. Your botanicals will ship in recyclable honeycomb wrap within 24 hours.</p>
          <div className="order-success-meta">
            <span><Truck size={15} /> {shipping === 0 ? "Free Express Shipping" : "$6.00 Standard Shipping"}</span>
            <span><Package size={15} /> Total Paid: ${total.toFixed(2)}</span>
          </div>
          <button type="button" className="pill-button dark" onClick={onClose}>
            BACK TO STOREFRONT <ArrowRight size={16} />
          </button>
        </div>
      </ModalShell>
    );
  }

  return (
    <ModalShell onClose={onClose} eyebrow="SECURE CHECKOUT · DEMO" title={<>Complete your <em>ritual.</em></>} wide>
      <div className="checkout-grid">
        <form className="checkout-form" onSubmit={handlePlaceOrder}>
          <div className="form-group">
            <label htmlFor="co-name">FULL NAME</label>
            <input id="co-name" type="text" placeholder="Ananya Sharma" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          </div>
          <div className="form-group">
            <label htmlFor="co-email">EMAIL ADDRESS</label>
            <input id="co-email" type="email" placeholder="you@example.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          </div>
          <div className="form-group">
            <label htmlFor="co-addr">DELIVERY ADDRESS</label>
            <input id="co-addr" type="text" placeholder="42 Botanical Lane, Apt 4B" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} />
          </div>
          <div className="form-two">
            <div className="form-group">
              <label htmlFor="co-city">CITY</label>
              <input id="co-city" type="text" placeholder="Bengaluru" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} />
            </div>
            <div className="form-group">
              <label htmlFor="co-zip">POSTAL CODE</label>
              <input id="co-zip" type="text" placeholder="560001" value={form.postal} onChange={(e) => setForm({ ...form, postal: e.target.value })} />
            </div>
          </div>

          <div className="form-group">
            <label>PAYMENT METHOD</label>
            <div className="pay-methods">
              {[
                { id: "card", label: "Card" },
                { id: "upi", label: "UPI / Apple Pay" },
                { id: "cod", label: "Cash on Delivery" }
              ].map((m) => (
                <button
                  key={m.id}
                  type="button"
                  className={`pay-pill ${form.payment === m.id ? "active" : ""}`}
                  onClick={() => setForm({ ...form, payment: m.id })}
                >
                  <CreditCard size={14} /> {m.label}
                </button>
              ))}
            </div>
          </div>

          {error && <p className="form-error">{error}</p>}
          <button type="submit" className="pill-button dark checkout">
            PLACE ORDER — ${total.toFixed(2)} <ArrowRight size={16} />
          </button>
          <small className="demo-disclaimer">This is a storefront demo — no real payment is charged.</small>
        </form>

        <div className="checkout-summary">
          <h4>ORDER SUMMARY ({cart.reduce((n, i) => n + i.qty, 0)})</h4>
          <div className="co-items">
            {cart.map((item) => (
              <div className="co-item" key={item.cartKey || item.id}>
                <img src={item.image} alt={item.name} />
                <div>
                  <strong>{item.name}</strong>
                  <span>{item.variantLabel || item.size} × {item.qty}</span>
                </div>
                <b>${(item.price * item.qty).toFixed(2)}</b>
              </div>
            ))}
          </div>
          <div className="co-totals">
            <div><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
            {discount > 0 && (
              <div className="discount-line"><span>Promo ({promoCode})</span><span>−${discount.toFixed(2)}</span></div>
            )}
            <div><span>Shipping</span><span>{shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`}</span></div>
            <div className="co-grand"><strong>Total</strong><strong>${total.toFixed(2)}</strong></div>
          </div>
        </div>
      </div>
    </ModalShell>
  );
}

export function InfoModal({ type, onClose, onNotify }) {
  const [contact, setContact] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const copyCode = (code) => {
    navigator.clipboard?.writeText(code).catch(() => {});
    onNotify?.(`Promo code ${code} copied!`);
  };

  if (type === "contact") {
    return (
      <ModalShell onClose={onClose} eyebrow="GET IN TOUCH" title={<>Write to <em>Vikky's Factory.</em></>}>
        {sent ? (
          <div className="order-success">
            <CheckCircle2 size={46} className="success-icon" />
            <h3>Message received!</h3>
            <p>Our skin concierge replies within 1 business day at <strong>{contact.email}</strong>.</p>
            <button type="button" className="pill-button dark" onClick={onClose}>DONE</button>
          </div>
        ) : (
          <form
            className="checkout-form"
            onSubmit={(e) => {
              e.preventDefault();
              if (!contact.name.trim() || !contact.email.includes("@") || !contact.message.trim()) return;
              setSent(true);
            }}
          >
            <p className="info-lead">Questions about ingredients, your routine, or a batch order? We're happy to help.</p>
            <div className="form-group">
              <label htmlFor="ct-name">YOUR NAME</label>
              <input id="ct-name" required value={contact.name} onChange={(e) => setContact({ ...contact, name: e.target.value })} placeholder="Your name" />
            </div>
            <div className="form-group">
              <label htmlFor="ct-email">EMAIL</label>
              <input id="ct-email" type="email" required value={contact.email} onChange={(e) => setContact({ ...contact, email: e.target.value })} placeholder="you@example.com" />
            </div>
            <div className="form-group">
              <label htmlFor="ct-msg">MESSAGE</label>
              <textarea id="ct-msg" required rows="4" value={contact.message} onChange={(e) => setContact({ ...contact, message: e.target.value })} placeholder="Tell us about your skin goals or order..." />
            </div>
            <button type="submit" className="pill-button dark">
              <Send size={14} /> SEND MESSAGE
            </button>
          </form>
        )}
      </ModalShell>
    );
  }

  const contentMap = {
    shipping: {
      eyebrow: "SHIPPING & RETURNS",
      title: "Kind delivery, zero hassle.",
      items: [
        ["Free Shipping", "Orders over $50 qualify for complimentary carbon-neutral express shipping."],
        ["Processing Time", "Every Vikky's Factory order is packed fresh in recyclable honeycomb wrap within 24 hours."],
        ["30-Day Glow Guarantee", "Not in love with a texture? Return gently used vessels within 30 days for a full refund or swap."],
        ["Eco Refill Program", "Save 15% and cut packaging waste by 82% whenever you pick the Eco Refill variant."]
      ]
    },
    faq: {
      eyebrow: "FREQUENTLY ASKED QUESTIONS",
      title: "Everything you wanted to ask.",
      items: [
        ["Are all Vikky's Factory formulas vegan?", "Yes — 100% plant-derived botanicals, dermatologist-tested, and strictly cruelty-free."],
        ["How does the 3D product preview work?", "On desktop, move your cursor left or right to rotate the vessel 360°, and move up or down to open or close the lid! You can also click the status pill or drag the model directly."],
        ["Can I use a promo code?", "Yes! Try code VIKKY10 for 10% off your first order, or FACTORY15 for 15% off inside your bag."],
        ["Are products safe for sensitive skin?", "All core essentials are fragrance-light, pH-balanced, and formulated with calming oat, aloe, and ceramides."]
      ]
    },
    privacy: {
      eyebrow: "PRIVACY POLICY",
      title: "Your data stays yours.",
      items: [
        ["Local Demo Storage", "Your bag, wishlist, and newsletter state are stored locally in your browser via localStorage."],
        ["Zero Third-Party Tracking", "We never sell or share customer information with advertising networks."],
        ["Questions?", "Reach out anytime via our Contact Us form or hello@vikkysfactory.example."]
      ]
    },
    terms: {
      eyebrow: "TERMS OF SERVICE",
      title: "Simple, transparent terms.",
      items: [
        ["Small-Batch Craft", "Natural botanical pigments and scents may vary slightly from harvest to harvest."],
        ["Demo Storefront", "This interactive storefront showcases Vikky's Factory products and checkout flow without processing live charges."],
        ["Ingredient Safety", "Always patch test before introducing a new active serum or exfoliant into your daily ritual."]
      ]
    },
    promo: {
      eyebrow: "EXCLUSIVE OFFER",
      title: "Welcome to Vikky's Factory.",
      items: [
        ["Free Shipping over $50", "Automatically unlocked in your shopping bag with a live progress tracker."],
        ["10% Off First Order", "Apply code VIKKY10 in the shopping bag promo box."],
        ["15% Off Bundle Edit", "Complete the 3-step Skin Quiz or apply FACTORY15 for 15% off any order."]
      ]
    }
  };

  const data = contentMap[type] || contentMap.faq;

  return (
    <ModalShell onClose={onClose} eyebrow={data.eyebrow} title={data.title}>
      <div className="info-list">
        {data.items.map(([heading, copy]) => (
          <div className="info-row" key={heading}>
            <strong>{heading}</strong>
            <p>{copy}</p>
          </div>
        ))}
      </div>
      {(type === "promo" || type === "faq") && (
        <div className="promo-copy-row">
          <button type="button" className="promo-copy-btn" onClick={() => copyCode("VIKKY10")}>
            <Sparkles size={13} /> COPY VIKKY10 <Copy size={13} />
          </button>
          <button type="button" className="promo-copy-btn" onClick={() => copyCode("FACTORY15")}>
            <Check size={13} /> COPY FACTORY15 <Copy size={13} />
          </button>
        </div>
      )}
    </ModalShell>
  );
}
