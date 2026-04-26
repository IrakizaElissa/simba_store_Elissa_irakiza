"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { useLanguage } from "@/components/providers/language-provider";

export function InventoryManagementPanel({ branchId, branchName, products, title = "Inventory control" }) {
  const router = useRouter();
  const { t } = useLanguage();
  const [query, setQuery] = useState("");
  const [pendingProductId, setPendingProductId] = useState(null);
  const [draftStock, setDraftStock] = useState(() =>
    Object.fromEntries(products.map((product) => [product.id, String(product.stockQuantity)]))
  );
  const [error, setError] = useState(null);

  const visibleProducts = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) {
      return products;
    }

    return products.filter((product) => {
      const haystack = `${product.name} ${product.category}`.toLowerCase();
      return haystack.includes(normalized);
    });
  }, [products, query]);

  async function handleSave(productId) {
    setPendingProductId(productId);
    setError(null);

    try {
      const response = await fetch("/api/branch-products", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          branchId,
          productId,
          stockQuantity: Number(draftStock[productId] ?? 0),
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error ?? t.inventoryControl);
      }

      router.refresh();
    } catch (updateError) {
      setError(updateError.message);
    } finally {
      setPendingProductId(null);
    }
  }

  return (
    <section className="surface-card p-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-sky-600 dark:text-sky-400">{branchName}</p>
          <h2 className="mt-2 text-3xl font-black tracking-tight">{title === "Inventory control" ? t.inventoryControl : title}</h2>
          <p className="mt-3 text-sm text-slate-500 dark:text-slate-300">{t.updateLiveStock}</p>
        </div>

        <label className="space-y-2">
          <span className="block text-sm font-semibold">{t.searchInventory}</span>
          <input
            className="input-base min-w-[260px]"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={t.searchProductsOrCategories}
          />
        </label>
      </div>

      <div className="mt-6 grid gap-4">
        {visibleProducts.map((product) => (
          <div key={product.id} className="secondary-card p-4">
            <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
              <div>
                <p className="font-bold">{product.name}</p>
                <p className="text-sm text-slate-500 dark:text-slate-300">{product.category}</p>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-300">
                  {product.availableInSelectedBranch ? `${product.stockQuantity} ${t.currentlyInStock}` : t.notCurrentlyStocked}
                </p>
              </div>

              <div className="flex flex-col gap-2 sm:flex-row sm:items-end">
                <label className="space-y-2">
                  <span className="block text-sm font-semibold">{t.stockQuantity}</span>
                  <input
                    type="number"
                    min="0"
                    className="input-base w-32"
                    value={draftStock[product.id] ?? "0"}
                    onChange={(event) =>
                      setDraftStock((current) => ({
                        ...current,
                        [product.id]: event.target.value,
                      }))
                    }
                  />
                </label>
                <button type="button" className="action-button" onClick={() => handleSave(product.id)} disabled={pendingProductId === product.id}>
                  {pendingProductId === product.id ? t.savingStatus : t.saveStock}
                </button>
              </div>
            </div>
          </div>
        ))}

        {!visibleProducts.length ? (
          <p className="rounded-2xl border border-dashed border-slate-300 p-4 text-sm text-slate-500 dark:border-slate-700 dark:text-slate-300">
            {t.noProductsMatchInventorySearch}
          </p>
        ) : null}
      </div>

      {error ? <p className="mt-4 text-sm text-red-500">{error}</p> : null}
    </section>
  );
}
