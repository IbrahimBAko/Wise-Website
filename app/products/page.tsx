import Link from "next/link"
import { Button } from "@/components/ui/button"
import { products } from "@/lib/products"
import ImageCarousel from "@/components/image-carousel"

export default function ProductsPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-center mb-12 text-green-800">Our Strains</h1>
      <p className="text-center text-gray-600 mb-8">Choose from our premium collection of {products.length} strains</p>

      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((product) => {
          // Separate variants by type
          const flowerVariants = product.variants.filter((v) =>
            ["Ounce", "Quarter Pound", "Half Pound", "Pound"].includes(v.type),
          )
          const cloneVariant = product.variants.find((v) => v.type === "Clone")
          const seedVariants = product.variants.filter((v) => v.type.includes("Seeds"))

          return (
            <div key={product.id} className="bg-white rounded-lg shadow-md overflow-hidden flex flex-col">
              <div className="relative">
                <ImageCarousel images={product.images} alt={product.name} className="h-48" height={192} width={256} />
              </div>

              <div className="p-4 flex-grow">
                {/* Flower Pricing */}
                <div className="space-y-1 mb-3">
                  <div className="text-xs font-semibold text-gray-700 mb-1">Flower:</div>
                  {flowerVariants.slice(0, 2).map((variant, index) => (
                    <div key={index} className="flex justify-between text-xs">
                      <span>{variant.type}:</span>
                      <span className="font-semibold">${variant.price}</span>
                    </div>
                  ))}
                </div>

                {/* Clone Pricing */}
                {cloneVariant && (
                  <div className="space-y-1 mb-3">
                    <div className="text-xs font-semibold text-gray-700 mb-1">Clone:</div>
                    <div className="flex justify-between text-xs">
                      <span>Each:</span>
                      <span className="font-semibold">${cloneVariant.price}</span>
                    </div>
                  </div>
                )}

                {/* Seeds Pricing */}
                {seedVariants.length > 0 && (
                  <div className="space-y-1 mb-3">
                    <div className="text-xs font-semibold text-gray-700 mb-1">Seeds:</div>
                    {seedVariants.map((variant, index) => (
                      <div key={index} className="flex justify-between text-xs">
                        <span>{variant.type}:</span>
                        <span className="font-semibold">${variant.price}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Product name and description at the bottom */}
              <div className="p-4 bg-gray-50 border-t">
                <h3 className="text-lg font-bold mb-2">{product.name}</h3>
                <p className="text-gray-600 text-sm mb-3 line-clamp-2">{product.description}</p>
                <Link href={`/products/${product.id}`}>
                  <Button size="sm" className="w-full bg-green-700 hover:bg-green-800">
                    View Details
                  </Button>
                </Link>
              </div>
            </div>
          )
        })}
      </div>

      <div className="mt-12 text-center">
        <Link href="/order">
          <Button className="bg-green-700 hover:bg-green-800">Place an Order</Button>
        </Link>
      </div>
    </div>
  )
}
