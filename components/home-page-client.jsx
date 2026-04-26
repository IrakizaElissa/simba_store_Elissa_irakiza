"use client";

import Link from "next/link";
import { Globe2, LockKeyhole, MapPinned, ShieldCheck, ShoppingBag, SmartphoneCharging, Truck } from "lucide-react";
import { BranchSelector } from "@/components/branch-selector";
import { CategoryGrid } from "@/components/category-grid";
import { DealsSection } from "@/components/deals-section";
import { HeroBanner } from "@/components/hero-banner";
import { ProductCard } from "@/components/product-card";
import { useBranch } from "@/components/providers/branch-provider";
import { useLanguage } from "@/components/providers/language-provider";
import { getBranches } from "@/lib/branches";
import { getCategories, getFeaturedProducts, getTopDeals } from "@/lib/products";

export function HomePageClient() {
  const { branchId, selectedBranch } = useBranch();
  const { t } = useLanguage();
  const categories = getCategories(branchId).slice(0, 8);
  const featuredProducts = getFeaturedProducts(8, branchId);
  const deals = getTopDeals(4, branchId);
  const branchNetwork = getBranches().slice(0, 4);
  const demoAccounts = [
    { role: t.representativeDashboard, email: "rep@simba.rw", password: "rep123", href: "/representative" },
    { role: t.adminDashboard, email: "admin@simba.rw", password: "admin123", href: "/admin" },
    { role: t.ownerDashboard, email: "owner@simba.rw", password: "owner123", href: "/owner" },
    { role: t.buyerDashboard, email: "buyer@simba.rw", password: "buyer123", href: "/buyer" },
  ];

  return (
    <main className="pb-16">
      <div className="page-shell space-y-6 pt-6">
        <HeroBanner />

        <section className="surface-card p-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-orange-500">{t.branchFirstShopping}</p>
              <h2 className="mt-2 text-3xl font-black tracking-tight">{t.chooseNearestBranch}</h2>
              <p className="mt-3 max-w-2xl text-sm text-slate-500 dark:text-slate-300">
                {t.showingAvailabilityFor} {selectedBranch.name}. {t.cardsAndDealsUpdate}
              </p>
            </div>
            <BranchSelector />
          </div>
        </section>

        <section className="wave-section surface-card overflow-hidden p-0">
          <div className="grid gap-0 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="p-8 lg:p-10">
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-sky-600 dark:text-sky-400">
                {t.whySimba}
              </p>
              <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
                {t.landingPageStory}
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600 dark:text-slate-300">
                {t.landingPageStoryText}
              </p>
              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                <div className="secondary-card p-5">
                  <ShoppingBag className="h-6 w-6 text-orange-500" />
                  <p className="mt-3 font-bold">{t.marketplaceFeel}</p>
                  <p className="mt-2 text-sm text-slate-500 dark:text-slate-300">{t.marketplaceFeelText}</p>
                </div>
                <div className="secondary-card p-5">
                  <SmartphoneCharging className="h-6 w-6 text-sky-600 dark:text-sky-400" />
                  <p className="mt-3 font-bold">{t.mobileFirst}</p>
                  <p className="mt-2 text-sm text-slate-500 dark:text-slate-300">{t.mobileFirstText}</p>
                </div>
                <div className="secondary-card p-5">
                  <Globe2 className="h-6 w-6 text-emerald-600 dark:text-emerald-400" />
                  <p className="mt-3 font-bold">{t.multiLanguageTitle}</p>
                  <p className="mt-2 text-sm text-slate-500 dark:text-slate-300">{t.multiLanguageText}</p>
                </div>
              </div>
            </div>

            <div className="wave-panel flex items-center justify-center p-8 lg:p-10">
              <div className="max-w-md rounded-[2rem] border border-white/30 bg-white/75 p-6 shadow-xl backdrop-blur dark:border-slate-700/60 dark:bg-slate-950/60">
                <p className="text-sm font-semibold uppercase tracking-[0.25em] text-orange-500">{t.landingHighlight}</p>
                <h3 className="mt-3 text-2xl font-black tracking-tight">{t.welcomeToCheckout}</h3>
                <p className="mt-4 text-sm leading-7 text-slate-600 dark:text-slate-300">
                  {t.welcomeToCheckoutText}
                </p>
                <Link href="/checkout" className="action-button mt-6">
                  {t.viewCheckout}
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="surface-card p-6">
          <div className="mb-5 flex items-end justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-sky-600 dark:text-sky-400">
                {t.categories}
              </p>
              <h2 className="mt-2 text-3xl font-black tracking-tight">{t.shopByDepartment}</h2>
            </div>
            <Link href="/products" className="ghost-button">
              {t.browseAllProducts}
            </Link>
          </div>
          <CategoryGrid categories={categories} />
        </section>

        <section className="overflow-hidden rounded-[2rem] border border-slate-800 bg-slate-950 p-6 text-white shadow-2xl">
          <div className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
            <div className="rounded-[1.75rem] border border-slate-800 bg-slate-900/70 p-5">
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-400">{t.storeConfidence}</p>
              <h2 className="mt-2 text-3xl font-black tracking-tight">{t.realSupermarketApp}</h2>
              <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-300">{t.realSupermarketAppText}</p>

              <div className="mt-8 grid gap-4 md:grid-cols-3">
                <div className="rounded-[1.5rem] border border-slate-800 bg-slate-900 px-5 py-6">
                  <Truck className="h-6 w-6 text-orange-500" />
                  <p className="mt-4 text-lg font-bold">{t.sameDayOptions}</p>
                  <p className="mt-2 text-sm text-slate-400">{t.deliveryCuesVisible}</p>
                </div>
                <div className="rounded-[1.5rem] border border-slate-800 bg-slate-900 px-5 py-6">
                  <ShieldCheck className="h-6 w-6 text-emerald-500" />
                  <p className="mt-4 text-lg font-bold">{t.trustedCheckout}</p>
                  <p className="mt-2 text-sm text-slate-400">{t.depositClear}</p>
                </div>
                <div className="rounded-[1.5rem] border border-slate-800 bg-slate-900 px-5 py-6">
                  <Globe2 className="h-6 w-6 text-sky-500" />
                  <p className="mt-4 text-lg font-bold">{t.branchAwareInventoryTitle}</p>
                  <p className="mt-2 text-sm text-slate-400">{t.branchAwareInventoryText}</p>
                </div>
              </div>
            </div>

            <div className="rounded-[1.75rem] border border-slate-800 bg-slate-950/80 p-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-400">{t.branchNetwork}</p>
                  <h3 className="mt-2 text-2xl font-black tracking-tight">{t.buyerFlowCoverage}</h3>
                </div>
                <span className="rounded-full bg-slate-800 px-4 py-2 text-sm font-semibold text-slate-100">
                  {branchNetwork.length}+
                </span>
              </div>

              <div className="mt-6 grid gap-4">
                {branchNetwork.map((branch) => (
                  <div key={branch.id} className="rounded-[1.5rem] border border-slate-800 bg-slate-900 px-5 py-5">
                    <div className="flex items-start gap-4">
                      <MapPinned className="mt-1 h-6 w-6 text-orange-500" />
                      <div>
                        <p className="text-2xl font-black tracking-tight">{branch.name}</p>
                        <p className="mt-1 text-lg text-slate-300">{branch.location}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="overflow-hidden rounded-[2rem] border border-orange-200 bg-gradient-to-br from-orange-50 via-white to-amber-50 p-6 shadow-xl dark:border-orange-900/60 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
          <div className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
            <div className="surface-card border border-orange-100/80 p-6 dark:border-slate-800">
              <div className="flex items-center gap-3">
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-orange-500 text-white shadow-lg">
                  <LockKeyhole className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.25em] text-orange-500">{t.demoAccess}</p>
                  <h2 className="mt-1 text-3xl font-black tracking-tight">{t.judgeReadyAccess}</h2>
                </div>
              </div>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-600 dark:text-slate-300">{t.judgeReadyAccessText}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href="/login" className="action-button">
                  {t.openLogin}
                </Link>
                <Link href="/representative" className="ghost-button">
                  {t.representativeDashboard}
                </Link>
                <Link href="/admin" className="ghost-button">
                  {t.adminDashboard}
                </Link>
                <Link href="/owner" className="ghost-button">
                  {t.ownerDashboard}
                </Link>
                <Link href="/buyer" className="ghost-button">
                  {t.buyerDashboard}
                </Link>
              </div>
            </div>

            <div className="surface-card p-6">
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-sky-600 dark:text-sky-400">{t.demoCredentials}</p>
              <h3 className="mt-2 text-2xl font-black tracking-tight">{t.useTheseAccounts}</h3>
              <div className="mt-6 grid gap-4">
                {demoAccounts.map((account) => (
                  <div key={account.email} className="secondary-card flex flex-col gap-3 p-4 lg:flex-row lg:items-center lg:justify-between">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-500 dark:text-slate-300">{t.role}</p>
                      <p className="mt-1 text-lg font-black tracking-tight">{account.role}</p>
                    </div>
                    <div className="text-sm text-slate-600 dark:text-slate-300">
                      <p>{account.email}</p>
                      <p className="font-semibold">{account.password}</p>
                    </div>
                    <Link href={account.href} className="ghost-button">
                      {t.viewMore}
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-[1.5fr_0.8fr]">
          <div className="surface-card p-6">
            <div className="mb-5 flex items-end justify-between gap-4">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.25em] text-orange-500">
                  {t.featured}
                </p>
                <h2 className="mt-2 text-3xl font-black tracking-tight">{t.trendingNowOn} {selectedBranch.name}</h2>
              </div>
              <Link href="/products?sort=rating" className="ghost-button">
                {t.viewMore}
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
