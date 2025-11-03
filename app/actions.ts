"use server"

import { redirect } from "next/navigation"
import { products } from "@/lib/products"
import { sendOrderEmail } from "@/lib/email-service"

// Simple in-memory order storage (in production, you'd use a database)
const orders: Array<{
  id: string
  email: string
  phone: string
  address: string
  paymentMethod: string
  productId?: string
  variantType?: string
  timestamp: string
  status: "pending" | "contacted" | "completed"
  customerNote?: string
}> = []

function generateOrderId(): string {
  return `ORDER-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
}

function saveOrder(
  email: string,
  phone: string,
  address: string,
  paymentMethod: string,
  productId?: string,
  variantType?: string,
  customerNote?: string,
) {
  const order = {
    id: generateOrderId(),
    email,
    phone,
    address,
    paymentMethod,
    productId,
    variantType,
    customerNote,
    timestamp: new Date().toISOString(),
    status: "pending" as const,
  }

  orders.push(order)

  console.log("=== NEW ORDER SAVED ===")
  console.log(`Order ID: ${order.id}`)
  console.log(`Customer Email: ${email}`)
  console.log(`Phone: ${phone}`)
  console.log(`Address: ${address}`)
  console.log(`Payment Method: ${paymentMethod}`)
  console.log(`Timestamp: ${order.timestamp}`)

  if (productId) {
    const product = products.find((p) => p.id === Number.parseInt(productId))
    if (product) {
      console.log(`Product: ${product.name}`)
      console.log(`Variant: ${variantType || "Not specified"}`)
      const variant = product.variants.find((v) => v.type === variantType)
      if (variant) {
        console.log(`Price: $${variant.price}`)
      }
    }
  }

  if (customerNote) {
    console.log(`Customer Note: ${customerNote}`)
  }

  console.log("========================")
  return order
}

export async function sendSimpleOrderEmail(formData: FormData) {
  const email = formData.get("email") as string
  const phone = formData.get("phone") as string
  const address = formData.get("address") as string
  const paymentMethod = formData.get("paymentMethod") as string
  const productId = formData.get("productId") as string
  const variantType = formData.get("variantType") as string
  const customerNote = formData.get("customerNote") as string

  if (!email || !email.includes("@")) {
    throw new Error("Valid email address is required")
  }

  if (!phone || phone.length < 10) {
    throw new Error("Valid phone number is required")
  }

  if (!address || address.length < 10) {
    throw new Error("Complete address is required")
  }

  if (!paymentMethod) {
    throw new Error("Payment method is required")
  }

  const order = saveOrder(email, phone, address, paymentMethod, productId, variantType, customerNote)
  console.log(`✅ Order ${order.id} saved successfully`)

  // Get product details
  const product = productId ? products.find((p) => p.id === Number.parseInt(productId)) : undefined
  const variant = product?.variants.find((v) => v.type === variantType)

  // Send email using Gmail SMTP
  const emailResult = await sendOrderEmail({
    orderId: order.id,
    customerEmail: email,
    customerPhone: phone,
    address: address,
    paymentMethod: paymentMethod,
    productName: product?.name,
    variantType: variantType,
    price: variant?.price,
    customerNote: customerNote || undefined,
  })

  if (!emailResult.success) {
    console.error("Failed to send order email:", emailResult.error)
    console.log("📧 Order saved locally - admin can view in dashboard")
  } else {
    console.log("✅ Order email sent successfully to admin")
  }

  redirect(`/thank-you?type=order&orderId=${order.id}`)
}

export async function getOrders() {
  return [...orders].reverse()
}

export async function getOrderById(id: string) {
  return orders.find((order) => order.id === id)
}

// Legacy contact form functions
const contacts: Array<{
  id: string
  name: string
  email: string
  subject: string
  message: string
  timestamp: string
}> = []

function generateContactId(): string {
  return `CONTACT-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
}

export async function getContactById(id: string) {
  return contacts.find((contact) => contact.id === id)
}
