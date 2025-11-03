"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export default function EmailTestPage() {
  const [status, setStatus] = useState<string>("")
  const [loading, setLoading] = useState<boolean>(false)

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setLoading(true)
    setStatus("Testing email...")

    const formData = new FormData(event.currentTarget)
    const email = formData.get("email") as string

    try {
      const response = await fetch("/api/test-email", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email }),
      })

      const data = await response.json()

      if (response.ok) {
        setStatus(`Success! Email sent to ${email}`)
      } else {
        setStatus(`Error: ${data.error || "Unknown error"}`)
      }
    } catch (error) {
      setStatus(`Error: ${error instanceof Error ? error.message : "Unknown error"}`)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-6">Email Test Page</h1>
      <div className="max-w-md mx-auto">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="email" className="block text-sm font-medium mb-1">
              Your Email
            </label>
            <Input id="email" name="email" type="email" required placeholder="your@email.com" />
          </div>
          <Button type="submit" disabled={loading} className="w-full">
            {loading ? "Sending..." : "Test Email"}
          </Button>
        </form>

        {status && (
          <div
            className={`mt-4 p-4 rounded-md ${
              status.includes("Success") ? "bg-green-50 text-green-800" : "bg-red-50 text-red-800"
            }`}
          >
            {status}
          </div>
        )}

        <div className="mt-8 p-4 bg-gray-50 rounded-md">
          <h2 className="text-lg font-semibold mb-2">Troubleshooting</h2>
          <ul className="list-disc pl-5 space-y-1">
            <li>Make sure RESEND_API_KEY is set in your environment variables</li>
            <li>Make sure EMAIL_RECIPIENT is set in your environment variables</li>
            <li>Check that your Resend account is properly set up</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
