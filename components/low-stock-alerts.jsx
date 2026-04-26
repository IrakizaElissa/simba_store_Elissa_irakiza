"use client";

import { AlertTriangle } from "lucide-react";
import { useLanguage } from "@/components/providers/language-provider";

export function LowStockAlerts({ items, title = "Low stock alerts", description = "Products that need attention soon." }) {
  const { t } = useLanguage();

  return (
    <section className="surface-card p-6">
      <p className="text-sm font-semibold uppercase tracking-[0.25em] text-orange-500">{t.inventoryAlerts}</p>
      <h2 className="mt-2 text-3xl font-black tracking-tight">{title === "Low stock alerts" ? t.lowStockAlerts : title}</h2>
      <p className="mt-3 text-sm text-slate-500 dark:text-slate-300">
        {description === "Products that need attention soon." ? t.productsNeedAttentionSoon : description}
      </p>

      {!items.length ? (
        <p className="mt-6 rounded-2xl border border-dashed border-emerald-300 bg-emerald-50 p-4 text-sm text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950/30 dark:text-emerald-200">
          {t.noUrgentLowStock}
        </p>
      ) : (
        <div className="mt-6 grid gap-3">
          {items.map((item) => (
            <div key={item.id} className="secondary-card flex items-start gap-3 p-4">
              <AlertTriangle className="mt-0.5 h-5 w-5 text-orange-500" />
              <div>
                <p className="font-bold">{item.product?.name ?? t.unknownProduct}</p>
                <p className="text-sm text-slate-500 dark:text-slate-300">
                  {item.branch?.name ?? t.unknownBranch} | {item.stockQuantity} {t.leftInStock}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
