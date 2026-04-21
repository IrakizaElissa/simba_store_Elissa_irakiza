import branchDataset from "@/data/simba_branches.json";
import { baseProducts } from "@/lib/catalog-data";

const branches = branchDataset.branches;

const branchProducts = branches.flatMap((branch, branchIndex) =>
  baseProducts.flatMap((product, productIndex) => {
    const available = ((product.id + branchIndex * 7) % 4) !== 0;

    if (!available) {
      return [];
    }

    return [
      {
        id: `${branch.id}-${product.id}`,
        branch_id: branch.id,
        product_id: product.id,
        stock_quantity: 6 + ((product.id + branchIndex * 11 + productIndex) % 45),
      },
    ];
  })
);

const branchProductMap = new Map(branchProducts.map((item) => [`${item.branch_id}:${item.product_id}`, item]));

export function getBranches() {
  return branches;
}

export function getBranchById(branchId) {
  return branches.find((branch) => branch.id === branchId) ?? branches[0];
}

export function getDefaultBranchId() {
  return branches[0]?.id;
}

export function getBranchInventory(branchId) {
  return branchProducts.filter((item) => item.branch_id === branchId);
}

export function getStockForBranchProduct(branchId, productId) {
  return branchProductMap.get(`${branchId}:${Number(productId)}`) ?? null;
}

export function getBranchesForProduct(productId) {
  return branchProducts
    .filter((item) => item.product_id === Number(productId) && item.stock_quantity > 0)
    .map((item) => ({
      ...getBranchById(item.branch_id),
      stock_quantity: item.stock_quantity,
    }));
}

export function isProductAvailableInBranch(productId, branchId) {
  const stock = getStockForBranchProduct(branchId, productId);
  return Boolean(stock && stock.stock_quantity > 0);
}

export function getBranchProductsTable() {
  return branchProducts;
}

export function upsertBranchProduct({ branchId, productId, stockQuantity }) {
  const key = `${branchId}:${Number(productId)}`;
  const existing = branchProductMap.get(key);

  if (existing) {
    existing.stock_quantity = Math.max(0, Number(stockQuantity));
    return existing;
  }

  const record = {
    id: `${branchId}-${productId}`,
    branch_id: branchId,
    product_id: Number(productId),
    stock_quantity: Math.max(0, Number(stockQuantity)),
  };

  branchProducts.push(record);
  branchProductMap.set(key, record);
  return record;
}
