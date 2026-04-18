export function PageSkeleton() {
  return (
    <main className="pb-16">
      <div className="page-shell space-y-6 pt-6">
        <div className="h-56 animate-pulse rounded-[2rem] bg-slate-200 dark:bg-slate-800" />
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="h-80 animate-pulse rounded-3xl bg-slate-200 dark:bg-slate-800" />
          <div className="h-80 animate-pulse rounded-3xl bg-slate-200 dark:bg-slate-800" />
        </div>
      </div>
    </main>
  );
}
