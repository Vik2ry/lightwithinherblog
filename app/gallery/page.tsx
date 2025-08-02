import Header from "@/components/Header"
import Footer from "@/components/Footer"
import Image from "next/image"

export const metadata = {
  title: "Gallery - Light Within Her",
  description: "A collection of inspiring moments and visuals from Light Within Her.",
}

export default function GalleryPage() {
  const images = [
    { src: "/images/deborah-speaking.jpg", alt: "Deborah speaking at an event" },
    { src: "/images/deborah-casual.jpg", alt: "Deborah in a casual setting" },
    { src: "/images/deborah-bw.jpg", alt: "Deborah in black and white" },
    { src: "/images/deborah-about.jpg", alt: "Deborah smiling" },
    { src: "/images/deborah-hero.jpg", alt: "Deborah's hero image" },
    { src: "/images/deborah-profile.jpg", alt: "Deborah's profile picture" },
    { src: "/placeholder.svg?height=400&width=600", alt: "Inspirational quote" },
    { src: "/placeholder.svg?height=600&width=400", alt: "Bible study group" },
    { src: "/placeholder.svg?height=400&width=400", alt: "Healing hands" },
  ]

  return (
    <>
      <Header />

      <main>
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-purple-600 to-pink-600 text-white py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4">Gallery</h1>
            <p className="text-xl text-purple-100">A visual journey of faith, healing, and purpose.</p>
          </div>
        </section>

        {/* Image Gallery */}
        <section className="py-16">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {images.map((img, index) => (
                <div key={index} className="relative w-full h-64 overflow-hidden rounded-lg shadow-lg group">
                  <Image
                    src={img.src || "/placeholder.svg"}
                    alt={img.alt}
                    layout="fill"
                    objectFit="cover"
                    className="transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <p className="text-white text-center text-lg font-semibold p-4">{img.alt}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}
