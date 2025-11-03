import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { getOrderById, getContactById } from "@/app/actions"
import { products } from "@/lib/products"

export default function ThankYouPage({
  searchParams,
}: {
  searchParams: { type?: string; orderId?: string; contactId?: string }
}) {
  const type = searchParams.type || "contact"
  const isOrder = type === "order"
  const orderId = searchParams.orderId
  const contactId = searchParams.contactId

  const order = orderId ? getOrderById(orderId) : null
  const contact = contactId ? getContactById(contactId) : null
  const product = order?.productId ? products.find((p) => p.id === Number.parseInt(order.productId!)) : null

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-2xl mx-auto text-center">
        <div className="flex justify-center mb-6">
          <Image src="/logo.svg" alt="Belushi's Farm Logo" width={100} height={100} className="h-24 w-auto" />
        </div>
        <h1 className="text-3xl font-bold mb-6 text-green-800">Thank You!</h1>

        {isOrder ? (
          <>
            <div className="bg-green-50 p-6 rounded-lg mb-8">
              <h2 className="text-xl font-semibold text-green-800 mb-4">Order Submitted Successfully</h2>

              {order && (
                <div className="text-left mb-4 p-4 bg-white rounded border">
                  <p className="text-sm text-gray-600 mb-2">
                    <strong>Order ID:</strong> {order.id}
                  </p>
                  <p className="text-sm text-gray-600 mb-2">
                    <strong>Email:</strong> {order.email}
                  </p>
                  {product && (
                    <>
                      <p className="text-sm text-gray-600 mb-2">
                        <strong>Product:</strong> {product.name}
                      </p>
                      {order.variantType && (
                        <p className="text-sm text-gray-600 mb-2">
                          <strong>Weight:</strong> {order.variantType}
                        </p>
                      )}
                    </>
                  )}
                  <p className="text-sm text-gray-600">
                    <strong>Submitted:</strong> {new Date(order.timestamp).toLocaleString()}
                  </p>
                </div>
              )}

              <p className="text-gray-700 mb-4">
                Your order request has been received and saved in our system. We'll contact you shortly to confirm the
                details and arrange payment/delivery.
              </p>
              <p className="text-sm text-gray-600">
                <strong>What happens next?</strong>
                <br />
                1. We'll review your order within 24 hours
                <br />
                2. Contact you via email to confirm details
                <br />
                3. Arrange payment and delivery method
                <br />
                4. Schedule delivery or pickup
              </p>
            </div>

            {/* Email System Status Notice */}
            <div className="bg-blue-50 p-4 rounded-lg mb-8">
              <h3 className="text-sm font-semibold text-blue-800 mb-2">📧 Order Confirmation</h3>
              <p className="text-xs text-blue-700">
                Your order has been saved in our system and a notification has been sent to our team. We'll contact you
                shortly to confirm your order details.
              </p>
            </div>
          </>
        ) : (
          <>
            {contact && (
              <div className="text-left mb-8 p-4 bg-blue-50 rounded border">
                <p className="text-sm text-gray-600 mb-2">
                  <strong>Contact ID:</strong> {contact.id}
                </p>
                <p className="text-sm text-gray-600 mb-2">
                  <strong>Subject:</strong> {contact.subject}
                </p>
                <p className="text-sm text-gray-600">
                  <strong>Submitted:</strong> {new Date(contact.timestamp).toLocaleString()}
                </p>
              </div>
            )}
            <p className="text-xl text-gray-700 mb-8">
              Your message has been received. We'll get back to you as soon as possible.
            </p>
          </>
        )}

        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Link href="/">
            <Button variant="outline" className="border-green-700 text-green-700 hover:bg-green-700 hover:text-white">
              Return to Home
            </Button>
          </Link>

          <Link href="/products">
            <Button className="bg-green-700 hover:bg-green-800">Browse Products</Button>
          </Link>
        </div>

        <div className="mt-12 p-4 bg-gray-50 rounded-lg">
          <p className="text-sm text-gray-600">
            <strong>Need immediate assistance?</strong>
            <br />
            Email us directly at{" "}
            <a href="mailto:belushisfarmonlineretailstore@gmail.com" className="text-green-700 hover:underline">
              belushisfarmonlineretailstore@gmail.com
            </a>{" "}
            or call (555) 123-4567
          </p>
        </div>
      </div>
    </div>
  )
}
