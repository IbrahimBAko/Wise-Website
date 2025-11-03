import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

async function testEmail(formData: FormData) {
  "use server"

  const email = formData.get("email") as string

  console.log("Testing email with:", {
    email,
    resendKey: process.env.RESEND_API_KEY ? "Set" : "Not set",
    recipient: process.env.EMAIL_RECIPIENT ? "Set" : "Not set",
  })

  try {
    const { Resend } = await import("resend")
    const resend = new Resend(process.env.RESEND_API_KEY)

    const { data, error } = await resend.emails.send({
      from: "Test <onboarding@resend.dev>",
      to: [process.env.EMAIL_RECIPIENT as string],
      subject: "Test Email from Belushi's Farm",
      html: `<p>This is a test email from ${email}</p>`,
    })

    if (error) {
      console.error("Test email error:", error)
      throw new Error(`Test failed: ${error.message}`)
    }

    console.log("Test email sent:", data)
    return { success: true, data }
  } catch (error) {
    console.error("Test email failed:", error)
    throw error
  }
}

export default function TestEmailPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-2xl font-bold mb-6">Test Email Functionality</h1>

      <form action={testEmail} className="max-w-md">
        <div className="space-y-4">
          <Input name="email" type="email" placeholder="your@email.com" required />
          <Button type="submit" className="w-full">
            Send Test Email
          </Button>
        </div>
      </form>
    </div>
  )
}
