import { fetchProducts } from "@/lib/api";
import { ProductGrid } from "@/components/ProductGrid";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Home",
  description: "Browse our extensive collection of modern products.",
};

// Server Component
export default async function HomePage() {
  // Fetching data with cache: "force-cache" via our api.ts
  const data = await fetchProducts();

  return (
    <div className="space-y-12">
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-blue-600 to-indigo-700 px-6 py-24 text-center text-white shadow-2xl sm:px-12">
        <div className="relative z-10 mx-auto max-w-2xl">
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl mb-6">
            Welcome to NextShop
          </h1>
          <p className="text-lg leading-8 text-blue-100 mb-8 max-w-xl mx-auto">
            Discover the best products at unbeatable prices. Built with Next.js 15, Server Components, and TailwindCSS.
          </p>
          <div className="flex justify-center gap-4">
            <a href="#products" className="rounded-full bg-white px-8 py-3.5 text-sm font-semibold text-blue-600 shadow-sm hover:bg-gray-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white transition-all hover:scale-105 active:scale-95">
              Shop Now
            </a>
          </div>
        </div>
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
      </section>

      <div id="products">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white">Featured Products</h2>
        </div>
        <ProductGrid products={data.products} />
      </div>
    </div>
  );
}
