import { DashboardShell } from "@/components/dashboards/dashboard-shell";
import { BuyerReviewCenter } from "@/components/buyer-review-center";
import { requireRole } from "@/lib/server/authorization";
import { getDashboardMetrics, getOrdersForSession } from "@/lib/server/store";

export const metadata = {
  title: "Buyer Dashboard",
  description: "Buyer order history and payment follow-up for Simba Store.",
};

export default async function BuyerPage() {
  const session = await requireRole(["buyer"]);
  const metrics = getDashboardMetrics(session);
  const orders = getOrdersForSession(session);

  return (
    <DashboardShell title="Buyer dashboard" kicker="Buyer" metrics={metrics} orders={orders}>
      <section className="surface-card p-6">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-orange-500">Smart checkout</p>
        <h2 className="mt-2 text-3xl font-black tracking-tight">Your order rules</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          <div className="secondary-card p-5">
            <p className="font-bold">30-minute hold</p>
            <p className="mt-2 text-sm text-slate-500 dark:text-slate-300">Orders auto-cancel if payment is not completed in time.</p>
          </div>
          <div className="secondary-card p-5">
            <p className="font-bold">20% deposit</p>
            <p className="mt-2 text-sm text-slate-500 dark:text-slate-300">Place delivery orders with a smaller upfront payment.</p>
          </div>
          <div className="secondary-card p-5">
            <p className="font-bold">Branch-aware basket</p>
            <p className="mt-2 text-sm text-slate-500 dark:text-slate-300">Your basket always matches the currently selected branch inventory.</p>
          </div>
        </div>
      </section>
      <BuyerReviewCenter orders={orders} />
    </DashboardShell>
  );
}
