export default function LoadingSpinner() {
  return (
    <div className="flex flex-col justify-center items-center py-16 gap-4">
      <div className="relative w-12 h-12">
        <div className="absolute inset-0 rounded-full border-2 border-linen-border" />
        <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-terra animate-spin-slow" />
      </div>
      <p className="text-sm text-ink-muted font-mono animate-pulse">Loading…</p>
    </div>
  );
}
