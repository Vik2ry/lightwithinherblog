import Image from "next/image"
import Link from "next/link"
import BlogCard from "@/components/BlogCard" // Corrected import

export default function Home() {
  // Placeholder data for blog posts
  const blogPosts = [
    {
      slug: "post-1",
      title: "The Power of Forgiveness",
      excerpt: "Discover how embracing forgiveness can lead to profound healing and spiritual growth.",
      imageUrl: "/placeholder.svg?height=200&width=300",
      category: "Healing",
      publishedAt: "2024-07-20T10:00:00Z",
    },
    {
      slug: "post-2",
      title: "Finding Your Purpose in Christ",
      excerpt: "Explore biblical principles to identify and walk confidently in your divine purpose.",
      imageUrl: "/placeholder.svg?height=200&width=300",
      category: "Purpose",
      publishedAt: "2024-07-15T10:00:00Z",
    },
    {
      slug: "post-3",
      title: "Strengthening Your Faith in Challenging Times",
      excerpt: "Practical steps to deepen your faith and trust in God amidst life's storms.",
      imageUrl: "/placeholder.svg?height=200&width=300",
      category: "Faith",
      publishedAt: "2024-07-10T10:00:00Z",
    },
  ]

  return (
    <div className="flex flex-col min-h-[100dvh]">
      <section className="relative w-full h-[500px] md:h-[600px] lg:h-[700px] overflow-hidden">
        <Image
          src="/images/deborah-hero.jpg"
          alt="Deborah Emmanuel"
          layout="fill"
          objectFit="cover"
          quality={90}
          className="z-0"
        />
        <div className="absolute inset-0 bg-black/50 flex items-center justify-center text-center z-10">
          <div className="max-w-3xl px-4 space-y-4">
            <h1 className="text-4xl md:text-6xl font-bold text-white font-serif leading-tight">Light Within Her</h1>
            <p className="text-lg md:text-xl text-gray-200">Heal • Grow • Walk in Purpose</p>
            <Link
              href="/about"
              className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-purple-600 hover:bg-purple-700 transition-colors"
            >
              Learn More
            </Link>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 font-serif">Latest Blog Posts</h2>
            <p className="mt-4 text-lg text-gray-600">Stay updated with new insights and inspirations.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <BlogCard key={post.slug} {...post} />
            ))}
          </div>
          <div className="text-center mt-12">
            <Link
              href="/blog"
              className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-purple-600 hover:bg-purple-700 transition-colors"
            >
              View All Posts
            </Link>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 font-serif">About Deborah Emmanuel</h2>
          <p className="mt-4 text-lg text-gray-600 max-w-3xl mx-auto">
            Deborah Funmilayo Emmanuel is a passionate speaker, author, and mentor dedicated to helping Christian women
            find healing, grow in their faith, and walk boldly in their God-given purpose.
          </p>
          <div className="mt-8">
            <Image
              src="/images/deborah-profile.jpg"
              alt="Deborah Emmanuel"
              width={200}
              height={200}
              className="rounded-full mx-auto object-cover"
            />
          </div>
          <div className="mt-8">
            <Link
              href="/about"
              className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-purple-600 hover:bg-purple-700 transition-colors"
            >
              Read My Story
            </Link>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 font-serif">Join Our Community</h2>
          <p className="mt-4 text-lg text-gray-600 max-w-3xl mx-auto">
            Receive encouraging messages, exclusive content, and updates directly to your inbox.
          </p>
          <form className="mt-8 max-w-md mx-auto flex flex-col sm:flex-row gap-4">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
            <button
              type="submit"
              className="px-6 py-3 bg-purple-600 text-white rounded-md hover:bg-purple-700 transition-colors"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </div>
  )
}
