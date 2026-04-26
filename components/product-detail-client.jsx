"use client";

import Link from "next/link";
import { AddToCartButton } from "@/components/add-to-cart-button";
import { AvailabilityPanel } from "@/components/availability-panel";
import { ProductCard } from "@/components/product-card";
import { ProductGallery } from "@/components/product-gallery";
import { RatingStars } from "@/components/rating-stars";
import { ReviewsSection } from "@/components/reviews-section";
import { BranchSelector } from "@/components/branch-selector";
import { useBranch } from "@/components/providers/branch-provider";
import { useLanguage } from "@/components/providers/language-provider";
import { formatCurrency, getProductById, getRelatedProducts } from "@/lib/products";

export function ProductDetailClient({ productId }) {
  const { branchId } = useBranch();
  const { t } = useLanguage();
  const product = getProductById(productId, branchId);

  if (!product) {
    return null;
  }

  const relatedProducts = getRelatedProducts(product, 4, branchId);

  return (
    <main className="pb-16">
      <div className="page-shell space-y-6 pt-6">
        <div className="flex justify-end">
          <BranchSelector compact />
        </div>

        <section className="surface-card grid gap-6 p-6 lg:grid-cols-[1.05fr_0.95fr]">
          <ProductGallery product={product} />

          <div>
            <div className="flex flex-wrap items-center gap-3">
              <span className="pill">{product.category}</span>
              <span className={`pill ${product.availableInSelectedBranch ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300" : "bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300"}`}>
                {product.availableInSelectedBranch ? t.availableHere : t.otherBranchOnly}
              </span>
            </div>

            <h1 className="mt-4 text-3xl font-black tracking-tight sm:text-4xl">{product.name}</h1>

            <div className="mt-4 flex flex-wrap items-center gap-4">
              <RatingStars rating={product.rating} />
              <span className="text-sm text-slate-500 dark:text-slate-300">
                {product.rating.toFixed(1)} {t.averageRating}
              </span>
            </div>

            <p className="mt-6 text-4xl font-black text-orange-500">{formatCurrency(product.price)}</p>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-300">{t.unit}: {product.unit}</p>

            <p className="mt-6 max-w-2xl text-base leading-7 text-slate-600 dark:text-slate-300">
              {product.description}
            </p>

            <div className="mt-6">
              <AvailabilityPanel product={product} />
            </div>
            <p className="mt-3 text-sm text-slate-500 dark:text-slate-300">{t.stockMovesFast}</p>

            <div className="mt-8 rounded-2xl bg-slate-50 p-5 dark:bg-slate-950/60">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-orange-500">{t.trustAndDelivery}</p>
              <div className="mt-4 grid gap-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-500 dark:text-slate-300">{t.delivery}</span>
                <span className="font-semibold">{t.sameDayText}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-500 dark:text-slate-300">{t.branch}</span>
                <span className="font-semibold">{product.selectedBranch?.name}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-500 dark:text-slate-300">{t.branchGuaranteed}</span>
                <span className="font-semibold">{product.availableInSelectedBranch ? t.inStock : t.otherBranches}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-500 dark:text-slate-300">{t.productId}</span>
                <span className="font-semibold">#{product.id}</span>
              </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <AddToCartButton product={product} />
              <Link href="/cart" className="ghost-button">
                {t.goToCart}
              </Link>
            </div>
          </div>
        </section>

        <ReviewsSection reviews={product.reviews} />

        <section className="surface-card p-6">
          <div className="mb-5">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-orange-500">{t.moreToExplore}</p>
            <h2 className="mt-2 text-3xl font-black tracking-tight">{t.relatedProducts}</h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {relatedProducts.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
