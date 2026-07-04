import { Metadata } from "next";
import { Building2, Users, Globe2, Sparkles } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn more about NextShop and our mission.",
};

// This page has no dynamic data fetching and no force-dynamic, 
// so it will be statically generated (SSG) at build time by default.

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto py-12 space-y-16">
      <div className="text-center space-y-4">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-gray-900 dark:text-white">
          About NextShop
        </h1>
        <p className="text-xl text-gray-500 dark:text-gray-400 max-w-2xl mx-auto">
          We are dedicated to bringing you the best modern gadgets and apparel with an uncompromising focus on quality and customer experience.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white dark:bg-gray-800 p-8 rounded-3xl border border-gray-100 dark:border-gray-700 shadow-sm">
          <Building2 className="w-10 h-10 text-blue-500 mb-4" />
          <h3 className="text-xl font-bold mb-2">Our Foundation</h3>
          <p className="text-gray-600 dark:text-gray-300">
            Founded in 2026, NextShop was built as a lab experiment to demonstrate the raw power and flexibility of Next.js 15 App Router.
          </p>
        </div>
        <div className="bg-white dark:bg-gray-800 p-8 rounded-3xl border border-gray-100 dark:border-gray-700 shadow-sm">
          <Users className="w-10 h-10 text-blue-500 mb-4" />
          <h3 className="text-xl font-bold mb-2">Customer First</h3>
          <p className="text-gray-600 dark:text-gray-300">
            Our users are our priority. We designed this interface to be beautiful, fast, and accessible across all devices.
          </p>
        </div>
        <div className="bg-white dark:bg-gray-800 p-8 rounded-3xl border border-gray-100 dark:border-gray-700 shadow-sm">
          <Globe2 className="w-10 h-10 text-blue-500 mb-4" />
          <h3 className="text-xl font-bold mb-2">Global Reach</h3>
          <p className="text-gray-600 dark:text-gray-300">
            With edge caching and static generation, our e-commerce platform delivers blazing fast performance to users anywhere in the world.
          </p>
        </div>
        <div className="bg-white dark:bg-gray-800 p-8 rounded-3xl border border-gray-100 dark:border-gray-700 shadow-sm">
          <Sparkles className="w-10 h-10 text-blue-500 mb-4" />
          <h3 className="text-xl font-bold mb-2">Modern Stack</h3>
          <p className="text-gray-600 dark:text-gray-300">
            Built using Next.js App Router, TypeScript, Server Actions, Tailwind CSS, and Zod for robust validation.
          </p>
        </div>
      </div>
    </div>
  );
}
