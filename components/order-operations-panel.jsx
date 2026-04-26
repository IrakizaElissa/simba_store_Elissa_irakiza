"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { useLanguage } from "@/components/providers/language-provider";
import { formatCurrency } from "@/lib/products";

const ORDER_STATUSES = ["active", "completed", "canceled"];

export function OrderOperationsPanel({ orders, scopeLabel = "Operations" }) {
  const router = useRouter();
  const { t } = useLanguage();
  const [statusFilter, setStatusFilter] = useState("all");
  const [pendingOrderId, setPendingOrderId] = useState(null);
  const [error, setError] = useState(null);

  const visibleOrders = useMemo(() => {
    if (statusFilter === "all") {
      return orders;
    }

    return orders.filter((order) => order.status === statusFilter);
  }, [orders, statusFilter]);

  async function handleStatusChange(orderId, status) {
    setPendingOrderId(orderId);
    setError(null);

    try {
      const response = await fetch("/api/orders", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ orderId, status }),
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error ?? t.updateStatus);
      }

      router.refresh();
    } catch (updateError) {
      setError(updateError.message);
    } finally {
      setPendingOrderId(null);
    }
  }

  return (
    <section className="surface-card p-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-orange-500">{scopeLabel}</p>
          <h2 className="mt-2 text-3xl font-black tracking-tight">{t.orderWorkflow}</h2>
          <p className="mt-3 text-sm text-slate-500 dark:text-slate-300">{t.trackBranchActivity}</p>
        </div>

        <label className="space-y-2">
          <span className="block text-sm font-semibold">{t.filterOrders}</span>
          <select className="input-base min-w-[220px]" value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)}>
            <option value="all">{t.allStatuses}</option>
            {ORDER_STATUSES.map((status) => (
              <option key={status} value={status}>
                {capitalize(status)}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="mt-6 grid gap-4">
        {visibleOrders.map((order) => (
          <div key={order.id} className="secondary-card p-4">
            <div className="flex flex-col gap-4 xl:flex-row xl:items-start xl:justify-between">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="text-lg font-bold">{order.id}</p>
                  <span className="pill capitalize">{order.status}</span>
                </div>
                <p className="text-sm text-slate-500 dark:text-slate-300">
                  {order.branch.name} | {order.items.length} item{order.items.length === 1 ? "" : "s"}
                </p>
                <p className="text-sm text-slate-500 dark:text-slate-300">
                  {t.paidOf} {formatCurrency(order.balance.paid)} of {formatCurrency(order.balance.total)}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-300">
                  {t.expires} {new Date(order.expires_at).toLocaleString()}
                </p>
              </div>

              <div className="flex min-w-[220px] flex-col gap-2">
                <label className="text-sm font-semibold">{t.updateStatus}</label>
                <select
                  className="input-base"
                  value={order.status}
                  onChange={(event) => handleStatusChange(order.id, event.target.value)}
                  disabled={pendingOrderId === order.id}
                >
                  {ORDER_STATUSES.map((status) => (
                    <option key={status} value={status}>
                      {capitalize(status)}
                    </option>
                  ))}
                </select>
                <p className="text-xs text-slate-500 dark:text-slate-300">
                  {pendingOrderId === order.id ? t.savingStatus : t.changesApplyImmediately}
                </p>
              </div>
            </div>
          </div>
        ))}

        {!visibleOrders.length ? (
          <p className="rounded-2xl border border-dashed border-slate-300 p-4 text-sm text-slate-500 dark:border-slate-700 dark:text-slate-300">
            {t.noOrdersMatchFilter}
          </p>
        ) : null}
      </div>

      {error ? <p className="mt-4 text-sm text-red-500">{error}</p> : null}
    </section>
  );
}

function capitalize(value) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}
