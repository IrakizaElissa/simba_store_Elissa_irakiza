"use client";

import { Suspense } from "react";
import Link from "next/link";
import { LogOut, ShoppingCart, UserCircle2 } from "lucide-react";
import { BranchSelector } from "@/components/branch-selector";
import { LanguageSwitcher } from "@/components/language-switcher";
import { SearchBar } from "@/components/search-bar";
import { ThemeToggle } from "@/components/theme-toggle";
import { CartIndicator } from "@/components/cart-indicator";
import { useLanguage } from "@/components/providers/language-provider";
import { useSession } from "@/components/providers/session-provider";

export function Header() {
  const { t } = useLanguage();
  const { user, logout } = useSession();

  const dashboardHref =
    user?.role === "owner"
      ? "/owner"
      : user?.role === "admin"
        ? "/admin"
        : user?.role === "representative"
          ? "/representative"
          : user?.role === "buyer"
            ? "/buyer"
            : "/login";

  return (
    <header className="border-b border-slate-800 bg-slate-950/95 text-white backdrop-blur">
      <div className="border-b border-slate-800 bg-slate-900">
        <div className="page-shell flex items-center justify-between gap-4 py-2 text-xs text-slate-300">
          <span className="font-semibold uppercase tracking-[0.3em] text-orange-400">Simba Store</span>
          <div className="flex items-center gap-4">
            <span>{t.fastDelivery}</span>
            <span>{t.everydayDeals}</span>
          </div>
        </div>
      </div>

      <div className="page-shell grid gap-4 py-4 lg:grid-cols-[220px_1fr_auto] lg:items-center">
        <Link href="/" className="flex items-center gap-3">
          <div className="grid h-12 w-12 place-items-center rounded-2xl bg-orange-500 text-xl font-black text-white shadow-lg">
            S
          </div>
          <div>
            <p className="text-2xl font-black leading-none tracking-tight">Simba Store</p>
            <p className="text-xs text-slate-400">{t.shopSmarter}</p>
          </div>
        </Link>

        <Suspense
          fallback={
            <div className="flex w-full items-center gap-2 rounded-2xl bg-white p-2 shadow-lg">
              <div className="h-10 flex-1 rounded-xl bg-slate-100" />
              <div className="h-10 w-24 rounded-xl bg-orange-500" />
            </div>
          }
        >
          <SearchBar />
        </Suspense>

        <div className="flex flex-wrap items-center justify-end gap-3">
          <Suspense fallback={<div className="min-w-[360px] rounded-2xl border border-slate-700 bg-slate-900 px-4 py-3 text-sm text-slate-300">Loading branch...</div>}>
            <BranchSelector compact />
          </Suspense>
          <LanguageSwitcher />
          <Link href={dashboardHref} className="ghost-button border-slate-700 bg-slate-900 text-slate-100 hover:border-slate-600 hover:bg-slate-800 hover:text-white">
            <UserCircle2 className="mr-2 h-4 w-4" />
            {user ? `${user.name} (${user.role})` : t.account}
          </Link>
          {user ? (
            <button
              type="button"
              className="ghost-button border-slate-700 bg-slate-900 text-slate-100 hover:border-slate-600 hover:bg-slate-800 hover:text-white"
              onClick={logout}
              suppressHydrationWarning
            >
              <LogOut className="mr-2 h-4 w-4" />
              Logout
            </button>
          ) : null}
          <Link href="/cart" className="action-button">
            <ShoppingCart className="mr-2 h-4 w-4" />
            <CartIndicator />
          </Link>
          <ThemeToggle />
        </div>
      </div>

      <nav className="page-shell flex gap-3 overflow-x-auto py-3 text-sm text-slate-300 hide-scrollbar">
        <Link href="/products" className="rounded-full bg-slate-900 px-4 py-2 hover:bg-slate-800">
          {t.allProducts}
        </Link>
        <Link href="/products?category=Food%20Products" className="rounded-full bg-slate-900 px-4 py-2 hover:bg-slate-800">
          {t.foodProducts}
        </Link>
        <Link href="/products?category=Baby%20Products" className="rounded-full bg-slate-900 px-4 py-2 hover:bg-slate-800">
          {t.babyProducts}
        </Link>
        <Link href="/products?category=General" className="rounded-full bg-slate-900 px-4 py-2 hover:bg-slate-800">
          {t.general}
        </Link>
        <Link href="/products?sort=price-asc" className="rounded-full bg-slate-900 px-4 py-2 hover:bg-slate-800">
          {t.budgetFinds}
        </Link>
        {user ? (
          <Link href={dashboardHref} className="rounded-full bg-orange-500 px-4 py-2 font-semibold text-white hover:bg-orange-400">
            Dashboard
          </Link>
        ) : null}
      </nav>
    </header>
  );
}
