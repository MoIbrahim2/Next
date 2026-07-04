import { fetchProducts } from "@/lib/api";
import { ProductGrid } from "@/components/ProductGrid";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "SSG Demo",
  description: "Static Site Generation demo page.",
};

// SSG: Static Site Generation
// This page fetches data at build time and generates a static HTML file.
// The data will not change unless you rebuild the application.

export default async function SSGPage() {
  // Uses default force-cache inside fetchProducts
  const data = await fetchProducts();

  return (
    <div className="space-y-8">
      <div className="bg-blue-50 dark:bg-blue-900/20 p-8 rounded-3xl border border-blue-100 dark:border-blue-800">
        <h1 className="text-3xl font-bold tracking-tight text-blue-900 dark:text-blue-100 mb-2">
          Static Site Generation (SSG)
        </h1>
        <p className="text-blue-700 dark:text-blue-300">
          This page was statically generated at build time. The products below are fetched once during the build process.
          It provides the fastest possible load times since the HTML is pre-rendered and served from a CDN.
        </p>
        <p className="mt-4 text-sm font-mono text-blue-600 dark:text-blue-400">
          Generated at: {new Date().toUTCString()}
        </p>
      </div>

      <ProductGrid products={data.products.slice(0, 8)} />
    </div>
  );
}
