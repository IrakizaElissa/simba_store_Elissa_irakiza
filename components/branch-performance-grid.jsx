"use client";

import { useLanguage } from "@/components/providers/language-provider";
import { formatCurrency } from "@/lib/products";

export function BranchPerformanceGrid({ branches, title = "Branch performance", description = "Operational snapshot across the store network." }) {
  const { t } = useLanguage();

  return (
    <section className="surface-card p-6">
      <p className="text-sm font-semibold uppercase tracking-[0.25em] text-sky-600 dark:text-sky-400">{t.performance}</p>
      <h2 className="mt-2 text-3xl font-black tracking-tight">{title === "Branch performance" ? t.branchPerformance : title}</h2>
      <p className="mt-3 text-sm text-slate-500 dark:text-slate-300">
        {description === "Operational snapshot across the store network." ? t.networkSnapshot : description}
      </p>

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        {branches.map((item) => (
          <div key={item.branch.id} className="secondary-card p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-bold">{item.branch.name}</p>
                <p className="text-sm text-slate-500 dark:text-slate-300">{item.branch.location}</p>
              </div>
              <span className="pill">
                {item.productCount} {t.skus}
              </span>
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <Metric label={t.ordersLabel} value={String(item.orderCount)} />
              <Metric label={t.completedLabel} value={String(item.completedOrders)} />
              <Metric label={t.revenue} value={formatCurrency(item.revenue)} />
              <Metric label={t.outstanding} value={formatCurrency(item.outstanding)} />
            </div>

            <p className="mt-4 text-sm text-slate-500 dark:text-slate-300">
              {item.lowStockCount} {t.lowStockNeedAttention}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Metric({ label, value }) {
  return (
    <div>
      <p className="text-xs uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">{label}</p>
      <p className="mt-1 text-lg font-bold">{value}</p>
    </div>
  );
}
