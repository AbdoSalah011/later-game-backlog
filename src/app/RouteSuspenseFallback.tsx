export function RouteSuspenseFallback() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center" role="status" aria-live="polite">
      <span className="h-10 w-10 animate-spin rounded-full border-4 border-border-subtle border-t-text-primary" />
      <span className="sr-only">Loading page…</span>
    </div>
  );
}
