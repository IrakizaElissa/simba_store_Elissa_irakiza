import { baseProducts, formatCurrency, slugify } from "@/lib/catalog-data";
import {
  getBranchById,
  getBranches,
  getBranchesForProduct,
  getDefaultBranchId,
  getStockForBranchProduct,
  isProductAvailableInBranch,
} from "@/lib/branches";

export { formatCurrency };
export { getDefaultBranchId };

export function getAllProducts(branchId = getDefaultBranchId()) {
  return baseProducts.map((product) => attachBranchData(product, branchId));
}

export function getAvailableProductsForBranch(branchId = getDefaultBranchId()) {
  return getAllProducts(branchId).filter((product) => product.availableInSelectedBranch);
}

export function getProductById(id, branchId = getDefaultBranchId()) {
  const product = baseProducts.find((item) => String(item.id) === String(id));
  return product ? attachBranchData(product, branchId) : null;
}

export function getProductBaseById(id) {
  return baseProducts.find((item) => String(item.id) === String(id)) ?? null;
}

export function getFeaturedProducts(limit = 8, branchId = getDefaultBranchId()) {
  return [...getAvailableProductsForBranch(branchId)]
    .sort((a, b) => b.rating - a.rating || a.price - b.price)
    .slice(0, limit);
}

export function getTopDeals(limit = 4, branchId = getDefaultBranchId()) {
  return [...getAvailableProductsForBranch(branchId)]
    .sort((a, b) => a.price - b.price || b.rating - a.rating)
    .slice(0, limit);
}

export function getCategories(branchId = getDefaultBranchId()) {
  const map = new Map();

  getAvailableProductsForBranch(branchId).forEach((product) => {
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

export function getRelatedProducts(product, limit = 4, branchId = getDefaultBranchId()) {
  return getAvailableProductsForBranch(branchId)
    .filter((candidate) => candidate.id !== product.id && candidate.category === product.category)
    .slice(0, limit);
}

export function filterProducts({
  query = "",
  category = "all",
  sort = "featured",
  maxPrice = 250000,
  minRating = 0,
  branchId = getDefaultBranchId(),
}) {
  const normalizedQuery = query.trim().toLowerCase();

  let filtered = getAvailableProductsForBranch(branchId).filter((product) => {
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
    filtered = filtered.sort((a, b) => b.rating - a.rating || a.price - b.price);
  }

  return filtered;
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

export function getAvailabilitySummary(productId, branchId = getDefaultBranchId()) {
  const selectedBranch = getBranchById(branchId);
  return {
    selectedBranch,
    availableInSelectedBranch: isProductAvailableInBranch(productId, branchId),
    otherBranches: getBranchesForProduct(productId).filter((branch) => branch.id !== branchId),
  };
}

export function getPublicBranches() {
  return getBranches();
}

function attachBranchData(product, branchId) {
  const stock = getStockForBranchProduct(branchId, product.id);
  const availableBranches = getBranchesForProduct(product.id);

  return {
    ...product,
    selectedBranchId: branchId,
    selectedBranch: getBranchById(branchId),
    stockQuantity: stock?.stock_quantity ?? 0,
    inStock: availableBranches.length > 0,
    availableInSelectedBranch: Boolean(stock && stock.stock_quantity > 0),
    availableBranches,
  };
}
