# YOUR BRAND NAME Luxury Perfume Store

YOUR BRAND NAME is a complete static front-end storefront for a premium perfume brand. It includes the full page set requested, local visual assets, SEO metadata, schema markup, accessible navigation, cart and wishlist state, product detail interactions, checkout UI, and responsive layouts.

## Pages

- `index.html` - Home, hero, products, collections, story, trust, FAQ preview, newsletter, gallery
- `shop.html` - Product listing, search, gender/category/collection filters, sorting, lazy product batches
- `product.html` - Product gallery, notes pyramid, zoom, add to cart, wishlist, share, related products, recommended products, recently viewed
- `categories.html` - Gender, collection, and product-format shopping paths
- `cart.html` - Cart lines, quantity controls, order summary
- `checkout.html` - Checkout form, summary, gift note, secure UI
- `wishlist.html` - Saved product list
- `about.html` - Brand story and positioning
- `contact.html` - Concierge form and contact details
- `faq.html` - Full FAQ with FAQ schema
- `login.html` and `register.html` - Account forms
- `privacy.html` and `terms.html` - Legal pages
- `404.html` - Custom not found page

## Structure

```text
maison-velora/
  assets/
    css/styles.css
    js/data.js
    js/icons.js
    js/app.js
    img/*.svg
  docs/README.md
  *.html
  robots.txt
  sitemap.xml
  site.webmanifest
```

## Features

- Local cart, wishlist, and recently viewed products using `localStorage`
- Accessible sticky navigation with mobile menu and skip link
- Product gallery thumbnails and keyboard-closable zoom dialog
- Search, gender filters, collection filters, category filters, sorting, and load-more rendering
- Conversion copy with urgency, scarcity, guarantees, testimonials, and trust signals
- Semantic sections, labels, focus states, ARIA attributes, and reduced-motion support
- Page-level SEO titles, descriptions, Open Graph tags, canonical URLs, sitemap, and JSON-LD

## Run Locally

From the `maison-velora` folder:

```bash
python -m http.server 4173
```

Then open:

```text
http://localhost:4173/
```

## Production Notes

- Replace the local SVG product/editorial assets with final campaign photography when available.
- Connect checkout form submission to a payment provider before taking real orders.
- Replace the example canonical domain with the production domain.
- Keep product inventory and price data in `assets/js/data.js` or migrate it to a CMS/API.
