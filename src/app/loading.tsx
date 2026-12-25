export default function Loading() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 animate-pulse space-y-8">
      <div className="space-y-3 max-w-2xl">
        <div className="h-3.5 w-32 rounded bg-sand" />
        <div className="h-10 w-3/4 rounded bg-sand" />
        <div className="h-4 w-full rounded bg-parchment" />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {[1, 2, 3].map((n) => (
          <div key={n} className="rounded-xl border border-sand bg-white overflow-hidden">
            <div className="aspect-[4/3] bg-parchment" />
            <div className="p-5 space-y-2.5">
              <div className="h-5 w-2/3 rounded bg-sand" />
              <div className="h-3.5 w-full rounded bg-parchment" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
