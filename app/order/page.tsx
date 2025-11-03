"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { sendSimpleOrderEmail } from "@/app/actions"
import { products } from "@/lib/products"
import Link from "next/link"
import Image from "next/image"
import { useSearchParams } from "next/navigation"

const paymentMethods = [
  { value: "cashapp", label: "Cash App", logo: "/payment/cashapp.png" },
  { value: "zelle", label: "Zelle", logo: "/payment/zelle.png" },
  { value: "paypal", label: "PayPal", logo: "/payment/paypal.png" },
  { value: "venmo", label: "Venmo", logo: "/payment/venmo.png" },
  { value: "applepay", label: "Apple Pay", logo: "/payment/applepay.png" },
  { value: "chime", label: "Chime", logo: "/payment/chime.png" },
  { value: "crypto", label: "Cryptocurrency", logo: "/payment/cryptocurrency.jpeg" },
]

export default function OrderPage() {
  const searchParams = useSearchParams()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [validationError, setValidationError] = useState("")
  const [selectedPayment, setSelectedPayment] = useState("")

  const productId = searchParams.get("product") ? Number.parseInt(searchParams.get("product")!) : undefined
  const variantType = searchParams.get("variant")

  const selectedProduct = productId ? products.find((p) => p.id === productId) : undefined
  const selectedVariant = selectedProduct?.variants.find((v) => v.type === variantType)

  // This function only handles client-side validation
  async function clientValidation(formData: FormData) {
    setIsSubmitting(true)
    setValidationError("")

    const email = formData.get("email") as string
    const phone = formData.get("phone") as string
    const address = formData.get("address") as string
    const paymentMethod = formData.get("paymentMethod") as string

    // Client-side validation
    if (!email || !email.includes("@")) {
      setValidationError("Please enter a valid email address")
      setIsSubmitting(false)
      return false
    }

    if (!phone || phone.length < 10) {
      setValidationError("Please enter a valid phone number")
      setIsSubmitting(false)
      return false
    }

    if (!address || address.length < 10) {
      setValidationError("Please enter a complete address")
      setIsSubmitting(false)
      return false
    }

    if (!paymentMethod) {
      setValidationError("Please select a payment method")
      setIsSubmitting(false)
      return false
    }

    return true
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-center mb-6 text-green-800">Place Your Order</h1>
      <p className="text-center text-gray-700 mb-12 max-w-2xl mx-auto">
        Fill out the form below and we'll contact you personally to complete your order and arrange payment/delivery.
      </p>

      <div className="max-w-2xl mx-auto">
        {selectedProduct && (
          <div className="mb-8 p-4 bg-green-50 rounded-lg">
            <h2 className="font-bold text-lg mb-2">Selected Product:</h2>
            <p className="mb-1">
              <span className="font-medium">Strain:</span> {selectedProduct.name}
            </p>
            {variantType && selectedVariant && (
              <>
                <p className="mb-1">
                  <span className="font-medium">Weight:</span> {variantType}
                </p>
                <p>
                  <span className="font-medium">Price:</span> ${selectedVariant.price}
                </p>
              </>
            )}
          </div>
        )}

        <form
          action={async (formData) => {
            const valid = await clientValidation(formData)
            if (valid) {
              await sendSimpleOrderEmail(formData)
            }
          }}
          className="bg-white p-8 rounded-lg shadow-md"
        >
          <div className="space-y-6">
            {validationError && (
              <div className="p-4 bg-red-50 border border-red-200 rounded-md">
                <p className="text-red-800 text-sm">{validationError}</p>
              </div>
            )}

            {/* Contact Information */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                  Email Address *
                </label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="your@email.com"
                  required
                  className="w-full"
                  disabled={isSubmitting}
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
                  Phone Number *
                </label>
                <Input
                  id="phone"
                  name="phone"
                  type="tel"
                  placeholder="(555) 123-4567"
                  required
                  className="w-full"
                  disabled={isSubmitting}
                />
              </div>
            </div>

            {/* Address */}
            <div>
              <label htmlFor="address" className="block text-sm font-medium text-gray-700 mb-1">
                Delivery Address *
              </label>
              <Textarea
                id="address"
                name="address"
                placeholder="123 Main St, City, State, ZIP Code"
                rows={3}
                required
                className="w-full"
                disabled={isSubmitting}
              />
              <p className="text-sm text-gray-500 mt-2">
                Please provide your complete address for delivery or pickup coordination.
              </p>
            </div>

            {/* Payment Method */}
            <div>
              <label htmlFor="paymentMethod" className="block text-sm font-medium text-gray-700 mb-1">
                Preferred Payment Method *
              </label>
              <Select name="paymentMethod" value={selectedPayment} onValueChange={setSelectedPayment} required>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select payment method" />
                </SelectTrigger>
                <SelectContent>
                  {paymentMethods.map((method) => (
                    <SelectItem key={method.value} value={method.value}>
                      <span className="flex items-center gap-2">
                        <Image
                          src={method.logo || "/placeholder.svg"}
                          alt={method.label}
                          width={20}
                          height={20}
                          className="w-5 h-5"
                        />
                        <span>{method.label}</span>
                      </span>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <p className="text-sm text-gray-500 mt-2">
                We accept multiple payment methods for your convenience. Payment details will be provided after order
                confirmation.
              </p>
            </div>

            {/* Additional Notes */}
            <div>
              <label htmlFor="customerNote" className="block text-sm font-medium text-gray-700 mb-1">
                Additional Notes (Optional)
              </label>
              <Textarea
                id="customerNote"
                name="customerNote"
                placeholder="Any special requests, questions, or delivery instructions..."
                rows={3}
                className="w-full"
                disabled={isSubmitting}
              />
              <p className="text-sm text-gray-500 mt-2">
                Let us know about delivery preferences, quantity changes, or any questions.
              </p>
            </div>

            <input type="hidden" name="productId" value={productId || ""} />
            <input type="hidden" name="variantType" value={variantType || ""} />

            <Button
              type="submit"
              className="w-full bg-green-700 hover:bg-green-800 py-6 text-lg"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Submitting..." : "Submit Order Request"}
            </Button>
          </div>
        </form>

        {/* Payment Methods Info */}
        <div className="mt-8 p-6 bg-blue-50 rounded-lg">
          <h3 className="font-semibold text-blue-800 mb-4">💳 Accepted Payment Methods</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {paymentMethods.map((method) => (
              <div key={method.value} className="flex items-center gap-2 text-sm text-blue-700 bg-white p-2 rounded">
                <Image
                  src={method.logo || "/placeholder.svg"}
                  alt={method.label}
                  width={24}
                  height={24}
                  className="w-6 h-6"
                />
                <span>{method.label}</span>
              </div>
            ))}
          </div>
          <p className="text-xs text-blue-600 mt-3">
            Payment instructions will be provided after order confirmation. All transactions are secure and private.
          </p>
        </div>

        <div className="mt-8 p-4 bg-green-50 rounded-lg">
          <h3 className="font-semibold text-green-800 mb-2">📦 How It Works:</h3>
          <ol className="list-decimal list-inside text-sm text-green-700 space-y-1">
            <li>Submit your order request above</li>
            <li>We'll contact you within 24 hours via your preferred method</li>
            <li>Confirm details and receive payment instructions</li>
            <li>Complete payment through your chosen method</li>
            <li>Schedule secure delivery or pickup</li>
          </ol>
        </div>

        <div className="mt-6 text-center">
          <p className="mb-4 text-gray-600">Want to explore more options?</p>
          <Link href="/products">
            <Button
              variant="outline"
              className="border-green-700 text-green-700 hover:bg-green-700 hover:text-white bg-transparent"
            >
              Browse All Strains
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
