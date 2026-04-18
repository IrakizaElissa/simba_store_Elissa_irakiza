import { ProductGridSkeleton } from "@/components/product-grid-skeleton";

export default function ProductsLoading() {
  return (
    <main className="pb-16">
      <div className="page-shell pt-6">
        <div className="mb-6 h-36 animate-pulse rounded-3xl bg-slate-200 dark:bg-slate-800" />
        <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
          <div className="secondary-card h-[520px] animate-pulse dark:bg-slate-900" />
          <ProductGridSkeleton />
        </div>
      </div>
    </main>
  );
}
