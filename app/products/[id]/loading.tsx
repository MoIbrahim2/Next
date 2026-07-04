import { LoadingSpinner } from "@/components/LoadingSpinner";

export default function Loading() {
  return (
    <div className="max-w-6xl mx-auto py-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="aspect-square w-full rounded-3xl bg-gray-200 dark:bg-gray-800 animate-pulse flex items-center justify-center">
          <LoadingSpinner />
        </div>
        <div className="space-y-6 pt-4">
          <div className="h-4 w-32 bg-gray-200 dark:bg-gray-800 rounded animate-pulse"></div>
          <div className="h-10 w-3/4 bg-gray-200 dark:bg-gray-800 rounded animate-pulse"></div>
          <div className="h-6 w-48 bg-gray-200 dark:bg-gray-800 rounded animate-pulse"></div>
          <div className="h-12 w-32 bg-gray-200 dark:bg-gray-800 rounded animate-pulse"></div>
          <div className="space-y-3 pt-6">
            <div className="h-4 w-full bg-gray-200 dark:bg-gray-800 rounded animate-pulse"></div>
            <div className="h-4 w-full bg-gray-200 dark:bg-gray-800 rounded animate-pulse"></div>
            <div className="h-4 w-5/6 bg-gray-200 dark:bg-gray-800 rounded animate-pulse"></div>
          </div>
          <div className="h-14 w-48 bg-gray-200 dark:bg-gray-800 rounded-full animate-pulse mt-8"></div>
        </div>
      </div>
    </div>
  );
}
