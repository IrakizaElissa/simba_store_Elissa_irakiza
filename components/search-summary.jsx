 "use client";

import { useLanguage } from "@/components/providers/language-provider";
import { formatCurrency } from "@/lib/products";

export function SearchSummary({ count, query, category, maxPrice, minRating }) {
  const { t } = useLanguage();

  return (
    <div className="flex flex-col gap-3 rounded-2xl bg-slate-50 p-4 dark:bg-slate-950/60 lg:flex-row lg:items-center lg:justify-between">
      <div>
        <h2 className="text-2xl font-black tracking-tight">{count} {t.productsFound}</h2>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-300">
          {query ? `Search: "${query}" • ` : ""}
          {category !== "all" ? `${t.category}: ${category} • ` : ""}
          {t.maxPrice}: {formatCurrency(maxPrice)} • Rating: {minRating}+ stars
        </p>
      </div>
      <div className="flex flex-wrap gap-2">
        <span className="pill">Responsive layout</span>
        <span className="pill">Live filtering</span>
        <span className="pill">Reusable cards</span>
      </div>
    </div>
  );
}
