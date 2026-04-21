import { DashboardShell } from "@/components/dashboards/dashboard-shell";
import { requireRole } from "@/lib/server/authorization";
import { getBranches } from "@/lib/branches";
import { getAllProducts } from "@/lib/products";
import { getDashboardMetrics, getOrdersForSession, getUsers } from "@/lib/server/store";

export const metadata = {
  title: "Admin Dashboard",
  description: "Administrative controls for products, branch assignments, and order monitoring.",
};

export default async function AdminPage() {
  const session = await requireRole(["owner", "admin"]);
  const metrics = getDashboardMetrics(session);
  const orders = getOrdersForSession(session).slice(0, 12);
  const representatives = getUsers().filter((user) => user.role === "representative");
  const branches = getBranches();
  const products = getAllProducts().slice(0, 8);

  return (
    <DashboardShell title="Admin dashboard" kicker="Admin" metrics={metrics} orders={orders}>
      <section className="grid gap-6 xl:grid-cols-2">
        <div className="surface-card p-6">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-sky-600 dark:text-sky-400">Branch reps</p>
          <h2 className="mt-2 text-3xl font-black tracking-tight">Representative assignments</h2>
          <div className="mt-6 space-y-3">
            {representatives.map((user) => (
              <div key={user.id} className="secondary-card p-4">
                <p className="font-bold">{user.name}</p>
                <p className="text-sm text-slate-500 dark:text-slate-300">{user.branch?.name ?? "Unassigned branch"}</p>
              </div>
            ))}
            <p className="text-xs text-slate-500 dark:text-slate-300">
              Use `PATCH /api/users/[id]/branch` to reassign representatives from an admin tool or future settings UI.
            </p>
          </div>
        </div>

        <div className="surface-card p-6">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-orange-500">Branch products</p>
          <h2 className="mt-2 text-3xl font-black tracking-tight">Product assignment preview</h2>
          <div className="mt-6 space-y-3">
            {products.map((product, index) => (
              <div key={product.id} className="secondary-card p-4">
                <p className="font-bold">{product.name}</p>
                <p className="text-sm text-slate-500 dark:text-slate-300">{branches[index % branches.length].name}</p>
              </div>
            ))}
            <p className="text-xs text-slate-500 dark:text-slate-300">
              Inventory updates flow through `PATCH /api/branch-products` with role-aware authorization.
            </p>
          </div>
        </div>
      </section>
    </DashboardShell>
  );
}
