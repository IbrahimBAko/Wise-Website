"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="bg-white border-b shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-2">
            <Image src="/logo.svg" alt="Belushi's Farm Logo" width={60} height={60} className="h-14 w-auto" />
            <span className="text-xl font-bold text-green-800 hidden md:block">BELUSHI&apos;S FARM</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-green-800 hover:text-green-600 font-medium transition-colors duration-200">
              Home
            </Link>
            <Link
              href="/products"
              className="text-green-800 hover:text-green-600 font-medium transition-colors duration-200"
            >
              Products
            </Link>
            <Link
              href="/about"
              className="text-green-800 hover:text-green-600 font-medium transition-colors duration-200"
            >
              About
            </Link>
            <Link href="/order">
              <Button className="bg-green-700 hover:bg-green-800 transform hover:scale-105 transition-all duration-200">
                Order Now
              </Button>
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button className="md:hidden text-green-800" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 flex flex-col space-y-4 animate-in slide-in-from-top duration-200">
            <Link
              href="/"
              className="text-green-800 hover:text-green-600 font-medium transition-colors duration-200"
              onClick={() => setIsMenuOpen(false)}
            >
              Home
            </Link>
            <Link
              href="/products"
              className="text-green-800 hover:text-green-600 font-medium transition-colors duration-200"
              onClick={() => setIsMenuOpen(false)}
            >
              Products
            </Link>
            <Link
              href="/about"
              className="text-green-800 hover:text-green-600 font-medium transition-colors duration-200"
              onClick={() => setIsMenuOpen(false)}
            >
              About
            </Link>
            <Link href="/order" onClick={() => setIsMenuOpen(false)}>
              <Button className="bg-green-700 hover:bg-green-800 w-full">Order Now</Button>
            </Link>
          </nav>
        )}
      </div>
    </header>
  )
}
