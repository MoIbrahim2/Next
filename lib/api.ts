import { Product, ProductsResponse } from "@/types";

const INTERNAL_API_URL = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export async function fetchProducts(
  query?: string,
  cacheOption: RequestCache = "force-cache"
): Promise<ProductsResponse> {
  const url = query 
    ? `${INTERNAL_API_URL}/api/products?q=${encodeURIComponent(query)}`
    : `${INTERNAL_API_URL}/api/products`;
    
  try {
    const res = await fetch(url, { cache: cacheOption });
    if (!res.ok) throw new Error("Failed to fetch products from internal API");
    return await res.json();
  } catch (error) {
    // Fallback for build time (SSG/ISR) when localhost server is not running
    const fallbackUrl = query 
      ? `https://dummyjson.com/products/search?q=${encodeURIComponent(query)}`
      : `https://dummyjson.com/products`;
    const res = await fetch(fallbackUrl, { cache: cacheOption });
    return await res.json();
  }
}

export async function fetchProductById(id: string): Promise<Product> {
  const url = `${INTERNAL_API_URL}/api/products/${id}`;
  
  try {
    const res = await fetch(url, { cache: "force-cache" });
    if (!res.ok) throw new Error("Failed to fetch product from internal API");
    return await res.json();
  } catch (error) {
    // Fallback for build time
    const res = await fetch(`https://dummyjson.com/products/${id}`, { cache: "force-cache" });
    return await res.json();
  }
}
