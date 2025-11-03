"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { products } from "@/lib/products"
import ImageCarousel from "@/components/image-carousel"

export default function FeaturedProductsCarousel() {
  const [currentSet, setCurrentSet] = useState(0)
  const [isTransitioning, setIsTransitioning] = useState(false)

  const productSets = []
  for (let i = 0; i < products.length; i += 3) {
    productSets.push(products.slice(i, i + 3))
  }

  useEffect(() => {
    const interval = setInterval(() => {
      setIsTransitioning(true)

      setTimeout(() => {
        setCurrentSet((prevSet) => (prevSet + 1) % productSets.length)
        setIsTransitioning(false)
      }, 500)
    }, 8000)

    return () => clearInterval(interval)
  }, [productSets.length])

  const currentProducts = productSets[currentSet] || products.slice(0, 3)

  return (
    <div className="relative">
      <div
        className={`transition-all duration-500 ease-in-out ${
          isTransitioning ? "opacity-0 transform translate-y-4" : "opacity-100 transform translate-y-0"
        }`}
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {currentProducts.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-lg shadow-md overflow-hidden flex flex-col transform hover:scale-105 transition-transform duration-300"
            >
              <div className="relative h-64">
                <ImageCarousel
                  images={product.images}
                  alt={product.name}
                  className="h-64"
                  height={256}
                  width={384}
                  interval={4000}
                />
              </div>

              <div className="p-6 flex-grow">
                <div className="space-y-1 mb-4">
                  <div className="text-sm font-semibold text-gray-700 mb-1">Starting at:</div>
                  <div className="text-2xl font-bold text-green-800">${product.variants[0].price}</div>
                </div>
              </div>

              <div className="p-6 bg-gray-50 border-t">
                <h3 className="text-xl font-bold mb-2">{product.name}</h3>
                <p className="text-gray-600 mb-4 line-clamp-2">
                  {product.description.substring(0, 100)}
                  {product.description.length > 100 ? "..." : ""}
                </p>
                <Link href={`/products/${product.id}`}>
                  <Button className="w-full bg-green-700 hover:bg-green-800 transform hover:scale-105 transition-all duration-200">
                    View Details
                  </Button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-center mt-8 space-x-2">
        {productSets.map((_, index) => (
          <button
            key={index}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentSet ? "bg-green-600 scale-110" : "bg-gray-300 hover:bg-green-400"
            }`}
            onClick={() => {
              setIsTransitioning(true)
              setTimeout(() => {
                setCurrentSet(index)
                setIsTransitioning(false)
              }, 500)
            }}
            aria-label={`Go to product set ${index + 1}`}
          />
        ))}
      </div>
    </div>
  )
}
