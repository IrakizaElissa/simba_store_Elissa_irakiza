export default function ProductLoading() {
  return (
    <main className="pb-16">
      <div className="page-shell space-y-6 pt-6">
        <section className="surface-card grid gap-6 p-6 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="h-[420px] animate-pulse rounded-3xl bg-slate-200 dark:bg-slate-800" />
          <div className="space-y-4">
            <div className="h-6 w-40 animate-pulse rounded bg-slate-200 dark:bg-slate-800" />
            <div className="h-12 w-full animate-pulse rounded bg-slate-200 dark:bg-slate-800" />
            <div className="h-8 w-44 animate-pulse rounded bg-slate-200 dark:bg-slate-800" />
            <div className="h-24 w-full animate-pulse rounded bg-slate-200 dark:bg-slate-800" />
          </div>
        </section>
      </div>
    </main>
  );
}
