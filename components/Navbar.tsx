import Link from "next/link";
import { SearchBar } from "./SearchBar";
import { LogOut, ShoppingBag } from "lucide-react";
import { logout } from "@/app/logout/action";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/80 dark:bg-gray-950/80 backdrop-blur supports-backdrop-filter:bg-white/60">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2 text-xl font-bold text-blue-600 dark:text-blue-400 hover:opacity-90 transition-opacity">
          <ShoppingBag className="w-6 h-6" />
          <span className="hidden sm:inline-block">NextShop</span>
        </Link>
        
        <div className="flex-1 max-w-xl flex justify-center">
          <SearchBar />
        </div>

        <nav className="flex items-center gap-6 text-sm font-medium">
          <Link href="/about" className="hidden md:inline-block hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
            About
          </Link>
          <Link href="/ssg" className="hidden md:inline-block hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
            SSG Demo
          </Link>
          <Link href="/isr" className="hidden md:inline-block hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
            ISR Demo
          </Link>
          <form action={logout}>
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-4 py-2 text-sm font-semibold text-gray-700 shadow-sm transition hover:border-blue-200 hover:text-blue-600 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-200 dark:hover:border-blue-800 dark:hover:text-blue-400"
            >
              <LogOut className="h-4 w-4" />
              Logout
            </button>
          </form>
        </nav>
      </div>
    </header>
  );
}
