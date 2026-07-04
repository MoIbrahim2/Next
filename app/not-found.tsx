import Link from "next/link";
import { Frown } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] px-4 text-center">
      <Frown className="w-24 h-24 text-gray-400 mb-6" />
      <h1 className="text-6xl font-extrabold text-gray-900 dark:text-white tracking-tight mb-2">404</h1>
      <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4">Page Not Found</h2>
      <p className="text-gray-500 dark:text-gray-400 max-w-md mb-8 text-lg">
        Oops! The page you are looking for doesn't exist or has been moved.
      </p>
      <Link 
        href="/"
        className="rounded-full bg-blue-600 px-8 py-3 text-base font-semibold text-white shadow-sm hover:bg-blue-500 transition-colors"
      >
        Return Home
      </Link>
    </div>
  );
}
