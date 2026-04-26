"use client";

import { useMemo } from "react";
import { FiltersSidebar } from "@/components/filters-sidebar";
import { ProductCard } from "@/components/product-card";
import { SearchSummary } from "@/components/search-summary";
import { BranchSelector } from "@/components/branch-selector";
import { useBranch } from "@/components/providers/branch-provider";
import { useLanguage } from "@/components/providers/language-provider";
import { filterProducts, getCategories } from "@/lib/products";

export function ProductsPageClient({ initialFilters }) {
  const { branchId, selectedBranch } = useBranch();
  const { t } = useLanguage();

  const categories = useMemo(() => getCategories(branchId), [branchId]);
  const products = useMemo(
    () =>
      filterProducts({
        ...initialFilters,
        branchId,
      }),
    [branchId, initialFilters]
  );

  return (
    <main className="pb-16">
      <div className="page-shell pt-6">
        <div className="mb-6 rounded-3xl bg-[linear-gradient(135deg,#0f172a,#1d4ed8)] p-6 text-white shadow-lg">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-sky-200">{t.marketplace}</p>
              <h1 className="mt-3 text-4xl font-black tracking-tight">{t.productListing}</h1>
              <p className="mt-3 max-w-3xl text-sm text-slate-200 sm:text-base">
                {t.showingInventoryFor} {selectedBranch.name}. {t.buyersOnlySeeProducts}
              </p>
            </div>
            <BranchSelector />
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
          <FiltersSidebar
            categories={categories}
            selectedCategory={initialFilters.category}
            selectedSort={initialFilters.sort}
            maxPrice={initialFilters.maxPrice}
            minRating={initialFilters.minRating}
            query={initialFilters.query}
          />

          <section className="surface-card p-6">
            <SearchSummary
              count={products.length}
              query={initialFilters.query}
              category={initialFilters.category}
              maxPrice={initialFilters.maxPrice}
              minRating={initialFilters.minRating}
            />

            <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>

            {products.length === 0 ? (
              <div className="mt-6 rounded-2xl border border-dashed border-slate-300 p-10 text-center text-slate-500 dark:border-slate-700 dark:text-slate-300">
                {t.noProductsForBranch} {selectedBranch.name}. {t.tryAnotherBranch}
              </div>
            ) : null}
          </section>
        </div>
      </div>
    </main>
  );
}
