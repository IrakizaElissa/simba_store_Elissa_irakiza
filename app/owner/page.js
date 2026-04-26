import { BranchPerformanceGrid } from "@/components/branch-performance-grid";
import { DashboardShell } from "@/components/dashboards/dashboard-shell";
import { LowStockAlerts } from "@/components/low-stock-alerts";
import { OrderOperationsPanel } from "@/components/order-operations-panel";
import { ReviewModerationPanel } from "@/components/review-moderation-panel";
import { requireRole } from "@/lib/server/authorization";
import { getBranches } from "@/lib/branches";
import { getBranchPerformanceSummary, getDashboardMetrics, getLowStockProducts, getOrdersForSession, getReviews, getUsers } from "@/lib/server/store";

export const metadata = {
  title: "Owner Dashboard",
  description: "Full operational overview for the Simba Supermarket owner.",
};

export default async function OwnerPage() {
  const session = await requireRole(["owner"]);
  const metrics = getDashboardMetrics(session);
  const orders = getOrdersForSession(session).slice(0, 12);
  const users = getUsers();
  const branches = getBranches();
  const reviews = getReviews().slice(0, 10);
  const lowStockItems = getLowStockProducts(session, 10);
  const branchPerformance = getBranchPerformanceSummary(session);

  return (
    <DashboardShell title="Owner dashboard" kicker="Owner" metrics={metrics} orders={orders}>
      <OrderOperationsPanel orders={orders} scopeLabel="Owner operations" />
      <BranchPerformanceGrid
        branches={branchPerformance}
        title="Executive branch snapshot"
        description="See which branches are driving revenue and which ones need operational help."
      />
      <section className="grid gap-6 xl:grid-cols-2">
        <div className="surface-card p-6">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-sky-600 dark:text-sky-400">Branches</p>
          <h2 className="mt-2 text-3xl font-black tracking-tight">All branch coverage</h2>
          <div className="mt-6 space-y-3">
            {branches.map((branch) => (
              <div key={branch.id} className="secondary-card p-4">
                <p className="font-bold">{branch.name}</p>
                <p className="text-sm text-slate-500 dark:text-slate-300">{branch.location}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="surface-card p-6">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-orange-500">Users</p>
          <h2 className="mt-2 text-3xl font-black tracking-tight">System users</h2>
          <div className="mt-6 space-y-3">
            {users.map((user) => (
              <div key={user.id} className="secondary-card p-4">
                <p className="font-bold">{user.name}</p>
                <p className="text-sm capitalize text-slate-500 dark:text-slate-300">
                  {user.role} {user.branch ? `- ${user.branch.name}` : ""}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <LowStockAlerts
        items={lowStockItems}
        title="Owner low-stock radar"
        description="Critical inventory issues that could affect sales or customer confidence."
      />
      <ReviewModerationPanel reviews={reviews} />
    </DashboardShell>
  );
}
