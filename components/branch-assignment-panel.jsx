"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useLanguage } from "@/components/providers/language-provider";

export function BranchAssignmentPanel({ representatives, branches }) {
  const router = useRouter();
  const { t } = useLanguage();
  const [pendingUserId, setPendingUserId] = useState(null);
  const [assignments, setAssignments] = useState(() =>
    Object.fromEntries(representatives.map((user) => [user.id, user.branch?.id ?? ""]))
  );
  const [error, setError] = useState(null);

  async function handleSave(userId) {
    setPendingUserId(userId);
    setError(null);

    try {
      const response = await fetch(`/api/users/${userId}/branch`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ branchId: assignments[userId] || null }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error ?? t.saveAssignment);
      }

      router.refresh();
    } catch (updateError) {
      setError(updateError.message);
    } finally {
      setPendingUserId(null);
    }
  }

  return (
    <section className="surface-card p-6">
      <p className="text-sm font-semibold uppercase tracking-[0.25em] text-sky-600 dark:text-sky-400">{t.branchReps}</p>
      <h2 className="mt-2 text-3xl font-black tracking-tight">{t.representativeAssignments}</h2>
      <p className="mt-3 text-sm text-slate-500 dark:text-slate-300">{t.assignRepToBranch}</p>

      <div className="mt-6 space-y-3">
        {representatives.map((user) => (
          <div key={user.id} className="secondary-card p-4">
            <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
              <div>
                <p className="font-bold">{user.name}</p>
                <p className="text-sm text-slate-500 dark:text-slate-300">{user.email}</p>
              </div>

              <div className="flex flex-col gap-2 sm:flex-row sm:items-end">
                <label className="space-y-2">
                  <span className="block text-sm font-semibold">{t.assignedBranch}</span>
                  <select
                    className="input-base min-w-[240px]"
                    value={assignments[user.id] ?? ""}
                    onChange={(event) =>
                      setAssignments((current) => ({
                        ...current,
                        [user.id]: event.target.value,
                      }))
                    }
                  >
                    <option value="">{t.unassigned}</option>
                    {branches.map((branch) => (
                      <option key={branch.id} value={branch.id}>
                        {branch.name}
                      </option>
                    ))}
                  </select>
                </label>
                <button type="button" className="action-button" onClick={() => handleSave(user.id)} disabled={pendingUserId === user.id}>
                  {pendingUserId === user.id ? t.savingStatus : t.saveAssignment}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {error ? <p className="mt-4 text-sm text-red-500">{error}</p> : null}
    </section>
  );
}
