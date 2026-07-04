import { fetchProducts } from "@/lib/api";
import { ProductGrid } from "@/components/ProductGrid";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "ISR Demo",
  description: "Incremental Static Regeneration demo page.",
};

// ISR: Incremental Static Regeneration
// This page is statically generated but will revalidate in the background
// every 60 seconds if a new request comes in.
export const revalidate = 60;

export default async function ISRPage() {
  const data = await fetchProducts();

  return (
    <div className="space-y-8">
      <div className="bg-purple-50 dark:bg-purple-900/20 p-8 rounded-3xl border border-purple-100 dark:border-purple-800">
        <h1 className="text-3xl font-bold tracking-tight text-purple-900 dark:text-purple-100 mb-2">
          Incremental Static Regeneration (ISR)
        </h1>
        <p className="text-purple-700 dark:text-purple-300">
          This page uses ISR with a revalidation period of 60 seconds. 
          It regenerates in the background, meaning users always get a fast, static response, 
          but the data stays fresh without needing a full rebuild.
        </p>
        <p className="mt-4 text-sm font-mono text-purple-600 dark:text-purple-400">
          Last generated at: {new Date().toUTCString()}
        </p>
      </div>

      <ProductGrid products={data.products.slice(8, 16)} />
    </div>
  );
}
