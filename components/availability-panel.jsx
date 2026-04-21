"use client";

import { useState } from "react";
import { CheckCircle2, Store, Warehouse } from "lucide-react";

export function AvailabilityPanel({ product }) {
  const [showOtherBranches, setShowOtherBranches] = useState(false);

  if (product.availableInSelectedBranch) {
    return (
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-900 dark:border-emerald-900 dark:bg-emerald-950/30 dark:text-emerald-100">
        <div className="flex items-center gap-2 font-semibold">
          <CheckCircle2 className="h-5 w-5" />
          Available at {product.selectedBranch?.name}
        </div>
        <p className="mt-2 text-sm">Stock ready in this branch: {product.stockQuantity} units.</p>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-amber-950 dark:border-amber-900 dark:bg-amber-950/30 dark:text-amber-100">
      <div className="flex items-center gap-2 font-semibold">
        <Store className="h-5 w-5" />
        Not available at {product.selectedBranch?.name}
      </div>
      <button type="button" className="ghost-button mt-3" onClick={() => setShowOtherBranches((value) => !value)}>
        <Warehouse className="mr-2 h-4 w-4" />
        Check other branches
      </button>
      {showOtherBranches ? (
        <div className="mt-3 space-y-2">
          {product.availableBranches.length ? (
            product.availableBranches.map((branch) => (
              <div key={branch.id} className="rounded-xl bg-white/70 px-3 py-2 text-sm dark:bg-slate-900/70">
                {branch.name} - {branch.location} ({branch.stock_quantity} in stock)
              </div>
            ))
          ) : (
            <p className="text-sm">This item is currently unavailable in all branches.</p>
          )}
        </div>
      ) : null}
    </div>
  );
}
