import Link from "next/link"
import BlogCard from "@/components/BlogCard" // Corrected import
// import AdBanner from "@/components/AdBanner" // Removed AdBanner import

export default function BlogPage() {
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
    {
      slug: "post-4",
      title: "Overcoming Anxiety with Prayer",
      excerpt: "Learn how to cast your anxieties on God and find peace through prayer.",
      imageUrl: "/placeholder.svg?height=200&width=300",
      category: "Mental Wellness",
      publishedAt: "2024-07-05T10:00:00Z",
    },
    {
      slug: "post-5",
      title: "The Importance of Community in Faith",
      excerpt: "Understand the power of fellowship and support in your spiritual journey.",
      imageUrl: "/placeholder.svg?height=200&width=300",
      category: "Faith",
      publishedAt: "2024-07-01T10:00:00Z",
    },
  ]

  return (
    <div className="flex flex-col min-h-[100dvh]">
      <section className="py-12 md:py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 font-serif">Our Blog</h1>
            <p className="mt-4 text-lg text-gray-600">Insights, inspirations, and guidance for your journey.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <BlogCard key={post.slug} {...post} />
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="#"
              className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-purple-600 hover:bg-purple-700 transition-colors"
            >
              Load More
            </Link>
          </div>
        </div>
      </section>
      {/* <AdBanner slotId="blog-page-ad" /> */}
    </div>
  )
}
