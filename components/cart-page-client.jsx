"use client";

import Link from "next/link";
import { Trash2 } from "lucide-react";
import { BranchSelector } from "@/components/branch-selector";
import { useBranch } from "@/components/providers/branch-provider";
import { useLanguage } from "@/components/providers/language-provider";
import { QuantityControl } from "@/components/quantity-control";
import { useCart } from "@/components/providers/cart-provider";
import { formatCurrency } from "@/lib/products";

export function CartPageClient() {
  const { items, updateQuantity, removeFromCart, subtotal } = useCart();
  const { selectedBranch } = useBranch();
  const { t } = useLanguage();

  return (
    <main className="pb-16">
      <div className="page-shell pt-6">
        <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
          <section className="surface-card p-6">
            <div className="mb-6">
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-orange-500">{t.shoppingCart}</p>
              <h1 className="mt-2 text-4xl font-black tracking-tight">{t.yourBasket}</h1>
              <p className="mt-3 text-sm text-slate-500 dark:text-slate-300">
                {t.cartScopedTo} {selectedBranch.name}. {t.switchBranchesBasket}
              </p>
              <div className="mt-4">
                <BranchSelector />
              </div>
            </div>

            {items.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-300 p-10 text-center dark:border-slate-700">
                <p className="text-lg font-semibold">{t.cartEmpty}</p>
                <p className="mt-2 text-slate-500 dark:text-slate-300">
                  {t.cartEmptyText}
                </p>
                <Link href="/products" className="action-button mt-5">
                  {t.startShopping}
                </Link>
              </div>
            ) : (
              <div className="space-y-4">
                {items.map(({ product, quantity }) => (
                  <article
                    key={product.id}
                    className="grid gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/70 sm:grid-cols-[120px_1fr_auto]"
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-28 w-full rounded-2xl object-cover"
                    />
                    <div>
                      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sky-600 dark:text-sky-400">
                        {product.category}
                      </p>
                      <h2 className="mt-2 text-xl font-bold">{product.name}</h2>
                      <p className="mt-2 text-sm text-slate-500 dark:text-slate-300">{product.description}</p>
                      <p className="mt-3 text-xl font-black text-orange-500">{formatCurrency(product.price)}</p>
                      <p className="mt-2 text-xs text-slate-500 dark:text-slate-300">{t.removeItemHint}</p>
                    </div>
                    <div className="flex flex-col items-start gap-3 sm:items-end">
                      <QuantityControl
                        quantity={quantity}
                        onDecrease={() => updateQuantity(product.id, quantity - 1)}
                        onIncrease={() => updateQuantity(product.id, quantity + 1)}
                      />
                      <button
                        type="button"
                        onClick={() => removeFromCart(product.id)}
                        className="ghost-button"
                      >
                        <Trash2 className="mr-2 h-4 w-4" />
                        {t.remove}
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>

          <aside className="surface-card h-fit p-6">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-orange-500">{t.summary}</p>
            <h2 className="mt-2 text-3xl font-black tracking-tight">{t.orderTotal}</h2>
            <p className="mt-3 text-sm text-slate-500 dark:text-slate-300">{t.reviewBeforePayment}</p>
            <div className="mt-6 space-y-3 text-sm text-slate-500 dark:text-slate-300">
              <div className="flex items-center justify-between">
                <span>{t.subtotal}</span>
                <span>{formatCurrency(subtotal)}</span>
              </div>
              <div className="flex items-center justify-between">
                <span>{t.delivery}</span>
                <span>{formatCurrency(items.length ? 2500 : 0)}</span>
              </div>
              <div className="border-t border-slate-200 pt-3 text-base font-bold text-slate-950 dark:border-slate-800 dark:text-white">
                <div className="flex items-center justify-between">
                  <span>{t.total}</span>
                  <span>{formatCurrency(subtotal + (items.length ? 2500 : 0))}</span>
                </div>
              </div>
            </div>
            <Link href="/checkout" className="action-button mt-6 w-full">
              {t.proceedToCheckout}
            </Link>
            <p className="mt-3 text-xs text-slate-500 dark:text-slate-300">
              {t.checkoutSigninNote}
            </p>
          </aside>
        </div>
      </div>
    </main>
  );
}
