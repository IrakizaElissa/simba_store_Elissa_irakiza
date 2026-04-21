import Link from "next/link";
import { formatCurrency } from "@/lib/products";

export function DashboardShell({ title, kicker, metrics, orders, children }) {
  return (
    <main className="pb-16">
      <div className="page-shell space-y-6 pt-6">
        <section className="surface-card p-6">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-orange-500">{kicker}</p>
          <h1 className="mt-2 text-4xl font-black tracking-tight">{title}</h1>
          <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            <MetricCard label="Orders" value={String(metrics.orderCount)} />
            <MetricCard label="Completed" value={String(metrics.completedOrders)} />
            <MetricCard label="Collected" value={formatCurrency(metrics.totalRevenue)} />
            <MetricCard label="Outstanding" value={formatCurrency(metrics.outstandingRevenue)} />
          </div>
        </section>

        {children}

        <section className="surface-card p-6">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-sky-600 dark:text-sky-400">Orders</p>
              <h2 className="mt-2 text-3xl font-black tracking-tight">Recent activity</h2>
            </div>
            <Link href="/products" className="ghost-button">
              Back to catalog
            </Link>
          </div>
          <div className="mt-6 overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead className="text-left text-slate-500 dark:text-slate-300">
                <tr>
                  <th className="pb-3 pr-4">Order</th>
                  <th className="pb-3 pr-4">Branch</th>
                  <th className="pb-3 pr-4">Status</th>
                  <th className="pb-3 pr-4">Paid</th>
                  <th className="pb-3">Expires</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order.id} className="border-t border-slate-200 dark:border-slate-800">
                    <td className="py-3 pr-4 font-semibold">{order.id}</td>
                    <td className="py-3 pr-4">{order.branch.name}</td>
                    <td className="py-3 pr-4 capitalize">{order.status}</td>
                    <td className="py-3 pr-4">{formatCurrency(order.balance.paid)}</td>
                    <td className="py-3">{new Date(order.expires_at).toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            {!orders.length ? <p className="py-6 text-slate-500 dark:text-slate-300">No orders yet.</p> : null}
          </div>
        </section>
      </div>
    </main>
  );
}

function MetricCard({ label, value }) {
  return (
    <div className="secondary-card p-5">
      <p className="text-sm text-slate-500 dark:text-slate-300">{label}</p>
      <p className="mt-2 text-3xl font-black">{value}</p>
    </div>
  );
}
