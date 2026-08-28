export default function VideosLoading() {
  return (
    <div className="animate-pulse">
      {/* Category tabs skeleton */}
      <div className="flex justify-center gap-2 md:gap-4 my-6 md:my-8 px-4">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="h-9 w-24 md:w-32 rounded-full bg-gray-200" />
        ))}
      </div>

      {/* Video grid skeleton */}
      <div className="max-w-7xl mx-auto px-4 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="aspect-video rounded-xl bg-gray-200" />
          ))}
        </div>
      </div>
    </div>
  );
}
