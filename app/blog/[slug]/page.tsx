import Image from "next/image"
import Link from "next/link"
// import AdBanner from "@/components/AdBanner" // Removed AdBanner import

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const { slug } = params

  // Placeholder data for a single blog post
  const post = {
    slug: "the-power-of-forgiveness",
    title: "The Power of Forgiveness",
    category: "Healing",
    publishedAt: "July 20, 2024",
    author: "Deborah Emmanuel",
    imageUrl: "/placeholder.svg?height=600&width=900",
    content: `
      <p class="mb-4">Forgiveness is not about condoning the wrong done to you, but about releasing yourself from the burden of resentment and anger. It's a powerful act of self-love and spiritual liberation.</p>
      <p class="mb-4">In our journey of faith, we often encounter situations where we are hurt by others, or even by ourselves. Holding onto grudges can be detrimental to our spiritual and emotional well-being. The Bible teaches us extensively about forgiveness, emphasizing its importance in our walk with Christ.</p>
      <h2 class="text-2xl font-bold text-gray-900 font-serif mb-4">Biblical Foundations of Forgiveness</h2>
      <p class="mb-4">Matthew 6:14-15 states, "For if you forgive other people when they sin against you, your heavenly Father will also forgive you. But if you do not forgive others their sins, your Father will not forgive your sins." This scripture highlights the direct link between our willingness to forgive and God's forgiveness towards us.</p>
      <p class="mb-4">Colossians 3:13 also encourages us: "Bear with each other and forgive one another if any of you has a grievance against someone. Forgive as the Lord forgave you." This calls us to extend the same grace and mercy we have received from God to others.</p>
      <h2 class="text-2xl font-bold text-gray-900 font-serif mb-4">The Process of Forgiveness</h2>
      <p class="mb-4">Forgiveness is often a process, not a one-time event. It involves acknowledging the pain, choosing to let go of the desire for revenge, and extending grace. It doesn't mean forgetting what happened or allowing others to continue to hurt you, but rather choosing peace over bitterness.</p>
      <p class="mb-4">Prayer is a crucial tool in this process. Asking God to help you forgive, even when it feels impossible, can bring about a supernatural release. Surrendering your hurt to Him allows Him to heal your wounds and transform your heart.</p>
      <h2 class="text-2xl font-bold text-gray-900 font-serif mb-4">Benefits of Forgiveness</h2>
      <ul class="list-disc list-inside mb-4 space-y-2">
        <li><strong>Emotional Freedom:</strong> Releasing bitterness frees you from emotional bondage.</li>
        <li><strong>Spiritual Growth:</strong> It aligns you with God's character and deepens your faith.</li>
        <li><strong>Improved Relationships:</strong> Forgiveness can heal broken relationships and foster new ones.</li>
        <li><strong>Inner Peace:</strong> It brings a profound sense of peace and well-being.</li>
      </ul>
      <p class="mb-4">Embracing forgiveness is a journey towards wholeness and a deeper walk with God. It's a testament to the light within you, reflecting His love and grace to the world.</p>
    `,
  }

  if (!post) {
    return (
      <div className="flex flex-col min-h-[100dvh] items-center justify-center py-12 md:py-20 bg-gray-50">
        <h1 className="text-4xl font-bold text-gray-900 font-serif">Post Not Found</h1>
        <p className="mt-4 text-lg text-gray-600">The blog post you are looking for does not exist.</p>
        <Link
          href="/blog"
          className="mt-8 inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-purple-600 hover:bg-purple-700 transition-colors"
        >
          Back to Blog
        </Link>
      </div>
    )
  }

  return (
    <div className="flex flex-col min-h-[100dvh]">
      <article className="py-12 md:py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="inline-block bg-purple-100 text-purple-800 text-xs font-medium px-3 py-1 rounded-full mb-4">
              {post.category}
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 font-serif leading-tight">{post.title}</h1>
            <p className="mt-4 text-lg text-gray-600">
              By {post.author} on {post.publishedAt}
            </p>
          </div>

          <div className="relative w-full h-80 md:h-96 rounded-lg overflow-hidden shadow-lg mb-12">
            <Image
              src={post.imageUrl || "/placeholder.svg"}
              alt={post.title}
              layout="fill"
              objectFit="cover"
              quality={90}
            />
          </div>

          <div
            className="prose prose-lg max-w-none text-gray-700 leading-relaxed"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          <div className="mt-12 text-center">
            <Link
              href="/blog"
              className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-purple-600 hover:bg-purple-700 transition-colors"
            >
              Back to Blog
            </Link>
          </div>
        </div>
      </article>
      {/* <AdBanner slotId={`blog-post-${slug}-ad`} /> */}
    </div>
  )
}
