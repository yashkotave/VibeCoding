function LoadingSkeleton() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {Array.from({ length: 8 }).map((_, index) => (
        <div key={index} className="h-64 rounded-[28px] bg-white p-6 shadow-panel animate-pulse" />
      ))}
    </div>
  );
}

export default LoadingSkeleton;
