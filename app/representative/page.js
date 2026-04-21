import { DashboardShell } from "@/components/dashboards/dashboard-shell";
import { requireRole } from "@/lib/server/authorization";
import { getAllProducts } from "@/lib/products";
import { getDashboardMetrics, getOrdersForSession } from "@/lib/server/store";

export const metadata = {
  title: "Representative Dashboard",
  description: "Branch-only order and stock management for Simba representatives.",
};

export default async function RepresentativePage() {
  const session = await requireRole(["representative"]);
  const metrics = getDashboardMetrics(session);
  const orders = getOrdersForSession(session).slice(0, 12);
  const products = getAllProducts(session.branchId).slice(0, 10);

  return (
    <DashboardShell title="Branch representative dashboard" kicker="Representative" metrics={metrics} orders={orders}>
      <section className="surface-card p-6">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-sky-600 dark:text-sky-400">My branch</p>
        <h2 className="mt-2 text-3xl font-black tracking-tight">Stock visibility</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {products.map((product) => (
            <div key={product.id} className="secondary-card p-4">
              <p className="font-bold">{product.name}</p>
              <p className="text-sm text-slate-500 dark:text-slate-300">
                {product.availableInSelectedBranch ? `${product.stockQuantity} in stock` : "Not stocked in this branch"}
              </p>
            </div>
          ))}
        </div>
        <p className="mt-4 text-xs text-slate-500 dark:text-slate-300">
          Representatives can update only their branch inventory through `PATCH /api/branch-products`.
        </p>
      </section>
    </DashboardShell>
  );
}
