"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"

export default function AgeVerification() {
  const [showModal, setShowModal] = useState(false)

  useEffect(() => {
    const verified = localStorage.getItem("age-verified")
    if (!verified) {
      setShowModal(true)
    }
  }, [])

  const handleVerify = () => {
    localStorage.setItem("age-verified", "true")
    setShowModal(false)
  }

  const handleReject = () => {
    window.location.href = "https://www.google.com"
  }

  if (!showModal) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-lg max-w-md w-full p-6 text-center">
        <div className="flex justify-center mb-4">
          <Image src="/logo.svg" alt="Belushi's Farm Logo" width={100} height={100} className="h-24 w-auto" />
        </div>
        <h2 className="text-2xl font-bold text-green-800 mb-6">BELUSHI&apos;S FARM</h2>
        <p className="text-lg mb-8">Are You 21 or Older?</p>
        <div className="grid grid-cols-2 gap-4">
          <Button className="bg-green-700 hover:bg-green-800" onClick={handleVerify}>
            YES
          </Button>
          <Button className="bg-green-700 hover:bg-green-800" onClick={handleReject}>
            NO
          </Button>
        </div>
      </div>
    </div>
  )
}
