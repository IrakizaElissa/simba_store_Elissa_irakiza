"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useLanguage } from "@/components/providers/language-provider";

export function FiltersSidebar({
  categories,
  selectedCategory,
  selectedSort,
  maxPrice,
  minRating,
  query,
}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { t } = useLanguage();

  const updateParam = (key, value) => {
    const params = new URLSearchParams(searchParams.toString());

    if (!value || value === "all" || value === "featured" || value === "0" || value === "250000") {
      params.delete(key);
    } else {
      params.set(key, value);
    }

    if (query) {
      params.set("query", query);
    }

    router.push(`/products?${params.toString()}`);
  };

  return (
    <aside className="surface-card h-fit p-6">
      <p className="text-sm font-semibold uppercase tracking-[0.25em] text-orange-500">{t.filters}</p>
      <h2 className="mt-2 text-3xl font-black tracking-tight">{t.refineResults}</h2>

      <div className="mt-6 space-y-5">
        <div>
          <label className="mb-2 block text-sm font-semibold">{t.category}</label>
          <select
            className="input-base"
            value={selectedCategory}
            onChange={(event) => updateParam("category", event.target.value)}
          >
            <option value="all">{t.allProducts}</option>
            {categories.map((category) => (
              <option key={category.slug} value={category.name}>
                {category.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-2 block text-sm font-semibold">{t.sort}</label>
          <select
            className="input-base"
            value={selectedSort}
            onChange={(event) => updateParam("sort", event.target.value)}
          >
            <option value="featured">{t.featuredSort}</option>
            <option value="price-asc">{t.lowToHigh}</option>
            <option value="price-desc">{t.highToLow}</option>
            <option value="rating">{t.highestRated}</option>
          </select>
        </div>

        <div>
          <label className="mb-2 block text-sm font-semibold">{t.maxPrice}</label>
          <select
            className="input-base"
            value={String(maxPrice)}
            onChange={(event) => updateParam("maxPrice", event.target.value)}
          >
            <option value="250000">{t.maxPrice}: 250,000 RWF</option>
            <option value="5000">{t.maxPrice}: 5,000 RWF</option>
            <option value="10000">{t.maxPrice}: 10,000 RWF</option>
            <option value="25000">{t.maxPrice}: 25,000 RWF</option>
            <option value="50000">{t.maxPrice}: 50,000 RWF</option>
            <option value="100000">{t.maxPrice}: 100,000 RWF</option>
          </select>
        </div>

        <div>
          <label className="mb-2 block text-sm font-semibold">{t.minimumRating}</label>
          <select
            className="input-base"
            value={String(minRating)}
            onChange={(event) => updateParam("rating", event.target.value)}
          >
            <option value="0">{t.anyRating}</option>
            <option value="3">3+ {t.starsAndUp}</option>
            <option value="4">4+ {t.starsAndUp}</option>
            <option value="5">5 {t.starsAndUp}</option>
          </select>
        </div>
      </div>
    </aside>
  );
}
