import Link from "next/link";
import { formatCurrency } from "@/lib/products";

export function DealsSection({ deals }) {
  return (
    <aside className="surface-card p-6">
      <p className="text-sm font-semibold uppercase tracking-[0.25em] text-orange-500">Deals</p>
      <h2 className="mt-2 text-3xl font-black tracking-tight">Top savings</h2>
      <div className="mt-6 space-y-4">
        {deals.map((deal) => (
          <Link
            key={deal.id}
            href={`/products/${deal.id}`}
            className="block rounded-2xl border border-slate-200 bg-slate-50 p-4 transition hover:-translate-y-1 hover:shadow-md dark:border-slate-800 dark:bg-slate-950/60"
          >
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sky-600 dark:text-sky-400">
              {deal.category}
            </p>
            <h3 className="mt-2 line-clamp-2 text-lg font-bold">{deal.name}</h3>
            <p className="mt-3 text-2xl font-black text-orange-500">{formatCurrency(deal.price)}</p>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-300">Customer rating: {deal.rating.toFixed(1)}</p>
          </Link>
        ))}
      </div>
    </aside>
  );
}
