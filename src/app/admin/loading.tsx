export default function AdminLoading() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 animate-pulse space-y-6">
      <div className="h-10 w-72 rounded bg-sand" />
      <div className="flex flex-wrap gap-2">
        {[1, 2, 3, 4, 5, 6, 7].map((n) => (
          <div key={n} className="h-9 w-24 rounded-md bg-sand/70" />
        ))}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {[1, 2, 3, 4].map((n) => (
          <div key={n} className="h-28 rounded-xl bg-white border border-sand" />
        ))}
      </div>
    </div>
  );
}
