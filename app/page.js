import Link from "next/link";
import { Globe2, ShoppingBag, SmartphoneCharging } from "lucide-react";
import { BranchSelector } from "@/components/branch-selector";
import { CategoryGrid } from "@/components/category-grid";
import { DealsSection } from "@/components/deals-section";
import { HeroBanner } from "@/components/hero-banner";
import { ProductCard } from "@/components/product-card";
import { getBranchById, getDefaultBranchId } from "@/lib/branches";
import { getCategories, getFeaturedProducts, getTopDeals } from "@/lib/products";

export default async function HomePage({ searchParams }) {
  const params = await searchParams;
  const branchId = params?.branch ?? getDefaultBranchId();
  const selectedBranch = getBranchById(branchId);
  const categories = getCategories(branchId).slice(0, 8);
  const featuredProducts = getFeaturedProducts(8, branchId);
  const deals = getTopDeals(4, branchId);

  return (
    <main className="pb-16">
      <div className="page-shell space-y-6 pt-6">
        <HeroBanner />

        <section className="surface-card p-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-orange-500">Branch-first shopping</p>
              <h2 className="mt-2 text-3xl font-black tracking-tight">Choose the nearest Simba branch before you shop.</h2>
              <p className="mt-3 max-w-2xl text-sm text-slate-500 dark:text-slate-300">
                Now showing availability for {selectedBranch.name}. Product cards and deals update when you switch branches.
              </p>
            </div>
            <BranchSelector />
          </div>
        </section>

        <section className="wave-section surface-card overflow-hidden p-0">
          <div className="grid gap-0 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="p-8 lg:p-10">
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-sky-600 dark:text-sky-400">
                Why Simba
              </p>
              <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
                A landing page that flows into shopping, not just a product wall.
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600 dark:text-slate-300">
                This new homepage creates a stronger first impression with wave-style transitions, clearer storytelling, and an easier path into categories, products, and checkout.
              </p>
              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                <div className="secondary-card p-5">
                  <ShoppingBag className="h-6 w-6 text-orange-500" />
                  <p className="mt-3 font-bold">Marketplace feel</p>
                  <p className="mt-2 text-sm text-slate-500 dark:text-slate-300">Structured like a real online store.</p>
                </div>
                <div className="secondary-card p-5">
                  <SmartphoneCharging className="h-6 w-6 text-sky-600 dark:text-sky-400" />
                  <p className="mt-3 font-bold">Mobile-first</p>
                  <p className="mt-2 text-sm text-slate-500 dark:text-slate-300">Works smoothly on phones and desktops.</p>
                </div>
                <div className="secondary-card p-5">
                  <Globe2 className="h-6 w-6 text-emerald-600 dark:text-emerald-400" />
                  <p className="mt-3 font-bold">Multi-language</p>
                  <p className="mt-2 text-sm text-slate-500 dark:text-slate-300">English, Francais, and Kinyarwanda.</p>
                </div>
              </div>
            </div>

            <div className="wave-panel flex items-center justify-center p-8 lg:p-10">
              <div className="max-w-md rounded-[2rem] border border-white/30 bg-white/75 p-6 shadow-xl backdrop-blur dark:border-slate-700/60 dark:bg-slate-950/60">
                <p className="text-sm font-semibold uppercase tracking-[0.25em] text-orange-500">Landing highlight</p>
                <h3 className="mt-3 text-2xl font-black tracking-tight">From welcome screen to checkout flow</h3>
                <p className="mt-4 text-sm leading-7 text-slate-600 dark:text-slate-300">
                  Browse, search, switch branch, add items instantly, then pay with MTN Mobile Money in a cleaner customer journey.
                </p>
                <Link href={`/checkout?branch=${branchId}`} className="action-button mt-6">
                  View checkout
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="surface-card p-6">
          <div className="mb-5 flex items-end justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-sky-600 dark:text-sky-400">
                Categories
              </p>
              <h2 className="mt-2 text-3xl font-black tracking-tight">Shop by department</h2>
            </div>
            <Link href={`/products?branch=${branchId}`} className="ghost-button">
              Browse all products
            </Link>
          </div>
          <CategoryGrid categories={categories} />
        </section>

        <section className="grid gap-6 lg:grid-cols-[1.5fr_0.8fr]">
          <div className="surface-card p-6">
            <div className="mb-5 flex items-end justify-between gap-4">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.25em] text-orange-500">
                  Featured
                </p>
                <h2 className="mt-2 text-3xl font-black tracking-tight">Trending now on {selectedBranch.name}</h2>
              </div>
              <Link href={`/products?sort=rating&branch=${branchId}`} className="ghost-button">
                View more
              </Link>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {featuredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>

          <DealsSection deals={deals} />
        </section>
      </div>
    </main>
  );
}
