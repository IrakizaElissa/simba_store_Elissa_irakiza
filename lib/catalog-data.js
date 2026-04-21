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

export const baseProducts = productDataset.products.map((product, index) => {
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

export function formatCurrency(amount) {
  return new Intl.NumberFormat("en-RW", {
    style: "currency",
    currency: "RWF",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function slugify(value) {
  return value.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}
