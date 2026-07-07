const LoadingSkeleton = ({ count = 8 }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="bg-white rounded-[20px] border border-border p-6 space-y-4 shadow-[0_18px_45px_rgba(15,23,42,0.06)]"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl skeleton" />
            <div className="h-5 w-24 skeleton rounded-lg" />
          </div>
          <div className="h-8 w-32 skeleton rounded-lg" />
          <div className="h-4 w-20 skeleton rounded-lg" />
          <div className="flex gap-2">
            <div className="h-6 w-16 skeleton rounded-full" />
            <div className="h-6 w-20 skeleton rounded-full" />
          </div>
          <div className="h-4 w-full skeleton rounded-lg" />
          <div className="h-10 w-full skeleton rounded-xl" />
        </div>
      ))}
    </div>
  );
};

export const SummarySkeleton = () => (
  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
    {Array.from({ length: 6 }).map((_, i) => (
      <div
        key={i}
        className="bg-white rounded-[20px] border border-border p-5 shadow-[0_18px_45px_rgba(15,23,42,0.06)]"
      >
        <div className="h-3 w-20 skeleton rounded mb-3" />
        <div className="h-6 w-28 skeleton rounded" />
      </div>
    ))}
  </div>
);

export const ChartSkeleton = () => (
  <div className="bg-white rounded-[20px] border border-border p-6 shadow-[0_18px_45px_rgba(15,23,42,0.06)]">
    <div className="h-6 w-40 skeleton rounded mb-6" />
    <div className="h-64 w-full skeleton rounded-xl" />
  </div>
);

export default LoadingSkeleton;
