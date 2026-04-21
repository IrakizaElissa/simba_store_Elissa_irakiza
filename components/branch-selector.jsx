"use client";

import { useEffect } from "react";
import { MapPin } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useBranch } from "@/components/providers/branch-provider";

export function BranchSelector({ compact = false }) {
  const { branches, branchId, setBranchId } = useBranch();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const branchFromUrl = searchParams.get("branch");

  useEffect(() => {
    if (branchFromUrl && branchFromUrl !== branchId) {
      setBranchId(branchFromUrl);
    }
  }, [branchFromUrl, branchId, setBranchId]);

  const handleBranchChange = (nextBranchId) => {
    setBranchId(nextBranchId);
    const params = new URLSearchParams(searchParams.toString());
    params.set("branch", nextBranchId);

    // Make the branch change obvious immediately for buyers.
    if (pathname === "/") {
      router.push(`/products?${params.toString()}`);
      return;
    }

    router.push(`${pathname}?${params.toString()}`);
  };

  return (
    <label
      className={`flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-900 dark:border-slate-800 dark:bg-slate-900 dark:text-white ${
        compact ? "min-w-[360px]" : "w-full max-w-xl"
      }`}
    >
      <MapPin className="h-4 w-4 text-orange-500" />
      <div className="min-w-0 flex-1">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">
          Nearest branch
        </p>
        <select
          className="w-full bg-transparent text-base font-semibold text-slate-900 outline-none dark:text-white"
          value={branchId}
          onChange={(event) => handleBranchChange(event.target.value)}
        >
          {branches.map((branch) => (
            <option key={branch.id} value={branch.id} className="text-slate-900">
              {branch.name} - {branch.location}
            </option>
          ))}
        </select>
      </div>
    </label>
  );
}
