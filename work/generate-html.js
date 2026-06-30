const fs = require("fs");
const path = require("path");

const out = path.resolve(__dirname, "../outputs/maison-velora");
fs.mkdirSync(out, { recursive: true });

const brand = "Maison Velora";
const siteUrl = "https://maisonvelora.example";

const pages = [
  {
    file: "index.html",
    page: "home",
    title: "Maison Velora | Luxury Perfume and Signature Fragrance",
    description:
      "Shop Maison Velora luxury perfumes, limited-batch extraits, sealed-sample full bottles, gift-ready packaging, and premium fragrance collections.",
  },
  {
    file: "shop.html",
    page: "shop",
    title: "Shop Luxury Perfume | Maison Velora",
    description:
      "Discover best-selling eau de parfum, parfum extrait, fresh citrus, floral, oud, amber, and limited-batch luxury fragrances by Maison Velora.",
  },
  {
    file: "product.html",
    page: "product",
    title: "Aurelia Noir Eau de Parfum | Maison Velora",
    description:
      "Aurelia Noir is a limited-batch luxury perfume with smoked saffron, black rose, and velvet woods. Includes sealed sample guarantee.",
  },
  {
    file: "categories.html",
    page: "categories",
    title: "Perfume Collections and Categories | Maison Velora",
    description:
      "Shop Maison Velora by fragrance mood, collection, concentration, and occasion, including Nocturne, Petal Bloom, Sunlit Citrus, and Private Archive.",
  },
  {
    file: "cart.html",
    page: "cart",
    title: "Shopping Cart | Maison Velora",
    description: "Review your Maison Velora fragrance cart, complimentary shipping progress, and sealed-sample full bottle guarantee.",
  },
  {
    file: "checkout.html",
    page: "checkout",
    title: "Secure Checkout | Maison Velora",
    description: "Complete your Maison Velora luxury perfume order through a premium, accessible checkout experience.",
  },
  {
    file: "wishlist.html",
    page: "wishlist",
    title: "Wishlist | Maison Velora",
    description: "View your saved Maison Velora fragrances and return to the bottles you are considering for yourself or as gifts.",
  },
  {
    file: "about.html",
    page: "about",
    title: "About the House | Maison Velora",
    description:
      "Learn about Maison Velora, a fictional French-inspired luxury fragrance house focused on rare materials, small batches, and gift-ready presentation.",
  },
  {
    file: "contact.html",
    page: "contact",
    title: "Contact Fragrance Concierge | Maison Velora",
    description: "Contact the Maison Velora concierge for fragrance recommendations, gift orders, shipping support, or private appointments.",
  },
  {
    file: "faq.html",
    page: "faq",
    title: "Luxury Perfume FAQ | Maison Velora",
    description: "Answers about Maison Velora perfume longevity, sealed samples, returns, shipping, gifting, and cruelty-free standards.",
  },
  {
    file: "login.html",
    page: "login",
    title: "Client Login | Maison Velora",
    description: "Sign in to your Maison Velora client account to view saved fragrances, order history, and private archive access.",
  },
  {
    file: "register.html",
    page: "register",
    title: "Create Client Account | Maison Velora",
    description: "Create a Maison Velora private client account for wishlists, early access, and premium fragrance order tracking.",
  },
  {
    file: "privacy.html",
    page: "privacy",
    title: "Privacy Policy | Maison Velora",
    description: "Read the Maison Velora privacy policy for personal information, cookies, local storage, and client data choices.",
  },
  {
    file: "terms.html",
    page: "terms",
    title: "Terms and Conditions | Maison Velora",
    description: "Read the Maison Velora terms and conditions for orders, shipping, returns, limited batches, and site usage.",
  },
  {
    file: "404.html",
    page: "notfound",
    title: "404 Page Not Found | Maison Velora",
    description: "The Maison Velora page you requested could not be found. Return home or continue shopping luxury fragrances.",
  },
];

const baseSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: brand,
      legalName: "Maison Velora Fragrance House",
      url: siteUrl,
      logo: `${siteUrl}/assets/img/favicon.svg`,
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "customer service",
        email: "concierge@maisonvelora.example",
        telephone: "+1-212-555-0148",
      },
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: brand,
      publisher: { "@id": `${siteUrl}/#organization` },
      potentialAction: {
        "@type": "SearchAction",
        target: `${siteUrl}/shop.html?query={search_term_string}`,
        "query-input": "required name=search_term_string",
      },
    },
  ],
};

