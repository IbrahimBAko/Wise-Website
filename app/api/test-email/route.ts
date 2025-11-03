import { NextResponse } from "next/server"

export async function POST(request: Request) {
  try {
    const { email } = await request.json()

    // Check environment variables
    if (!process.env.RESEND_API_KEY) {
      return NextResponse.json({ error: "RESEND_API_KEY is not configured" }, { status: 500 })
    }

    if (!process.env.EMAIL_RECIPIENT) {
      return NextResponse.json({ error: "EMAIL_RECIPIENT is not configured" }, { status: 500 })
    }

    // Dynamically import Resend
    const { Resend } = await import("resend")
    const resend = new Resend(process.env.RESEND_API_KEY)

    // Send a simple test email
    const { data, error } = await resend.emails.send({
      from: "Belushi's Farm <onboarding@resend.dev>",
      to: [process.env.EMAIL_RECIPIENT],
      subject: "Test Email",
      text: `This is a test email from ${email}`,
    })

    if (error) {
      console.error("Resend API error:", error)
      return NextResponse.json({ error: `Email sending failed: ${error.message}` }, { status: 500 })
    }

    return NextResponse.json({ success: true, data })
  } catch (error) {
    console.error("Error in test-email route:", error)
    return NextResponse.json({ error: error instanceof Error ? error.message : "Unknown error" }, { status: 500 })
  }
}
