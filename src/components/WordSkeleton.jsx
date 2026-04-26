export default function WordSkeleton() {
  return (
    <div className="flex flex-row flex-wrap gap-6 justify-center">
      {Array.from({ length: 6 }).map((_, i) => (
        <div
          key={i}
          className="w-64 h-40 bg-white/10 animate-pulse rounded-xl"
        />
      ))}
    </div>
  );
}
