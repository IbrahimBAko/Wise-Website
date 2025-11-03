"use server"

import nodemailer from "nodemailer"

export async function sendOrderEmail(orderDetails: {
  orderId: string
  customerEmail: string
  customerPhone: string
  address: string
  paymentMethod: string
  productName?: string
  variantType?: string
  price?: number
  customerNote?: string
}) {
  try {
    // Create Gmail transporter
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_APP_PASSWORD,
      },
    })

    const paymentMethodNames: { [key: string]: string } = {
      cashapp: "Cash App 💰",
      zelle: "Zelle 🏦",
      paypal: "PayPal 💙",
      venmo: "Venmo 💸",
      applepay: "Apple Pay 🍎",
      chime: "Chime 💳",
      crypto: "Cryptocurrency ₿",
    }

    // Email HTML content
    const emailHtml = `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: linear-gradient(135deg, #166534 0%, #15803d 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
          .content { background: #f0fdf4; padding: 30px; border-radius: 0 0 10px 10px; }
          .order-details { background: white; padding: 20px; border-radius: 8px; margin: 20px 0; }
          .detail-row { padding: 10px 0; border-bottom: 1px solid #e5e7eb; }
          .detail-row:last-child { border-bottom: none; }
          .label { font-weight: bold; color: #166534; }
          .action-box { background: #dbeafe; padding: 20px; border-radius: 8px; margin-top: 20px; }
          .note-box { background: #fef3c7; padding: 15px; border-radius: 6px; margin: 15px 0; }
          .footer { text-align: center; color: #6b7280; font-size: 14px; margin-top: 30px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1 style="margin: 0;">🌿 New Order Received!</h1>
            <p style="margin: 10px 0 0 0;">Belushi's Farm</p>
          </div>
          
          <div class="content">
            <h2 style="color: #166534; margin-top: 0;">Order Information</h2>
            
            <div class="order-details">
              <div class="detail-row">
                <span class="label">Order ID:</span> ${orderDetails.orderId}
              </div>
              <div class="detail-row">
                <span class="label">Date:</span> ${new Date().toLocaleString()}
              </div>
              <div class="detail-row">
                <span class="label">Customer Email:</span> 
                <a href="mailto:${orderDetails.customerEmail}">${orderDetails.customerEmail}</a>
              </div>
              <div class="detail-row">
                <span class="label">Phone:</span> 
                <a href="tel:${orderDetails.customerPhone}">${orderDetails.customerPhone}</a>
              </div>
              <div class="detail-row">
                <span class="label">Delivery Address:</span> ${orderDetails.address}
              </div>
              <div class="detail-row">
                <span class="label">Payment Method:</span> 
                ${paymentMethodNames[orderDetails.paymentMethod] || orderDetails.paymentMethod}
              </div>
              ${
                orderDetails.productName
                  ? `
              <div class="detail-row">
                <span class="label">Product:</span> ${orderDetails.productName}
              </div>
              `
                  : ""
              }
              ${
                orderDetails.variantType
                  ? `
              <div class="detail-row">
                <span class="label">Weight/Type:</span> ${orderDetails.variantType}
              </div>
              `
                  : ""
              }
              ${
                orderDetails.price
                  ? `
              <div class="detail-row">
                <span class="label">Price:</span> $${orderDetails.price}
              </div>
              `
                  : ""
              }
            </div>

            ${
              orderDetails.customerNote
                ? `
            <div class="note-box">
              <strong>📝 Customer Note:</strong><br>
              ${orderDetails.customerNote}
            </div>
            `
                : ""
            }

            <div class="action-box">
              <h3 style="margin-top: 0; color: #1e40af;">📞 Action Required</h3>
              <p>Please contact the customer to:</p>
              <ul style="margin: 10px 0;">
                <li>Confirm order details</li>
                <li>Provide payment instructions for ${paymentMethodNames[orderDetails.paymentMethod]}</li>
                <li>Schedule delivery or pickup</li>
              </ul>
              <p style="margin-top: 15px;">
                <strong>Contact Options:</strong><br>
                📧 Email: <a href="mailto:${orderDetails.customerEmail}">${orderDetails.customerEmail}</a><br>
                📱 Phone: <a href="tel:${orderDetails.customerPhone}">${orderDetails.customerPhone}</a>
              </p>
            </div>

            <div class="footer">
              <p>This order notification was sent from Belushi's Farm order system</p>
              <p style="font-size: 12px; color: #9ca3af;">
                Order received at: ${new Date().toLocaleString()}
              </p>
            </div>
          </div>
        </div>
      </body>
      </html>
    `

    // Send email
    const info = await transporter.sendMail({
      from: `"Belushi's Farm Orders" <${process.env.GMAIL_USER}>`,
      to: process.env.EMAIL_RECIPIENT,
      subject: `🌿 New Order #${orderDetails.orderId} from ${orderDetails.customerEmail}`,
      html: emailHtml,
      text: `New Order Received

Order ID: ${orderDetails.orderId}
Customer: ${orderDetails.customerEmail}
Phone: ${orderDetails.customerPhone}
Address: ${orderDetails.address}
Payment Method: ${orderDetails.paymentMethod}
${orderDetails.productName ? `Product: ${orderDetails.productName}` : ""}
${orderDetails.variantType ? `Type: ${orderDetails.variantType}` : ""}
${orderDetails.price ? `Price: $${orderDetails.price}` : ""}
${orderDetails.customerNote ? `Note: ${orderDetails.customerNote}` : ""}

Please contact customer to complete order.`,
    })

    console.log("✅ Email sent successfully:", info.messageId)
    return { success: true, messageId: info.messageId }
  } catch (error) {
    console.error("❌ Email sending failed:", error)
    return { success: false, error: error instanceof Error ? error.message : "Unknown error" }
  }
}
