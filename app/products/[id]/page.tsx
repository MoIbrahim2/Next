import { fetchProductById } from "@/lib/api";
import Image from "next/image";
import { Star, Truck, Shield, RotateCcw } from "lucide-react";
import { Metadata } from "next";
import { notFound } from "next/navigation";

// Dynamic Metadata Generation
export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  try {
    const { id } = await params;
    const product = await fetchProductById(id);
    return {
      title: `${product.title} - Product Details`,
      description: `Buy ${product.title} at the best price. ${product.description}`,
    };
  } catch (error) {
    return {
      title: "Product Not Found",
    };
  }
}

// Server Component for Dynamic Product Details
export default async function ProductDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  
  try {
    const product = await fetchProductById(id);

    return (
      <div className="max-w-6xl mx-auto py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Images Section */}
          <div className="space-y-6">
            <div className="relative aspect-square w-full rounded-3xl overflow-hidden bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 shadow-sm">
              <Image
                src={product.images[0] || product.thumbnail}
                alt={product.title}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-contain p-8"
              />
            </div>
            
            {product.images.length > 1 && (
              <div className="grid grid-cols-4 gap-4">
                {product.images.slice(0, 4).map((img, idx) => (
                  <div key={idx} className="relative aspect-square rounded-xl overflow-hidden bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 hover:border-blue-500 transition-colors cursor-pointer">
                    <Image
                      src={img}
                      alt={`${product.title} ${idx + 1}`}
                      fill
                      sizes="(max-width: 768px) 25vw, 12vw"
                      className="object-contain p-2"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Details Section */}
          <div className="flex flex-col">
            <div className="mb-2 flex items-center gap-2">
              <span className="text-sm font-semibold tracking-wider text-blue-600 dark:text-blue-400 uppercase">
                {product.brand || "GenericBrand"}
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-gray-300 dark:bg-gray-700"></span>
              <span className="text-sm font-medium text-gray-500 dark:text-gray-400 capitalize">
                {product.category}
              </span>
            </div>
            
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              {product.title}
            </h1>
            
            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center gap-1 bg-amber-50 dark:bg-amber-900/20 px-3 py-1 rounded-full">
                <Star className="w-5 h-5 fill-amber-400 text-amber-400" />
                <span className="font-bold text-amber-700 dark:text-amber-400">{product.rating.toFixed(1)}</span>
              </div>
              <span className="text-sm text-gray-500 dark:text-gray-400">
                {product.stock > 0 ? (
                  <span className="text-green-600 dark:text-green-400 font-medium">In Stock ({product.stock})</span>
                ) : (
                  <span className="text-red-600 dark:text-red-400 font-medium">Out of Stock</span>
                )}
              </span>
            </div>
            
            <div className="mb-8">
              <div className="flex items-end gap-3 mb-2">
                <span className="text-4xl font-extrabold text-gray-900 dark:text-white">
                  ${product.price.toFixed(2)}
                </span>
                {product.discountPercentage > 0 && (
                  <span className="text-lg font-medium text-gray-400 line-through mb-1">
                    ${(product.price / (1 - product.discountPercentage / 100)).toFixed(2)}
                  </span>
                )}
              </div>
              {product.discountPercentage > 0 && (
                <span className="inline-block bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400 text-xs font-bold px-2 py-1 rounded">
                  Save {product.discountPercentage}%
                </span>
              )}
            </div>
            
            <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed mb-8">
              {product.description}
            </p>
            
            <button 
              className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-12 rounded-full shadow-lg shadow-blue-500/30 transition-transform active:scale-95 text-lg mb-8"
              disabled={product.stock <= 0}
            >
              {product.stock > 0 ? "Add to Cart" : "Out of Stock"}
            </button>
            
            {/* Features list */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-8 border-t border-gray-200 dark:border-gray-800">
              <div className="flex items-center gap-3 text-gray-600 dark:text-gray-400">
                <Truck className="w-5 h-5 text-blue-500" />
                <span className="text-sm font-medium">Free shipping over $50</span>
              </div>
              <div className="flex items-center gap-3 text-gray-600 dark:text-gray-400">
                <Shield className="w-5 h-5 text-blue-500" />
                <span className="text-sm font-medium">2 Year Warranty</span>
              </div>
              <div className="flex items-center gap-3 text-gray-600 dark:text-gray-400">
                <RotateCcw className="w-5 h-5 text-blue-500" />
                <span className="text-sm font-medium">30 Days Return</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  } catch (error) {
    notFound();
  }
}
