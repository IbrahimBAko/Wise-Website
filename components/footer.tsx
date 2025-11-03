import Link from "next/link"
import Image from "next/image"

export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-green-900 via-green-800 to-green-900 text-white relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fillRule='evenodd'%3E%3Cg fill='%23ffffff' fillOpacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </div>

      <div className="container mx-auto px-4 py-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand Section */}
          <div className="md:col-span-2">
            <div className="flex items-center mb-6">
              <Image src="/logo.svg" alt="Belushi's Farm Logo" width={80} height={80} className="h-16 w-auto mr-4" />
              <div>
                <h3 className="text-2xl font-bold mb-1">Belushi&apos;s Farm</h3>
                <p className="text-green-200 text-sm">Premium Quality • Trusted Source</p>
              </div>
            </div>
            <p className="text-green-100 text-sm leading-relaxed mb-6 max-w-md">
              Belushi's Farm is your trusted source for premium quality products. We're committed to excellence,
              sustainability, and providing our customers with the finest selection available.
            </p>

            {/* Quality badges */}
            <div className="flex flex-wrap gap-3 mb-6">
              <div className="bg-green-700/50 px-3 py-1 rounded-full text-xs font-medium">🌱 Organic Grown</div>
              <div className="bg-green-700/50 px-3 py-1 rounded-full text-xs font-medium">🔒 Secure Delivery</div>
              <div className="bg-green-700/50 px-3 py-1 rounded-full text-xs font-medium">⚡ Fast Processing</div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-green-200">Quick Links</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <Link
                  href="/"
                  className="text-green-100 hover:text-white transition-colors duration-200 flex items-center"
                >
                  <span className="mr-2">🏠</span> Home
                </Link>
              </li>
              <li>
                <Link
                  href="/products"
                  className="text-green-100 hover:text-white transition-colors duration-200 flex items-center"
                >
                  <span className="mr-2">🌿</span> Our Strains
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-green-100 hover:text-white transition-colors duration-200 flex items-center"
                >
                  <span className="mr-2">ℹ️</span> About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/order"
                  className="text-green-100 hover:text-white transition-colors duration-200 flex items-center"
                >
                  <span className="mr-2">📦</span> Place Order
                </Link>
              </li>
            </ul>

            {/* Payment Methods */}
            <div className="mt-8">
              <h5 className="text-sm font-semibold mb-3 text-green-200">We Accept</h5>
              <div className="grid grid-cols-4 gap-2">
                <div className="bg-white/10 p-2 rounded flex items-center justify-center">
                  <Image src="/payment/cashapp.png" alt="Cash App" width={32} height={32} className="w-8 h-8" />
                </div>
                <div className="bg-white/10 p-2 rounded flex items-center justify-center">
                  <Image src="/payment/zelle.png" alt="Zelle" width={32} height={32} className="w-8 h-8" />
                </div>
                <div className="bg-white/10 p-2 rounded flex items-center justify-center">
                  <Image src="/payment/paypal.png" alt="PayPal" width={32} height={32} className="w-8 h-8" />
                </div>
                <div className="bg-white/10 p-2 rounded flex items-center justify-center">
                  <Image src="/payment/venmo.png" alt="Venmo" width={32} height={32} className="w-8 h-8" />
                </div>
                <div className="bg-white/10 p-2 rounded flex items-center justify-center">
                  <Image src="/payment/applepay.png" alt="Apple Pay" width={32} height={32} className="w-8 h-8" />
                </div>
                <div className="bg-white/10 p-2 rounded flex items-center justify-center">
                  <Image src="/payment/chime.png" alt="Chime" width={32} height={32} className="w-8 h-8" />
                </div>
                <div className="bg-white/10 p-2 rounded flex items-center justify-center">
                  <Image
                    src="/payment/cryptocurrency.jpeg"
                    alt="Cryptocurrency"
                    width={32}
                    height={32}
                    className="w-8 h-8"
                  />
                </div>
                <div className="bg-white/10 p-2 rounded text-center text-xs flex items-center justify-center">
                  <span className="text-white font-semibold">+</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom section */}
        <div className="mt-12 pt-8 border-t border-green-700">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-center md:text-left mb-4 md:mb-0">
              <p className="text-green-100 text-sm">
                &copy; {new Date().getFullYear()} Belushi&apos;s Farm. All rights reserved.
              </p>
              <p className="text-green-200 text-xs mt-1">
                Premium quality products • Secure transactions • Discreet delivery
              </p>
            </div>

            <div className="flex items-center space-x-6 text-xs text-green-200">
              <Link href="/terms" className="hover:text-white transition-colors duration-200">
                Terms of Service
              </Link>
              <span>•</span>
              <Link href="/privacy" className="hover:text-white transition-colors duration-200">
                Privacy Policy
              </Link>
              <span>•</span>
              <span className="flex items-center">
                <span className="mr-1">🔒</span>
                Secure Site
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
