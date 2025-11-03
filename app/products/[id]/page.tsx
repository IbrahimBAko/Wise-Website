import Link from "next/link"
import { Button } from "@/components/ui/button"
import { products } from "@/lib/products"
import { notFound } from "next/navigation"
import ImageCarousel from "@/components/image-carousel"

export default function ProductPage({ params }: { params: { id: string } }) {
  const productId = Number.parseInt(params.id)
  const product = products.find((p) => p.id === productId)

  if (!product) {
    notFound()
  }

  // Separate variants by type
  const flowerVariants = product.variants.filter((v) =>
    ["Ounce", "Quarter Pound", "Half Pound", "Pound"].includes(v.type),
  )
  const cloneVariant = product.variants.find((v) => v.type === "Clone")
  const seedVariants = product.variants.filter((v) => v.type.includes("Seeds"))

  // Format description with line breaks
  const descriptionParagraphs = product.description.split(/\n\n+/)

  return (
    <div className="container mx-auto px-4 py-12">
      <Link href="/products" className="text-green-700 hover:text-green-800 mb-8 inline-block">
        ← Back to All Strains
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
        {/* Left side - Image, Name, and Description */}
        <div>
          <div className="relative h-[400px] rounded-lg overflow-hidden mb-6">
            <ImageCarousel
              images={product.images}
              alt={product.name}
              className="h-[400px] rounded-lg overflow-hidden"
              height={400}
              width={600}
            />
          </div>

          {/* Product name and description below image */}
          <div>
            <h1 className="text-3xl font-bold mb-4 text-green-800">{product.name}</h1>
            <div className="space-y-2">
              {descriptionParagraphs.map((paragraph, index) => (
                <p key={index} className="text-gray-700 text-lg leading-relaxed mb-3">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </div>

        {/* Right side - Options */}
        <div>
          {/* Flower Options */}
          <div className="mb-8">
            <h2 className="text-xl font-semibold mb-3 text-green-800">Flower Options</h2>
            <div className="space-y-4">
              {flowerVariants.map((variant, index) => (
                <div key={index} className="bg-green-50 p-4 rounded-lg">
                  <div className="flex justify-between items-center">
                    <div>
                      <h3 className="font-bold text-lg">{variant.type}</h3>
                    </div>
                    <div className="text-right">
                      <p className="text-xl font-bold text-green-800">${variant.price}</p>
                      <Link href={`/order?product=${product.id}&variant=${variant.type}`}>
                        <Button size="sm" className="mt-2 bg-green-700 hover:bg-green-800">
                          Order Now
                        </Button>
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Clone Option */}
          {cloneVariant && (
            <div className="mb-8">
              <h2 className="text-xl font-semibold mb-3 text-green-800">Clone Option</h2>
              <div className="bg-blue-50 p-4 rounded-lg">
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="font-bold text-lg">Live Clone</h3>
                    <p className="text-sm text-gray-500">Ready-to-grow clone plant</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xl font-bold text-green-800">${cloneVariant.price}</p>
                    <Link href={`/order?product=${product.id}&variant=${cloneVariant.type}`}>
                      <Button size="sm" className="mt-2 bg-green-700 hover:bg-green-800">
                        Order Now
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Seed Options */}
          {seedVariants.length > 0 && (
            <div className="mb-8">
              <h2 className="text-xl font-semibold mb-3 text-green-800">Seed Options</h2>
              <div className="space-y-4">
                {seedVariants.map((variant, index) => (
                  <div key={index} className="bg-purple-50 p-4 rounded-lg">
                    <div className="flex justify-between items-center">
                      <div>
                        <h3 className="font-bold text-lg">{variant.type}</h3>
                        <p className="text-sm text-gray-500">Feminized seeds</p>
                      </div>
                      <div className="text-right">
                        <p className="text-xl font-bold text-green-800">${variant.price}</p>
                        <Link href={`/order?product=${product.id}&variant=${variant.type}`}>
                          <Button size="sm" className="mt-2 bg-green-700 hover:bg-green-800">
                            Order Now
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <Link href="/order">
            <Button className="w-full bg-green-700 hover:bg-green-800 py-6">Place an Order</Button>
          </Link>
        </div>
      </div>

      {/* FAQ Template for ALL Products */}
      <div className="mt-16 mb-16 max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12 text-green-800">Frequently Asked Questions</h2>

        <div className="space-y-8">
          {/* Question 1 */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-bold mb-3 text-green-800">What is {product.name} Weed Strain?</h3>
            <p className="text-gray-700 leading-relaxed">
              {product.name} strain is a premium weed strain. [Edit this text to describe the strain characteristics,
              taste profile, and unique features]
            </p>
          </div>

          {/* Question 2 */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-bold mb-3 text-green-800">What are the Effects of {product.name} Strain?</h3>
            <p className="text-gray-700 leading-relaxed">
              {product.name} weed strain may have [Edit: describe effects like euphoric, relaxing, energizing, etc.].
              This makes it a great option for [Edit: describe best use cases like evening relaxation, morning energy,
              pain relief, etc.]
            </p>
          </div>

          {/* Question 3 */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-bold mb-3 text-green-800">What type of strain is {product.name}?</h3>
            <p className="text-gray-700 leading-relaxed">
              {product.name} is a [Edit: Indica/Sativa/Hybrid] weed strain that is a cross between [Edit: parent
              strains]. The most common terpenes in {product.name} weed are [Edit: list terpenes like myrcene, pinene,
              limonene, etc.]
            </p>
          </div>

          {/* Question 4 */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-bold mb-3 text-green-800">Where Can I Buy {product.name} Weed Strain?</h3>
            <p className="text-gray-700 leading-relaxed">
              {product.name} strain is available in [Edit: list states where available]. To find Belushi&apos;s Farm
              products for sale near you, visit our Map Page.
            </p>
          </div>

          {/* Strain Details */}
          <div className="bg-green-50 p-6 rounded-lg border-2 border-green-200">
            <h3 className="text-xl font-bold mb-4 text-green-800 text-center">{product.name} Strain Details</h3>
            <div className="space-y-2 text-gray-700">
              <p>
                <span className="font-semibold">Type:</span> [Edit: Indica/Sativa/Hybrid] weed strain
              </p>
              <p>
                <span className="font-semibold">Lineage:</span> [Edit: Parent strain 1] x [Edit: Parent strain 2]
              </p>
              <p>
                <span className="font-semibold">Aroma/Flavors:</span> [Edit: list flavors like citrus, berry, earthy,
                diesel, etc.]
              </p>
              <p>
                <span className="font-semibold">Ailments:</span> [Edit: Stress, anxiety, pain, insomnia, etc.]
              </p>
              <p>
                <span className="font-semibold">Effects:</span> [Edit: Uplifting, relaxing, euphoric, energizing, etc.]
              </p>
              <p>
                <span className="font-semibold">Terpenes:</span> [Edit: myrcene, pinene, limonene, caryophyllene, etc.]
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-16">
        <h2 className="text-2xl font-bold mb-6 text-green-800">You Might Also Like</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {products
            .filter((p) => p.id !== product.id)
            .slice(0, 3)
            .map((relatedProduct) => (
              <div key={relatedProduct.id} className="bg-white rounded-lg shadow-md overflow-hidden flex flex-col">
                <div className="relative h-48">
                  <ImageCarousel
                    images={relatedProduct.images}
                    alt={relatedProduct.name}
                    className="h-48"
                    height={192}
                    width={384}
                  />
                </div>
                <div className="p-4 flex-grow">
                  <div className="text-sm text-gray-600 mb-3">
                    Starting at <span className="font-bold text-green-800">${relatedProduct.variants[0].price}</span>
                  </div>
                </div>
                <div className="p-4 bg-gray-50 border-t">
                  <h3 className="text-lg font-bold mb-2">{relatedProduct.name}</h3>
                  <Link href={`/products/${relatedProduct.id}`}>
                    <Button
                      variant="outline"
                      className="w-full border-green-700 text-green-700 hover:bg-green-700 hover:text-white bg-transparent"
                    >
                      View Details
                    </Button>
                  </Link>
                </div>
              </div>
            ))}
        </div>
      </div>
    </div>
  )
}
