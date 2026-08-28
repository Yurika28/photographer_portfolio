export default function FotoLoading() {
  return (
    <div className="animate-pulse">
      {/* Category tabs skeleton */}
      <div className="flex justify-center gap-2 md:gap-4 my-6 md:my-8 px-4">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="h-9 w-24 md:w-32 rounded-full bg-gray-200" />
        ))}
      </div>

      {/* Masonry grid skeleton */}
      <div className="max-w-7xl mx-auto py-6 px-4">
        <div className="columns-2 sm:columns-3 md:columns-4 gap-4">
          {[...Array(12)].map((_, i) => (
            <div
              key={i}
              className="mb-4 break-inside-avoid rounded-xl overflow-hidden bg-gray-200"
              style={{ height: `${[160, 220, 180, 240, 200, 160][i % 6]}px` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
