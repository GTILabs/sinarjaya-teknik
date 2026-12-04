export default function AdminLoading() {
  return (
    <div className="space-y-3" aria-busy="true" aria-live="polite">
      <div className="h-10 w-48 animate-pulse rounded bg-ink/10" />
      <div className="h-64 animate-pulse rounded-lg bg-ink/5" />
      <span className="sr-only">Memuat…</span>
    </div>
  );
}
