export function TrustBadge() {
  return (
    <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-3 px-4 pb-2 text-center">
      <div className="flex items-center gap-2 rounded-full border border-stone-200 bg-white px-5 py-2.5 shadow-card">
        <div className="flex text-amber-400">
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
