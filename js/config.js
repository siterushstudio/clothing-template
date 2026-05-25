// ═══════════════════════════════════════════════
//   — SAB KUCH YAHAN SE EDIT KARO
//  Brand name, contact, products, text — sab yahi
// ═══════════════════════════════════════════════

const SITE = {

  // ── Brand (naam, tagline, season) ───────────
  brand: {
    name:      "your name",           // ← Apna brand / naam
    tagline:   "Wear the Silence.",
    since:     "2019",
    season:    "SS 2025",
    currency:  "₹",
    instagram: "@yourname",         // Contact page par dikhega
    ogImage:   "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=1200&q=80",
  },

  // ── Colors ─────────────────────────────────
  colors: {
    bg:        "#0a0a0a",
    surface:   "#111111",
    border:    "rgba(255,255,255,0.06)",
    text:      "#f2ede8",
    muted:     "rgba(242,237,232,0.4)",
    accent:    "#c9a96e",
    accentRgb: "201,169,110",
  },

  // ── Navigation ─────────────────────────────
  nav: [
    { label: "Home",       page: "home" },
    { label: "Collection", page: "collection" },
    { label: "About",      page: "about" },
    { label: "Contact",    page: "contact" },
  ],
  navContact: { label: "Visit Store", page: "contact" },

  // ── Page titles & SEO ──────────────────────
  pages: {
    home: {
      title:       "{brand} — Wear the Silence.",
      description: "Premium streetwear brand. Minimal. Raw. Unfiltered. Shop the latest collection.",
    },
    collection: {
      title:       "Collection — {brand}",
      description: "Browse the full {brand} collection. Premium streetwear — tops, bottoms, outerwear, sets and limited drops.",
    },
    about: {
      title:       "About — {brand}",
      description: "We don't make fashion. We make statements. The story of {brand}.",
    },
    contact: {
      title:       "Contact — {brand}",
      description: "Visit the {brand} store, WhatsApp us, or call. Come find us.",
    },
  },

  // ── Hero (Homepage) ────────────────────────
  hero: {
    eyebrow: "SS 2025 — New Drop",
    line1:   "New",
    line2:   "Collection",
    line3:   "SS 2025",
    sub:     "Minimal · Raw · Unfiltered",
    cta1:    { text: "Explore Collection", page: "collection" },
    cta2:    { text: "About Us",           page: "about" },
    // Hero photos — PC (landscape) aur Mobile (portrait) alag link
    bgImageDesktop: "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=1920&q=90",
    bgImageMobile:  "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=1920&q=90",
    bgVideo: "",
  },

  // ── Homepage ───────────────────────────────
  home: {
    marquee: [
      "Limited Drops",
      "Premium Fabrics",
      "Minimal Design",
      "SS 2025 Collection",
      "Since {since}",
      "{tagline}",
    ],
    featuredLabel:    "Featured Pieces",
    featuredTitle:    "New Arrivals",
    featuredBtn:      "All Pieces",
    featuredProductIds: [1, 2, 4],
    storyLabel:       "The Brand",
    storyTitle:       "Worn by those\nwho speak less.",
    storyText:        "{brand} was born from a single idea — clothing that carries weight without noise. Every piece is designed for those who understand that true style never shouts.",
    storyImage:       "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=900&q=80",
    storyBtn:         "Our Story",
    contactCtaLabel:  "Visit Us",
    contactCtaTitle:  "Come see the<br><em class=\"t-italic t-accent\">collection</em> in person.",
    contactCtaBtn1:   "Find the Store",
    contactCtaBtn2:   "WhatsApp Us",
  },

  // ── Collection page ────────────────────────
  collection: {
    label:       "SS 2025",
    title:       "Collection",
    description: "Limited pieces. Intentional design. Each item made to earn its place.",
    howToBuyLabel: "How to Buy",
    howToBuyTitle: "Like something?<br><em class=\"t-italic t-accent\">Reach out.</em>",
    howToBuyText:  "No online checkout. DM us, WhatsApp us, or walk into the store. Simple.",
    howToBuyBtn1:  "WhatsApp Us",
    howToBuyBtn2:  "Find Store",
  },

  // ── Shop categories (filter tabs) ──────────
  collections: [
    { id: "all",       label: "All" },
    { id: "tops",      label: "Tops" },
    { id: "bottoms",   label: "Bottoms" },
    { id: "outerwear", label: "Outerwear" },
    { id: "sets",      label: "Sets" },
    { id: "limited",   label: "Limited" },
  ],

  // ── Products ───────────────────────────────
  products: [
    {
      id: 1, name: "Shadow Oversized Tee",
      category: "tops", badge: "New",
      price: "₹2,400",
      desc: "Heavy 320gsm cotton. Dropped shoulders. Garment-dyed obsidian.",
      sizes: ["XS","S","M","L","XL","XXL"],
      images: ["https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80"],
    },
    {
      id: 2, name: "Void Cargo Pants",
      category: "bottoms", badge: "Bestseller",
      price: "₹4,800",
      desc: "Structured ripstop. Six pockets. Tapered silhouette.",
      sizes: ["S","M","L","XL"],
      images: ["https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=800&q=80"],
    },
    {
      id: 3, name: "Raw Edge Hoodie",
      category: "tops", badge: "",
      price: "₹3,600",
      desc: "French terry loop. Unfinished hem. Tunnel drawcord.",
      sizes: ["S","M","L","XL","XXL"],
      images: ["https://images.unsplash.com/photo-1509942774463-acf339cf87d5?w=800&q=80"],
    },
    {
      id: 4, name: "Structured Coach Jacket",
      category: "outerwear", badge: "Limited",
      price: "₹6,200",
      desc: "Waxed nylon shell. Contrast stitching. Minimal branding.",
      sizes: ["S","M","L","XL"],
      images: ["https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800&q=80"],
    },
    {
      id: 5, name: "Monochrome Co-ord Set",
      category: "sets", badge: "New",
      price: "₹5,500",
      desc: "Matching top & bottom. Japanese cotton blend. Relaxed fit.",
      sizes: ["XS","S","M","L","XL"],
      images: ["https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=80"],
    },
    {
      id: 6, name: "Heavyweight Overshirt",
      category: "tops", badge: "",
      price: "₹3,900",
      desc: "12oz selvedge denim. Chest pockets. Worn-in finish.",
      sizes: ["S","M","L","XL","XXL"],
      images: ["https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=800&q=80"],
    },
    {
      id: 7, name: "Utility Wide Shorts",
      category: "bottoms", badge: "",
      price: "₹2,800",
      desc: "Parachute nylon. Elastic waist. Below-knee length.",
      sizes: ["S","M","L","XL"],
      images: ["https://images.unsplash.com/photo-1565084888279-aca607ecce0c?w=800&q=80"],
    },
    {
      id: 8, name: "Void Puffer Vest",
      category: "outerwear", badge: "Limited",
      price: "₹4,200",
      desc: "Recycled fill. Channel quilt. Matte shell finish.",
      sizes: ["S","M","L","XL"],
      images: ["https://images.unsplash.com/photo-1544441893-675973e31985?w=800&q=80"],
    },
    {
      id: 9, name: "Archive Long Sleeve",
      category: "limited", badge: "1 of 50",
      price: "₹3,200",
      desc: "Archive print. Premium Supima cotton. Numbered edition.",
      sizes: ["S","M","L","XL"],
      images: ["https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=800&q=80"],
    },
  ],

  // ── About page ─────────────────────────────
  about: {
    label:    "Est. {since}",
    headline: "We don't<br>make <em class=\"t-italic t-accent\">fashion.</em><br>We make<br>statements.",
    heroImage: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1600&q=80",
    originLabel:  "The Origin",
    originTitle:  "200 sq ft.<br>Zero budget.<br><em class=\"t-italic t-accent\">Maximum intent.</em>",
    para1: "{brand} started in a 200 sq ft room in {since}. No investors. No influencers. Just fabric, intent, and an obsession with quality that most brands never bother with.",
    para2: "Every drop is limited. Every piece is made to be worn hard. We believe clothing should earn its place in your wardrobe — not just fill it.",
    sideImage: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
    valuesLabel: "What We Stand For",
    valuesTitle: "Three rules.<br>No exceptions.",
    values: [
      { title: "Quality First",   desc: "Every fabric is sourced. Every stitch is counted. We don't cut corners because you can always feel when they do." },
      { title: "Limited Always",  desc: "We don't restock. When it's gone, it's gone. Exclusivity isn't a gimmick — it's a promise that your piece is rare." },
      { title: "No Fast Fashion", desc: "Slow drops. Intentional design. Built to last 10 years, not 10 washes. We're not in a race — we're building a legacy." },
    ],
    stats: [
      { value: "12",   label: "Drops Per Year" },
      { value: "50+",  label: "Pieces Per Drop" },
      { value: "8K+",  label: "Happy Customers" },
      { value: "100%", label: "Independent" },
    ],
    ctaTitle: "Ready to wear<br><em class=\"t-italic t-accent\">the silence?</em>",
    ctaBtn1:  "Shop Collection",
    ctaBtn2:  "Visit Store",
  },

  // ── Contact page ───────────────────────────
  contact: {
    label:       "Get In Touch",
    headline:    "Come<br><em class=\"t-italic t-accent\">find us.</em>",
    sub:         "Visit the store, send a message, or just vibe. We don't do contact forms — real people only.",
    email:       "hello@yourname.com",
    phone:       "+91 99999 99999",
    whatsapp:    "https://wa.me/919999999999",
    instagram:   "https://instagram.com",
    storeImage:  "https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?w=800&q=80",
    store: {
      name:    "your name",
      address: "12, Linking Road, Bandra West",
      city:    "Mumbai, Maharashtra 400050",
      hours:   "Mon–Sat: 11am – 9pm  |  Sun: 12pm – 7pm",
    },
  },

  // ── Footer ─────────────────────────────────
  footer: {
    tagline: "Wear the Silence.",
    rights:  "All rights reserved.",
    social: [
      { label: "Instagram", href: "https://instagram.com/" },
      { label: "Pinterest", href: "https://pinterest.com/" },
      { label: "Twitter",   href: "https://twitter.com/" },
    ],
  },

};

// Browser ko config dikhane ke liye (zaroori)
window.SITE = SITE;
