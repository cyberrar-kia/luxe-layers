export function TrustBadge() {
  return (
    <div className="mx-auto max-w-6xl px-4 pb-2 text-center">
      <div className="inline-flex max-w-full flex-col items-center gap-1 rounded-2xl border border-stone-200 bg-white px-5 py-3 shadow-card sm:flex-row sm:gap-2.5">
        <div className="flex shrink-0 text-amber-400">
          {Array.from({ length: 5 }, (_, i) => (
            <svg key={i} viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4">
              <path d="M10 1.8l2.5 5.3 5.8.6-4.3 4 1.2 5.8L10 14.6l-5.2 2.9 1.2-5.8-4.3-4 5.8-.6L10 1.8Z" />
            </svg>
          ))}
        </div>
        <span className="text-sm font-bold text-stone-900">Trusted by over 3,000 happy customers</span>
      </div>
    </div>
  );
}
