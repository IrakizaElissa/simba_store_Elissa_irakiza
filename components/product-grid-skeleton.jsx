export function ProductGridSkeleton() {
  return (
    <section className="surface-card p-6">
      <div className="h-16 animate-pulse rounded-2xl bg-slate-200 dark:bg-slate-800" />
      <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <div key={index} className="overflow-hidden rounded-3xl border border-slate-200 bg-white p-0 dark:border-slate-800 dark:bg-slate-900">
            <div className="h-56 animate-pulse bg-slate-200 dark:bg-slate-800" />
            <div className="space-y-3 p-5">
              <div className="h-4 w-24 animate-pulse rounded bg-slate-200 dark:bg-slate-800" />
              <div className="h-6 w-full animate-pulse rounded bg-slate-200 dark:bg-slate-800" />
              <div className="h-6 w-36 animate-pulse rounded bg-slate-200 dark:bg-slate-800" />
              <div className="h-10 w-full animate-pulse rounded bg-slate-200 dark:bg-slate-800" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
