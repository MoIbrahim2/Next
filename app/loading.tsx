import { LoadingSpinner } from "@/components/LoadingSpinner";

export default function Loading() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[50vh] space-y-4">
      <LoadingSpinner className="scale-150" />
      <p className="text-gray-500 dark:text-gray-400 font-medium animate-pulse">Loading amazing products...</p>
    </div>
  );
}
