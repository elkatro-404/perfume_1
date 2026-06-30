(function () {
  const img = "assets/img/";
  const brandName = "Hakim shop";
  const productImages = [
    `${img}product-aurelia-noir.svg`,
    `${img}product-rose-veil.svg`,
    `${img}product-citrus-silk.svg`,
    `${img}product-oud-saphir.svg`,
    `${img}product-ambre-lune.svg`,
    `${img}product-figue-royale.svg`,
    `${img}product-velvet-saffron.svg`,
    `${img}product-iris-archive.svg`,
    `${img}product-minuit-blanc.svg`,
  ];

  const galleryImages = [
    `${img}gallery-ritual.svg`,
    `${img}gallery-ingredients.svg`,
    `${img}gallery-packaging.svg`,
  ];

  const menuGroups = [
    {
      gender: "Men",
      href: "shop.html?gender=Men",
      groups: [
        { label: "Complete Perfumes", href: "shop.html?gender=Men&category=Complete%20Perfumes" },
        { label: "Niche Perfumes", href: "shop.html?gender=Men&category=Niche%20Perfumes" },
        {
          label: "Decants",
          href: "shop.html?gender=Men&category=Decants%205ml",
          children: [
            { label: "5ml", href: "shop.html?gender=Men&category=Decants%205ml" },
            { label: "10ml", href: "shop.html?gender=Men&category=Decants%2010ml" },
          ],
        },
        { label: "Packs", href: "shop.html?gender=Men&category=Packs" },
      ],
    },
    {
      gender: "Women",
      href: "shop.html?gender=Women",
      groups: [
        { label: "Complete Perfumes", href: "shop.html?gender=Women&category=Complete%20Perfumes" },
        { label: "Niche Perfumes", href: "shop.html?gender=Women&category=Niche%20Perfumes" },
        {
          label: "Decants",
          href: "shop.html?gender=Women&category=Decants%205ml",
          children: [
            { label: "5ml", href: "shop.html?gender=Women&category=Decants%205ml" },
            { label: "10ml", href: "shop.html?gender=Women&category=Decants%2010ml" },
          ],
        },
        { label: "Packs", href: "shop.html?gender=Women&category=Packs" },
      ],
    },
  ];

  const menComplete = [
    ["Dior Sauvage", "Dior"],
    ["Bleu de Chanel", "Chanel"],
    ["Acqua di Gio Profumo", "Giorgio Armani"],
    ["La Nuit de L'Homme", "Yves Saint Laurent"],
    ["Noir Extreme", "Tom Ford"],
    ["Eros", "Versace"],
    ["Prada L'Homme", "Prada"],
    ["Terre d'Hermes", "Hermes"],
    ["1 Million", "Paco Rabanne"],
    ["Le Male Le Parfum", "Jean Paul Gaultier"],
    ["Gentleman Reserve Privee", "Givenchy"],
    ["The One for Men", "Dolce & Gabbana"],
    ["Spicebomb Extreme", "Viktor&Rolf"],
    ["Hero Eau de Parfum", "Burberry"],
    ["Explorer", "Montblanc"],
    ["Polo Blue Parfum", "Ralph Lauren"],
    ["Boss Bottled Parfum", "Hugo Boss"],
    ["Eternity for Men", "Calvin Klein"],
    ["Bad Boy Cobalt", "Carolina Herrera"],
    ["The Most Wanted", "Azzaro"],
    ["L'Eau d'Issey Pour Homme", "Issey Miyake"],
    ["Man in Black", "Bvlgari"],
    ["Uomo Born in Roma", "Valentino"],
    ["Guilty Pour Homme", "Gucci"],
    ["Replica Jazz Club", "Maison Margiela"],
    ["Allure Homme Sport", "Chanel"],
    ["Dior Homme Intense", "Dior"],
    ["Armani Code Parfum", "Giorgio Armani"],
    ["Y Eau de Parfum", "Yves Saint Laurent"],
    ["L'Homme Ideal Extreme", "Guerlain"],
    ["Bleu Noir Parfum", "Narciso Rodriguez"],
    ["H24 Eau de Parfum", "Hermes"],
    ["7 Anonimo", "Loewe"],
    ["L.12.12 Blanc", "Lacoste"],
    ["Cool Water Parfum", "Davidoff"],
  ];

  const menNiche = [
    ["Aventus", "Creed"],
    ["Green Irish Tweed", "Creed"],
    ["Layton", "Parfums de Marly"],
    ["Herod", "Parfums de Marly"],
    ["Baccarat Rouge 540 Extrait", "Maison Francis Kurkdjian"],
    ["Interlude Man", "Amouage"],
    ["Reflection Man", "Amouage"],
    ["Musc Ravageur", "Frederic Malle"],
    ["Black Phantom", "Kilian"],
    ["Gypsy Water", "Byredo"],
    ["Santal 33", "Le Labo"],
    ["Another 13", "Le Labo"],
    ["Naxos", "Xerjoff"],
    ["Torino21", "Xerjoff"],
    ["Hacivat", "Nishane"],
    ["Ani", "Nishane"],
    ["Oud for Greatness", "Initio"],
    ["Irish Leather", "Memo Paris"],
    ["Elysium Pour Homme", "Roja Parfums"],
    ["X Masculine", "Clive Christian"],
    ["Halfeti", "Penhaligon's"],
    ["Tam Dao", "Diptyque"],
    ["Chergui", "Serge Lutens"],
    ["Cedrat Boise", "Mancera"],
    ["Kirke", "Tiziana Terenzi"],
    ["Montabaco Intensivo", "Ormonde Jayne"],
    ["1899 Hemingway", "Histoires de Parfums"],
    ["Gris Charnel Extrait", "BDK Parfums"],
    ["Bois Imperial", "Essential Parfums"],
    ["Gentle Fluidity Silver", "Maison Francis Kurkdjian"],
    ["Black Afgano", "Nasomatto"],
    ["Squid", "Zoologist"],
    ["Blue Talisman", "Ex Nihilo"],
    ["Pacific Rock Moss", "Goldfield & Banks"],
    ["Bowmakers", "D.S. & Durga"],
  ];

  const womenComplete = [
    ["Coco Mademoiselle", "Chanel"],
    ["Chance Eau Tendre", "Chanel"],
    ["J'adore", "Dior"],
    ["Miss Dior", "Dior"],
    ["Libre Eau de Parfum", "Yves Saint Laurent"],
    ["La Vie Est Belle", "Lancome"],
    ["Si Eau de Parfum", "Giorgio Armani"],
    ["Gucci Bloom", "Gucci"],
    ["Good Girl", "Carolina Herrera"],
    ["Alien Goddess", "Mugler"],
    ["Flowerbomb", "Viktor&Rolf"],
    ["Paradoxe", "Prada"],
    ["Donna Born in Roma", "Valentino"],
    ["Daisy Eau So Fresh", "Marc Jacobs"],
    ["Light Blue", "Dolce & Gabbana"],
    ["For Her Eau de Parfum", "Narciso Rodriguez"],
    ["Black Orchid", "Tom Ford"],
    ["Peony & Blush Suede", "Jo Malone London"],
    ["Chloe Eau de Parfum", "Chloe"],
    ["Twilly d'Hermes", "Hermes"],
    ["Goddess", "Burberry"],
    ["La Belle", "Jean Paul Gaultier"],
    ["Replica Beach Walk", "Maison Margiela"],
    ["Mon Guerlain", "Guerlain"],
    ["Tiffany Eau de Parfum", "Tiffany & Co."],
    ["Omnia Crystalline", "Bvlgari"],
    ["Vanilla 28", "Kayali"],
    ["Le Parfum", "Elie Saab"],
    ["Flower by Kenzo", "Kenzo"],
    ["L'Eau d'Issey", "Issey Miyake"],
    ["Euphoria", "Calvin Klein"],
    ["Bright Crystal", "Versace"],
    ["I Want Choo", "Jimmy Choo"],
    ["Musc Noir Rose", "Narciso Rodriguez"],
    ["L'Interdit Eau de Parfum", "Givenchy"],
  ];

  const womenNiche = [
    ["Baccarat Rouge 540", "Maison Francis Kurkdjian"],
    ["Delina", "Parfums de Marly"],
    ["Valaya", "Parfums de Marly"],
    ["Bal d'Afrique", "Byredo"],
    ["Blanche", "Byredo"],
    ["Rose 31", "Le Labo"],
    ["The Noir 29", "Le Labo"],
    ["Philosykos", "Diptyque"],
    ["Eau Rose", "Diptyque"],
    ["Portrait of a Lady", "Frederic Malle"],
    ["Carnal Flower", "Frederic Malle"],
    ["Love Don't Be Shy", "Kilian"],
    ["Good Girl Gone Bad", "Kilian"],
    ["Wind Flowers", "Creed"],
    ["Love in White", "Creed"],
    ["Guidance", "Amouage"],
    ["Honour Woman", "Amouage"],
    ["Atomic Rose", "Initio"],
    ["Hundred Silent Ways", "Nishane"],
    ["Dama Bianca", "Xerjoff"],
    ["Lira", "Xerjoff"],
    ["Fleur Narcotique", "Ex Nihilo"],
    ["Pas Ce Soir", "BDK Parfums"],
    ["Rouge Smoking", "BDK Parfums"],
    ["Marfa", "Memo Paris"],
    ["The Favourite", "Penhaligon's"],
    ["Cassiopea", "Tiziana Terenzi"],
    ["Roses Vanille", "Mancera"],
    ["Not a Perfume", "Juliette Has a Gun"],
    ["Hibiscus Mahajad", "Maison Crivelli"],
    ["Dear Polly", "Vilhelm Parfumerie"],
    ["Duchessa", "Gritti"],
    ["Nice Bergamote", "Essential Parfums"],
    ["Levant", "Ormonde Jayne"],
    ["Vanagloria", "Laboratorio Olfattivo"],
  ];

  const noteProfiles = [
    {
      family: "Citrus Woods",
      top: ["bergamot", "grapefruit zest", "pink pepper"],
      heart: ["lavender", "sage", "mineral accord"],
      base: ["ambroxan", "cedarwood", "clean musk"],
      mood: "polished and energetic",
    },
    {
      family: "Amber Spice",
      top: ["cardamom", "cinnamon leaf", "mandarin"],
      heart: ["saffron", "tobacco flower", "tonka"],
      base: ["amber resin", "vanilla woods", "labdanum"],
      mood: "warm, magnetic, and tailored",
    },
    {
      family: "Modern Floral",
      top: ["pear", "bergamot", "pink berries"],
      heart: ["jasmine sambac", "rose petals", "orange blossom"],
      base: ["white musk", "cashmere woods", "vanilla"],
      mood: "luminous and softly dressed",
    },
    {
      family: "Oud Leather",
      top: ["saffron", "black pepper", "elemi"],
      heart: ["rose absolute", "leather accord", "patchouli"],
      base: ["oud wood", "smoked amber", "sandalwood"],
      mood: "deep, confident, and architectural",
    },
    {
      family: "Green Aromatic",
      top: ["fig leaf", "juniper", "lemon rind"],
      heart: ["violet leaf", "mate tea", "geranium"],
      base: ["vetiver", "cedar", "soft moss"],
      mood: "fresh, composed, and quietly modern",
    },
    {
      family: "Powdered Iris",
      top: ["aldehydes", "violet leaf", "mandarin"],
      heart: ["orris butter", "iris", "heliotrope"],
      base: ["cedar drawers", "suede", "skin musk"],
      mood: "refined, intimate, and couture-like",
    },
    {
      family: "Solar Gourmand",
      top: ["nectarine", "bergamot", "coconut water"],
      heart: ["tuberose", "ylang-ylang", "almond milk"],
      base: ["vanilla bean", "tonka", "sandalwood cream"],
      mood: "radiant, smooth, and indulgent",
    },
    {
      family: "Marine Mineral",
      top: ["sea salt", "lime", "mint leaf"],
      heart: ["clary sage", "jasmine tea", "driftwood"],
      base: ["ambergris accord", "vetiver", "white musk"],
      mood: "clean, breezy, and sophisticated",
    },
  ];

  const seasons = ["Spring", "Summer", "Autumn", "Winter", "Year-round"];
  const occasions = [
    "office polish",
    "formal evenings",
    "weekend brunch",
    "date nights",
    "black-tie events",
    "daily signature wear",
    "travel wardrobes",
    "gifting",
  ];
  const audiences = [
    "collectors who compare drydowns carefully",
    "clients building a refined everyday wardrobe",
    "gift buyers who want a recognizable luxury name",
    "wearers who prefer presence without harshness",
    "fragrance lovers testing a new signature",
    "minimalists who still want a memorable trail",
  ];
  const sillageLevels = ["intimate", "moderate", "noticeable", "room-aware", "softly diffusive"];
  const categoryMeta = {
    "Complete Perfumes": { size: "75ml", concentration: "Eau de Parfum", priceBase: 112, priceStep: 4, intensity: "Signature" },
    "Niche Perfumes": { size: "50ml", concentration: "Parfum Extrait", priceBase: 215, priceStep: 6, intensity: "Collector" },
    "Decants 5ml": { size: "5ml", concentration: "Decant", priceBase: 18, priceStep: 1.2, intensity: "Trial" },
    "Decants 10ml": { size: "10ml", concentration: "Decant", priceBase: 31, priceStep: 1.8, intensity: "Travel" },
    Packs: { size: "Discovery pack", concentration: "Curated set", priceBase: 74, priceStep: 3.8, intensity: "Wardrobe" },
  };

  const slugify = (value) =>
    value
      .toLowerCase()
      .replace(/&/g, " and ")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");

  const formatNotes = (notes) => notes.join(", ");

  function profileFor(index, gender, category) {
    const offset = gender === "Women" ? 2 : 0;
    const categoryOffset = category.includes("Niche") ? 3 : category.includes("Decants") ? 1 : category === "Packs" ? 4 : 0;
    return noteProfiles[(index + offset + categoryOffset) % noteProfiles.length];
  }

  function priceFor(index, category, gender) {
    const meta = categoryMeta[category];
    const genderLift = gender === "Women" && category === "Complete Perfumes" ? 6 : 0;
    const premiumLift = category === "Niche Perfumes" ? (index % 7) * 14 : 0;
    const packLift = category === "Packs" ? (index % 5) * 9 : 0;
    return Math.round(meta.priceBase + meta.priceStep * (index % 35) + genderLift + premiumLift + packLift);
  }

  function categoryLabel(category) {
    if (category === "Decants 5ml") return "5ml Decant";
    if (category === "Decants 10ml") return "10ml Decant";
    if (category === "Packs") return "Discovery Pack";
    return category;
  }

  function collectionFor(category, profile, index) {
    if (category === "Niche Perfumes") return "Niche Vault";
    if (category.includes("Decants")) return "Decant Library";
    if (category === "Packs") return index % 2 ? "Gift Edit" : "Wardrobe Sets";
    return ["Iconic Signatures", "Modern Classics", "Evening Icons", "Fresh Tailoring"][index % 4] || profile.family;
  }

  function buildDescription({ name, brand, category, gender, size, season, occasion, longevity, sillage, profile, targetAudience }) {
    const categoryText = categoryLabel(category).toLowerCase();
    const target = `${gender.toLowerCase()} clients and ${targetAudience}`;
    return `${name} by ${brand} is presented as a ${categoryText} for ${target}. Top Notes: ${formatNotes(
      profile.top
    )}. Heart Notes: ${formatNotes(profile.heart)}. Base Notes: ${formatNotes(
      profile.base
    )}. Mood: ${profile.mood}. Occasion: ${occasion}. Season: ${season}. Longevity: ${longevity}. Sillage: ${sillage}. The ${size} format gives the wearer a polished way to experience a globally recognized fragrance with a clear, client-ready point of view.`;
  }

  function buildProduct(source, index, gender, category, options = {}) {
    const [baseName, brand] = source;
    const profile = profileFor(index, gender, category);
    const meta = categoryMeta[category];
    const variantName = options.variantName || baseName;
    const size = options.size || meta.size;
    const price = options.price || priceFor(index, category, gender);
    const season = seasons[(index + (gender === "Women" ? 1 : 0)) % seasons.length];
    const occasion = occasions[(index + (category === "Packs" ? 3 : 0)) % occasions.length];
    const longevity = category.includes("Decants") ? "6 to 9 hours" : category === "Niche Perfumes" ? "10 to 14 hours" : "7 to 11 hours";
    const sillage = sillageLevels[(index + category.length) % sillageLevels.length];
    const targetAudience = audiences[(index + baseName.length) % audiences.length];
    const id = `${slugify(gender)}-${slugify(category)}-${slugify(baseName)}-${slugify(size)}`;
    const imageUrl = productImages[(index + brand.length + category.length) % productImages.length];
    const product = {
      id,
      name: variantName,
      brand,
      imageUrl,
      image: imageUrl,
      price,
      category,
      categoryLabel: categoryLabel(category),
      gender,
      size,
      season,
      occasion,
      producer: brand,
      collection: collectionFor(category, profile, index),
      concentration: meta.concentration,
      intensity: meta.intensity,
      topNotes: profile.top,
      heartNotes: profile.heart,
      baseNotes: profile.base,
      notes: [profile.top[0], profile.heart[0], profile.base[0]],
      mood: profile.mood,
      longevity,
      sillage,
      targetAudience,
      rating: Number((4.6 + ((index + category.length) % 4) * 0.1).toFixed(1)),
      reviews: 42 + ((index + 1) * 17) % 420,
      stock: 4 + ((index + category.length) % 24),
      badge: options.badge || (category.includes("Decants") ? size : category === "Niche Perfumes" ? "Niche Edit" : category === "Packs" ? "Gift Ready" : "Full Bottle"),
      bestSeller: index % 9 === 0 || baseName.includes("Sauvage") || baseName.includes("Delina") || baseName.includes("Aventus"),
      isNew: index % 11 === 0,
      oldPrice: index % 13 === 0 ? price + Math.round(price * 0.16) : null,
      alt: `${variantName} luxury perfume product placeholder`,
      tagline: `${profile.family} with ${formatNotes([profile.top[0], profile.heart[0], profile.base[0]])}.`,
      gallery: [imageUrl].concat(galleryImages),
    };
    product.description = buildDescription({ ...product, profile });
    return product;
  }

  function buildStandardProducts(list, gender, category) {
    return list.map((source, index) => buildProduct(source, index, gender, category));
  }

  function buildDecants(list, gender, sizeLabel) {
    const category = sizeLabel === "5ml" ? "Decants 5ml" : "Decants 10ml";
    return list.map((source, index) => {
      const [baseName, brand] = source;
      return buildProduct(source, index, gender, category, {
        size: sizeLabel,
        variantName: `${brand} ${baseName} ${sizeLabel} Decant`,
        badge: `${sizeLabel} Decant`,
      });
    });
  }

  function buildPacks(list, gender) {
    const themes = [
      "Signature Discovery Pack",
      "Evening Rotation Pack",
      "Fresh Office Pack",
      "Black Tie Pack",
      "Travel Wardrobe Pack",
      "Icon Trial Pack",
      "Collector Sample Pack",
      "Gift Concierge Pack",
    ];
    const packProducts = [];
    for (let index = 0; index < 40; index += 1) {
      const source = list[index % list.length];
      const [baseName, brand] = source;
      const theme = themes[index % themes.length];
      const packSize = index % 3 === 0 ? "4 x 5ml" : index % 3 === 1 ? "3 x 10ml" : "5-piece discovery set";
      const price = 68 + (index % 8) * 11 + (brand.length % 5) * 4;
      packProducts.push(
        buildProduct(source, index, gender, "Packs", {
          size: packSize,
          price,
          variantName: `${brand} ${theme}`,
          badge: baseName,
        })
      );
    }
    return packProducts;
  }

  const products = [
    ...buildStandardProducts(menComplete, "Men", "Complete Perfumes"),
    ...buildStandardProducts(menNiche, "Men", "Niche Perfumes"),
    ...buildDecants(menNiche, "Men", "5ml"),
    ...buildDecants(menComplete, "Men", "10ml"),
    ...buildPacks(menComplete.concat(menNiche), "Men"),
    ...buildStandardProducts(womenComplete, "Women", "Complete Perfumes"),
    ...buildStandardProducts(womenNiche, "Women", "Niche Perfumes"),
    ...buildDecants(womenNiche, "Women", "5ml"),
    ...buildDecants(womenComplete, "Women", "10ml"),
    ...buildPacks(womenComplete.concat(womenNiche), "Women"),
  ];

  if (products.length !== 360) {
    console.warn(`Expected 360 products but generated ${products.length}.`);
  }

  window.MV_DATA = {
    brand: {
      placeholder: true,
      name: brandName,
      legalName: `${brandName} Fragrance House`,
      logoIcon: "BR",
      url: "https://your-brand.example",
      email: "benbrahimabdhakim@gmail.com",
      phone: "+212 06 47 95 95 61",
      address: "Private fragrance concierge, Paris and New York",
      instagram: "https://www.instagram.com/7ky3_8/",
    },
    nav: [
      { label: "Home", href: "index.html" },
      ...menuGroups.map((group) => ({ label: group.gender, href: group.href, menu: group.groups })),
    ],
    utilityNav: [
      { label: "Shop", href: "shop.html" },
      { label: "Collections", href: "categories.html" },
      { label: "About", href: "about.html" },
      { label: "FAQ", href: "faq.html" },
      { label: "Contact", href: "contact.html" },
    ],
    menuGroups,
    products,
    categories: ["Complete Perfumes", "Niche Perfumes", "Decants 5ml", "Decants 10ml", "Packs"],
    collections: [
      {
        id: "iconic-signatures",
        name: "Iconic Signatures",
        href: "shop.html?collection=Iconic%20Signatures",
        image: `${img}collection-nocturne.svg`,
        copy: "Recognizable luxury names curated as complete bottles for daily signature wear.",
      },
      {
        id: "niche-vault",
        name: "Niche Vault",
        href: "shop.html?collection=Niche%20Vault",
        image: `${img}collection-archive.svg`,
        copy: "Collector-led compositions from houses known for depth, rarity, and distinctive trails.",
      },
      {
        id: "decant-library",
        name: "Decant Library",
        href: "shop.html?collection=Decant%20Library",
        image: `${img}collection-sunlit.svg`,
        copy: "5ml and 10ml formats for testing on skin before committing to a full bottle.",
      },
      {
        id: "gift-edit",
        name: "Gift Edit",
        href: "shop.html?collection=Gift%20Edit",
        image: `${img}collection-bloom.svg`,
        copy: "Polished discovery packs designed for birthdays, anniversaries, and executive gifting.",
      },
    ],
    featuredBrands: [
      "Chanel",
      "Dior",
      "Creed",
      "Parfums de Marly",
      "Maison Francis Kurkdjian",
      "Tom Ford",
      "Le Labo",
      "Byredo",
      "Amouage",
      "Yves Saint Laurent",
      "Giorgio Armani",
      "Diptyque",
    ],
    testimonials: [
      {
        quote:
          "The curation feels considered, not crowded. I found a full bottle for work and a decant for evenings in one visit.",
        name: "Mara L.",
        detail: "Verified buyer, New York",
      },
      {
        quote:
          "The notes, season guidance, and decant options made buying fragrance online feel calm and confident.",
        name: "Amelie R.",
        detail: "Verified buyer, Montreal",
      },
      {
        quote:
          "The niche edit is excellent. It respects recognizable houses while still feeling like a private concierge experience.",
        name: "Daniel K.",
        detail: "Collector, London",
      },
    ],
    faqs: [
      {
        q: "How long do these fragrances last?",
        a: "Most eau de parfums last 7 to 11 hours on skin, while many niche extraits last longer. Longevity varies with skin chemistry, climate, and application.",
      },
      {
        q: "Can I try before buying a full bottle?",
        a: "Yes. The decant library offers 5ml and 10ml formats so clients can test wear time, mood, and drydown before choosing a full bottle.",
      },
      {
        q: "Are the fragrances gift ready?",
        a: "Packs and full bottles are presented with protective packaging and optional note service at checkout.",
      },
      {
        q: "What is the return policy?",
        a: "Unopened full bottles can be returned within 30 days. Decants and discovery packs are final sale for hygiene reasons.",
      },
      {
        q: "Do you ship internationally?",
        a: "The storefront is structured for fragrance-safe tracked shipping. Production launch should connect carrier rules by market before accepting real orders.",
      },
      {
        q: "Are product images final?",
        a: "Current visuals are consistent luxury placeholders. Replace them with final brand photography when the permanent identity and product assets are ready.",
      },
    ],
    guarantees: [
      { icon: "shield", title: "Authenticity First", copy: "Products are presented with producer, size, and format clarity." },
      { icon: "truck", title: "Tracked Shipping", copy: "Designed for fragrance-safe fulfillment and order visibility." },
      { icon: "sparkles", title: "Gift Atelier", copy: "Discovery packs and full bottles support premium gift moments." },
      { icon: "lock", title: "Secure Checkout", copy: "Checkout UI is ready for a trusted payment provider." },
    ],
    gallery: [
      `${img}instagram-01.svg`,
      `${img}instagram-02.svg`,
      `${img}instagram-03.svg`,
      `${img}instagram-04.svg`,
      `${img}instagram-05.svg`,
      `${img}instagram-06.svg`,
    ],
  };
})();
