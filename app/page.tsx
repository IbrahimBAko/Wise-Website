import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import HeroCarousel from "@/components/hero-carousel"
import FeaturedProductsCarousel from "@/components/featured-products-carousel"

export default function Home() {
  return (
    <div>
      <section>
        <HeroCarousel />
      </section>

      <section className="py-16 bg-gradient-to-br from-gray-50 to-green-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4 text-green-800">Featured Strains</h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Discover our premium selection of carefully curated strains, each with unique characteristics and effects
            </p>
          </div>
          <FeaturedProductsCarousel />
          <div className="text-center mt-12">
            <Link href="/products">
              <Button className="bg-green-700 hover:bg-green-800 text-lg px-8 py-4 transform hover:scale-105 transition-all duration-200">
                View All Strains
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="relative h-96 rounded-lg overflow-hidden shadow-lg">
              <Image src="/team/belushi-farm.jpeg" alt="Our Farm" fill className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
            </div>
            <div>
              <h2 className="text-4xl font-bold mb-6 text-green-800">Our Story</h2>
              <p className="text-gray-700 mb-4 text-lg leading-relaxed">
                Belushi&apos;s Farm is dedicated to growing the finest quality products using sustainable farming
                practices. Our commitment to excellence ensures that every product that leaves our farm meets the
                highest standards.
              </p>
              <p className="text-gray-700 mb-6 text-lg leading-relaxed">
                Founded with a passion for agriculture and a vision for quality, we&apos;ve been serving customers with
                premium farm products for over a decade.
              </p>
              <Link href="/about">
                <Button
                  variant="outline"
                  className="border-green-700 text-green-700 hover:bg-green-700 hover:text-white transform hover:scale-105 transition-all duration-200 bg-transparent"
                >
                  Learn More About Us
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gradient-to-br from-green-800 to-green-900 text-white relative overflow-hidden">
        <div className="container mx-auto px-4 relative z-10">
          <h2 className="text-4xl font-bold text-center mb-12">What Our Customers Say</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-green-700/50 backdrop-blur-sm p-6 rounded-lg border border-green-600/30 transform hover:scale-105 transition-all duration-300">
              <div className="flex mb-4">
                <span className="text-yellow-400 text-lg">⭐</span>
                <span className="text-yellow-400 text-lg">⭐</span>
                <span className="text-yellow-400 text-lg">⭐</span>
                <span className="text-yellow-400 text-lg">⭐</span>
                <span className="text-yellow-400 text-lg">⭐</span>
              </div>
              <p className="mb-4 italic text-green-100">
                &quot;The quality of products from Belushi&apos;s Farm is unmatched. I&apos;m a customer for life!&quot;
              </p>
              <div className="font-bold text-white">Sarah Johnson</div>
              <div className="text-green-200 text-sm">Portland, OR</div>
            </div>

            <div className="bg-green-700/50 backdrop-blur-sm p-6 rounded-lg border border-green-600/30 transform hover:scale-105 transition-all duration-300">
              <div className="flex mb-4">
                <span className="text-yellow-400 text-lg">⭐</span>
                <span className="text-yellow-400 text-lg">⭐</span>
                <span className="text-yellow-400 text-lg">⭐</span>
                <span className="text-yellow-400 text-lg">⭐</span>
                <span className="text-yellow-400 text-lg">⭐</span>
              </div>
              <p className="mb-4 italic text-green-100">
                &quot;I&apos;ve been ordering from Belushi&apos;s Farm for years and have never been disappointed.&quot;
              </p>
              <div className="font-bold text-white">Michael Thompson</div>
              <div className="text-green-200 text-sm">Seattle, WA</div>
            </div>

            <div className="bg-green-700/50 backdrop-blur-sm p-6 rounded-lg border border-green-600/30 transform hover:scale-105 transition-all duration-300">
              <div className="flex mb-4">
                <span className="text-yellow-400 text-lg">⭐</span>
                <span className="text-yellow-400 text-lg">⭐</span>
                <span className="text-yellow-400 text-lg">⭐</span>
                <span className="text-yellow-400 text-lg">⭐</span>
                <span className="text-yellow-400 text-lg">⭐</span>
              </div>
              <p className="mb-4 italic text-green-100">
                &quot;The customer service is as exceptional as the products. Highly recommended!&quot;
              </p>
              <div className="font-bold text-white">Emily Davis</div>
              <div className="text-green-200 text-sm">San Francisco, CA</div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gradient-to-r from-green-100 to-blue-100">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6 text-green-800">Ready to Order?</h2>
          <p className="text-xl text-gray-700 mb-8 max-w-2xl mx-auto">
            Place your order today and experience the premium quality of Belushi&apos;s Farm products. Fast processing,
            secure payment, and discreet delivery.
          </p>
          <Link href="/order">
            <Button className="bg-green-700 hover:bg-green-800 text-lg px-12 py-6 transform hover:scale-105 transition-all duration-200 shadow-lg">
              Order Now
            </Button>
          </Link>
        </div>
      </section>
    </div>
  )
}
