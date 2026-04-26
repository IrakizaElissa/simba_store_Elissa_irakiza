import { BranchAssignmentPanel } from "@/components/branch-assignment-panel";
import { BranchPerformanceGrid } from "@/components/branch-performance-grid";
import { DashboardShell } from "@/components/dashboards/dashboard-shell";
import { LowStockAlerts } from "@/components/low-stock-alerts";
import { OrderOperationsPanel } from "@/components/order-operations-panel";
import { ReviewModerationPanel } from "@/components/review-moderation-panel";
import { requireRole } from "@/lib/server/authorization";
import { getBranches } from "@/lib/branches";
import { getBranchPerformanceSummary, getDashboardMetrics, getLowStockProducts, getOrdersForSession, getReviews, getUsers } from "@/lib/server/store";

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
  const reviews = getReviews().slice(0, 10);
  const lowStockItems = getLowStockProducts(session, 8);
  const branchPerformance = getBranchPerformanceSummary(session);

  return (
    <DashboardShell title="Admin dashboard" kicker="Admin" metrics={metrics} orders={orders}>
      <OrderOperationsPanel orders={orders} scopeLabel="Admin operations" />
      <BranchPerformanceGrid
        branches={branchPerformance}
        title="Branch performance overview"
        description="Compare order volume, revenue, and stock pressure across the network."
      />
      <section className="grid gap-6 xl:grid-cols-2">
        <BranchAssignmentPanel representatives={representatives} branches={branches} />

        <div className="surface-card p-6">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-orange-500">Branch coverage</p>
          <h2 className="mt-2 text-3xl font-black tracking-tight">Operational footprint</h2>
          <div className="mt-6 space-y-3">
            {branches.map((branch) => (
              <div key={branch.id} className="secondary-card p-4">
                <p className="font-bold">{branch.name}</p>
                <p className="text-sm text-slate-500 dark:text-slate-300">{branch.location}</p>
              </div>
            ))}
            <p className="text-xs text-slate-500 dark:text-slate-300">
              Admins can monitor every branch, reassign representatives, and update order status from this dashboard.
            </p>
          </div>
        </div>
      </section>
      <LowStockAlerts
        items={lowStockItems}
        title="Network low-stock alerts"
        description="These items are the most urgent candidates for replenishment across all branches."
      />
      <ReviewModerationPanel reviews={reviews} />
    </DashboardShell>
  );
}
