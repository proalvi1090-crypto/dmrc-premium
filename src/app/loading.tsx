export default function Loading() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="h-12 w-56 animate-pulse rounded-full bg-white/10" />
      <div className="mt-6 grid gap-4 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="h-[28rem] animate-pulse rounded-[2.2rem] bg-white/10" />
        <div className="space-y-4">
          <div className="h-40 animate-pulse rounded-[2rem] bg-white/10" />
          <div className="h-40 animate-pulse rounded-[2rem] bg-white/10" />
        </div>
      </div>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="h-24 animate-pulse rounded-[1.5rem] bg-white/10" />
        <div className="h-24 animate-pulse rounded-[1.5rem] bg-white/10" />
        <div className="h-24 animate-pulse rounded-[1.5rem] bg-white/10" />
        <div className="h-24 animate-pulse rounded-[1.5rem] bg-white/10" />
      </div>
    </div>
  );
}