const productSchema = {
  "@context": "https://schema.org",
  "@type": "Product",
  name: "Aurelia Noir",
  image: `${siteUrl}/assets/img/product-aurelia-noir.svg`,
  description:
    "Limited-batch luxury eau de parfum with smoked saffron, black rose, and velvet woods.",
  brand: { "@type": "Brand", name: brand },
  sku: "MV-AN-75",
  aggregateRating: { "@type": "AggregateRating", ratingValue: "4.9", reviewCount: "286" },
  offers: {
    "@type": "Offer",
    url: `${siteUrl}/product.html?product=aurelia-noir`,
    priceCurrency: "USD",
    price: "185",
    availability: "https://schema.org/InStock",
    itemCondition: "https://schema.org/NewCondition",
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    ["How long do Maison Velora fragrances last?", "Most eau de parfums last 8 to 12 hours on skin, while extrait concentrations can last longer."],
    ["Can I try before buying a full bottle?", "Every full bottle includes a sealed sample of the same fragrance so clients can test before opening the presentation bottle."],
    ["Are the fragrances gift ready?", "Every order arrives in rigid presentation packaging with optional handwritten note service at checkout."],
    ["What is the return policy?", "Unopened full bottles can be returned within 30 days. Discovery sets and samples are final sale."],
  ].map(([name, text]) => ({
    "@type": "Question",
    name,
    acceptedAnswer: { "@type": "Answer", text },
  })),
};

function schemaFor(page) {
  const schemas = [baseSchema];
  if (page.page === "product") schemas.push(productSchema);
  if (page.page === "faq") schemas.push(faqSchema);
  return schemas.map((schema) => `<script type="application/ld+json">${JSON.stringify(schema)}</script>`).join("\n    ");
}

function html(page) {
  const canonical = `${siteUrl}/${page.file === "index.html" ? "" : page.file}`;
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>${page.title}</title>
    <meta name="description" content="${page.description}">
    <meta name="theme-color" content="#11100f">
    <link rel="canonical" href="${canonical}">
    <meta property="og:type" content="website">
    <meta property="og:site_name" content="${brand}">
    <meta property="og:title" content="${page.title}">
    <meta property="og:description" content="${page.description}">
    <meta property="og:url" content="${canonical}">
    <meta property="og:image" content="${siteUrl}/assets/img/hero-atelier.svg">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="${page.title}">
    <meta name="twitter:description" content="${page.description}">
    <link rel="icon" href="assets/img/favicon.svg" type="image/svg+xml">
    <link rel="manifest" href="site.webmanifest">
    <link rel="preload" href="assets/css/styles.css" as="style">
    <link rel="stylesheet" href="assets/css/styles.css">
    ${schemaFor(page)}
  </head>
  <body data-page="${page.page}">
    <a class="skip-link" href="#main">Skip to content</a>
    <div id="site-header"></div>
    <main id="main" tabindex="-1">
      <noscript>
        <section class="empty-state">
          <h1>Maison Velora requires JavaScript for the full shopping experience.</h1>
          <p>Please enable JavaScript to browse products, cart, wishlist, and checkout flows.</p>
        </section>
      </noscript>
    </main>
    <div id="site-footer"></div>
    <div id="toast-region" aria-live="polite" aria-atomic="true"></div>
    <script src="assets/js/data.js" defer></script>
    <script src="assets/js/icons.js" defer></script>
    <script src="assets/js/app.js" defer></script>
  </body>
</html>`;
}

pages.forEach((page) => fs.writeFileSync(path.join(out, page.file), html(page), "utf8"));

fs.writeFileSync(
  path.join(out, "robots.txt"),
  `User-agent: *\nAllow: /\nSitemap: ${siteUrl}/sitemap.xml\n`,
  "utf8"
);

fs.writeFileSync(
  path.join(out, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages
    .filter((page) => page.file !== "404.html")
    .map((page) => `  <url><loc>${siteUrl}/${page.file === "index.html" ? "" : page.file}</loc></url>`)
    .join("\n")}\n</urlset>\n`,
  "utf8"
);

fs.writeFileSync(
  path.join(out, "site.webmanifest"),
  JSON.stringify(
    {
      name: "Maison Velora",
      short_name: "Velora",
      start_url: "index.html",
      display: "standalone",
      background_color: "#fffaf3",
      theme_color: "#11100f",
      icons: [{ src: "assets/img/favicon.svg", sizes: "64x64", type: "image/svg+xml" }],
    },
    null,
    2
  ),
  "utf8"
);

