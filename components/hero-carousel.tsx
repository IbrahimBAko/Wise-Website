"use client"

import { Button } from "@/components/ui/button"
import Link from "next/link"
import ImageCarousel from "@/components/image-carousel"

const heroImages = ["/hero-jim-belushi.webp", "/team/belushi-farm.jpeg", "/strains/Cadillac-Rainbows.png"]

export default function HeroCarousel() {
  return (
    <div className="relative h-screen max-h-[600px] md:max-h-[700px]">
      <ImageCarousel
        images={heroImages}
        alt="Belushi's Farm"
        className="absolute inset-0 w-full h-full"
        autoPlay={true}
        interval={5000}
      />

      <div className="absolute inset-0 bg-black/40 flex items-center justify-center z-10">
        <div className="text-center text-white p-4 max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-bold mb-4 drop-shadow-lg">Welcome to Belushi&apos;s Farm</h1>
          <p className="text-xl md:text-2xl mb-8 drop-shadow-lg">Premium farm products delivered to your doorstep</p>
          <Link href="/products">
            <Button className="bg-green-700 hover:bg-green-800 text-lg px-8 py-6 shadow-xl transform hover:scale-105 transition-all duration-200">
              Explore Our Strains
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
