export function Spinner({ label = "Loading" }: { label?: string }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-16 text-ink/60" role="status">
      <span className="h-10 w-10 animate-spin rounded-full border-2 border-mist border-t-clay" aria-hidden />
      <span className="text-sm">{label}…</span>
    </div>
  );
}
