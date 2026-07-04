import { NewsletterForm } from "./NewsletterForm";
import Link from "next/link";
import { ShoppingBag } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-gray-50 dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 pt-16 pb-8 mt-auto">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          <div>
            <Link href="/" className="flex items-center gap-2 text-xl font-bold text-blue-600 dark:text-blue-400 mb-4">
              <ShoppingBag className="w-6 h-6" />
              <span>NextShop</span>
            </Link>
            <p className="text-gray-500 dark:text-gray-400 text-sm">
              Your one-stop shop for modern gadgets and awesome apparel. Built with Next.js 15 App Router.
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold text-gray-900 dark:text-white mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-gray-500 dark:text-gray-400">
              <li><Link href="/" className="hover:text-blue-500 transition-colors">Home</Link></li>
              <li><Link href="/about" className="hover:text-blue-500 transition-colors">About Us</Link></li>
              <li><Link href="/search" className="hover:text-blue-500 transition-colors">Search</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold text-gray-900 dark:text-white mb-4">Rendering Demos</h4>
            <ul className="space-y-2 text-sm text-gray-500 dark:text-gray-400">
              <li><Link href="/about" className="hover:text-blue-500 transition-colors">Static Page (SSG)</Link></li>
              <li><Link href="/search" className="hover:text-blue-500 transition-colors">Dynamic Page</Link></li>
              <li><Link href="/isr" className="hover:text-blue-500 transition-colors">ISR Page</Link></li>
            </ul>
          </div>
          
          <div>
            <NewsletterForm />
          </div>
        </div>
        
        <div className="border-t border-gray-200 dark:border-gray-800 pt-8 text-center text-sm text-gray-500 dark:text-gray-400">
          <p>© {new Date().getFullYear()} NextShop Lab. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
