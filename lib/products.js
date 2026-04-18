import productDataset from "@/data/simba_products.json";

const productDescriptions = [
  "Curated by Simba Store for reliable everyday shopping, with clear pricing and quick delivery support.",
  "A customer-favorite pick designed for convenient home shopping and repeat weekly baskets.",
  "An easy-to-compare marketplace item with dependable quality, attractive pricing, and daily demand.",
];

const reviewTemplates = [
  {
    author: "Aline N.",
    title: "Exactly what I expected",
    rating: 5,
    comment:
      "The product arrived quickly and matched the listing perfectly. I would order it again from Simba Store.",
  },
  {
    author: "Patrick M.",
    title: "Good value for money",
    rating: 4,
    comment:
      "Pricing is fair, quality is solid, and the shopping flow made it easy to compare before buying.",
  },
  {
    author: "Claudine U.",
    title: "Works well for my weekly shopping",
    rating: 5,
    comment:
      "This became part of my regular basket. The product detail page and cart experience felt very smooth.",
  },
];

const products = productDataset.products.map((product, index) => {
  const rating = Number((3.5 + ((product.id % 15) / 10)).toFixed(1));
  const description = `${productDescriptions[index % productDescriptions.length]} This ${product.unit.toLowerCase()} item belongs to the ${product.category} department.`;

  return {
    ...product,
    slug: String(product.id),
    rating: Math.min(rating, 5),
    description,
    gallery: [product.image, product.image, product.image],
    reviews: reviewTemplates.map((review, reviewIndex) => ({
      ...review,
      rating: Math.max(3, Math.min(5, review.rating - (reviewIndex === 1 ? (product.id % 2) * 0.5 : 0))),
    })),
  };
});

export function getAllProducts() {
  return products;
}

export function getProductById(id) {
  return products.find((product) => String(product.id) === String(id));
}

export function getFeaturedProducts(limit = 8) {
  return [...products].sort((a, b) => b.rating - a.rating || a.price - b.price).slice(0, limit);
}

export function getTopDeals(limit = 4) {
  return [...products].sort((a, b) => a.price - b.price || b.rating - a.rating).slice(0, limit);
}

export function getCategories() {
  const map = new Map();

  products.forEach((product) => {
    const current = map.get(product.category) ?? {
      name: product.category,
      slug: slugify(product.category),
      count: 0,
    };

    current.count += 1;
    map.set(product.category, current);
  });

  return [...map.values()].sort((a, b) => a.name.localeCompare(b.name));
}

export function getRelatedProducts(product, limit = 4) {
  return products
    .filter((candidate) => candidate.id !== product.id && candidate.category === product.category)
    .slice(0, limit);
}

export function filterProducts({ query = "", category = "all", sort = "featured", maxPrice = 250000, minRating = 0 }) {
  const normalizedQuery = query.trim().toLowerCase();

  let filtered = products.filter((product) => {
    const matchesQuery =
      !normalizedQuery ||
      `${product.name} ${product.category}`.toLowerCase().includes(normalizedQuery);
    const matchesCategory = category === "all" || product.category === category;
    const matchesPrice = product.price <= maxPrice;
    const matchesRating = product.rating >= minRating;

    return matchesQuery && matchesCategory && matchesPrice && matchesRating;
  });

  if (sort === "price-asc") {
    filtered = filtered.sort((a, b) => a.price - b.price);
  } else if (sort === "price-desc") {
    filtered = filtered.sort((a, b) => b.price - a.price);
  } else if (sort === "rating") {
    filtered = filtered.sort((a, b) => b.rating - a.rating);
  } else {
    filtered = filtered.sort((a, b) => Number(b.inStock) - Number(a.inStock) || b.rating - a.rating);
  }

  return filtered;
}

export function formatCurrency(amount) {
  return new Intl.NumberFormat("en-RW", {
    style: "currency",
    currency: "RWF",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function getCategoryAccent(slug) {
  const accents = {
    "food-products": "border-emerald-200 bg-emerald-50 text-emerald-900 dark:border-emerald-900 dark:bg-emerald-950/30 dark:text-emerald-100",
    "baby-products": "border-sky-200 bg-sky-50 text-sky-900 dark:border-sky-900 dark:bg-sky-950/30 dark:text-sky-100",
    general: "border-violet-200 bg-violet-50 text-violet-900 dark:border-violet-900 dark:bg-violet-950/30 dark:text-violet-100",
    "alcoholic-drinks": "border-amber-200 bg-amber-50 text-amber-900 dark:border-amber-900 dark:bg-amber-950/30 dark:text-amber-100",
  };

  return accents[slug] ?? "border-slate-200 bg-slate-50 text-slate-900 dark:border-slate-800 dark:bg-slate-900 dark:text-white";
}

function slugify(value) {
  return value.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}
