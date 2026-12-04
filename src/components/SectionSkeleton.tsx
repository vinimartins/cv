// Placeholder enquanto uma seção abaixo da dobra é carregada sob demanda.
export function SectionSkeleton({ label }: { label: string }) {
  return (
    <div role="status" aria-label={label} className="mx-auto max-w-6xl px-4 py-16" aria-busy="true">
      <div className="h-6 w-56 animate-pulse rounded bg-slate-200 dark:bg-slate-800" />
      <div className="mt-4 h-4 w-96 max-w-full animate-pulse rounded bg-slate-200/70 dark:bg-slate-800/70" />
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        <div className="h-40 animate-pulse rounded-xl bg-slate-200/70 dark:bg-slate-800/60" />
        <div className="h-40 animate-pulse rounded-xl bg-slate-200/70 dark:bg-slate-800/60" />
      </div>
    </div>
  );
}
