import { DashboardShell } from "@/components/dashboards/dashboard-shell";
import { InventoryManagementPanel } from "@/components/inventory-management-panel";
import { LowStockAlerts } from "@/components/low-stock-alerts";
import { OrderOperationsPanel } from "@/components/order-operations-panel";
import { getBranchById } from "@/lib/branches";
import { requireRole } from "@/lib/server/authorization";
import { getAllProducts } from "@/lib/products";
import { getDashboardMetrics, getLowStockProducts, getOrdersForSession } from "@/lib/server/store";

export const metadata = {
  title: "Representative Dashboard",
  description: "Branch-only order and stock management for Simba representatives.",
};

export default async function RepresentativePage() {
  const session = await requireRole(["representative"]);
  const metrics = getDashboardMetrics(session);
  const orders = getOrdersForSession(session).slice(0, 12);
  const products = getAllProducts(session.branchId).slice(0, 10);
  const branch = getBranchById(session.branchId);
  const lowStockItems = getLowStockProducts(session, 6);

  return (
    <DashboardShell title="Branch representative dashboard" kicker="Representative" metrics={metrics} orders={orders}>
      <OrderOperationsPanel orders={orders} scopeLabel="Branch operations" />
      <LowStockAlerts
        items={lowStockItems}
        title="Urgent branch restocking"
        description="These products are nearly out of stock in your assigned branch."
      />
      <InventoryManagementPanel
        branchId={session.branchId}
        branchName={branch?.name ?? "Assigned branch"}
        products={products}
        title="Stock visibility and updates"
      />
    </DashboardShell>
  );
}
