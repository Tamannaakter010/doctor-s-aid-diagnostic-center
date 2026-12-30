export default function Loading() {
  return (
    <>
      <div className="bg-teal-900 py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="h-9 w-56 animate-pulse rounded bg-white/20" />
          <div className="mt-6 h-12 max-w-2xl animate-pulse rounded bg-white/20" />
        </div>
      </div>
      <div className="bg-stone-50 py-8">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 lg:grid-cols-[17rem_minmax(0,1fr)]">
          <div className="hidden h-96 animate-pulse rounded-lg bg-stone-200 lg:block" />
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="h-56 animate-pulse rounded-lg bg-stone-200" />
            ))}
          </div>
        </div>
      </div>
    </>
  );
}