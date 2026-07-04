import { fetchProducts } from "@/lib/api";
import { ProductGrid } from "@/components/ProductGrid";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Search Results",
  description: "Search for products in our store.",
};

// Force dynamic rendering since we are reading search params at request time
export const dynamic = "force-dynamic";

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const resolvedSearchParams = await searchParams;
  const q = typeof resolvedSearchParams.q === "string" ? resolvedSearchParams.q : "";
  const query = typeof resolvedSearchParams.search === "string" ? resolvedSearchParams.search : q;
  
  const data = await fetchProducts(query, "no-store");

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white mb-2">
          {query ? `Search results for "${query}"` : "All Products"}
        </h1>
        <p className="text-gray-500 dark:text-gray-400">
          Found {data.total} {data.total === 1 ? "product" : "products"}
        </p>
      </div>

      <ProductGrid products={data.products} />
    </div>
  );
}
