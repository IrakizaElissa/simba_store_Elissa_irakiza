"use client";

import Link from "next/link";
import { AddToCartButton } from "@/components/add-to-cart-button";
import { AvailabilityPanel } from "@/components/availability-panel";
import { RatingStars } from "@/components/rating-stars";
import { useLanguage } from "@/components/providers/language-provider";
import { formatCurrency } from "@/lib/products";

export function ProductCard({ product }) {
  const { t } = useLanguage();

  return (
    <article className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl dark:border-slate-800 dark:bg-slate-900">
      <Link href={`/products/${product.id}?branch=${product.selectedBranchId}`} className="block">
        <div className="relative h-56 overflow-hidden bg-slate-100 dark:bg-slate-950">
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
          />
        </div>
      </Link>
      <div className="p-5">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sky-600 dark:text-sky-400">
          {product.category}
        </p>
        <Link href={`/products/${product.id}?branch=${product.selectedBranchId}`} className="mt-2 block text-lg font-bold leading-6 hover:text-orange-500">
          {product.name}
        </Link>
        <div className="mt-3">
          <RatingStars rating={product.rating} />
        </div>
        <div className="mt-4 flex items-end justify-between gap-3">
          <div>
            <p className="text-2xl font-black text-orange-500">{formatCurrency(product.price)}</p>
            <p className="text-sm text-slate-500 dark:text-slate-300">{t.unit}: {product.unit}</p>
          </div>
          <span className="pill">{product.availableInSelectedBranch ? t.inStock : "Other branches"}</span>
        </div>
        <div className="mt-4">
          <AvailabilityPanel product={product} />
        </div>
        <div className="mt-5">
          <AddToCartButton product={product} compact />
        </div>
      </div>
    </article>
  );
}
