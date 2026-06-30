(function () {
  const data = window.MV_DATA;
  const icon = window.MV_ICON;
  const products = data.products;
  const collections = data.collections;
  const page = document.body.dataset.page || "home";
  const params = new URLSearchParams(window.location.search);
  const cartKey = "mv-cart";
  const wishlistKey = "mv-wishlist";
  const recentKey = "mv-recent";
  const shopPageSize = 24;

  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));
  const productById = (id) => products.find((product) => product.id === id) || products[0];
  const currency = (value) => `$${Number(value).toLocaleString("en-US")}`;
  const pageName = () => window.location.pathname.split("/").pop() || "index.html";
  const productUrl = (product) => `product.html?product=${encodeURIComponent(product.id)}`;
  const productImage = (product) => product.imageUrl || product.image;
  const productNotes = (product) =>
    product.notes || [product.topNotes?.[0], product.heartNotes?.[0], product.baseNotes?.[0]].filter(Boolean);
  const categoryText = (product) => product.categoryLabel || product.category;
  const compactBrand = () => data.brand?.name || "Hakim shop";

  const escapeHtml = (value) =>
    String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");

  function brandLogo(className = "") {
    const label = compactBrand();
    return `
      <span class="brand-logo ${className}" data-brand-logo>
        <!-- REPLACE WITH ACTUAL LOGO AND BRAND NAME -->
        <span class="logo-icon brand-mark" aria-hidden="true">${escapeHtml(data.brand.logoIcon || "BR")}</span>
        <span class="brand-name brand-text">${escapeHtml(label)}</span>
      </span>`;
  }

  function readJson(key, fallback) {
    try {
      return JSON.parse(localStorage.getItem(key)) || fallback;
    } catch (error) {
      return fallback;
    }
  }

  function writeJson(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  }

  function getCart() {
    return readJson(cartKey, []);
  }

  function setCart(cart) {
    writeJson(cartKey, cart);
    updateHeaderCounts();
  }

  function getWishlist() {
    return readJson(wishlistKey, []);
  }

  function setWishlist(wishlist) {
    writeJson(wishlistKey, wishlist);
    updateHeaderCounts();
  }

  function addToCart(id, quantity = 1) {
    const cart = getCart();
    const existing = cart.find((item) => item.id === id);
    if (existing) {
      existing.quantity += quantity;
    } else {
      cart.push({ id, quantity });
    }
    setCart(cart);
    toast(`${productById(id).name} added to your cart.`);
  }

  function toggleWishlist(id) {
    const wishlist = getWishlist();
    const exists = wishlist.includes(id);
    const next = exists ? wishlist.filter((item) => item !== id) : wishlist.concat(id);
    setWishlist(next);
    $$(`[data-wishlist="${id}"]`).forEach((button) => button.setAttribute("aria-pressed", String(!exists)));
    toast(exists ? `${productById(id).name} removed from wishlist.` : `${productById(id).name} saved to wishlist.`);
    if (page === "wishlist") renderPage();
  }

  function toast(message) {
    const region = $("#toast-region");
    if (!region) return;
    const item = document.createElement("div");
    item.className = "toast";
    item.textContent = message;
    region.appendChild(item);
    window.setTimeout(() => item.classList.add("is-visible"), 10);
    window.setTimeout(() => {
      item.classList.remove("is-visible");
      window.setTimeout(() => item.remove(), 240);
    }, 3200);
  }

  function updateHeaderCounts() {
    const cartCount = getCart().reduce((sum, item) => sum + item.quantity, 0);
    const wishCount = getWishlist().length;
    $$("[data-cart-count]").forEach((node) => {
      node.textContent = cartCount;
      node.hidden = cartCount === 0;
    });
    $$("[data-wishlist-count]").forEach((node) => {
      node.textContent = wishCount;
      node.hidden = wishCount === 0;
    });
  }

  function renderHeader() {
    const header = $("#site-header");
    const current = pageName();
    const currentGender = params.get("gender");
    const currentCategory = params.get("category");
    const renderMenuItem = (item, index) => {
      if (!item.menu) {
        return `
          <li class="nav-item">
            <a class="nav-link" href="${item.href}" ${current === item.href ? 'aria-current="page"' : ""}>${escapeHtml(item.label)}</a>
          </li>`;
      }
      const menuId = `mega-${item.label.toLowerCase()}`;
      const isActive = currentGender === item.label;
      return `
        <li class="nav-item has-mega nav-${item.label.toLowerCase()} ${isActive ? "is-current" : ""}" data-nav-item>
          <button class="nav-link nav-disclosure" type="button" aria-expanded="false" aria-controls="${menuId}" data-nav-disclosure>
            <span>${escapeHtml(item.label)}</span>
            ${icon("chevron")}
          </button>
          <div class="mega-menu" id="${menuId}" role="region" aria-label="${escapeHtml(item.label)} perfume menu">
            <div class="mega-menu-inner">
              <div class="mega-intro">
                <span class="eyebrow">${escapeHtml(item.label)} Edit</span>
                <p>Shop full bottles, niche fragrances, travel decants, and gift-ready packs.</p>
                <a class="text-link" href="${item.href}">View all ${escapeHtml(item.label)} ${icon("arrow")}</a>
              </div>
              <div class="mega-list">
                ${item.menu
                  .map((group) => {
                    const active = currentGender === item.label && currentCategory === group.label;
                    if (group.children) {
                      return `
                        <div class="mega-group">
                          <a class="mega-heading" href="${group.href}">${escapeHtml(group.label)}</a>
                          <div class="mega-subgrid">
                            ${group.children
                              .map(
                                (child) =>
                                  `<a href="${child.href}" ${currentGender === item.label && currentCategory === `Decants ${child.label}` ? 'aria-current="page"' : ""}>${escapeHtml(child.label)}</a>`
                              )
                              .join("")}
                          </div>
                        </div>`;
                    }
                    return `<a class="mega-card" href="${group.href}" ${active ? 'aria-current="page"' : ""}><span>${escapeHtml(group.label)}</span><small>${index === 1 ? "Polished masculine wardrobe" : "Elegant feminine wardrobe"}</small></a>`;
                  })
                  .join("")}
              </div>
            </div>
          </div>
        </li>`;
    };
    header.innerHTML = `
      <header class="site-header" data-header>
        <div class="announcement" role="status">
          <span>Complimentary shipping over $120</span>
          <span>5ml and 10ml decants available</span>
          <span>Curated luxury fragrance concierge</span>
        </div>
        <nav class="nav-shell" aria-label="Primary navigation">
          <a class="brand" href="index.html" aria-label="${escapeHtml(compactBrand())} home">
            ${brandLogo()}
          </a>
          <button class="icon-button nav-toggle" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="primary-navigation" data-menu-toggle>
            ${icon("menu")}
          </button>
          <ul class="nav-links" id="primary-navigation" data-nav-links>
            ${data.nav.map(renderMenuItem).join("")}
            <li class="mobile-utility-links" aria-label="Additional navigation">
              ${data.utilityNav.map((item) => `<a href="${item.href}" ${current === item.href ? 'aria-current="page"' : ""}>${escapeHtml(item.label)}</a>`).join("")}
            </li>
          </ul>
          <div class="nav-actions">
            <button class="icon-button" type="button" aria-label="Search fragrances" data-open-search>${icon("search")}</button>
            <a class="icon-button count-button" href="wishlist.html" aria-label="Wishlist">
              ${icon("heart")}<span class="count-pill" data-wishlist-count hidden>0</span>
            </a>
            <a class="icon-button count-button" href="cart.html" aria-label="Cart">
              ${icon("bag")}<span class="count-pill" data-cart-count hidden>0</span>
            </a>
            <a class="account-link" href="login.html">${icon("user")}<span>Account</span></a>
          </div>
        </nav>
      </header>`;
    updateHeaderCounts();
  }

  function renderFooter() {
    $("#site-footer").innerHTML = `
      <footer class="site-footer">
        <section class="footer-cta" aria-labelledby="footer-title">
          <div>
            <p class="eyebrow">Concierge Access</p>
            <h2 id="footer-title">Find the bottle people remember you by.</h2>
          </div>
          <a class="btn btn-light" href="shop.html">Shop the fragrance wardrobe ${icon("arrow")}</a>
        </section>
        <div class="footer-grid">
          <div>
            <a class="brand footer-brand" href="index.html">${brandLogo("footer-logo")}</a>
            <p>A modular luxury fragrance storefront prepared for final brand identity, photography, and commerce integration.</p>
            <div class="social-row">
              <a href="https://www.instagram.com/" aria-label="${escapeHtml(compactBrand())} Instagram">${icon("instagram")}</a>
              <a href="contact.html" aria-label="Email ${escapeHtml(compactBrand())}">${icon("mail")}</a>
            </div>
          </div>
          <div>
            <h3>Shop</h3>
            <a href="shop.html">All Fragrances</a>
            <a href="shop.html?gender=Men">Men</a>
            <a href="shop.html?gender=Women">Women</a>
            <a href="shop.html?category=Packs">Packs</a>
          </div>
          <div>
            <h3>Client Care</h3>
            <a href="faq.html">FAQ</a>
            <a href="contact.html">Contact</a>
            <a href="privacy.html">Privacy Policy</a>
            <a href="terms.html">Terms and Conditions</a>
          </div>
          <div>
            <h3>Visit</h3>
            <p>Private concierge support for recommendations, decant selection, and gifting.</p>
            <a href="mailto:${data.brand.email}">${data.brand.email}</a>
            <a href="tel:+12125550148">${data.brand.phone}</a>
          </div>
        </div>
        <div class="footer-bottom">
          <span>Copyright <span data-year></span> ${data.brand.name}. All rights reserved.</span>
          <span>Brand placeholder isolated for one-location replacement.</span>
        </div>
      </footer>`;
    $$("[data-year]").forEach((node) => (node.textContent = new Date().getFullYear()));
  }

  function ratingMarkup(rating, reviews) {
    const rounded = Math.round(rating);
    return `
      <div class="rating" aria-label="${rating} out of 5 stars from ${reviews} reviews">
        ${[1, 2, 3, 4, 5].map((n) => `<span class="${n <= rounded ? "is-filled" : ""}">${icon("star")}</span>`).join("")}
        <span>${rating} (${reviews})</span>
      </div>`;
  }

  function productCard(product, options = {}) {
    const wishlist = getWishlist();
    const imageLoading = options.eager ? "eager" : "lazy";
    const image = productImage(product);
    const notes = productNotes(product).slice(0, 3).join(", ");
    return `
      <article class="product-card" data-product-card data-reveal>
        <div class="product-media">
          <a href="${productUrl(product)}" aria-label="View ${escapeHtml(product.name)}">
            <img src="${image}" alt="${escapeHtml(product.alt || product.name)}" loading="${imageLoading}" decoding="async" width="900" height="1100" sizes="(max-width: 560px) 100vw, (max-width: 1100px) 50vw, 25vw">
          </a>
          <span class="product-badge">${escapeHtml(product.badge)}</span>
          <button class="icon-button wishlist-button" type="button" aria-label="Save ${escapeHtml(product.name)} to wishlist" aria-pressed="${wishlist.includes(product.id)}" data-wishlist="${product.id}">
            ${icon("heart")}
          </button>
        </div>
        <div class="product-copy">
          <p class="product-family">${escapeHtml(product.brand)} / ${escapeHtml(categoryText(product))}</p>
          <h3><a href="${productUrl(product)}">${escapeHtml(product.name)}</a></h3>
          <p>${escapeHtml(product.tagline)}</p>
          <div class="product-mini-meta" aria-label="Product attributes">
            <span>${escapeHtml(product.gender)}</span>
            <span>${escapeHtml(product.size)}</span>
            <span>${escapeHtml(product.season)}</span>
          </div>
          <p class="product-notes">${escapeHtml(notes)}</p>
          ${ratingMarkup(product.rating, product.reviews)}
          <div class="product-card-bottom">
            <div>
              <strong>${currency(product.price)}</strong>
              ${product.oldPrice ? `<s>${currency(product.oldPrice)}</s>` : ""}
            </div>
            <button class="btn btn-compact" type="button" data-add-cart="${product.id}">Add ${icon("bag")}</button>
          </div>
          <div class="product-actions">
            <button class="btn btn-secondary btn-card-action" type="button" data-quick-view="${product.id}">Quick View</button>
            <a class="btn btn-secondary btn-card-action" href="${productUrl(product)}">View Details</a>
          </div>
        </div>
      </article>`;
  }

  function productGrid(list, options = {}) {
    return `<div class="product-grid">${list.map((product, index) => productCard(product, { eager: options.eagerFirst && index < 2 })).join("")}</div>`;
  }

  function collectionCard(collection, index) {
    return `
      <article class="collection-panel collection-panel-${index + 1}" data-reveal>
        <img src="${collection.image}" alt="${escapeHtml(collection.name)} collection visual" loading="lazy" width="1000" height="760">
        <div>
          <p class="eyebrow">Collection ${String(index + 1).padStart(2, "0")}</p>
          <h3>${escapeHtml(collection.name)}</h3>
          <p>${escapeHtml(collection.copy)}</p>
          <a class="text-link" href="${collection.href}">Explore ${icon("arrow")}</a>
        </div>
      </article>`;
  }

  function guaranteeGrid() {
    return `
      <div class="guarantee-grid">
        ${data.guarantees
          .map(
            (item) => `
          <article class="guarantee-item" data-reveal>
            <span class="icon-medallion">${icon(item.icon)}</span>
            <h3>${escapeHtml(item.title)}</h3>
            <p>${escapeHtml(item.copy)}</p>
          </article>`
          )
          .join("")}
      </div>`;
  }

  function faqList(limit) {
    const faqs = limit ? data.faqs.slice(0, limit) : data.faqs;
    return `
      <div class="faq-list">
        ${faqs
          .map(
            (faq, index) => `
          <details ${index === 0 ? "open" : ""} data-reveal>
            <summary>${escapeHtml(faq.q)} <span>${icon("chevron")}</span></summary>
            <p>${escapeHtml(faq.a)}</p>
          </details>`
          )
          .join("")}
      </div>`;
  }

  function renderHome() {
    const bestSellers = products.filter((product) => product.bestSeller).slice(0, 4);
    const newArrivals = products.filter((product) => product.isNew).slice(0, 4);
    const editorsChoice = products
      .filter((product) => product.category === "Niche Perfumes" && product.rating >= 4.8)
      .slice(0, 4);
    const categories = [
      ["Complete Perfumes", "Full-size icons for a permanent signature.", "shop.html?category=Complete%20Perfumes"],
      ["Niche Perfumes", "Collector fragrances with distinctive drydowns.", "shop.html?category=Niche%20Perfumes"],
      ["5ml Decants", "Skin-test before committing to the bottle.", "shop.html?category=Decants%205ml"],
      ["10ml Decants", "Travel-friendly formats for repeat testing.", "shop.html?category=Decants%2010ml"],
      ["Packs", "Gift-ready discovery edits and wardrobe sets.", "shop.html?category=Packs"],
    ];
    $("#main").innerHTML = `
      <section class="hero" aria-labelledby="home-title">
        <div class="hero-copy" data-reveal>
          <p class="eyebrow">Luxury fragrance concierge</p>
          <h1 id="home-title">A fragrance wardrobe for entrances, exits, and everything remembered after.</h1>
          <p class="hero-lede">Explore complete bottles, niche icons, precise decants, and gift-ready packs through a storefront prepared for a premium fragrance house.</p>
          <div class="hero-actions">
            <a class="btn btn-primary" href="shop.html?sort=best">Shop Best Sellers ${icon("arrow")}</a>
            <a class="btn btn-secondary" href="categories.html">Explore Categories</a>
          </div>
          <dl class="hero-proof" aria-label="${escapeHtml(compactBrand())} trust highlights">
            <div><dt>360</dt><dd>curated products</dd></div>
            <div><dt>5ml</dt><dd>entry decants</dd></div>
            <div><dt>100%</dt><dd>brand-ready UI</dd></div>
          </dl>
        </div>
        <div class="hero-visual" data-reveal>
          <img src="assets/img/hero-atelier.svg" alt="Luxury perfume bottles in a warm atelier scene" width="1600" height="1000" fetchpriority="high">
          <div class="hero-note" aria-label="Limited availability">
            <strong>Phase 1 luxury foundation</strong>
            <span>Brand placeholder, real taxonomy, and client-ready shopping flows.</span>
          </div>
        </div>
      </section>

      <section class="marquee-band" aria-label="${escapeHtml(compactBrand())} benefits">
        <span>Complete bottles</span><span>Niche perfume edits</span><span>5ml and 10ml decants</span><span>Gift-ready packs</span>
      </section>

      <section class="section split-section" aria-labelledby="collections-title">
        <div class="section-header slim">
          <p class="eyebrow">Featured Collections</p>
          <h2 id="collections-title">Choose by format, mood, and confidence level.</h2>
          <p>Each edit answers a real shopping intent: full bottle confidence, niche discovery, skin testing, or polished gifting.</p>
        </div>
        <div class="collection-layout">${collections.map(collectionCard).join("")}</div>
      </section>

      <section class="section" aria-labelledby="bestseller-title">
        <div class="section-header">
          <p class="eyebrow">Best Sellers</p>
          <h2 id="bestseller-title">Recognizable bottles clients reach for first.</h2>
          <a class="text-link" href="shop.html?sort=best">Shop best sellers ${icon("arrow")}</a>
        </div>
        ${productGrid(bestSellers, { eagerFirst: true })}
      </section>

      <section class="section gender-section" aria-labelledby="gender-title">
        <div class="section-header centered">
          <p class="eyebrow">Shop by Gender</p>
          <h2 id="gender-title">Two wardrobes, one refined buying path.</h2>
        </div>
        <div class="gender-grid">
          <a class="gender-panel men-panel" href="shop.html?gender=Men" data-reveal>
            <span>Men</span>
            <strong>Tailored woods, aromatic signatures, niche extraits, and travel decants.</strong>
          </a>
          <a class="gender-panel women-panel" href="shop.html?gender=Women" data-reveal>
            <span>Women</span>
            <strong>Modern florals, radiant ambers, couture musks, and discovery packs.</strong>
          </a>
        </div>
      </section>

      <section class="section category-edit" aria-labelledby="category-title">
        <div class="section-header">
          <p class="eyebrow">Shop by Category</p>
          <h2 id="category-title">The right format for every level of certainty.</h2>
        </div>
        <div class="category-card-grid">
          ${categories
            .map(
              ([title, copy, href]) => `
            <a class="category-card" href="${href}" data-reveal>
              <span>${escapeHtml(title)}</span>
              <p>${escapeHtml(copy)}</p>
              ${icon("arrow")}
            </a>`
            )
            .join("")}
        </div>
      </section>

      <section class="section dark-editorial luxury-banner" aria-labelledby="luxury-title">
        <div class="editorial-copy" data-reveal>
          <p class="eyebrow">Luxury Banner</p>
          <h2 id="luxury-title">A premium fragrance store should sell clarity as much as scent.</h2>
          <p>Rich notes, precise sizes, season guidance, sillage, longevity, and target audience details help clients choose confidently without feeling rushed.</p>
          <a class="btn btn-light" href="shop.html">Explore the full catalog ${icon("arrow")}</a>
        </div>
        <div class="staggered-products">${editorsChoice.slice(0, 3).map((product) => productCard(product)).join("")}</div>
      </section>

      <section class="section brand-strip-section" aria-labelledby="brands-title">
        <div class="section-header centered">
          <p class="eyebrow">Featured Brands</p>
          <h2 id="brands-title">Globally recognized houses, curated with restraint.</h2>
        </div>
        <div class="brand-strip">
          ${data.featuredBrands.map((brand) => `<a href="shop.html?query=${encodeURIComponent(brand)}">${escapeHtml(brand)}</a>`).join("")}
        </div>
      </section>

      <section class="section" aria-labelledby="editor-title">
        <div class="section-header">
          <p class="eyebrow">Editor's Choice</p>
          <h2 id="editor-title">Niche selections with a stronger point of view.</h2>
          <a class="text-link" href="shop.html?category=Niche%20Perfumes">Shop niche perfumes ${icon("arrow")}</a>
        </div>
        ${productGrid(editorsChoice)}
      </section>

      <section class="section" aria-labelledby="new-title">
        <div class="section-header">
          <p class="eyebrow">New Arrivals</p>
          <h2 id="new-title">Fresh from the blending calendar.</h2>
          <a class="text-link" href="shop.html?sort=new">Shop new arrivals ${icon("arrow")}</a>
        </div>
        ${productGrid(newArrivals)}
      </section>

      <section class="section story-section" aria-labelledby="story-title">
        <div class="story-media" data-reveal>
          <img src="assets/img/story-atelier.svg" alt="Fragrance atelier table with ingredients and perfume bottle" loading="lazy" width="1200" height="900">
        </div>
        <div class="story-copy" data-reveal>
          <p class="eyebrow">Brand Story</p>
          <h2 id="story-title">Built like couture, worn like instinct.</h2>
          <p>The final brand story can be inserted without rebuilding the page. For now, the storefront presents a premium fragrance house with clear shopping rituals and luxurious information design.</p>
          <p>Every product card, detail page, and filter has been structured so the future identity can drop into a stable commerce foundation.</p>
          <a class="btn btn-secondary" href="about.html">Meet the house</a>
        </div>
      </section>

      <section class="section" aria-labelledby="why-title">
        <div class="section-header centered">
          <p class="eyebrow">Why Choose Us</p>
          <h2 id="why-title">Confidence built into every order.</h2>
        </div>
        ${guaranteeGrid()}
      </section>

      <section class="section testimonial-section" aria-labelledby="reviews-title">
        <div class="section-header">
          <p class="eyebrow">Customer Testimonials</p>
          <h2 id="reviews-title">What clients say after the drydown.</h2>
        </div>
        <div class="testimonial-grid">
          ${data.testimonials
            .map(
              (item) => `
            <figure class="testimonial" data-reveal>
              <blockquote>${escapeHtml(item.quote)}</blockquote>
              <figcaption><strong>${escapeHtml(item.name)}</strong><span>${escapeHtml(item.detail)}</span></figcaption>
            </figure>`
            )
            .join("")}
        </div>
      </section>

      <section class="trust-strip" aria-label="Trust signals">
        <div><strong>18,000+</strong><span>bottles shipped</span></div>
        <div><strong>97%</strong><span>would gift again</span></div>
        <div><strong>4.9/5</strong><span>verified rating</span></div>
        <div><strong>0</strong><span>animal testing</span></div>
      </section>

      <section class="newsletter-section" aria-labelledby="newsletter-title">
        <div data-reveal>
          <p class="eyebrow">Private List</p>
          <h2 id="newsletter-title">Receive early access before limited batches disappear.</h2>
        </div>
        <form class="newsletter-form" data-form="newsletter">
          <label for="newsletter-email">Email address</label>
          <div>
            <input id="newsletter-email" name="email" type="email" placeholder="you@example.com" autocomplete="email" required>
            <button class="btn btn-light" type="submit">Join the list</button>
          </div>
        </form>
      </section>

      <section class="section faq-preview" aria-labelledby="faq-preview-title">
        <div class="section-header">
          <p class="eyebrow">FAQ Preview</p>
          <h2 id="faq-preview-title">Questions before choosing a signature?</h2>
          <a class="text-link" href="faq.html">Read all answers ${icon("arrow")}</a>
        </div>
        ${faqList(3)}
      </section>

      <section class="section instagram-section" aria-labelledby="instagram-title">
        <div class="section-header">
          <p class="eyebrow">Instagram Gallery</p>
          <h2 id="instagram-title">From the fragrance journal.</h2>
          <a class="text-link" href="https://www.instagram.com/">Follow ${data.brand.instagram}</a>
        </div>
        <div class="instagram-grid">
          ${data.gallery
            .map((image, index) => `<img src="${image}" alt="Luxury fragrance editorial social image ${index + 1}" loading="lazy" width="760" height="760" data-reveal>`)
            .join("")}
        </div>
      </section>`;
  }

  function renderShop() {
    const collectionParam = params.get("collection") || "All";
    const categoryParam = params.get("category") || "All";
    const genderParam = params.get("gender") || "All";
    const sortParam = params.get("sort") || "featured";
    const searchParam = params.get("query") || "";
    $("#main").innerHTML = `
      <section class="page-hero compact" aria-labelledby="shop-title">
        <p class="eyebrow">Shop Fragrance</p>
        <h1 id="shop-title">Build your scent wardrobe.</h1>
        <p>Filter 360 luxury products by gender, category, format, brand, mood, season, and occasion.</p>
      </section>
      <section class="shop-layout" aria-label="Shop products">
        <aside class="shop-controls" aria-label="Product filters">
          <div class="filter-heading">${icon("filter")}<h2>Refine</h2></div>
          <label for="shop-search">Search fragrances</label>
          <input id="shop-search" type="search" placeholder="Dior, oud, summer, 10ml" value="${escapeHtml(searchParam)}" data-shop-search>
          <label for="shop-sort">Sort</label>
          <select id="shop-sort" data-shop-sort>
            <option value="featured" ${sortParam === "featured" ? "selected" : ""}>Featured</option>
            <option value="best" ${sortParam === "best" ? "selected" : ""}>Best sellers</option>
            <option value="new" ${sortParam === "new" ? "selected" : ""}>New arrivals</option>
            <option value="price-asc" ${sortParam === "price-asc" ? "selected" : ""}>Price low to high</option>
            <option value="price-desc" ${sortParam === "price-desc" ? "selected" : ""}>Price high to low</option>
            <option value="rating" ${sortParam === "rating" ? "selected" : ""}>Top rated</option>
          </select>
          <fieldset>
            <legend>Gender</legend>
            ${["All", "Men", "Women"]
              .map((name) => `<button type="button" class="filter-chip" data-filter-gender="${escapeHtml(name)}" aria-pressed="${genderParam === name}">${escapeHtml(name)}</button>`)
              .join("")}
          </fieldset>
          <fieldset>
            <legend>Collection</legend>
            ${["All"].concat(collections.map((collection) => collection.name))
              .map((name) => `<button type="button" class="filter-chip" data-filter-collection="${escapeHtml(name)}" aria-pressed="${collectionParam === name}">${escapeHtml(name)}</button>`)
              .join("")}
          </fieldset>
          <fieldset>
            <legend>Category</legend>
            ${["All"].concat(data.categories)
              .map((name) => `<button type="button" class="filter-chip" data-filter-category="${escapeHtml(name)}" aria-pressed="${categoryParam === name}">${escapeHtml(name)}</button>`)
              .join("")}
          </fieldset>
          <a class="text-link" href="categories.html">Shop by category ${icon("arrow")}</a>
        </aside>
        <div class="shop-results">
          <div class="results-bar">
            <p data-result-count></p>
            <span>Images are lazy-loaded and products render in batches.</span>
          </div>
          <div data-shop-grid></div>
        </div>
      </section>`;
    window.MV_SHOP_STATE = {
      gender: genderParam,
      collection: collectionParam,
      category: categoryParam,
      sort: sortParam,
      search: searchParam,
      visible: shopPageSize,
    };
    updateShopGrid();
  }

  function getFilteredShopProducts() {
    const state = window.MV_SHOP_STATE;
    let list = products.slice();
    if (state.gender !== "All") list = list.filter((product) => product.gender === state.gender);
    if (state.collection !== "All") list = list.filter((product) => product.collection === state.collection);
    if (state.category !== "All") list = list.filter((product) => product.category === state.category);
    if (state.search) {
      const query = state.search.toLowerCase();
      list = list.filter((product) =>
        [
          product.name,
          product.brand,
          product.tagline,
          product.collection,
          product.category,
          product.gender,
          product.size,
          product.season,
          product.occasion,
          product.producer,
          product.mood,
          product.description,
          productNotes(product).join(" "),
          (product.topNotes || []).join(" "),
          (product.heartNotes || []).join(" "),
          (product.baseNotes || []).join(" "),
        ]
          .join(" ")
          .toLowerCase()
          .includes(query)
      );
    }
    if (state.sort === "featured") list.sort((a, b) => Number(b.bestSeller) - Number(a.bestSeller) || b.rating - a.rating || b.reviews - a.reviews);
    if (state.sort === "best") list.sort((a, b) => Number(b.bestSeller) - Number(a.bestSeller) || b.reviews - a.reviews);
    if (state.sort === "new") list.sort((a, b) => Number(b.isNew) - Number(a.isNew) || b.rating - a.rating);
    if (state.sort === "price-asc") list.sort((a, b) => a.price - b.price);
    if (state.sort === "price-desc") list.sort((a, b) => b.price - a.price);
    if (state.sort === "rating") list.sort((a, b) => b.rating - a.rating || b.reviews - a.reviews);
    return list;
  }

  function updateShopGrid() {
    const grid = $("[data-shop-grid]");
    if (!grid) return;
    const list = getFilteredShopProducts();
    const visibleCount = Math.min(window.MV_SHOP_STATE.visible || shopPageSize, list.length);
    const visible = list.slice(0, visibleCount);
    $("[data-result-count]").textContent = list.length
      ? `Showing ${visibleCount} of ${list.length} product${list.length === 1 ? "" : "s"}`
      : "No products found";
    grid.innerHTML = list.length
      ? `${productGrid(visible, { eagerFirst: true })}
        ${
          visibleCount < list.length
            ? `<div class="load-more-row"><button class="btn btn-secondary" type="button" data-load-more>Load more products ${icon("arrow")}</button></div>`
            : ""
        }`
      : `<div class="empty-state"><h2>No matches yet.</h2><p>Clear a filter or ask the concierge for a recommendation.</p><a class="btn btn-primary" href="shop.html">Reset filters</a></div>`;
    initReveals(grid);
  }

  function closeQuickView() {
    const modal = $("[data-product-modal]");
    if (modal) modal.remove();
  }

  function openQuickView(id) {
    const product = productById(id);
    const image = productImage(product);
    closeQuickView();
    document.body.insertAdjacentHTML(
      "beforeend",
      `<div class="modal product-modal" role="dialog" aria-modal="true" aria-labelledby="quick-view-title" data-product-modal>
        <div class="quick-view-panel">
          <button class="icon-button modal-close" type="button" aria-label="Close quick view" data-close-quick-view>${icon("close")}</button>
          <div class="quick-view-media">
            <img src="${image}" alt="${escapeHtml(product.alt || product.name)}" width="900" height="1100" loading="eager">
          </div>
          <div class="quick-view-copy">
            <p class="eyebrow">${escapeHtml(product.brand)} / ${escapeHtml(categoryText(product))}</p>
            <h2 id="quick-view-title">${escapeHtml(product.name)}</h2>
            <p>${escapeHtml(product.tagline)}</p>
            <div class="product-mini-meta">
              <span>${escapeHtml(product.gender)}</span>
              <span>${escapeHtml(product.size)}</span>
              <span>${escapeHtml(product.season)}</span>
            </div>
            <strong class="quick-view-price">${currency(product.price)}</strong>
            <div class="notes-pyramid compact" aria-label="Notes pyramid">
              <article><span>Top</span><p>${escapeHtml((product.topNotes || []).join(", "))}</p></article>
              <article><span>Heart</span><p>${escapeHtml((product.heartNotes || []).join(", "))}</p></article>
              <article><span>Base</span><p>${escapeHtml((product.baseNotes || []).join(", "))}</p></article>
            </div>
            <div class="quick-view-actions">
              <button class="btn btn-primary" type="button" data-add-cart="${product.id}">Add to cart ${icon("bag")}</button>
              <a class="btn btn-secondary" href="${productUrl(product)}">View Details</a>
            </div>
          </div>
        </div>
      </div>`
    );
    $("[data-close-quick-view]")?.focus();
  }

  function renderProduct() {
    const product = productById(params.get("product") || products[0].id);
    const image = productImage(product);
    const gallery = product.gallery?.length ? product.gallery : [image, "assets/img/gallery-ritual.svg", "assets/img/gallery-ingredients.svg", "assets/img/gallery-packaging.svg"];
    const related = products
      .filter((item) => item.gender === product.gender && item.category === product.category && item.id !== product.id)
      .slice(0, 4);
    const recommended = products
      .filter((item) => item.id !== product.id && (item.season === product.season || item.occasion === product.occasion))
      .slice(0, 4);
    const recent = getRecentlyViewed(product.id).slice(0, 3);
    $("#main").innerHTML = `
      <nav class="breadcrumb" aria-label="Breadcrumb">
        <a href="index.html">Home</a><span>/</span><a href="shop.html">Shop</a><span>/</span><a href="shop.html?gender=${encodeURIComponent(product.gender)}">${escapeHtml(product.gender)}</a><span>/</span><span>${escapeHtml(product.name)}</span>
      </nav>
      <section class="product-detail" aria-labelledby="product-title">
        <div class="product-gallery" data-reveal>
          <div class="main-product-image">
            <img src="${image}" alt="${escapeHtml(product.alt || product.name)}" width="900" height="1100" fetchpriority="high" data-main-product-image>
            <button class="icon-button zoom-button" type="button" aria-label="Zoom product image" data-open-zoom>${icon("zoom")}</button>
          </div>
          <div class="thumbnail-row" role="list" aria-label="Product image gallery">
            ${gallery
              .map(
                (image, index) => `
              <button type="button" class="thumbnail-button" data-gallery-image="${image}" aria-label="View image ${index + 1}">
                <img src="${image}" alt="" loading="lazy" decoding="async" width="900" height="1100">
              </button>`
              )
              .join("")}
          </div>
        </div>
        <div class="product-info" data-reveal>
          <p class="eyebrow">${escapeHtml(product.brand)} / ${escapeHtml(product.gender)} / ${escapeHtml(categoryText(product))}</p>
          <h1 id="product-title">${escapeHtml(product.name)}</h1>
          <p class="product-subtitle">${escapeHtml(product.tagline)}</p>
          ${ratingMarkup(product.rating, product.reviews)}
          <div class="price-line">
            <strong>${currency(product.price)}</strong>
            ${product.oldPrice ? `<s>${currency(product.oldPrice)}</s><span>Save ${currency(product.oldPrice - product.price)}</span>` : ""}
          </div>
          <p>${escapeHtml(product.description)}</p>
          <div class="notes-pyramid" aria-label="Fragrance notes pyramid">
            <article><span>Top Notes</span><p>${escapeHtml((product.topNotes || []).join(", "))}</p></article>
            <article><span>Heart Notes</span><p>${escapeHtml((product.heartNotes || []).join(", "))}</p></article>
            <article><span>Base Notes</span><p>${escapeHtml((product.baseNotes || []).join(", "))}</p></article>
          </div>
          <dl class="product-facts">
            <div><dt>Brand</dt><dd>${escapeHtml(product.brand)}</dd></div>
            <div><dt>Size</dt><dd>${escapeHtml(product.size)}</dd></div>
            <div><dt>Season</dt><dd>${escapeHtml(product.season)}</dd></div>
            <div><dt>Occasion</dt><dd>${escapeHtml(product.occasion)}</dd></div>
            <div><dt>Producer</dt><dd>${escapeHtml(product.producer)}</dd></div>
            <div><dt>Longevity</dt><dd>${escapeHtml(product.longevity)}</dd></div>
            <div><dt>Sillage</dt><dd>${escapeHtml(product.sillage)}</dd></div>
            <div><dt>Target Audience</dt><dd>${escapeHtml(product.targetAudience)}</dd></div>
          </dl>
          <div class="urgency-box" role="status">
            <strong>${product.stock <= 8 ? `${product.stock} bottles left in this batch` : "In stock"}</strong>
            <span>Curated for ${escapeHtml(product.mood)} wear with ${escapeHtml(product.concentration)} presence.</span>
          </div>
          <div class="purchase-row">
            <div class="quantity-control" aria-label="Quantity selector">
              <button type="button" aria-label="Decrease quantity" data-quantity-minus>${icon("minus")}</button>
              <input type="number" min="1" max="9" value="1" inputmode="numeric" aria-label="Quantity" data-quantity-input>
              <button type="button" aria-label="Increase quantity" data-quantity-plus>${icon("plus")}</button>
            </div>
            <button class="btn btn-primary" type="button" data-detail-add="${product.id}">Add to cart ${icon("bag")}</button>
            <button class="btn btn-secondary" type="button" aria-pressed="${getWishlist().includes(product.id)}" data-wishlist="${product.id}">Wishlist ${icon("heart")}</button>
          </div>
          <button class="btn btn-secondary share-button" type="button" data-share-product="${product.id}">Share ${icon("arrow")}</button>
          <div class="micro-trust">
            <span>${icon("shield")} Authentic producer details</span>
            <span>${icon("truck")} Free shipping over $120</span>
            <span>${icon("sparkles")} Gift note available</span>
          </div>
        </div>
      </section>
      <section class="section product-deep-dive" aria-labelledby="ritual-title">
        <div>
          <p class="eyebrow">The Drydown</p>
          <h2 id="ritual-title">Designed around mood, season, and presence.</h2>
          <p>${escapeHtml(product.name)} is best approached as a ${escapeHtml(product.season.toLowerCase())} fragrance for ${escapeHtml(product.occasion)}. Expect ${escapeHtml(product.sillage)} sillage and ${escapeHtml(product.longevity)} longevity when applied to pulse points and fabric edges.</p>
        </div>
        <div class="review-snapshot">
          <strong>${product.rating}/5</strong>
          <span>Average verified rating</span>
          <p>"The product guidance made the final choice feel deliberate."</p>
        </div>
      </section>
      <section class="section" aria-labelledby="recommended-title">
        <div class="section-header">
          <p class="eyebrow">Recommended Products</p>
          <h2 id="recommended-title">Chosen for the same season or occasion.</h2>
        </div>
        ${productGrid(recommended.length ? recommended : products.slice(0, 4))}
      </section>
      <section class="section" aria-labelledby="related-title">
        <div class="section-header">
          <p class="eyebrow">Related Products</p>
          <h2 id="related-title">More ${escapeHtml(product.gender.toLowerCase())} ${escapeHtml(categoryText(product).toLowerCase())}.</h2>
        </div>
        ${productGrid(related.length ? related : products.slice(0, 4))}
      </section>
      <section class="section" aria-labelledby="recent-title">
        <div class="section-header">
          <p class="eyebrow">Recently Viewed</p>
          <h2 id="recent-title">Your last scent trails.</h2>
        </div>
        ${productGrid(recent.length ? recent : products.slice(0, 4))}
      </section>
      <div class="modal" role="dialog" aria-modal="true" aria-label="Product image zoom" hidden data-zoom-modal>
        <button class="icon-button modal-close" type="button" aria-label="Close zoom" data-close-zoom>${icon("close")}</button>
        <img src="${image}" alt="${escapeHtml(product.alt || product.name)} enlarged" width="900" height="1100" data-zoom-image>
      </div>`;
    recordRecentlyViewed(product.id);
  }

  function getRecentlyViewed(excludeId) {
    return readJson(recentKey, [])
      .filter((id) => id !== excludeId)
      .map(productById)
      .filter(Boolean);
  }

  function recordRecentlyViewed(id) {
    const next = [id].concat(readJson(recentKey, []).filter((item) => item !== id)).slice(0, 6);
    writeJson(recentKey, next);
  }

  function renderCategories() {
    $("#main").innerHTML = `
      <section class="page-hero" aria-labelledby="categories-title">
        <p class="eyebrow">Categories</p>
        <h1 id="categories-title">Shop by gender, format, and occasion.</h1>
        <p>Luxury buyers rarely search by note alone. These paths help customers choose by product format, wearing context, and confidence level.</p>
      </section>
      <section class="section gender-section" aria-labelledby="category-gender-title">
        <div class="section-header centered">
          <p class="eyebrow">Gender Edits</p>
          <h2 id="category-gender-title">Start with the wardrobe.</h2>
        </div>
        <div class="gender-grid">
          ${data.menuGroups
            .map(
              (group) => `
            <a class="gender-panel ${group.gender.toLowerCase()}-panel" href="${group.href}" data-reveal>
              <span>${escapeHtml(group.gender)}</span>
              <strong>Complete perfumes, niche perfumes, decants, and packs.</strong>
            </a>`
            )
            .join("")}
        </div>
      </section>
      <section class="section category-showcase" aria-label="Fragrance collections">
        ${collections.map(collectionCard).join("")}
      </section>
      <section class="section" aria-labelledby="format-title">
        <div class="section-header centered">
          <p class="eyebrow">Product Formats</p>
          <h2 id="format-title">Choose the right level of commitment.</h2>
        </div>
        <div class="benefit-columns">
          ${[
            ["Complete Perfumes", "Full bottles for clients ready to commit to a signature."],
            ["Niche Perfumes", "Distinctive houses, richer concentrations, and collector-led choices."],
            ["Decants 5ml", "A precise sample size for skin testing over several wears."],
            ["Decants 10ml", "A travel format for deeper testing before a full bottle."],
            ["Packs", "Curated discovery sets for gifting and wardrobe building."],
          ]
            .map(([title, copy]) => `<article data-reveal><h3>${escapeHtml(title)}</h3><p>${escapeHtml(copy)}</p><a class="text-link" href="shop.html?category=${encodeURIComponent(title)}">Shop ${escapeHtml(title)} ${icon("arrow")}</a></article>`)
            .join("")}
        </div>
      </section>`;
  }

  function renderCart() {
    const cart = getCart();
    const items = cart.map((item) => ({ ...item, product: productById(item.id) }));
    const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
    const shipping = subtotal >= 120 || subtotal === 0 ? 0 : 12;
    $("#main").innerHTML = `
      <section class="page-hero compact" aria-labelledby="cart-title">
        <p class="eyebrow">Cart</p>
        <h1 id="cart-title">Your fragrance edit.</h1>
        <p>Complimentary shipping unlocks at $120. Full bottles include the sealed-sample guarantee.</p>
      </section>
      ${
        items.length
          ? `<section class="cart-layout" aria-label="Shopping cart">
        <div class="cart-items">
          ${items
            .map(
              (item) => `
            <article class="cart-line" data-reveal>
              <img src="${productImage(item.product)}" alt="${escapeHtml(item.product.name)}" width="900" height="1100">
              <div>
                <h2>${escapeHtml(item.product.name)}</h2>
                <p>${escapeHtml(item.product.tagline)}</p>
                <strong>${currency(item.product.price)}</strong>
              </div>
              <div class="quantity-control small">
                <button type="button" aria-label="Decrease ${escapeHtml(item.product.name)} quantity" data-cart-minus="${item.id}">${icon("minus")}</button>
                <span>${item.quantity}</span>
                <button type="button" aria-label="Increase ${escapeHtml(item.product.name)} quantity" data-cart-plus="${item.id}">${icon("plus")}</button>
              </div>
              <button class="icon-button" type="button" aria-label="Remove ${escapeHtml(item.product.name)}" data-cart-remove="${item.id}">${icon("trash")}</button>
            </article>`
            )
            .join("")}
        </div>
        <aside class="summary-box" aria-label="Order summary">
          <h2>Order Summary</h2>
          <div><span>Subtotal</span><strong>${currency(subtotal)}</strong></div>
          <div><span>Shipping</span><strong>${shipping ? currency(shipping) : "Complimentary"}</strong></div>
          <div><span>Estimated total</span><strong>${currency(subtotal + shipping)}</strong></div>
          <p>${subtotal >= 120 ? "You unlocked complimentary shipping." : `${currency(120 - subtotal)} away from complimentary shipping.`}</p>
          <a class="btn btn-primary" href="checkout.html">Proceed to checkout ${icon("lock")}</a>
          <a class="text-link" href="shop.html">Continue shopping</a>
        </aside>
      </section>`
          : `<section class="empty-state">
        <h2>Your cart is waiting for a signature.</h2>
        <p>Start with a best seller or explore the Private Archive before the current drop closes.</p>
        <a class="btn btn-primary" href="shop.html">Shop fragrances ${icon("arrow")}</a>
      </section>`
      }`;
  }

  function renderCheckout() {
    const cart = getCart();
    const items = cart.map((item) => ({ ...item, product: productById(item.id) }));
    const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
    const shipping = subtotal >= 120 || subtotal === 0 ? 0 : 12;
    $("#main").innerHTML = `
      <section class="page-hero compact" aria-labelledby="checkout-title">
        <p class="eyebrow">Secure Checkout</p>
        <h1 id="checkout-title">Complete your order.</h1>
        <p>Encrypted checkout interface with gift note options and sealed-sample confidence.</p>
      </section>
      <section class="checkout-layout">
        <form class="checkout-form" data-form="checkout">
          <h2>Contact</h2>
          <label for="checkout-email">Email address</label>
          <input id="checkout-email" type="email" name="email" autocomplete="email" required>
          <h2>Shipping</h2>
          <div class="form-grid two">
            <div><label for="first-name">First name</label><input id="first-name" name="given-name" autocomplete="given-name" required></div>
            <div><label for="last-name">Last name</label><input id="last-name" name="family-name" autocomplete="family-name" required></div>
          </div>
          <label for="address">Address</label>
          <input id="address" name="address" autocomplete="street-address" required>
          <div class="form-grid three">
            <div><label for="city">City</label><input id="city" name="city" autocomplete="address-level2" required></div>
            <div><label for="state">State</label><input id="state" name="state" autocomplete="address-level1" required></div>
            <div><label for="zip">ZIP</label><input id="zip" name="zip" autocomplete="postal-code" required></div>
          </div>
          <label for="gift-note">Gift note</label>
          <textarea id="gift-note" name="gift-note" rows="4" placeholder="Optional handwritten note"></textarea>
          <h2>Payment</h2>
          <label for="card">Card number</label>
          <input id="card" inputmode="numeric" autocomplete="cc-number" placeholder="4242 4242 4242 4242" required>
          <div class="form-grid two">
            <div><label for="expiry">Expiry</label><input id="expiry" autocomplete="cc-exp" placeholder="MM/YY" required></div>
            <div><label for="cvc">CVC</label><input id="cvc" inputmode="numeric" autocomplete="cc-csc" required></div>
          </div>
          <button class="btn btn-primary" type="submit">Place order ${icon("lock")}</button>
        </form>
        <aside class="summary-box checkout-summary">
          <h2>Order Summary</h2>
          ${items.length ? items.map((item) => `<div><span>${escapeHtml(item.product.name)} x ${item.quantity}</span><strong>${currency(item.product.price * item.quantity)}</strong></div>`).join("") : "<p>Your cart is empty.</p>"}
          <div><span>Shipping</span><strong>${shipping ? currency(shipping) : "Complimentary"}</strong></div>
          <div><span>Total</span><strong>${currency(subtotal + shipping)}</strong></div>
          ${guaranteeGrid()}
        </aside>
      </section>`;
  }

  function renderWishlist() {
    const wishlist = getWishlist().map(productById);
    $("#main").innerHTML = `
      <section class="page-hero compact" aria-labelledby="wishlist-title">
        <p class="eyebrow">Wishlist</p>
        <h1 id="wishlist-title">Your saved signatures.</h1>
        <p>Keep a shortlist for sampling, gifting, or your next limited-batch order.</p>
      </section>
      ${
        wishlist.length
          ? `<section class="section">${productGrid(wishlist, { eagerFirst: true })}</section>`
          : `<section class="empty-state"><h2>No saved fragrances yet.</h2><p>Use the heart icon on any bottle to create your private edit.</p><a class="btn btn-primary" href="shop.html">Find a fragrance ${icon("arrow")}</a></section>`
      }`;
  }

  function renderAbout() {
    $("#main").innerHTML = `
      <section class="page-hero" aria-labelledby="about-title">
        <p class="eyebrow">About ${escapeHtml(compactBrand())}</p>
        <h1 id="about-title">A luxury fragrance house built around restraint, memory, and material quality.</h1>
        <p>We create fragrances for clients who want elegance with presence: scents that feel composed, rare, and easy to wear.</p>
      </section>
      <section class="section story-section">
        <div class="story-media" data-reveal><img src="assets/img/story-atelier.svg" alt="Perfume atelier table" loading="lazy" width="1200" height="900"></div>
        <div class="story-copy" data-reveal>
          <p class="eyebrow">The House</p>
          <h2>Small batches. Precise character. No disposable trends.</h2>
          <p>The brand placeholder is intentionally centralized while the storefront carries the tone of a modern private fragrance house: polished formulas, giftable presentation, and a better buying ritual.</p>
          <p>The catalog supports full bottles, niche edits, decants, and packs so a final brand can launch with a credible first commerce foundation.</p>
        </div>
      </section>
      <section class="section">
        <div class="benefit-columns">
          <article data-reveal><h3>Material Led</h3><p>Rare naturals and precise molecules are selected for clarity, longevity, and elegant diffusion.</p></article>
          <article data-reveal><h3>Gift Ready</h3><p>Packaging is treated as part of the ritual, with tissue, rigid boxes, and note service.</p></article>
          <article data-reveal><h3>Client First</h3><p>Strong conversion systems are balanced with transparent returns, shipping, and sample policies.</p></article>
        </div>
      </section>`;
  }

  function renderContact() {
    $("#main").innerHTML = `
      <section class="page-hero compact" aria-labelledby="contact-title">
        <p class="eyebrow">Contact</p>
        <h1 id="contact-title">Speak with the fragrance concierge.</h1>
        <p>Ask about gifting, personal recommendations, shipping, or private archive availability.</p>
      </section>
      <section class="contact-layout">
        <form class="contact-form" data-form="contact">
          <label for="contact-name">Name</label>
          <input id="contact-name" name="name" autocomplete="name" required>
          <label for="contact-email">Email</label>
          <input id="contact-email" type="email" name="email" autocomplete="email" required>
          <label for="topic">Topic</label>
          <select id="topic" name="topic">
            <option>Personal recommendation</option>
            <option>Gift order</option>
            <option>Shipping question</option>
            <option>Private appointment</option>
          </select>
          <label for="message">Message</label>
          <textarea id="message" rows="6" name="message" required></textarea>
          <button class="btn btn-primary" type="submit">Send message ${icon("arrow")}</button>
        </form>
        <aside class="contact-card">
          <h2>Concierge</h2>
          <p>${icon("mail")} <a href="mailto:${data.brand.email}">${data.brand.email}</a></p>
          <p>${icon("phone")} <a href="tel:+12125550148">${data.brand.phone}</a></p>
          <p>${icon("pin")} ${data.brand.address}</p>
          <div class="urgency-box"><strong>Response time</strong><span>Most concierge messages receive a reply within one business day.</span></div>
        </aside>
      </section>`;
  }

  function renderFaq() {
    $("#main").innerHTML = `
      <section class="page-hero compact" aria-labelledby="faq-title">
        <p class="eyebrow">FAQ</p>
        <h1 id="faq-title">Everything to know before choosing a bottle.</h1>
        <p>Clear answers on samples, returns, longevity, gifting, and shipping.</p>
      </section>
      <section class="section narrow">${faqList()}</section>`;
  }

  function authPage(type) {
    const isRegister = type === "register";
    $("#main").innerHTML = `
      <section class="auth-layout" aria-labelledby="auth-title">
        <div class="auth-panel">
          <p class="eyebrow">${isRegister ? "Register" : "Login"}</p>
          <h1 id="auth-title">${isRegister ? "Create your private client account." : "Welcome back to your fragrance wardrobe."}</h1>
          <p>${isRegister ? "Save wishlists, track orders, and receive early access to limited-batch drops." : "View saved fragrances, previous orders, and private archive access."}</p>
          <form data-form="${type}">
            ${isRegister ? '<label for="auth-name">Name</label><input id="auth-name" name="name" autocomplete="name" required>' : ""}
            <label for="auth-email">Email</label>
            <input id="auth-email" type="email" name="email" autocomplete="email" required>
            <label for="auth-password">Password</label>
            <input id="auth-password" type="password" name="password" autocomplete="${isRegister ? "new-password" : "current-password"}" minlength="8" required>
            <button class="btn btn-primary" type="submit">${isRegister ? "Create account" : "Sign in"} ${icon("arrow")}</button>
          </form>
          <p class="auth-switch">${isRegister ? "Already registered?" : `New to ${escapeHtml(compactBrand())}?`} <a href="${isRegister ? "login.html" : "register.html"}">${isRegister ? "Sign in" : "Create an account"}</a></p>
        </div>
        <div class="auth-art" aria-hidden="true"><img src="assets/img/collection-archive.svg" alt="" loading="lazy" width="1000" height="760"></div>
      </section>`;
  }

  function renderLegal(type) {
    const privacy = type === "privacy";
    $("#main").innerHTML = `
      <section class="page-hero compact" aria-labelledby="legal-title">
        <p class="eyebrow">${privacy ? "Privacy Policy" : "Terms and Conditions"}</p>
        <h1 id="legal-title">${privacy ? "Privacy Policy" : "Terms and Conditions"}</h1>
        <p>Plain-language policies for a premium e-commerce experience. Last updated June 25, 2026.</p>
      </section>
      <article class="legal-content">
        ${
          privacy
            ? `<h2>Information We Collect</h2><p>We collect contact, shipping, order, wishlist, and account information needed to operate the storefront and provide client care.</p><h2>How We Use Information</h2><p>Information supports order fulfillment, secure checkout, concierge replies, fraud prevention, analytics, and optional marketing communications.</p><h2>Your Choices</h2><p>You may request access, correction, or deletion of personal information by contacting the concierge email listed on this site.</p><h2>Cookies</h2><p>This static storefront uses local browser storage for cart, wishlist, and recently viewed functionality.</p>`
            : `<h2>Orders</h2><p>Orders are subject to availability and fraud review. Limited batches may sell out before restock.</p><h2>Shipping</h2><p>Fragrance shipments use tracked, fragrance-safe carrier services. Delivery windows vary by destination.</p><h2>Returns</h2><p>Unopened full bottles can be returned within 30 days. Discovery sets and samples are final sale for hygiene reasons.</p><h2>Use of Site</h2><p>Content, imagery, and design systems are provided for this storefront and may not be copied for unrelated brands without permission.</p>`
        }
      </article>`;
  }

  function renderNotFound() {
    $("#main").innerHTML = `
      <section class="not-found" aria-labelledby="notfound-title">
        <p class="eyebrow">404</p>
        <h1 id="notfound-title">This scent trail has faded.</h1>
        <p>The page you are looking for may have moved, or a limited batch may have sold through.</p>
        <div class="hero-actions">
          <a class="btn btn-primary" href="shop.html">Shop fragrances ${icon("arrow")}</a>
          <a class="btn btn-secondary" href="index.html">Return home</a>
        </div>
      </section>`;
  }

  function renderPage() {
    const renderers = {
      home: renderHome,
      shop: renderShop,
      product: renderProduct,
      categories: renderCategories,
      cart: renderCart,
      checkout: renderCheckout,
      wishlist: renderWishlist,
      about: renderAbout,
      contact: renderContact,
      faq: renderFaq,
      login: () => authPage("login"),
      register: () => authPage("register"),
      privacy: () => renderLegal("privacy"),
      terms: () => renderLegal("terms"),
      notfound: renderNotFound,
    };
    (renderers[page] || renderNotFound)();
    initReveals();
  }

  function setMeta(selector, value) {
    const node = document.head.querySelector(selector);
    if (!node || !value) return;
    node.setAttribute(selector.includes("property=") ? "content" : "content", value);
  }

  function updateSeo() {
    const brand = compactBrand();
    const product = page === "product" ? productById(params.get("product") || products[0].id) : null;
    const titles = {
      home: `${brand} | Luxury Perfume, Decants, and Discovery Packs`,
      shop: `Shop Luxury Perfume | ${brand}`,
      product: product ? `${product.name} by ${product.brand} | ${brand}` : `Product | ${brand}`,
      categories: `Perfume Categories | ${brand}`,
      cart: `Shopping Cart | ${brand}`,
      checkout: `Secure Checkout | ${brand}`,
      wishlist: `Wishlist | ${brand}`,
      about: `About the House | ${brand}`,
      contact: `Contact Fragrance Concierge | ${brand}`,
      faq: `Luxury Perfume FAQ | ${brand}`,
    };
    const descriptions = {
      home: `Shop a refined luxury fragrance storefront with complete perfumes, niche perfumes, 5ml decants, 10ml decants, and gift-ready packs.`,
      shop: `Browse 360 fragrance products with filters for gender, category, brand, season, occasion, longevity, and sillage.`,
      product: product
        ? `${product.name} by ${product.brand}: ${categoryText(product)}, ${product.size}, ${product.season}, ${product.occasion}, with ${product.longevity} longevity and ${product.sillage} sillage.`
        : "",
      categories: `Shop luxury fragrance by gender, complete bottles, niche perfumes, decants, and discovery packs.`,
    };
    const title = titles[page] || `${brand} | Luxury Fragrance`;
    const description = descriptions[page] || "Premium luxury fragrance storefront with accessible shopping flows and refined product data.";
    document.title = title;
    setMeta('meta[name="description"]', description);
    setMeta('meta[property="og:title"]', title);
    setMeta('meta[property="og:description"]', description);
    setMeta('meta[name="twitter:title"]', title);
    setMeta('meta[name="twitter:description"]', description);

    const schema = {
      "@context": "https://schema.org",
      "@type": page === "product" ? "Product" : "WebSite",
      name: product ? product.name : brand,
      description,
      brand: product ? { "@type": "Brand", name: product.brand } : undefined,
      image: product ? new URL(productImage(product), window.location.href).toString() : undefined,
      offers: product
        ? {
            "@type": "Offer",
            priceCurrency: "USD",
            price: product.price,
            availability: "https://schema.org/InStock",
          }
        : undefined,
    };
    let schemaNode = document.head.querySelector("script[data-dynamic-schema]");
    if (!schemaNode) {
      schemaNode = document.createElement("script");
      schemaNode.type = "application/ld+json";
      schemaNode.dataset.dynamicSchema = "true";
      document.head.appendChild(schemaNode);
    }
    schemaNode.textContent = JSON.stringify(schema);
  }

  function initReveals(scope = document) {
    const items = $$("[data-reveal]", scope);
    if (!items.length) return;
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      items.forEach((item) => item.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px" }
    );
    items.forEach((item) => observer.observe(item));
  }

  function handleMenuToggle() {
    const button = $("[data-menu-toggle]");
    const links = $("[data-nav-links]");
    if (!button || !links) return;
    const expanded = button.getAttribute("aria-expanded") === "true";
    button.setAttribute("aria-expanded", String(!expanded));
    button.setAttribute("aria-label", expanded ? "Open menu" : "Close menu");
    button.innerHTML = icon(expanded ? "menu" : "close");
    links.classList.toggle("is-open", !expanded);
    if (expanded) closeNavDisclosures();
  }

  function closeNavDisclosures() {
    $$("[data-nav-item]").forEach((item) => item.classList.remove("is-open"));
    $$("[data-nav-disclosure]").forEach((button) => button.setAttribute("aria-expanded", "false"));
  }

  function handleNavDisclosure(button) {
    const item = button.closest("[data-nav-item]");
    if (!item) return;
    const expanded = button.getAttribute("aria-expanded") === "true";
    closeNavDisclosures();
    button.setAttribute("aria-expanded", String(!expanded));
    item.classList.toggle("is-open", !expanded);
  }

  async function shareProduct(id) {
    const product = productById(id);
    const url = productUrl(product);
    const shareData = {
      title: product.name,
      text: `${product.name} by ${product.brand}`,
      url: new URL(url, window.location.href).toString(),
    };
    if (navigator.share) {
      await navigator.share(shareData);
      return;
    }
    await navigator.clipboard?.writeText(shareData.url);
    toast("Product link copied.");
  }

  function updateCartQuantity(id, delta) {
    const cart = getCart();
    const item = cart.find((entry) => entry.id === id);
    if (!item) return;
    item.quantity += delta;
    const next = cart.filter((entry) => entry.quantity > 0);
    setCart(next);
    renderCart();
    initReveals();
  }

  function removeFromCart(id) {
    setCart(getCart().filter((item) => item.id !== id));
    renderCart();
    initReveals();
  }

  function bindEvents() {
    let shopSearchTimer;
    document.addEventListener("click", (event) => {
      const menuButton = event.target.closest("[data-menu-toggle]");
      if (menuButton) handleMenuToggle();

      const navDisclosure = event.target.closest("[data-nav-disclosure]");
      if (navDisclosure) handleNavDisclosure(navDisclosure);

      const searchButton = event.target.closest("[data-open-search]");
      if (searchButton) {
        if (page === "shop") $("#shop-search")?.focus();
        else window.location.href = "shop.html#shop-search";
      }

      const addButton = event.target.closest("[data-add-cart]");
      if (addButton) addToCart(addButton.dataset.addCart);

      const quickViewButton = event.target.closest("[data-quick-view]");
      if (quickViewButton) openQuickView(quickViewButton.dataset.quickView);

      const closeQuickViewButton = event.target.closest("[data-close-quick-view]");
      if (closeQuickViewButton) closeQuickView();

      const loadMoreButton = event.target.closest("[data-load-more]");
      if (loadMoreButton && window.MV_SHOP_STATE) {
        window.MV_SHOP_STATE.visible += shopPageSize;
        updateShopGrid();
      }

      const shareButton = event.target.closest("[data-share-product]");
      if (shareButton) {
        shareProduct(shareButton.dataset.shareProduct).catch(() => toast("Sharing was not completed."));
      }

      const detailAdd = event.target.closest("[data-detail-add]");
      if (detailAdd) {
        const quantity = Math.max(1, Number($("[data-quantity-input]")?.value || 1));
        addToCart(detailAdd.dataset.detailAdd, quantity);
      }

      const wishlistButton = event.target.closest("[data-wishlist]");
      if (wishlistButton) toggleWishlist(wishlistButton.dataset.wishlist);

      const cartPlus = event.target.closest("[data-cart-plus]");
      if (cartPlus) updateCartQuantity(cartPlus.dataset.cartPlus, 1);

      const cartMinus = event.target.closest("[data-cart-minus]");
      if (cartMinus) updateCartQuantity(cartMinus.dataset.cartMinus, -1);

      const cartRemove = event.target.closest("[data-cart-remove]");
      if (cartRemove) removeFromCart(cartRemove.dataset.cartRemove);

      const quantityMinus = event.target.closest("[data-quantity-minus]");
      if (quantityMinus) {
        const input = $("[data-quantity-input]");
        input.value = Math.max(1, Number(input.value || 1) - 1);
      }

      const quantityPlus = event.target.closest("[data-quantity-plus]");
      if (quantityPlus) {
        const input = $("[data-quantity-input]");
        input.value = Math.min(9, Number(input.value || 1) + 1);
      }

      const thumb = event.target.closest("[data-gallery-image]");
      if (thumb) {
        const image = thumb.dataset.galleryImage;
        $("[data-main-product-image]").src = image;
        $("[data-zoom-image]").src = image;
      }

      const openZoom = event.target.closest("[data-open-zoom]");
      if (openZoom) {
        const modal = $("[data-zoom-modal]");
        modal.hidden = false;
        modal.querySelector("button").focus();
      }

      const closeZoom = event.target.closest("[data-close-zoom]");
      if (closeZoom) $("[data-zoom-modal]").hidden = true;

      const modal = event.target.closest("[data-zoom-modal]");
      if (modal && event.target === modal) modal.hidden = true;

      const productModal = event.target.closest("[data-product-modal]");
      if (productModal && event.target === productModal) closeQuickView();

      const gender = event.target.closest("[data-filter-gender]");
      if (gender) {
        window.MV_SHOP_STATE.gender = gender.dataset.filterGender;
        window.MV_SHOP_STATE.visible = shopPageSize;
        $$("[data-filter-gender]").forEach((button) => button.setAttribute("aria-pressed", String(button === gender)));
        updateShopGrid();
      }

      const collection = event.target.closest("[data-filter-collection]");
      if (collection) {
        window.MV_SHOP_STATE.collection = collection.dataset.filterCollection;
        window.MV_SHOP_STATE.visible = shopPageSize;
        $$("[data-filter-collection]").forEach((button) => button.setAttribute("aria-pressed", String(button === collection)));
        updateShopGrid();
      }

      const category = event.target.closest("[data-filter-category]");
      if (category) {
        window.MV_SHOP_STATE.category = category.dataset.filterCategory;
        window.MV_SHOP_STATE.visible = shopPageSize;
        $$("[data-filter-category]").forEach((button) => button.setAttribute("aria-pressed", String(button === category)));
        updateShopGrid();
      }
    });

    document.addEventListener("change", (event) => {
      if (event.target.matches("[data-shop-sort]")) {
        window.MV_SHOP_STATE.sort = event.target.value;
        window.MV_SHOP_STATE.visible = shopPageSize;
        updateShopGrid();
      }
    });

    document.addEventListener("input", (event) => {
      if (event.target.matches("[data-shop-search]")) {
        window.MV_SHOP_STATE.search = event.target.value.trim();
        window.MV_SHOP_STATE.visible = shopPageSize;
        window.clearTimeout(shopSearchTimer);
        shopSearchTimer = window.setTimeout(updateShopGrid, 120);
      }
    });

    document.addEventListener("submit", (event) => {
      const form = event.target.closest("[data-form]");
      if (!form) return;
      event.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      const type = form.dataset.form;
      const messages = {
        newsletter: "You are on the private list.",
        contact: "Your concierge message has been prepared.",
        checkout: "Order preview submitted. Connect a payment provider for production checkout.",
        login: "Client account sign-in preview complete.",
        register: "Private client account preview created.",
      };
      toast(messages[type] || "Thank you. Your request was received.");
      if (type !== "checkout") form.reset();
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        closeQuickView();
        const modal = $("[data-zoom-modal]");
        if (modal && !modal.hidden) modal.hidden = true;
        const navLinks = $("[data-nav-links]");
        const navButton = $("[data-menu-toggle]");
        if (navLinks?.classList.contains("is-open")) {
          navLinks.classList.remove("is-open");
          navButton?.setAttribute("aria-expanded", "false");
          navButton?.setAttribute("aria-label", "Open menu");
          if (navButton) navButton.innerHTML = icon("menu");
        }
        closeNavDisclosures();
      }
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderHeader();
    renderPage();
    updateSeo();
    renderFooter();
    bindEvents();
    if (page === "shop" && window.location.hash === "#shop-search") {
      window.setTimeout(() => $("#shop-search")?.focus(), 50);
    }
  });
})();
