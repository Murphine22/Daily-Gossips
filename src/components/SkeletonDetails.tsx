export default function SkeletonDetails() {
  return (
    <article className="space-y-6">
      <div className="h-5 w-28 bg-gray-200 dark:bg-gray-800 rounded animate-pulse" />
      <div className="overflow-hidden rounded-lg border bg-white dark:bg-gray-950">
        <div className="aspect-[16/9] bg-gray-200 dark:bg-gray-800 animate-pulse" />
        <div className="p-4 sm:p-6 space-y-4">
          <div className="h-8 w-3/4 bg-gray-200 dark:bg-gray-800 rounded animate-pulse" />
          <div className="h-4 w-40 bg-gray-200 dark:bg-gray-800 rounded animate-pulse" />
          <div className="space-y-2">
            <div className="h-4 w-full bg-gray-200 dark:bg-gray-800 rounded animate-pulse" />
            <div className="h-4 w-11/12 bg-gray-200 dark:bg-gray-800 rounded animate-pulse" />
            <div className="h-4 w-10/12 bg-gray-200 dark:bg-gray-800 rounded animate-pulse" />
          </div>
        </div>
      </div>
    </article>
  )
}
