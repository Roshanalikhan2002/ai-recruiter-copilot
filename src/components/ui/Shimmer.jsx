export function Shimmer({ className = "h-4 w-full rounded-lg" }) {
  return <div className={`shimmer-bg bg-white/5 ${className}`} />;
}

export function ShimmerCard() {
  return (
    <div className="glass rounded-2xl p-5 space-y-4">
      <div className="flex items-center gap-4">
        <Shimmer className="w-16 h-16 rounded-full shrink-0" />
        <div className="flex-1 space-y-2">
          <Shimmer className="h-5 w-2/3" />
          <Shimmer className="h-4 w-1/3" />
        </div>
      </div>
      <Shimmer className="h-4 w-full" />
      <Shimmer className="h-4 w-5/6" />
      <div className="flex gap-2">
        <Shimmer className="h-6 w-20 rounded-full" />
        <Shimmer className="h-6 w-24 rounded-full" />
        <Shimmer className="h-6 w-16 rounded-full" />
      </div>
    </div>
  );
}

export function ShimmerGrid({ count = 6 }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
      {Array.from({ length: count }).map((_, i) => (
        <ShimmerCard key={i} />
      ))}
    </div>
  );
}

export default Shimmer;
