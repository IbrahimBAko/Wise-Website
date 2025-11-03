import { getOrders } from "@/app/actions"
import { products } from "@/lib/products"

export default function AdminOrdersPage() {
  const orders = getOrders()

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-8 text-green-800">Admin Dashboard</h1>

      {/* Orders Section */}
      <div className="mb-12">
        <h2 className="text-2xl font-bold mb-6 text-green-800">Orders ({orders.length})</h2>

        {orders.length === 0 ? (
          <div className="text-center py-12 bg-gray-50 rounded-lg">
            <div className="text-6xl mb-4">📦</div>
            <p className="text-gray-600 text-lg">No orders yet.</p>
            <p className="text-gray-500 text-sm mt-2">Orders will appear here when customers place them.</p>
          </div>
        ) : (
          <div className="space-y-6">
            {orders.map((order) => {
              const product = order.productId ? products.find((p) => p.id === Number.parseInt(order.productId!)) : null
              const variant = product?.variants.find((v) => v.type === order.variantType)

              return (
                <div
                  key={order.id}
                  className="bg-white p-6 rounded-lg shadow-md border hover:shadow-lg transition-shadow duration-200"
                >
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-lg font-bold text-green-800">{order.id}</h3>
                    <span className="px-3 py-1 rounded-full text-sm font-medium bg-yellow-100 text-yellow-800">
                      {order.status}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <h4 className="font-semibold text-gray-800 mb-2">Customer Information</h4>
                      <p className="text-sm">
                        <strong>Email:</strong>{" "}
                        <a href={`mailto:${order.email}`} className="text-blue-600 hover:underline">
                          {order.email}
                        </a>
                      </p>
                      <p className="text-sm">
                        <strong>Phone:</strong>{" "}
                        <a href={`tel:${order.phone}`} className="text-blue-600 hover:underline">
                          {order.phone}
                        </a>
                      </p>
                      <p className="text-sm">
                        <strong>Address:</strong> {order.address}
                      </p>
                      <p className="text-sm">
                        <strong>Payment Method:</strong> {order.paymentMethod}
                      </p>
                      <p className="text-sm">
                        <strong>Order Date:</strong> {new Date(order.timestamp).toLocaleString()}
                      </p>
                    </div>

                    {product && (
                      <div className="space-y-2">
                        <h4 className="font-semibold text-gray-800 mb-2">Product Information</h4>
                        <p className="text-sm">
                          <strong>Product:</strong> {product.name}
                        </p>
                        <p className="text-sm">
                          <strong>Weight:</strong> {order.variantType || "Not specified"}
                        </p>
                        {variant && (
                          <p className="text-sm">
                            <strong>Price:</strong> ${variant.price}
                          </p>
                        )}
                      </div>
                    )}
                  </div>

                  {order.customerNote && (
                    <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                      <p className="text-sm">
                        <strong>Customer Note:</strong> {order.customerNote}
                      </p>
                    </div>
                  )}

                  <div className="mt-6 pt-4 border-t bg-blue-50 p-4 rounded-lg">
                    <p className="text-sm text-blue-800">
                      <strong>📞 Action Required:</strong> Contact customer to complete the order:
                    </p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      <a
                        href={`mailto:${order.email}`}
                        className="inline-flex items-center px-3 py-1 bg-blue-600 text-white text-xs rounded hover:bg-blue-700 transition-colors"
                      >
                        📧 Email
                      </a>
                      <a
                        href={`tel:${order.phone}`}
                        className="inline-flex items-center px-3 py-1 bg-green-600 text-white text-xs rounded hover:bg-green-700 transition-colors"
                      >
                        📱 Call
                      </a>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
        <div className="bg-green-50 p-6 rounded-lg text-center">
          <div className="text-3xl font-bold text-green-800">{orders.length}</div>
          <div className="text-green-600">Total Orders</div>
        </div>
        <div className="bg-yellow-50 p-6 rounded-lg text-center">
          <div className="text-3xl font-bold text-yellow-800">
            {orders.filter((o) => o.status === "pending").length}
          </div>
          <div className="text-yellow-600">Pending Orders</div>
        </div>
        <div className="bg-blue-50 p-6 rounded-lg text-center">
          <div className="text-3xl font-bold text-blue-800">
            {orders.filter((o) => new Date(o.timestamp).toDateString() === new Date().toDateString()).length}
          </div>
          <div className="text-blue-600">Today's Orders</div>
        </div>
      </div>
    </div>
  )
}
