import { FiltersSidebar } from "@/components/filters-sidebar";
import { ProductCard } from "@/components/product-card";
import { SearchSummary } from "@/components/search-summary";
import { BranchSelector } from "@/components/branch-selector";
import { getBranchById, getDefaultBranchId } from "@/lib/branches";
import { filterProducts, getCategories } from "@/lib/products";

export const metadata = {
  title: "Products",
  description: "Browse Simba Store products with filters, sorting, and branch-aware availability.",
};

export default async function ProductsPage({ searchParams }) {
  const params = await searchParams;
  const branchId = params?.branch ?? getDefaultBranchId();
  const selectedBranch = getBranchById(branchId);
  const query = params?.query ?? "";
  const category = params?.category ?? "all";
  const sort = params?.sort ?? "featured";
  const maxPrice = Number(params?.maxPrice ?? 250000);
  const minRating = Number(params?.rating ?? 0);

  const categories = getCategories(branchId);
  const products = filterProducts({ query, category, sort, maxPrice, minRating, branchId });

  return (
    <main className="pb-16">
      <div className="page-shell pt-6">
        <div className="mb-6 rounded-3xl bg-[linear-gradient(135deg,#0f172a,#1d4ed8)] p-6 text-white shadow-lg">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-sky-200">Marketplace</p>
              <h1 className="mt-3 text-4xl font-black tracking-tight">{selectedBranch.name} products</h1>
              <p className="mt-3 max-w-3xl text-sm text-slate-200 sm:text-base">
                Showing only products available in {selectedBranch.name}.
              </p>
            </div>
            <BranchSelector />
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
          <FiltersSidebar
            categories={categories}
            selectedCategory={category}
            selectedSort={sort}
            maxPrice={maxPrice}
            minRating={minRating}
            query={query}
          />

          <section className="surface-card p-6">
            <SearchSummary
              count={products.length}
              query={query}
              category={category}
              maxPrice={maxPrice}
              minRating={minRating}
            />

            <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>

            {products.length === 0 ? (
              <div className="mt-6 rounded-2xl border border-dashed border-slate-300 p-10 text-center text-slate-500 dark:border-slate-700 dark:text-slate-300">
                No products matched your filters for {selectedBranch.name}. Try another branch or relax the filters.
              </div>
            ) : null}
          </section>
        </div>
      </div>
    </main>
  );
}
