export default function SkeletonCard() {
  return (
    <div className="h-full border rounded-lg overflow-hidden bg-white dark:bg-gray-950">
      <div className="aspect-[16/9] bg-gray-200 dark:bg-gray-800 animate-pulse" />
      <div className="p-4 space-y-2">
        <div className="h-5 bg-gray-200 dark:bg-gray-800 rounded w-3/4 animate-pulse" />
        <div className="h-4 bg-gray-200 dark:bg-gray-800 rounded w-full animate-pulse" />
        <div className="h-4 bg-gray-200 dark:bg-gray-800 rounded w-5/6 animate-pulse" />
        <div className="h-9 bg-gray-200 dark:bg-gray-800 rounded w-28 mt-3 animate-pulse" />
      </div>
    </div>
  )
}
