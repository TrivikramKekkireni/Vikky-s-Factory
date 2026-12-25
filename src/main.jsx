import React, { useEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Box,
  Check,
  ChevronDown,
  Copy,
  Eye,
  Heart,
  Menu,
  Minus,
  Plus,
  Search,
  ShoppingBag,
  Sparkles,
  Star,
  X
} from "lucide-react";
import { CATEGORIES, JOURNAL_ARTICLES, PRODUCTS, PROMO_CODES } from "./data/storeData.js";
import Hero3DProduct from "./components/Hero3DProduct.jsx";
import {
  CheckoutModal,
  InfoModal,
  JournalModal,
  QuickViewModal,
  SearchModal,
  SkinQuizModal,
  WishlistDrawer
} from "./components/Overlays.jsx";
import "./styles.css";

function loadJSON(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function App() {
  const [page, setPage] = useState("home");
  const [selected, setSelected] = useState(PRODUCTS[1]);
  const [detailMediaMode, setDetailMediaMode] = useState("photo");
  const [detailQty, setDetailQty] = useState(1);
  const [detailVariant, setDetailVariant] = useState("standard");

  const [hero3dKey, setHero3dKey] = useState("moisturizer");
  const [homeTab, setHomeTab] = useState("FEATURED");

  const [cart, setCart] = useState(() => loadJSON("vf_cart", []));
  const [wishlist, setWishlist] = useState(() => loadJSON("vf_wishlist", [2, 3]));

  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [quizOpen, setQuizOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [activeArticle, setActiveArticle] = useState(null);
  const [infoModal, setInfoModal] = useState(null);

  const [promoInput, setPromoInput] = useState("");
  const [appliedPromo, setAppliedPromo] = useState("");

  const [mobileMenu, setMobileMenu] = useState(false);
  const [category, setCategory] = useState("ALL");
  const [shopSearch, setShopSearch] = useState("");
  const [sortBy, setSortBy] = useState("FEATURED");
  const [toast, setToast] = useState("");

  useEffect(() => {
    try {
      window.localStorage.setItem("vf_cart", JSON.stringify(cart));
    } catch {}
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem("vf_wishlist", JSON.stringify(wishlist));
    } catch {}
  }, [wishlist]);

  const count = cart.reduce((n, item) => n + item.qty, 0);
  const subtotal = cart.reduce((n, item) => n + item.price * item.qty, 0);
  const discountRate = appliedPromo ? PROMO_CODES[appliedPromo] || 0 : 0;
  const discount = subtotal * discountRate;
  const finalSubtotal = Math.max(0, subtotal - discount);

  const homeProducts = useMemo(() => {
    if (homeTab === "BESTSELLERS") return PRODUCTS.filter((p) => p.bestseller).slice(0, 6);
    if (homeTab === "NEW") return PRODUCTS.filter((p) => p.isNew).slice(0, 6);
    if (homeTab === "SETS & GIFTING") return PRODUCTS.filter((p) => p.category === "SETS" || p.category === "BODY & LIP" || p.category === "EYE CARE");
    return PRODUCTS.slice(0, 6);
  }, [homeTab]);

  const visibleProducts = useMemo(() => {
    const q = shopSearch.trim().toLowerCase();
    let list = PRODUCTS.filter((p) => {
      const catMatch = category === "ALL" || p.category === category;
      const searchMatch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.type.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.ingredients.some((i) => i.toLowerCase().includes(q));
      return catMatch && searchMatch;
    });

    if (sortBy === "LOW") list = [...list].sort((a, b) => a.price - b.price);
    else if (sortBy === "HIGH") list = [...list].sort((a, b) => b.price - a.price);
    else if (sortBy === "BESTSELLERS") list = [...list].sort((a, b) => Number(b.bestseller) - Number(a.bestseller) || b.reviews - a.reviews);
    else if (sortBy === "NEWEST") list = [...list].sort((a, b) => Number(b.isNew) - Number(a.isNew));
    return list;
  }, [category, shopSearch, sortBy]);

  function notify(message) {
    setToast(message);
    window.clearTimeout(window.__vfToast);
    window.__vfToast = window.setTimeout(() => setToast(""), 2500);
  }

  function addToCart(product, qty = 1, variantLabel = product.size, customPrice = product.price) {
    const cartKey = `${product.id}-${variantLabel}`;
    setCart((current) => {
      const found = current.find((item) => item.cartKey === cartKey);
      if (found) {
        return current.map((item) =>
          item.cartKey === cartKey ? { ...item, qty: item.qty + qty } : item
        );
      }
      return [
        ...current,
        { ...product, cartKey, variantLabel, price: customPrice, qty }
      ];
    });
    setCartOpen(true);
    notify(`${product.name} added to your bag`);
  }

  function addById(id) {
    const prod = PRODUCTS.find((p) => p.id === id);
    if (prod) addToCart(prod, 1);
  }

  function addMultipleToCart(list, applyBundlePromo = false) {
    setCart((current) => {
      let next = [...current];
      list.forEach((product) => {
        const cartKey = `${product.id}-${product.size}`;
        const found = next.find((item) => item.cartKey === cartKey);
        if (found) {
          next = next.map((item) =>
            item.cartKey === cartKey ? { ...item, qty: item.qty + 1 } : item
          );
        } else {
          next.push({ ...product, cartKey, variantLabel: product.size, qty: 1 });
        }
      });
      return next;
    });
    if (applyBundlePromo) setAppliedPromo("FACTORY15");
    setCartOpen(true);
    notify(applyBundlePromo ? "3-Step Ritual added with 15% off (FACTORY15)!" : `${list.length} saved items moved to your bag`);
  }

  function changeQty(cartKey, delta) {
    setCart((current) =>
      current
        .map((item) => (item.cartKey === cartKey ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0)
    );
  }

  function removeItem(cartKey) {
    setCart((current) => current.filter((item) => item.cartKey !== cartKey));
  }

  function toggleWish(id) {
    setWishlist((current) => {
      const exists = current.includes(id);
      const prod = PRODUCTS.find((p) => p.id === id);
      notify(exists ? `Removed ${prod?.name || "item"} from wishlist` : `Saved ${prod?.name || "item"} to wishlist`);
      return exists ? current.filter((x) => x !== id) : [...current, id];
    });
  }

  function openProduct(product) {
    setSelected(product);
    setDetailQty(1);
    setDetailVariant("standard");
    setDetailMediaMode(product.hero3dKey ? "3d" : "photo");
    setPage("product");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function inspectById(id) {
    const prod = PRODUCTS.find((p) => p.id === id);
    if (prod) openProduct(prod);
  }

  function go(next, sectionId = null) {
    setPage(next);
    setMobileMenu(false);
    if (sectionId) {
      window.setTimeout(() => {
        const el = document.getElementById(sectionId);
        el?.scrollIntoView({ behavior: "smooth" });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  function handleApplyPromo(e) {
    e.preventDefault();
    const code = promoInput.trim().toUpperCase();
    if (PROMO_CODES[code]) {
      setAppliedPromo(code);
      setPromoInput("");
      notify(`Promo ${code} applied (${PROMO_CODES[code] * 100}% off)!`);
    } else {
      notify("Try code VIKKY10 or FACTORY15");
    }
  }

  const detailPrice = detailVariant === "refill" ? Math.round(selected.price * 0.85) : selected.price;

  return (
    <div className="app">
      <button
        type="button"
        className="announcement"
        onClick={() => setInfoModal("promo")}
      >
        <span>✳</span> Free express shipping over $50 · Use <b>VIKKY10</b> for 10% off your first order <span>✳</span>
      </button>

      <header className="header">
        <button
          type="button"
          className="mobile-toggle icon-button"
          onClick={() => setMobileMenu(!mobileMenu)}
          aria-label="Toggle menu"
        >
          {mobileMenu ? <X size={21} /> : <Menu size={21} />}
        </button>

        <nav className={`nav-left ${mobileMenu ? "show" : ""}`}>
          <button type="button" onClick={() => go("shop")}>SHOP ALL ({PRODUCTS.length})</button>
          <button type="button" onClick={() => go("home", "ritual")}>PHILOSOPHY</button>
          <button type="button" onClick={() => go("home", "journal")}>JOURNAL</button>
        </nav>

        <button type="button" className="wordmark" onClick={() => go("home")}>
          Vikky's <em>Factory</em><span>✳</span>
        </button>

        <div className="nav-right">
          <button type="button" className="nav-about" onClick={() => setQuizOpen(true)}>
            SKIN QUIZ <ArrowUpRight size={13} />
          </button>
          <button
            type="button"
            className="nav-icon-btn"
            onClick={() => setSearchOpen(true)}
            aria-label="Search products"
          >
            <Search size={16} />
          </button>
          <button
            type="button"
            className="nav-icon-btn"
            onClick={() => setWishlistOpen(true)}
            aria-label="Open wishlist"
          >
            <Heart size={16} />
            {wishlist.length > 0 && <b className="badge-dot">{wishlist.length}</b>}
          </button>
          <button
            type="button"
            className="bag-button"
            onClick={() => setCartOpen(true)}
            aria-label="Open shopping bag"
          >
            <ShoppingBag size={15} />
            <span>BAG ({count})</span>
          </button>
        </div>
      </header>

      {/* ================= HOME PAGE ================= */}
      {page === "home" && (
        <main>
          <section className="hero">
            <div className="hero-copy">
              <p className="eyebrow">
                <span className="eyebrow-line" />
                VIKKY'S FACTORY · INTERACTIVE 3D ATELIER
              </p>
              <h1>
                Sculpted care,<br />
                <em>alive</em> in 3D.
              </h1>
              <p className="hero-desc">
                Move your cursor left or right to rotate our flagship vessels 360°, and glide up or down to open the lid and inspect the botanical texture inside.
              </p>
              <div className="hero-cta-row">
                <button type="button" className="pill-button dark" onClick={() => go("shop")}>
                  EXPLORE ALL {PRODUCTS.length} PRODUCTS <ArrowUpRight size={15} />
                </button>
                <button type="button" className="pill-button ghost" onClick={() => setQuizOpen(true)}>
                  <Sparkles size={14} /> FIND YOUR RITUAL
                </button>
              </div>
              <div className="hero-stats">
                <div>
                  <strong>{PRODUCTS.length}</strong>
                  <span>Botanical Formulas</span>
                </div>
                <div>
                  <strong>4.9★</strong>
                  <span>2,900+ Reviews</span>
                </div>
                <div>
                  <strong>100%</strong>
                  <span>Vegan & Refillable</span>
                </div>
              </div>
            </div>

            <Hero3DProduct
              activeKey={hero3dKey}
              onSelectKey={setHero3dKey}
              onAddProduct={addById}
              onInspectProduct={inspectById}
            />

            <div className="hero-side-label">CRAFTED IN SMALL BATCHES · VIKKY'S FACTORY</div>
          </section>

          <section className="trust-strip" aria-label="Brand values">
            <div className="trust-track">
              {[
                "INTERACTIVE 3D VESSELS",
                "DERMATOLOGIST TESTED",
                "REFILL & SAVE 15%",
                "CRUELTY FREE & VEGAN",
                "SMALL-BATCH BOTANICALS",
                "FREE SHIPPING OVER $50",
                "INTERACTIVE 3D VESSELS",
                "DERMATOLOGIST TESTED",
                "REFILL & SAVE 15%",
                "CRUELTY FREE & VEGAN",
                "SMALL-BATCH BOTANICALS",
                "FREE SHIPPING OVER $50"
              ].map((phrase, idx) => (
                <span key={idx}><b>✳</b>{phrase}</span>
              ))}
            </div>
          </section>

          <section className="featured section-wrap">
            <div className="section-heading">
              <div>
                <p className="eyebrow">CURATED SHELF</p>
                <h2>Your ritual, <em>elevated.</em></h2>
              </div>
              <button type="button" className="text-link" onClick={() => go("shop")}>
                VIEW ALL {PRODUCTS.length} ESSENTIALS <ArrowUpRight size={15} />
              </button>
            </div>

            <div className="home-tabs">
              {["FEATURED", "BESTSELLERS", "NEW", "SETS & GIFTING"].map((tab) => (
                <button
                  key={tab}
                  type="button"
                  className={`home-tab ${homeTab === tab ? "active" : ""}`}
                  onClick={() => setHomeTab(tab)}
                >
                  {tab}
                </button>
              ))}
            </div>

            <div className="product-grid">
              {homeProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  liked={wishlist.includes(product.id)}
                  onToggleWish={toggleWish}
                  onOpen={openProduct}
                  onQuickView={setQuickViewProduct}
                  onAdd={addToCart}
                />
              ))}
            </div>
          </section>

          <section className="ritual-steps">
            <div className="section-heading" style={{ marginBottom: 0 }}>
              <div>
                <p className="eyebrow">THE 3-STEP SYSTEM</p>
                <h2>Simple steps, <em>lasting</em> glow.</h2>
              </div>
              <button type="button" className="pill-button dark" onClick={() => addMultipleToCart([PRODUCTS[0], PRODUCTS[2], PRODUCTS[1]], true)}>
                ADD FULL RITUAL (−15%) <ArrowRight size={14} />
              </button>
            </div>
            <div className="ritual-grid">
              {[
                { step: "STEP 01 · CLEANSE", title: "Dew Drop Cleanser", copy: "Soft oat & aloe cushion removes daily buildup without tightness or stripping.", prod: PRODUCTS[0] },
                { step: "STEP 02 · TREAT", title: "Sunday Glow Serum", copy: "Golden Vitamin C and 5% niacinamide awaken dullness for glass-skin radiance.", prod: PRODUCTS[2] },
                { step: "STEP 03 · SEAL", title: "Cloud Nine Moisturizer", copy: "Triple ceramides and squalane lock in dewy bounce in our signature 3D ceramic jar.", prod: PRODUCTS[1] }
              ].map(({ step, title, copy, prod }) => (
                <div className="ritual-card" key={step}>
                  <span className="ritual-num">{step}</span>
                  <h3>{title}</h3>
                  <p>{copy}</p>
                  <div className="ritual-card-foot">
                    <span>${prod.price}.00 · {prod.size}</span>
                    <div style={{ display: "flex", gap: 6 }}>
                      <button type="button" className="mini-btn ghost" onClick={() => openProduct(prod)}>VIEW</button>
                      <button type="button" className="mini-btn dark" onClick={() => addToCart(prod)}>+ BAG</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="manifesto" id="ritual">
            <div className="manifesto-image">
              <img
                src="https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?auto=format&fit=crop&w=1100&q=85"
                alt="Vikky's Factory botanical skincare textures"
              />
            </div>
            <div className="manifesto-copy">
              <p className="eyebrow">A NOTE FROM VIKKY'S FACTORY</p>
              <h2>
                Less noise.<br />
                <em>More craft.</em>
              </h2>
              <p>
                Every vessel at Vikky's Factory starts with honest clinical botanicals and ends as an object you're proud to display on your vanity. No clutter, no harsh shortcuts — just thoughtful skincare built for real life.
              </p>
              <button type="button" className="text-link" onClick={() => setQuizOpen(true)}>
                TAKE THE 30-SECOND SKIN QUIZ <ArrowUpRight size={15} />
              </button>
              <span className="manifesto-flower" aria-hidden="true">✳</span>
            </div>
          </section>

          <section className="section-wrap" id="journal">
            <div className="section-heading">
              <div>
                <p className="eyebrow">THE FACTORY JOURNAL</p>
                <h2>Notes on <em>slow</em> skincare.</h2>
              </div>
              <button type="button" className="text-link" onClick={() => setActiveArticle(JOURNAL_ARTICLES[0])}>
                READ LATEST STORY <ArrowUpRight size={15} />
              </button>
            </div>
            <div className="journal-grid">
              {JOURNAL_ARTICLES.map((article) => (
                <button
                  key={article.id}
                  type="button"
                  className="journal-card"
                  onClick={() => setActiveArticle(article)}
                >
                  <div className="journal-card-img">
                    <img src={article.image} alt={article.title} />
                  </div>
                  <div className="journal-card-body">
                    <small>{article.tag} · {article.readTime}</small>
                    <h3>{article.title}</h3>
                    <p>{article.excerpt}</p>
                    <span>READ NOTE <ArrowUpRight size={13} /></span>
                  </div>
                </button>
              ))}
            </div>
          </section>

          <section className="quote-section">
            <p className="eyebrow">OUR PROMISE</p>
            <h2>
              “Great skin is never rushed.<br />
              <em>It's crafted gently, every day.”</em>
            </h2>
            <span>THE VIKKY'S FACTORY WAY</span>
          </section>

          <Newsletter onNotify={notify} />
        </main>
      )}

      {/* ================= SHOP PAGE ================= */}
      {page === "shop" && (
        <main className="shop-page section-wrap">
          <div className="shop-intro">
            <p className="eyebrow">THE COMPLETE VIKKY'S FACTORY COLLECTION</p>
            <h1>
              Good things for<br />
              <em>your skin.</em>
            </h1>
            <p>Browse all {PRODUCTS.length} small-batch formulas across cleansers, serums, masks, eye care, lip butter, and curated gift sets.</p>
          </div>

          <div className="shop-controls-bar">
            <div className="shop-search-inline">
              <Search size={15} />
              <input
                type="text"
                value={shopSearch}
                onChange={(e) => setShopSearch(e.target.value)}
                placeholder="Search products or ingredients..."
              />
              {shopSearch && (
                <button type="button" className="icon-button" onClick={() => setShopSearch("")} aria-label="Clear filter search">
                  <X size={14} />
                </button>
              )}
            </div>

            <div className="shop-sort-wrap">
              <span>{visibleProducts.length} PRODUCTS</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                aria-label="Sort products"
              >
                <option value="FEATURED">SORT: FEATURED</option>
                <option value="BESTSELLERS">BESTSELLERS FIRST</option>
                <option value="NEWEST">NEWEST ARRIVALS</option>
                <option value="LOW">PRICE: LOW → HIGH</option>
                <option value="HIGH">PRICE: HIGH → LOW</option>
              </select>
            </div>
          </div>

          <div className="shop-toolbar">
            <div className="filter-row">
              {CATEGORIES.map((c) => {
                const cnt = c === "ALL" ? PRODUCTS.length : PRODUCTS.filter((p) => p.category === c).length;
                return (
                  <button
                    key={c}
                    type="button"
                    className={category === c ? "filter active" : "filter"}
                    onClick={() => setCategory(c)}
                  >
                    {c} ({cnt})
                  </button>
                );
              })}
            </div>
          </div>

          {visibleProducts.length === 0 ? (
            <div className="shop-empty">
              <h3>No formulas matched your filters.</h3>
              <p>Try resetting your search or switching back to All products.</p>
              <button
                type="button"
                className="pill-button dark"
                onClick={() => { setCategory("ALL"); setShopSearch(""); }}
              >
                RESET FILTERS
              </button>
            </div>
          ) : (
            <div className="product-grid shop-grid">
              {visibleProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  liked={wishlist.includes(product.id)}
                  onToggleWish={toggleWish}
                  onOpen={openProduct}
                  onQuickView={setQuickViewProduct}
                  onAdd={addToCart}
                />
              ))}
            </div>
          )}

          <div className="shop-bottom-note">
            <Sparkles size={16} /> ALL {PRODUCTS.length} FORMULAS ARE VEGAN, REFILLABLE & SMALL-BATCH.
          </div>
        </main>
      )}

      {/* ================= PRODUCT DETAIL PAGE ================= */}
      {page === "product" && (
        <main className="product-page section-wrap">
          <button type="button" className="back-link" onClick={() => go("shop")}>
            <ArrowLeft size={15} /> BACK TO COLLECTION
          </button>

          <div className="product-detail">
            <div className="detail-media-wrap">
              {selected.hero3dKey && (
                <div className="media-toggle">
                  <button
                    type="button"
                    className={detailMediaMode === "3d" ? "active" : ""}
                    onClick={() => setDetailMediaMode("3d")}
                  >
                    <Box size={11} style={{ marginRight: 4, verticalAlign: "-1px" }} />
                    3D VIEW
                  </button>
                  <button
                    type="button"
                    className={detailMediaMode === "photo" ? "active" : ""}
                    onClick={() => setDetailMediaMode("photo")}
                  >
                    PHOTO
                  </button>
                </div>
              )}

              {detailMediaMode === "3d" && selected.hero3dKey ? (
                <div style={{ height: 580 }}>
                  <Hero3DProduct
                    activeKey={selected.hero3dKey}
                    compact
                    showControls={false}
                  />
                </div>
              ) : (
                <div className={`detail-image ${selected.color}`}>
                  <img src={selected.image} alt={selected.name} />
                  <span className="detail-image-note">VIKKY'S FACTORY · {selected.category}</span>
                </div>
              )}
            </div>

            <div className="detail-info">
              <p className="eyebrow">{selected.type}</p>
              <h1>
                {selected.name}
                <span className="detail-flower">✳</span>
              </h1>
              <div className="qv-rating">
                <span className="stars">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={13} fill="currentColor" />
                  ))}
                </span>
                <span>{selected.rating.toFixed(1)} · {selected.reviews} verified reviews</span>
              </div>

              <div className="detail-price">
                ${detailPrice}.00 <span> / {detailVariant === "refill" ? "Eco Refill Pouch" : selected.size}</span>
              </div>

              <p className="detail-description">{selected.description}</p>

              <div className="variant-row">
                <button
                  type="button"
                  className={`variant-pill ${detailVariant === "standard" ? "active" : ""}`}
                  onClick={() => setDetailVariant("standard")}
                >
                  <strong>Signature Vessel · {selected.size}</strong>
                  <span>${selected.price}.00</span>
                </button>
                <button
                  type="button"
                  className={`variant-pill ${detailVariant === "refill" ? "active" : ""}`}
                  onClick={() => setDetailVariant("refill")}
                >
                  <strong>Eco Refill Pouch (−15%)</strong>
                  <span>${Math.round(selected.price * 0.85)}.00</span>
                </button>
              </div>

              <div className="qv-buy-row">
                <div className="qty-control large">
                  <button
                    type="button"
                    onClick={() => setDetailQty((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                  >
                    <Minus size={14} />
                  </button>
                  <span>{detailQty}</span>
                  <button
                    type="button"
                    onClick={() => setDetailQty((q) => q + 1)}
                    aria-label="Increase quantity"
                  >
                    <Plus size={14} />
                  </button>
                </div>
                <button
                  type="button"
                  className="pill-button dark qv-add"
                  onClick={() =>
                    addToCart(
                      selected,
                      detailQty,
                      detailVariant === "refill" ? "Eco Refill" : selected.size,
                      detailPrice
                    )
                  }
                >
                  ADD TO BAG — ${(detailPrice * detailQty).toFixed(2)} <ArrowUpRight size={15} />
                </button>
                <button
                  type="button"
                  className={`heart-inline ${wishlist.includes(selected.id) ? "liked" : ""}`}
                  onClick={() => toggleWish(selected.id)}
                  aria-label="Save to wishlist"
                >
                  <Heart size={18} fill={wishlist.includes(selected.id) ? "currentColor" : "none"} />
                </button>
              </div>

              <p className="shipping-note">
                <Check size={15} /> Free express shipping on orders over $50 · 30-day glow guarantee
              </p>

              <div className="detail-divider" />
              <div className="detail-meta">
                <span>KEY BOTANICALS</span>
                <span>01 — 0{selected.ingredients.length}</span>
              </div>
              <ul className="ingredient-list">
                {selected.ingredients.map((item, i) => (
                  <li key={item}><span>0{i + 1}</span>{item}</li>
                ))}
              </ul>

              <div className="accordion">
                <details open>
                  <summary>HOW TO USE <ChevronDown size={15} /></summary>
                  <p>{selected.howToUse}</p>
                </details>
                <details>
                  <summary>THE DETAILS <ChevronDown size={15} /></summary>
                  <p>Crafted in small batches by Vikky's Factory. Dermatologist-tested, vegan, cruelty-free, and housed in infinitely recyclable vessels. Patch test before first use.</p>
                </details>
                <details>
                  <summary>SHIPPING & RETURNS <ChevronDown size={15} /></summary>
                  <p>Orders over $50 ship free with carbon-neutral delivery. Unused or gently tried products may be exchanged or returned within 30 days.</p>
                </details>
              </div>
            </div>
          </div>

          <section className="you-may-like">
            <div className="section-heading">
              <div>
                <p className="eyebrow">PAIR IT WITH</p>
                <h2>You may also <em>love.</em></h2>
              </div>
              <button type="button" className="text-link" onClick={() => go("shop")}>
                VIEW ALL {PRODUCTS.length} <ArrowUpRight size={14} />
              </button>
            </div>
            <div className="product-grid">
              {PRODUCTS.filter((p) => p.id !== selected.id).slice(0, 3).map((p) => (
                <ProductCard
                  key={p.id}
                  product={p}
                  liked={wishlist.includes(p.id)}
                  onToggleWish={toggleWish}
                  onOpen={openProduct}
                  onQuickView={setQuickViewProduct}
                  onAdd={addToCart}
                />
              ))}
            </div>
          </section>
        </main>
      )}

      {/* ================= FOOTER ================= */}
      <footer className="footer">
        <div className="footer-top">
          <div>
            <button type="button" className="wordmark footer-logo" onClick={() => go("home")}>
              Vikky's <em>Factory</em><span>✳</span>
            </button>
            <p>
              Small-batch botanical craft.<br />
              Designed to be experienced in 3D.
            </p>
          </div>
          <div className="footer-links">
            <div>
              <span>EXPLORE</span>
              <button type="button" onClick={() => go("shop")}>Shop all ({PRODUCTS.length})</button>
              <button type="button" onClick={() => setQuizOpen(true)}>Skin ritual quiz</button>
              <button type="button" onClick={() => go("home", "ritual")}>Our philosophy</button>
              <button type="button" onClick={() => go("home", "journal")}>The journal</button>
            </div>
            <div>
              <span>SUPPORT</span>
              <button type="button" onClick={() => setInfoModal("shipping")}>Shipping & returns</button>
              <button type="button" onClick={() => setInfoModal("faq")}>FAQs & 3D guide</button>
              <button type="button" onClick={() => setInfoModal("promo")}>Promo codes</button>
              <button type="button" onClick={() => setInfoModal("contact")}>Contact concierge</button>
            </div>
            <div>
              <span>CONNECT</span>
              <a href="https://instagram.com" target="_blank" rel="noreferrer">Instagram ↗</a>
              <a href="https://pinterest.com" target="_blank" rel="noreferrer">Pinterest ↗</a>
              <a href="https://tiktok.com" target="_blank" rel="noreferrer">TikTok ↗</a>
              <a href="mailto:hello@vikkysfactory.example">hello@vikkysfactory.example</a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 VIKKY'S FACTORY</span>
          <span>CRAFTED WITH BOTANICAL CARE ✳</span>
          <div className="footer-legal">
            <button type="button" onClick={() => setInfoModal("privacy")}>PRIVACY</button>
            <span>·</span>
            <button type="button" onClick={() => setInfoModal("terms")}>TERMS</button>
          </div>
        </div>
      </footer>

      {/* ================= CART DRAWER ================= */}
      {cartOpen && (
        <div className="drawer-backdrop" onClick={() => setCartOpen(false)}>
          <aside className="cart-drawer" onClick={(e) => e.stopPropagation()}>
            <div className="drawer-head">
              <div>
                <p className="eyebrow">VIKKY'S FACTORY BAG</p>
                <h2>Your bag <em>({count})</em></h2>
              </div>
              <button type="button" className="icon-button" onClick={() => setCartOpen(false)} aria-label="Close bag">
                <X />
              </button>
            </div>

            {cart.length === 0 ? (
              <div className="empty-cart">
                <div className="empty-flower">✳</div>
                <h3>
                  Your bag is taking<br />
                  <em>a little breather.</em>
                </h3>
                <p>Explore {PRODUCTS.length} small-batch formulas crafted for your skin.</p>
                <button
                  type="button"
                  className="pill-button dark"
                  onClick={() => { setCartOpen(false); go("shop"); }}
                >
                  EXPLORE PRODUCTS <ArrowUpRight size={15} />
                </button>
              </div>
            ) : (
              <>
                <div className="cart-items">
                  {cart.map((item) => (
                    <div className="cart-item" key={item.cartKey}>
                      <img src={item.image} alt={item.name} />
                      <div className="cart-item-info">
                        <span>{item.variantLabel || item.size}</span>
                        <h3>{item.name}</h3>
                        <b>${item.price}.00</b>
                        <div className="qty-control">
                          <button type="button" onClick={() => changeQty(item.cartKey, -1)} aria-label="Decrease quantity">
                            <Minus size={13} />
                          </button>
                          <span>{item.qty}</span>
                          <button type="button" onClick={() => changeQty(item.cartKey, 1)} aria-label="Increase quantity">
                            <Plus size={13} />
                          </button>
                        </div>
                      </div>
                      <button type="button" className="remove-item" onClick={() => removeItem(item.cartKey)}>
                        REMOVE
                      </button>
                    </div>
                  ))}
                </div>

                <div className="cart-summary">
                  <div className="shipping-progress">
                    <span>
                      {finalSubtotal >= 50
                        ? "You've unlocked free express shipping!"
                        : `You're $${(50 - finalSubtotal).toFixed(2)} away from free shipping`}
                    </span>
                    <div>
                      <i style={{ width: `${Math.min((finalSubtotal / 50) * 100, 100)}%` }} />
                    </div>
                  </div>

                  {appliedPromo ? (
                    <div className="promo-applied">
                      <span><Check size={13} /> {appliedPromo} applied (−{discountRate * 100}%)</span>
                      <button type="button" onClick={() => setAppliedPromo("")}>Remove</button>
                    </div>
                  ) : (
                    <form className="promo-bar" onSubmit={handleApplyPromo}>
                      <input
                        type="text"
                        placeholder="Promo code (VIKKY10)"
                        value={promoInput}
                        onChange={(e) => setPromoInput(e.target.value)}
                      />
                      <button type="submit" className="mini-btn dark">APPLY</button>
                    </form>
                  )}

                  <div className="subtotal">
                    <span>SUBTOTAL</span>
                    <strong>${subtotal.toFixed(2)}</strong>
                  </div>
                  {discount > 0 && (
                    <div className="subtotal discount-line">
                      <span>DISCOUNT ({appliedPromo})</span>
                      <strong>−${discount.toFixed(2)}</strong>
                    </div>
                  )}
                  <p>Shipping and taxes calculated at checkout.</p>
                  <button
                    type="button"
                    className="pill-button dark checkout"
                    onClick={() => { setCartOpen(false); setCheckoutOpen(true); }}
                  >
                    CONTINUE TO CHECKOUT · ${finalSubtotal.toFixed(2)} <ArrowRight size={15} />
                  </button>
                  <span className="secure-note">CRAFTED FRESH AT VIKKY'S FACTORY ✳</span>
                </div>
              </>
            )}
          </aside>
        </div>
      )}

      {/* ================= MODALS & DRAWERS ================= */}
      {wishlistOpen && (
        <WishlistDrawer
          products={PRODUCTS}
          wishlistIds={wishlist}
          onClose={() => setWishlistOpen(false)}
          onToggleWish={toggleWish}
          onAddToCart={(p) => addToCart(p, 1)}
          onAddAll={(list) => addMultipleToCart(list, false)}
          onOpenProduct={openProduct}
        />
      )}

      {searchOpen && (
        <SearchModal
          products={PRODUCTS}
          onClose={() => setSearchOpen(false)}
          onOpenProduct={openProduct}
          onAddToCart={(p) => addToCart(p, 1)}
        />
      )}

      {quickViewProduct && (
        <QuickViewModal
          product={quickViewProduct}
          liked={wishlist.includes(quickViewProduct.id)}
          onToggleWish={toggleWish}
          onClose={() => setQuickViewProduct(null)}
          onAddToCart={addToCart}
          onOpenFull={openProduct}
        />
      )}

      {quizOpen && (
        <SkinQuizModal
          products={PRODUCTS}
          onClose={() => setQuizOpen(false)}
          onAddRoutine={(list) => addMultipleToCart(list, true)}
          onOpenProduct={openProduct}
        />
      )}

      {activeArticle && (
        <JournalModal
          article={activeArticle}
          relatedProduct={PRODUCTS.find((p) => p.id === activeArticle.relatedProductId)}
          onClose={() => setActiveArticle(null)}
          onOpenProduct={openProduct}
          onAddToCart={(p) => addToCart(p, 1)}
        />
      )}

      {checkoutOpen && (
        <CheckoutModal
          cart={cart}
          subtotal={subtotal}
          discount={discount}
          promoCode={appliedPromo}
          onClose={() => setCheckoutOpen(false)}
          onOrderComplete={(code) => {
            setCart([]);
            setAppliedPromo("");
            notify(`Order #${code} confirmed!`);
          }}
        />
      )}

      {infoModal && (
        <InfoModal
          type={infoModal}
          onClose={() => setInfoModal(null)}
          onNotify={notify}
        />
      )}

      {toast && (
        <div className="toast" role="status">
          <Check size={15} />
          {toast}
        </div>
      )}
    </div>
  );
}

/* 3D Perspective-Tilt Product Card */
function ProductCard({ product, liked, onToggleWish, onOpen, onQuickView, onAdd }) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 8, ry: x * 10 });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0 });

  return (
    <article className="product-card">
      <div
        className={`product-image ${product.color}`}
        style={{
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`
        }}
        onMouseMove={handleMove}
        onMouseLeave={resetTilt}
        onClick={() => onOpen(product)}
        role="button"
        tabIndex="0"
        onKeyDown={(e) => e.key === "Enter" && onOpen(product)}
      >
        <img src={product.image} alt={product.name} loading="lazy" />
        {product.tag && <span className="product-tag">{product.tag}</span>}
        <div className="card-floating-btns">
          <button
            type="button"
            className={`heart-button ${liked ? "liked" : ""}`}
            onClick={(e) => { e.stopPropagation(); onToggleWish(product.id); }}
            aria-label={`Save ${product.name} to wishlist`}
          >
            <Heart size={16} fill={liked ? "currentColor" : "none"} />
          </button>
          <button
            type="button"
            className="eye-button"
            onClick={(e) => { e.stopPropagation(); onQuickView(product); }}
            aria-label={`Quick view ${product.name}`}
          >
            <Eye size={15} />
          </button>
        </div>
        <button
          type="button"
          className="quick-add"
          onClick={(e) => { e.stopPropagation(); onAdd(product, 1); }}
        >
          QUICK ADD <Plus size={14} />
        </button>
      </div>

      <div className="product-card-info">
        <div>
          <p>{product.type}</p>
          <h3>
            <button type="button" onClick={() => onOpen(product)}>{product.name}</button>
          </h3>
        </div>
        <strong>${product.price}.00</strong>
      </div>
      <div className="product-meta-row">
        <span className="product-size">{product.size}</span>
        <span className="mini-stars">
          <Star size={11} fill="currentColor" /> {product.rating.toFixed(1)}
        </span>
      </div>
    </article>
  );
}

function Newsletter({ onNotify }) {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(() => loadJSON("vf_newsletter", false));

  const copyWelcome = () => {
    navigator.clipboard?.writeText("VIKKY10").catch(() => {});
    onNotify("Copied code VIKKY10 to clipboard!");
  };

  return (
    <section className="newsletter">
      <div>
        <p className="eyebrow">A NOTE, NOW AND THEN</p>
        <h2>
          Good things in<br />
          <em>your inbox.</em>
        </h2>
      </div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (email.includes("@")) {
            setDone(true);
            try { window.localStorage.setItem("vf_newsletter", "true"); } catch {}
            onNotify("Welcome! Use VIKKY10 for 10% off.");
          }
        }}
      >
        <label htmlFor="email">Small-batch drops, skin notes, and 10% off your first Vikky's Factory order.</label>
        <div className="email-field">
          <input
            id="email"
            type="email"
            required
            placeholder="Your email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <button type="submit" aria-label="Subscribe">
            <ArrowRight size={19} />
          </button>
        </div>
        {done ? (
          <span className="success-message">
            <Check size={14} /> You're on the list! Use code
            <button type="button" className="promo-copy-btn" onClick={copyWelcome} style={{ padding: "3px 9px", fontSize: 9 }}>
              VIKKY10 <Copy size={11} />
            </button>
          </span>
        ) : (
          <small>Unsubscribe anytime — zero spam, just good skin notes.</small>
        )}
      </form>
    </section>
  );
}

createRoot(document.getElementById("root")).render(<App />);
